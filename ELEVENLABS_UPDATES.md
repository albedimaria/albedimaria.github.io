# ElevenLabs — aggiornamenti & best practice per D10S (portfolio agent)

## Giro del 2026-12-06 — Eleven v4, LLM deprecato, test nativi

Lavoro sul **branch dell'agente** `v4-dic-2026` (`agtbrch_2001m96dmxp2frnrfkhxch3xbavg`), Main intatto finché Alberto non sceglie.

- **LLM deprecato**: `gemini-2.5-flash-lite` è deprecato dal 30/11/2026 e il 100% del traffico di Main finisce già sul ripiego `gemini-3.5-flash-lite`. Va cambiato esplicitamente.
- **Eleven v4**: `eleven_v4_turbo` su tutte e tre le voci (Marco IT e Cristian ES la supportano; Eric EN è una voce premade non elencata fra le v4, ma sintetizza). **La v4 non aggiunge latenza** (misurato: v4 + flash-lite ≈ 0,67 s al primo audio, come Main).
- **Il costo di latenza è l'LLM**: `gemini-3.5-flash` ≈ 1,0–1,15 s al primo audio (anche col tier `fast` e il prompt caching), `gemini-3.5-flash-lite` ≈ 0,67 s.
- **`language_detection`** nativo attivo, più una riga di prompt che dice di chiamarlo: senza, un visitatore che scrive in spagnolo su una pagina italiana riceveva risposte in italiano.
- **Prompt**: una sola chiamata a `searchPortfolio` per domanda (ne faceva tre), nessun paese/regione/continente su dove vive (in un test ha detto "Europa").
- **Suite di test nativi**: `scripts/d10s/run-tests.mjs` + `tests.json`, 18 test `tool` e `llm`, a ~0 crediti. Risultato con 3 ripetizioni: **gemini-3.5-flash 18/18**, **gemini-3.5-flash-lite 15/18** (instabili: ricerca multipla, visitatore vago, passaggio all'inglese a metà conversazione).
- **SDK** `@elevenlabs/react` 1.9.0 → 1.25.1 (stessa major), build ok, chat testuale e client tool provati sul build locale.
- **Aperto**: `record_voice: true` e `retention_days: -1` (conserva tutto per sempre) su un agente pubblico: da decidere con la privacy del sito.

_Ultimo check: 2026-07-03 · Stack: Conversational AI platform, agente pubblico via `@elevenlabs/react` ^1.9.0 (WebRTC voce + WS testo) · TTS: `eleven_flash_v2_5` · LLM: `gemini-2.5-flash-lite` · ASR: `scribe_realtime` · turn: `turn_v3` · RAG: BM25 client-side (client tool `searchPortfolio`) · Lingue: IT/EN/ES via override_

## Stato deprecazioni (check 2026-07-03) — ✅ SAFE
- `scribe_v1` e TTS v1 rimossi il **2026-07-09** → agente già su `scribe_realtime` + `eleven_flash_v2_5`, nessuna azione.
- Config già allineata ai default nuovi (`turn_v3`). SDK react già all'ultima minor (1.9.x).

## Best practice correnti (stato dell'arte per questo stack)
- Cost guard a strati (già in atto): limite sessioni client-side + `max_duration` 120s + overage OFF su dashboard.
- **ASR keyword biasing per-conversation** (`overrides.asr.keywords`): nomi progetto passati alla sessione → il riconoscimento vocale non storpia "Shy Order", "Metatron", ecc.
- **`text_behavior_overrides` per canale**: risposta più estesa/formattata sul canale testo, concisa a voce — stessi agente, due esperienze.
- RAG client-side BM25 mantenuto (scelta deliberata: costo zero + storia architetturale vs knowledge base nativa).

## Novità rilevanti di questo giro (baseline 2026-05-18 → 2026-07-03)
| Feature | Stato | Valore | Costo | Dove serve |
|---------|:----:|:------:|------|------------|
| `text_behavior_overrides` per canale (verbosity/output_format) | GA | alto (UX testo) | ~neutro | config agente — canale text più ricco, voce concisa |
| ASR keyword biasing (`overrides.asr.keywords`, client ≥1.12) | GA | alto (nomi progetto) | neutro | `VoiceChat.tsx` → `sessionOpts` |
| Feedback per-messaggio (react 1.8/1.9, `event_id`) | GA | basso | neutro | thumbs sui messaggi text — clutter UI, non prioritario |
| `includeLanguageDetection` (react 1.7) | GA | basso | neutro | lingua già pilotata dal toggle sito |

## Non rilevanti ora
- **Sentiment/topic discovery**: analytics platform-side, nessuna superficie utente sul portfolio.
- **Widget 0.13 (entry points call/message)**: UI custom, il widget ufficiale non è usato (scelta deliberata).
- **Knowledge base nativa / RAG platform**: BM25 locale resta (costo + storia).
- **Workflows, telephony, Exotel/WhatsApp, procedures, memory**: fuori scope (agente browser-only).

## Changelog monitorato (delta)
- Baseline condivisa con gli altri progetti: vedi `D:\Projects\shy-order\ELEVENLABS_UPDATES.md` (sezione "Changelog monitorato") — fonti: elevenlabs.io/docs/changelog 2026/5/18 → 2026/6/29.
- Rilevanti qui: `text_behavior_overrides` (2026-05-25) · ASR keywords per-conversation client 1.12.0 (2026-06-22) · feedback per-message client 1.13-1.14 / react 1.8-1.9 (2026-06-29).
