export type Lang = 'en' | 'it' | 'es';

/** Order of the language switcher: English first (root), then Spanish, then Italian. */
export const langs: Lang[] = ['en', 'es', 'it'];
export const defaultLang: Lang = 'en';
export const langLabels: Record<Lang, string> = { en: 'EN', it: 'IT', es: 'ES' };

/** English lives at the root; Spanish and Italian are prefixed. */
export const localizedHome: Record<Lang, string> = { en: '/', es: '/es/', it: '/it/' };

export const ogLocale: Record<Lang, string> = { en: 'en_US', it: 'it_IT', es: 'es_ES' };

/** "Book a call" target. There is no calendar: the call is asked for through
 *  the contact form, so the button lands on the contact section. */
export const BOOK_URL = '#contact';

export const seo: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Alberto Di Maria — Full-Stack Developer',
    description: 'Full-stack web apps and platforms with AI features, for clients and as my own products, and one-to-one training on building with AI.',
  },
  it: {
    title: 'Alberto Di Maria — Full-Stack Developer',
    description: 'Web app e piattaforme full-stack con funzioni AI, per clienti e come prodotti miei, e formazione uno a uno per costruire con l’AI.',
  },
  es: {
    title: 'Alberto Di Maria — Full-Stack Developer',
    description: 'Aplicaciones web y plataformas full-stack con funciones de IA, para clientes y como productos propios, y formación uno a uno para construir con IA.',
  },
};

export interface TimelineItem {
  title: string;
  meta: string;
  desc: string;
}

export interface BlockCard {
  /** id in src/data/projects.ts: cover and link come from there */
  id: string;
  title: string;
  text: string;
}

export interface Block {
  id: 'clients' | 'products' | 'ai';
  /** two lines, so the three titles share one rhythm */
  title: [string, string];
  lead: string;
  cards: [BlockCard, BlockCard];
  /** smaller work in the same category: project id + display name */
  also: { id: string; name: string }[];
}

interface Copy {
  skip: string;
  nav: { work: string; agencies: string; about: string; book: string; menuOpen: string; menuClose: string; language: string };
  hero: {
    h1: [string, string];
    /** rendered as: <em>D10S</em>{d10sLine} */
    d10sLine: string;
    ask: string;
    askLabel: string;
    talk: string;
    sphere: string;
    /** the same line on a phone, where the sphere is the only control */
    d10sLineMobile: [string, string];
    cats: [string, string, string];
    cueTop: string;
    cue: string;
  };
  call: {
    quote: string;
    line: string;
    play: string;
    pause: string;
    speed: string;
    seek: string;
    answersIn: string;
    bookingAt: string;
    caller: string;
    agent: string;
    silence: string;
    interrupted: string;
    translated: string;
    original: string;
    transcriptLabel: string;
    whole: string;
  };
  blocks: { label: string; alsoLabel: string; moreLabel: string; items: Block[] };
  agencies: { label: string; title: string; line: string; free: string };
  about: {
    title: string;
    lead: string;
    body: string[];
    facts: { label: string; value: string }[];
    cv: string;
    photoAlt: string;
    certifications: string;
    experience: string;
    education: string;
  };
  contact: {
    title: [string, string];
    lines: [string, string];
    formIntro: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    orEmail: string;
    errName: string;
    errEmail: string;
    errMessage: string;
  };
  footer: string;
  /** VAT number of the sole proprietorship, as each country writes it */
  vat: string;
  privacy: string;
  privacyNote: string;
}

export const copy: Record<Lang, Copy> = {
  en: {
    skip: 'Skip to content',
    nav: { work: 'Work', agencies: 'Training', about: 'About', book: 'Book a call', menuOpen: 'Open menu', menuClose: 'Close menu', language: 'Change language' },
    hero: {
      h1: ['I build full-stack apps', 'with AI features.'],
      d10sLine: ', my voice agent, will show you around the site.',
      ask: 'Talk or write to D10S',
      askLabel: 'Write to D10S',
      talk: 'Talk to D10S',
      sphere: 'Open D10S',
      d10sLineMobile: ['Talk or write to ', ', my voice agent.'],
      cats: ['Client work', 'My products', 'AI & voice'],
      cueTop: 'Scroll',
      cue: 'See the work',
    },
    call: {
      quote: '“The Thursday in two weeks, not this one.”',
      line: 'A test call to the phone agent I built for a dance school.',
      play: 'Play the call',
      pause: 'Pause the call',
      speed: 'Playback speed',
      seek: 'Position in the call',
      answersIn: 'Answers in',
      bookingAt: 'Booking written at',
      caller: 'Caller',
      agent: 'Agent',
      silence: '(silence)',
      interrupted: 'interrupted',
      translated: 'Translated from Italian.',
      original: 'Read the original',
      transcriptLabel: 'Transcript of the call',
      whole: 'Show the whole call',
    },
    blocks: {
      label: 'Work',
      alsoLabel: 'Also:',
      moreLabel: 'More:',
      items: [
        {
          id: 'clients',
          title: ['Client', 'work'],
          lead: 'Web apps and platforms built for clients.',
          cards: [
            { id: 'beat-store', title: 'Beat Store', text: 'A producer’s online store, built with a UI/UX designer from her Figma file.' },
            { id: 'bijoux', title: 'Bijoux', text: 'The arthouse listings of 190+ cinemas in 23 cities.' },
          ],
          also: [{ id: 'alex-bartok', name: 'Alex Bartok Music' }, { id: 'grammelot', name: 'Grammelot' }],
        },
        {
          id: 'products',
          title: ['My', 'products'],
          lead: 'Products I built and run on my own.',
          cards: [
            { id: 'filoconduttore', title: 'filoconduttore', text: 'My tutoring notes as a study site with 130+ lessons.' },
            { id: 'shannon', title: 'Shannon', text: 'A guided path for people who do not program to build with AI.' },
          ],
          also: [{ id: 'parlando', name: 'Parlando' }],
        },
        {
          id: 'ai',
          title: ['AI &', 'voice'],
          lead: 'Voice agents and agents that answer on a company’s own data.',
          cards: [
            { id: 'dance-voice-agent', title: 'Phone agent for a dance school', text: 'Recognises the caller, books, cancels and reschedules. Answers in 0.9 seconds.' },
            { id: 'company-brain', title: 'Company Brain', text: 'An agent that answers questions on a company’s real data. Hackathon, Top 10 of 80+.' },
          ],
          also: [{ id: 'shy-order', name: 'Shy Order' }, { id: 'collaudio', name: 'Collaudio' }, { id: 'zero-to-hubspot', name: 'Zero to HubSpot' }, { id: 'beat-agent', name: 'Beat Agent' }, { id: 'invoice-agent', name: 'Invoice Agent' }],
        },
      ],
    },
    agencies: { label: 'Training', title: 'One-to-one training on building with AI.', line: 'For professionals who do not program.', free: 'The first call is free.' },
    about: {
      title: 'About',
      lead: 'I am a full-stack developer with a background in audio engineering.',
      body: [
        'I studied Music and Acoustic Engineering at Politecnico di Milano, then worked on generative models and music analysis at Anecoica Studio in Berlin.',
        'Since 2026 I have built web apps and platforms for clients: an online store for a music producer, a musician’s website with a paid client area and a platform for arthouse cinema listings.',
        'I also build and run my own products, and I add AI features where they solve a problem: voice agents, agents that answer on company data and automations.',
        'I teach as well: more than 30 university students in computer science and electronics, and one-to-one training for professionals who want to build with AI.',
      ],
      facts: [
        { label: 'Languages', value: 'Italian, English, Spanish' },
        { label: 'Where', value: 'Remote, US hours' },
        { label: 'Degree', value: 'MSc, Politecnico di Milano' },
      ],
      cv: 'Download CV',
      photoAlt: 'Alberto Di Maria',
      certifications: 'Certifications',
      experience: 'Experience',
      education: 'Education',
    },
    contact: {
      title: ['Let’s work', 'together.'],
      lines: ['The first call is free.', 'I usually reply within a day.'],
      formIntro: 'Or write to me.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending…',
      success: 'Thanks, your message is on its way.',
      error: 'Something went wrong. Try again, or email me directly.',
      orEmail: 'or email me directly',
      errName: 'Your name?',
      errEmail: 'A valid email, please',
      errMessage: 'A line or two?',
    },
    footer: 'Remote, US hours',
    vat: 'VAT IT04882190277',
    privacy: 'Privacy',
    privacyNote: 'By sending the form you agree to the processing described in the privacy notice.',
  },

  it: {
    skip: 'Vai al contenuto',
    nav: { work: 'Lavori', agencies: 'Formazione', about: 'Chi sono', book: 'Prenota una call', menuOpen: 'Apri il menu', menuClose: 'Chiudi il menu', language: 'Cambia lingua' },
    hero: {
      h1: ['Costruisco app full-stack', 'con funzioni AI.'],
      d10sLine: ', il mio agente vocale, ti accompagna nel sito.',
      ask: 'Parla o scrivi a D10S',
      askLabel: 'Scrivi a D10S',
      talk: 'Parla con D10S',
      sphere: 'Apri D10S',
      d10sLineMobile: ['Parla o scrivi a ', ', il mio agente vocale.'],
      cats: ['Lavori per clienti', 'Prodotti miei', 'AI e voce'],
      cueTop: 'Scorri',
      cue: 'Guarda i lavori',
    },
    call: {
      quote: '«Il giovedì fra due settimane, non questo giovedì.»',
      line: 'Una chiamata di prova all’agente telefonico che ho costruito per una scuola di ballo.',
      play: 'Ascolta la chiamata',
      pause: 'Metti in pausa',
      speed: 'Velocità di ascolto',
      seek: 'Posizione nella chiamata',
      answersIn: 'Risponde in',
      bookingAt: 'Prenotazione scritta a',
      caller: 'Chi chiama',
      agent: 'Agente',
      silence: '(silenzio)',
      interrupted: 'interrotto',
      translated: '',
      original: '',
      transcriptLabel: 'Trascrizione della chiamata',
      whole: 'Mostra tutta la chiamata',
    },
    blocks: {
      label: 'Lavori',
      alsoLabel: 'Anche:',
      moreLabel: 'Altro:',
      items: [
        {
          id: 'clients',
          title: ['Lavori', 'per clienti'],
          lead: 'Web app e piattaforme costruite per clienti.',
          cards: [
            { id: 'beat-store', title: 'Beat Store', text: 'Lo store online di un producer, costruito con una UI/UX designer dal suo file Figma.' },
            { id: 'bijoux', title: 'Bijoux', text: 'La programmazione d’essai di oltre 190 sale in 23 città.' },
          ],
          also: [{ id: 'alex-bartok', name: 'Alex Bartok Music' }, { id: 'grammelot', name: 'Grammelot' }],
        },
        {
          id: 'products',
          title: ['Prodotti', 'miei'],
          lead: 'Prodotti che ho costruito e che gestisco da solo.',
          cards: [
            { id: 'filoconduttore', title: 'filoconduttore', text: 'I miei appunti di ripetizioni in un sito di studio con oltre 130 lezioni.' },
            { id: 'shannon', title: 'Shannon', text: 'Un percorso per chi non programma e vuole costruire con l’AI.' },
          ],
          also: [{ id: 'parlando', name: 'Parlando' }],
        },
        {
          id: 'ai',
          title: ['AI', 'e voce'],
          lead: 'Voice agent e agenti che rispondono sui dati di un’azienda.',
          cards: [
            { id: 'dance-voice-agent', title: 'Agente telefonico per una scuola di ballo', text: 'Riconosce chi chiama, prenota, cancella e sposta. Risponde in 0,9 secondi.' },
            { id: 'company-brain', title: 'Company Brain', text: 'Un agente che risponde sui dati veri di un’azienda. Hackathon, Top 10 su 80+.' },
          ],
          also: [{ id: 'shy-order', name: 'Shy Order' }, { id: 'collaudio', name: 'Collaudio' }, { id: 'zero-to-hubspot', name: 'Zero to HubSpot' }, { id: 'beat-agent', name: 'Beat Agent' }, { id: 'invoice-agent', name: 'Invoice Agent' }],
        },
      ],
    },
    agencies: { label: 'Formazione', title: 'Formazione uno a uno per costruire con l’AI.', line: 'Per professionisti che non programmano.', free: 'La prima call è gratuita.' },
    about: {
      title: 'Chi sono',
      lead: 'Sono uno sviluppatore full-stack con una formazione da ingegnere del suono.',
      body: [
        'Ho studiato Music and Acoustic Engineering al Politecnico di Milano, poi ho lavorato su modelli generativi e analisi musicale ad Anecoica Studio, a Berlino.',
        'Dal 2026 costruisco web app e piattaforme per clienti: lo store online di un producer, il sito di un musicista con un’area clienti a pagamento e una piattaforma per la programmazione delle sale d’essai.',
        'Costruisco e gestisco anche prodotti miei, e aggiungo funzioni AI dove risolvono un problema: voice agent, agenti che rispondono sui dati di un’azienda e automazioni.',
        'Insegno anche: più di 30 studenti universitari di informatica ed elettronica, e formazione uno a uno per professionisti che vogliono costruire con l’AI.',
      ],
      facts: [
        { label: 'Lingue', value: 'Italiano, inglese, spagnolo' },
        { label: 'Dove', value: 'Da remoto, orari USA' },
        { label: 'Laurea', value: 'MSc, Politecnico di Milano' },
      ],
      cv: 'Scarica il CV',
      photoAlt: 'Alberto Di Maria',
      certifications: 'Certificazioni',
      experience: 'Esperienze',
      education: 'Studi',
    },
    contact: {
      title: ['Lavoriamo', 'insieme.'],
      lines: ['La prima call è gratuita.', 'Di solito rispondo in giornata.'],
      formIntro: 'Oppure scrivimi.',
      name: 'Nome',
      email: 'Email',
      message: 'Messaggio',
      send: 'Invia messaggio',
      sending: 'Invio…',
      success: 'Grazie, il messaggio è partito.',
      error: 'Qualcosa è andato storto. Riprova, o scrivimi direttamente.',
      orEmail: 'oppure scrivimi direttamente',
      errName: 'Il tuo nome?',
      errEmail: 'Un’email valida, per favore',
      errMessage: 'Due righe?',
    },
    footer: 'Da remoto, orari USA',
    vat: 'P.IVA 04882190277',
    privacy: 'Privacy',
    privacyNote: 'Inviando il modulo accetti il trattamento descritto nell’informativa privacy.',
  },

  es: {
    skip: 'Ir al contenido',
    nav: { work: 'Trabajo', agencies: 'Formación', about: 'Sobre mí', book: 'Reserva una llamada', menuOpen: 'Abrir el menú', menuClose: 'Cerrar el menú', language: 'Cambiar idioma' },
    hero: {
      h1: ['Construyo apps full-stack', 'con funciones de IA.'],
      d10sLine: ', mi agente de voz, te enseña el sitio.',
      ask: 'Habla o escribe a D10S',
      askLabel: 'Escribe a D10S',
      talk: 'Habla con D10S',
      sphere: 'Abrir D10S',
      d10sLineMobile: ['Habla o escribe a ', ', mi agente de voz.'],
      cats: ['Trabajo para clientes', 'Productos propios', 'IA y voz'],
      cueTop: 'Desliza',
      cue: 'Mira el trabajo',
    },
    call: {
      quote: '«El jueves dentro de dos semanas, no este.»',
      line: 'Una llamada de prueba al agente telefónico que construí para una escuela de baile.',
      play: 'Escuchar la llamada',
      pause: 'Pausar la llamada',
      speed: 'Velocidad de reproducción',
      seek: 'Posición en la llamada',
      answersIn: 'Responde en',
      bookingAt: 'Reserva escrita en',
      caller: 'Quien llama',
      agent: 'Agente',
      silence: '(silencio)',
      interrupted: 'interrumpido',
      translated: 'Traducido del italiano.',
      original: 'Leer el original',
      transcriptLabel: 'Transcripción de la llamada',
      whole: 'Ver toda la llamada',
    },
    blocks: {
      label: 'Trabajo',
      alsoLabel: 'También:',
      moreLabel: 'Más:',
      items: [
        {
          id: 'clients',
          title: ['Trabajo', 'para clientes'],
          lead: 'Aplicaciones web y plataformas construidas para clientes.',
          cards: [
            { id: 'beat-store', title: 'Beat Store', text: 'La tienda online de un productor, construida con una diseñadora UI/UX desde su archivo Figma.' },
            { id: 'bijoux', title: 'Bijoux', text: 'La cartelera de autor de más de 190 salas en 23 ciudades.' },
          ],
          also: [{ id: 'alex-bartok', name: 'Alex Bartok Music' }, { id: 'grammelot', name: 'Grammelot' }],
        },
        {
          id: 'products',
          title: ['Productos', 'propios'],
          lead: 'Productos que construí y gestiono por mi cuenta.',
          cards: [
            { id: 'filoconduttore', title: 'filoconduttore', text: 'Mis apuntes de clases en un sitio de estudio con más de 130 lecciones.' },
            { id: 'shannon', title: 'Shannon', text: 'Un recorrido para quien no programa y quiere construir con IA.' },
          ],
          also: [{ id: 'parlando', name: 'Parlando' }],
        },
        {
          id: 'ai',
          title: ['IA', 'y voz'],
          lead: 'Agentes de voz y agentes que responden sobre los datos de una empresa.',
          cards: [
            { id: 'dance-voice-agent', title: 'Agente telefónico para una escuela de baile', text: 'Reconoce a quien llama, reserva, cancela y cambia. Responde en 0,9 segundos.' },
            { id: 'company-brain', title: 'Company Brain', text: 'Un agente que responde sobre los datos reales de una empresa. Hackathon, Top 10 de 80+.' },
          ],
          also: [{ id: 'shy-order', name: 'Shy Order' }, { id: 'collaudio', name: 'Collaudio' }, { id: 'zero-to-hubspot', name: 'Zero to HubSpot' }, { id: 'beat-agent', name: 'Beat Agent' }, { id: 'invoice-agent', name: 'Invoice Agent' }],
        },
      ],
    },
    agencies: { label: 'Formación', title: 'Formación uno a uno para construir con IA.', line: 'Para profesionales que no programan.', free: 'La primera llamada es gratis.' },
    about: {
      title: 'Sobre mí',
      lead: 'Soy desarrollador full-stack con formación en ingeniería de audio.',
      body: [
        'Estudié Music and Acoustic Engineering en el Politecnico di Milano y luego trabajé en modelos generativos y análisis musical en Anecoica Studio, en Berlín.',
        'Desde 2026 construyo aplicaciones web y plataformas para clientes: la tienda online de un productor, la web de un músico con un área de clientes de pago y una plataforma para la cartelera de las salas de autor.',
        'También construyo y gestiono productos propios, y añado funciones de IA donde resuelven un problema: agentes de voz, agentes que responden sobre los datos de una empresa y automatizaciones.',
        'También enseño: más de 30 estudiantes universitarios de informática y electrónica, y formación uno a uno para profesionales que quieren construir con IA.',
      ],
      facts: [
        { label: 'Idiomas', value: 'Italiano, inglés, español' },
        { label: 'Dónde', value: 'En remoto, horario de EE. UU.' },
        { label: 'Título', value: 'MSc, Politecnico di Milano' },
      ],
      cv: 'Descargar CV',
      photoAlt: 'Alberto Di Maria',
      certifications: 'Certificaciones',
      experience: 'Experiencia',
      education: 'Estudios',
    },
    contact: {
      title: ['Trabajemos', 'juntos.'],
      lines: ['La primera llamada es gratis.', 'Suelo responder en un día.'],
      formIntro: 'O escríbeme.',
      name: 'Nombre',
      email: 'Email',
      message: 'Mensaje',
      send: 'Enviar mensaje',
      sending: 'Enviando…',
      success: 'Gracias, tu mensaje está en camino.',
      error: 'Algo salió mal. Inténtalo de nuevo, o escríbeme directamente.',
      orEmail: 'o escríbeme directamente',
      errName: '¿Tu nombre?',
      errEmail: 'Un email válido, por favor',
      errMessage: '¿Dos líneas?',
    },
    footer: 'En remoto, horario de EE. UU.',
    vat: 'NIF-IVA IT04882190277',
    privacy: 'Privacidad',
    privacyNote: 'Al enviar el formulario aceptas el tratamiento descrito en el aviso de privacidad.',
  },
};

/** "More" line under the three blocks: research and side work, by project id. */
export const moreProjects: { id: string; name: Record<Lang, string> }[] = [
  { id: 'lyra', name: { en: 'Lyra', it: 'Lyra', es: 'Lyra' } },
  { id: 'thesis', name: { en: 'MSc thesis', it: 'Tesi magistrale', es: 'Tesis de máster' } },
  { id: 'beyond-space', name: { en: 'Beyond Space', it: 'Beyond Space', es: 'Beyond Space' } },
  { id: 'wdf-h9000', name: { en: 'Wave Digital Filters on the Eventide H9000', it: 'Wave Digital Filters su Eventide H9000', es: 'Wave Digital Filters en el Eventide H9000' } },
];

// D10S panel — static shell (zero JS) and the React island share these.
/** A suggestion in the D10S panel. `action: 'call'` plays the recorded call on
 *  the page itself; a chip without an action is sent to the agent as a question. */
export interface Chip {
  text: string;
  action?: 'call';
}
export const voiceUi: Record<Lang, { talk: string; type: string; chips: Chip[] }> = {
  en: { talk: 'talk', type: 'type', chips: [{ text: 'play me the real call', action: 'call' }, { text: 'show me a project for a client' }, { text: 'write the message to Alberto for me' }] },
  it: { talk: 'parla', type: 'scrivi', chips: [{ text: 'fammi sentire la chiamata vera', action: 'call' }, { text: 'mostrami un lavoro per un cliente' }, { text: 'scrivi tu il messaggio per Alberto' }] },
  es: { talk: 'habla', type: 'escribe', chips: [{ text: 'ponme la llamada real', action: 'call' }, { text: 'muéstrame un proyecto de cliente' }, { text: 'escribe tú el mensaje para Alberto' }] },
};

export const d10sShell: Record<Lang, { greeting: string; tryLabel: string; inputPh: string; mic: string; minimise: string; dock: string; sealTop: string; sealBottom: string; shortcuts: string }> = {
  en: { greeting: 'Hi, I’m D10S. Tell me what you need.', tryLabel: 'try asking', inputPh: 'type a message…', mic: 'Talk to D10S', minimise: 'Minimise D10S', dock: 'Ask D10S', sealTop: 'any questions?', sealBottom: 'ask the agent', shortcuts: 'Page shortcuts' },
  it: { greeting: 'Ciao, sono D10S. Dimmi di cosa hai bisogno.', tryLabel: 'prova a chiedere', inputPh: 'scrivi un messaggio…', mic: 'Parla con D10S', minimise: 'Riduci D10S', dock: 'Chiedi a D10S', sealTop: 'hai domande?', sealBottom: 'chiedi all’agente', shortcuts: 'Scorciatoie pagina' },
  es: { greeting: 'Hola, soy D10S. Dime qué necesitas.', tryLabel: 'prueba a preguntar', inputPh: 'escribe un mensaje…', mic: 'Habla con D10S', minimise: 'Reducir D10S', dock: 'Pregunta a D10S', sealTop: '¿alguna duda?', sealBottom: 'pregunta al agente', shortcuts: 'Atajos de página' },
};

export const certifications: Record<Lang, TimelineItem[]> = {
  en: [
    { title: 'Creative Machine Learning', meta: 'IRCAM / ACIDS · 2025', desc: 'ML for audio: neural networks, generative models and transformers. Score 96/100.' },
    { title: 'Audio Signal Processing for Music Applications', meta: 'Universitat Pompeu Fabra · 2025', desc: 'Analysis, transformation and synthesis of musical signals.' },
    { title: 'Generative Music AI Workshop', meta: 'Music Technology Group & Sound of AI · 2025', desc: 'Generative AI for music, with a team project. In person, 1 week.' },
  ],
  it: [
    { title: 'Creative Machine Learning', meta: 'IRCAM / ACIDS · 2025', desc: 'ML per l’audio: reti neurali, modelli generativi e transformer. Voto 96/100.' },
    { title: 'Audio Signal Processing for Music Applications', meta: 'Universitat Pompeu Fabra · 2025', desc: 'Analisi, trasformazione e sintesi di segnali musicali.' },
    { title: 'Generative Music AI Workshop', meta: 'Music Technology Group & Sound of AI · 2025', desc: 'AI generativa per la musica, con un progetto in team. In presenza, 1 settimana.' },
  ],
  es: [
    { title: 'Creative Machine Learning', meta: 'IRCAM / ACIDS · 2025', desc: 'ML para audio: redes neuronales, modelos generativos y transformers. Nota 96/100.' },
    { title: 'Audio Signal Processing for Music Applications', meta: 'Universitat Pompeu Fabra · 2025', desc: 'Análisis, transformación y síntesis de señales musicales.' },
    { title: 'Generative Music AI Workshop', meta: 'Music Technology Group & Sound of AI · 2025', desc: 'IA generativa para la música, con un proyecto en equipo. Presencial, 1 semana.' },
  ],
};

export const experience: Record<Lang, TimelineItem[]> = {
  en: [
    { title: 'Freelance AI Developer', meta: '2026 – Present · Remote', desc: 'AI systems for clients, end-to-end: LLM agents, backend APIs and full-stack products.' },
    { title: 'Audio Developer — Anecoica Studio', meta: 'Berlin · 2023 – 2024', desc: 'Generative audio models, music information retrieval and a full-stack prototype in React, Flask and Python.' },
    { title: 'Private Tutor — il-Cubo.it and filoconduttore.it', meta: '2021 – Present', desc: 'Tutored 30+ bachelor and master students in computer science and electronics.' },
    { title: 'STEM Instructor — Bricks4Kidz', meta: 'Milan · 2025 – 2026', desc: 'STEM for primary-school children: LEGO Technic and an introduction to programming.' },
  ],
  it: [
    { title: 'Sviluppatore AI freelance', meta: '2026 – Presente · Da remoto', desc: 'Sistemi AI per clienti, end-to-end: agenti LLM, API backend e prodotti full-stack.' },
    { title: 'Audio Developer — Anecoica Studio', meta: 'Berlino · 2023 – 2024', desc: 'Modelli audio generativi, music information retrieval e un prototipo full-stack con React, Flask e Python.' },
    { title: 'Docente privato — il-Cubo.it e filoconduttore.it', meta: '2021 – Presente', desc: 'Tutorato di 30+ studenti triennali e magistrali in informatica ed elettronica.' },
    { title: 'Istruttore STEM — Bricks4Kidz', meta: 'Milano · 2025 – 2026', desc: 'STEM per bambini della scuola primaria: LEGO Technic e introduzione alla programmazione.' },
  ],
  es: [
    { title: 'Desarrollador de IA freelance', meta: '2026 – Presente · En remoto', desc: 'Sistemas de IA para clientes, end-to-end: agentes LLM, APIs backend y productos full-stack.' },
    { title: 'Audio Developer — Anecoica Studio', meta: 'Berlín · 2023 – 2024', desc: 'Modelos de audio generativos, music information retrieval y un prototipo full-stack con React, Flask y Python.' },
    { title: 'Profesor particular — il-Cubo.it y filoconduttore.it', meta: '2021 – Presente', desc: 'Tutorías a 30+ estudiantes de grado y máster en informática y electrónica.' },
    { title: 'Instructor STEM — Bricks4Kidz', meta: 'Milán · 2025 – 2026', desc: 'STEM para niños de primaria: LEGO Technic e introducción a la programación.' },
  ],
};

export const education: Record<Lang, TimelineItem[]> = {
  en: [
    { title: 'MSc Music and Acoustic Engineering', meta: 'Politecnico di Milano · 2024', desc: 'Thesis: a system that goes from audio analysis to music generation.' },
    { title: 'BSc Electronic Engineering', meta: 'Università di Padova · 2020', desc: '' },
  ],
  it: [
    { title: 'Laurea magistrale in Music and Acoustic Engineering', meta: 'Politecnico di Milano · 2024', desc: 'Tesi: un sistema che va dall’analisi audio alla generazione musicale.' },
    { title: 'Laurea triennale in Ingegneria Elettronica', meta: 'Università di Padova · 2020', desc: '' },
  ],
  es: [
    { title: 'Máster en Music and Acoustic Engineering', meta: 'Politecnico di Milano · 2024', desc: 'Tesis: un sistema que va del análisis de audio a la generación musical.' },
    { title: 'Grado en Ingeniería Electrónica', meta: 'Università di Padova · 2020', desc: '' },
  ],
};
