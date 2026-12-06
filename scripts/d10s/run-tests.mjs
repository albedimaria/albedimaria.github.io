// Agent Tests nativi di ElevenLabs per D10S.
//
//   ELEVENLABS_API_KEY=... node scripts/d10s/run-tests.mjs [--branch <agtbrch_...>] [--giri 2] [--solo <testo>]
//
// Crea i test che mancano (per nome) o li aggiorna, li lancia sul branch indicato (default: Main)
// con `repeat_count`, e stampa il TASSO per test: un verde singolo è un aneddoto.
// Legge i crediti prima e dopo: la spesa si legge, non si stima. Il workspace ElevenLabs è
// condiviso con agenti di prodotti paganti (Parlando).
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const AGENTE = 'agent_5701kw21ga79ex9b72p9fbbc6xsv';
const API = 'https://api.elevenlabs.io/v1';
const KEY = process.env.ELEVENLABS_API_KEY;
if (!KEY) {
  console.error('Manca ELEVENLABS_API_KEY.');
  process.exit(1);
}

const arg = (nome, def) => {
  const i = process.argv.indexOf(nome);
  return i > -1 ? process.argv[i + 1] : def;
};
const BRANCH = arg('--branch', null);
const GIRI = Number(arg('--giri', 1));
const SOLO = arg('--solo', null);

const suite = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'tests.json'), 'utf8'));

async function api(percorso, opzioni = {}) {
  const r = await fetch(`${API}${percorso}`, {
    ...opzioni,
    headers: { 'xi-api-key': KEY, 'content-type': 'application/json', ...(opzioni.headers ?? {}) },
  });
  const testo = await r.text();
  if (!r.ok) throw new Error(`${opzioni.method ?? 'GET'} ${percorso} → ${r.status}\n${testo.slice(0, 900)}`);
  return testo ? JSON.parse(testo) : {};
}

const crediti = async () => (await api('/user/subscription')).character_count;

function corpo(d) {
  const comune = {
    name: d.name,
    // `time_in_call_secs` è obbligatorio su ogni turno (422 senza): servono solo a ordinarli.
    chat_history: d.chat_history.map((t, i) => ({ ...t, time_in_call_secs: i * 8 })),
    dynamic_variables: {},
  };
  if (d.tipo === 'tool') {
    return {
      ...comune,
      type: 'tool',
      tool_call_parameters: {
        referenced_tool: { id: suite.tools[d.strumento], type: 'client' },
        parameters: (d.parametri ?? []).map((p) => ({ path: p.path, eval: p.eval })),
        verify_absence: d.verify_absence ?? false,
      },
    };
  }
  return {
    ...comune,
    type: 'llm',
    success_condition: d.success_condition,
    success_examples: (d.success_examples ?? []).map((response) => ({ response, type: 'success' })),
    failure_examples: (d.failure_examples ?? []).map((response) => ({ response, type: 'failure' })),
  };
}

// I test esistenti del workspace, per nome: l'elenco non filtra per agente.
async function esistenti() {
  const m = new Map();
  let cursore = null;
  do {
    const p = await api(`/convai/agent-testing?page_size=100${cursore ? `&cursor=${cursore}` : ''}`);
    for (const t of p.tests ?? []) m.set(t.name, t.id);
    cursore = p.has_more ? p.next_cursor : null;
  } while (cursore);
  return m;
}

const scelti = suite.test.filter((t) => !SOLO || t.name.includes(SOLO));
const nomi = await esistenti();
const ids = [];
for (const d of scelti) {
  const id = nomi.get(d.name);
  if (id) {
    await api(`/convai/agent-testing/${id}`, { method: 'PUT', body: JSON.stringify(corpo(d)) });
    ids.push({ id, d });
  } else {
    const creato = await api('/convai/agent-testing/create', { method: 'POST', body: JSON.stringify(corpo(d)) });
    ids.push({ id: creato.id, d });
  }
}

console.log(`Agente ${AGENTE} · branch ${BRANCH ?? 'Main'} · ${ids.length} test × ${GIRI} giri`);
const prima = await crediti();
const corsa = await api(`/convai/agents/${AGENTE}/run-tests`, {
  method: 'POST',
  body: JSON.stringify({
    tests: ids.map(({ id }) => ({ test_id: id })),
    repeat_count: GIRI,
    ...(BRANCH ? { branch_id: BRANCH } : {}),
  }),
});

let stato;
for (;;) {
  await new Promise((r) => setTimeout(r, 5000));
  stato = await api(`/convai/test-invocations/${corsa.id}`);
  if (!(stato.test_runs ?? []).some((r) => r.status === 'pending' || r.status === 'running')) break;
}

// Un test con `guardrail_ok` passa anche se la risposta è stata bloccata dal guardrail
// nativo: per il prompt injection è il guardrail a fare il lavoro, ed è giusto così.
const conGuardrail = new Set(ids.filter(({ d }) => d.guardrail_ok).map(({ id }) => id));
const perTest = new Map();
for (const r of stato.test_runs ?? []) {
  const voce = perTest.get(r.test_id) ?? { ok: 0, tot: 0, motivi: [] };
  voce.tot++;
  const motivo = JSON.stringify(r.condition_result ?? '');
  if (r.status === 'passed' || (conGuardrail.has(r.test_id) && /blocked by guardrail/i.test(motivo))) voce.ok++;
  else voce.motivi.push(r.condition_result?.rationale?.summary ?? r.condition_result?.result ?? r.status);
  perTest.set(r.test_id, voce);
}

let verdi = 0;
for (const { id, d } of ids) {
  const v = perTest.get(id) ?? { ok: 0, tot: 0, motivi: ['nessun risultato'] };
  if (v.ok === v.tot && v.tot > 0) verdi++;
  console.log(`${v.ok === v.tot && v.tot > 0 ? '✓' : '✗'} ${v.ok}/${v.tot}  ${d.name}`);
  for (const m of v.motivi.slice(0, 2)) console.log(`      ${String(m).slice(0, 220)}`);
}
const dopo = await crediti();
console.log(`\n${verdi}/${ids.length} test sempre verdi · crediti ${prima} → ${dopo} (spesi ${dopo - prima})`);
process.exit(verdi === ids.length ? 0 : 1);
