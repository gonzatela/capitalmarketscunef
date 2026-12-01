// MODALS
function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}
document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', function(e) {
    if (e.target === this) closeModal(this.id);
  });
});

// MOBILE NAV
const nav = document.querySelector('nav');
const navToggle = document.querySelector('.nav-menu-toggle');
if (nav && navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú');
    });
  });
}

// Open a linked resource group when navigating to its fragment.
function revealCareerAnchor() {
  if (!document.querySelector('.career-page') || !window.location.hash) return;
  let id;
  try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  if (!target) return;
  if (target.matches('details')) target.open = true;
  let parent = target.parentElement;
  while (parent) {
    if (parent.matches('details')) parent.open = true;
    parent = parent.parentElement;
  }
}
window.addEventListener('hashchange', revealCareerAnchor);
revealCareerAnchor();

// MOBILE UPCOMING EVENTS
function updateMobileUpcomingEvents() {
  const cards = Array.from(document.querySelectorAll('[data-upcoming-event][data-event-date]'));
  if (!cards.length) return;

  const isMobile = window.matchMedia('(max-width: 640px)').matches;
  cards.forEach(card => {
    card.classList.remove('mobile-event-hidden');
    card.style.order = '';
  });
  if (!isMobile) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = cards
    .map(card => ({ card, date: new Date(`${card.dataset.eventDate}T00:00:00`) }))
    .filter(item => !Number.isNaN(item.date.getTime()) && item.date >= today)
    .sort((a, b) => a.date - b.date);

  const visibleCards = new Set(upcoming.slice(0, 2).map(item => item.card));
  cards.forEach(card => card.classList.toggle('mobile-event-hidden', !visibleCards.has(card)));
  upcoming.slice(0, 2).forEach((item, index) => {
    item.card.style.order = String(index + 1);
  });
}

updateMobileUpcomingEvents();
window.addEventListener('resize', updateMobileUpcomingEvents);

// EXPLORAR
const exploreItems = [
  {"type":"career-path","label":"Career Path · Módulo 01","title":"01 Encuentra prácticas y empleo","desc":"Fichas sectoriales de CUNEF en PDF y canales de reclutamiento por categoría: encuentra oportunidades, verifica requisitos y organiza tus candidaturas.","meta":"Capital Markets Career Path · Empieza aquí","href":"career-path-01-empleo.html","date":"2026-11-18","module":1,"keywords":"fichas sectores banca inversión servicios financieros consultoría auditoría inmobiliario seguros prácticas internacionales EURES Eurodesk EuroBrussels OCDE BCE Banco Mundial AIESEC IAESTE Eurodyssey Recruiting Erasmus GoinGlobal Business France English Jobs Foro de Empleo CUNEF InfoJobs Trabajando Talentoteca StudentJob iAgora Primer Empleo Tecnoempleo Wellfound ErasmusIntern GoAbroad InternshipFinder Iberprax Trackr Forged Finance LinkedIn Indeed Glassdoor Welcome to the Jungle CareerBuilder Bright Network TARGETjobs Gradcracker JobTeaser Handshake Prosple GradConnection SEEK JobsDB JobStreet American Economic Association AEA JOE Econ Job Market 12twenty Symplicity SEO London Social Mobility Foundation Out for Undergrad Out4Undergrad O4U ALPFA Forté Forte National Black MBA Association NBMBAA Proud Employers "},
  {"type":"career-path","label":"Career Path · Módulo 02","title":"02 Prepara tu candidatura","desc":"CV en español e inglés, plantillas editables, logros, carta de motivación, recomendación y LinkedIn actualizado.","meta":"Capital Markets Career Path","href":"career-path-02-candidatura.html","date":"2026-11-18","module":2},
  {"type":"career-path","label":"Career Path · Módulo 03","title":"03 Practica para entrevistas técnicas","desc":"Proceso de preparación y guías para banca de inversión, private equity y mercados. The Red Book: muestra oficial y acceso al editor.","meta":"Capital Markets Career Path","href":"career-path-03-entrevistas.html","date":"2026-11-18","module":3},
  {"type":"career-path","label":"Career Path · Módulo 04","title":"04 Prepara tu incorporación","desc":"Tras recibir una oferta, revisa condiciones y formaliza tus prácticas con CUNEF.","meta":"Capital Markets Career Path · Tras recibir una oferta","href":"career-path-04-incorporacion.html","date":"2026-11-18","module":4,"keywords":"oferta aceptación convenio anexo formalización prácticas incorporación CUNEF matrícula calendario seguros"},

  {type:'newsletter',label:'Newsletter',title:'El rebote de Wall Street, Inditex y cinco oportunidades · 1 diciembre 2026',desc:'Market Brief de la segunda quincena de noviembre, análisis financiero de Inditex y convocatorias en Madrid y Reino Unido. Incluye ambos informes en PDF.',meta:'1 diciembre 2026 · Mercados, empresas y carreras',href:'newsletter-2026-12-01.html',date:'2026-12-01'},
  {type:'newsletter',label:'Newsletter',title:'Market Brief, oportunidades UK e Inside the Markets · 16 noviembre 2026',desc:'Las claves del 1–15 de noviembre: IA, bonos y Europa. Diez oportunidades UK recientes y la crónica de Inside the Markets con Alexandra Azorí.',meta:'16 noviembre 2026 · Market Brief + Oportunidades + Vida del club',href:'newsletter-2026-11-16.html',date:'2026-11-16'},
  {type:'newsletter',label:'Newsletter',title:'Market Brief, oportunidades UK y recursos · 4 noviembre 2026',desc:'Las claves del 16–30 de octubre: IA, bancos centrales y deuda soberana. 10 aperturas recientes en UK y recursos gratuitos para preparar tus candidaturas.',meta:'4 noviembre 2026 · Market Brief + Oportunidades + Recursos',href:'newsletter-2026-11-04.html',date:'2026-11-04'},
  {
    type: 'newsletter',
    label: 'Newsletter',
    title: 'Market Brief y oportunidades UK · 18 octubre 2026',
    desc: 'Las claves de mercado del 1 al 15 de octubre y 10 oportunidades recientes en Reino Unido: summer internships, spring weeks y off-cycle. Incluye gráficos, resultados, agenda y enlaces de candidatura.',
    meta: '18 octubre 2026 · Market Brief + Oportunidades',
    href: 'newsletter-2026-10-18.html',
    date: '2026-10-18'
  },
  {
    type: 'newsletter',
    label: 'Newsletter',
    title: 'Market Brief y oportunidades · Octubre 2026',
    desc: 'Las claves de mercado del 16 al 30 de septiembre y 28 internships en Reino Unido y Estados Unidos. Incluye agenda, tablas de oportunidades y acceso a Trackr.',
    meta: '1 octubre 2026 · Market Brief + Oportunidades',
    href: 'newsletter-2026-10-01.html',
    date: '2026-10-01'
  },
  // ── PRÓXIMOS EVENTOS ──
  {
    type: 'evento',
    label: 'Próximo evento',
    title: 'Renta fija en el nuevo ciclo de tipos',
    desc: 'Charla sobre estrategias de bonos y posicionamiento de carteras en el actual entorno macroeconómico.',
    meta: '15 May · Aula Magna',
    href: 'index.html#eventos',
    date: '2026-05-15'
  },
  {
    type: 'evento',
    label: 'Próximo evento',
    title: 'Construcción de un LBO model en Excel',
    desc: 'Workshop práctico para construir un modelo LBO completo usando datos de Capital IQ.',
    meta: '22 May · Sala 2.01',
    href: 'index.html#eventos',
    date: '2026-05-22'
  },
  // Eventos pasados e entrevistas documentados.
  {
    type: 'evento', label: 'Evento pasado',
    title: 'Inside the Markets: de una noticia a una decisión',
    desc: 'Alexandra Azorí (BBVA): Brexit, Telefónica, equity swaps, coberturas y decisiones bajo incertidumbre.',
    meta: '13/10/2026 · 13:30 · Aula B1.6 · Alexandra Azorí · BBVA',
    href: 'inside-the-markets.html', date: '2026-10-13'
  },
  {
    type: 'evento',
    label: 'Evento pasado',
    title: 'Introducción a la Bloomberg Terminal',
    desc: 'Primer contacto práctico con Bloomberg: creación de cuentas, análisis de mercados y visita institucional en CUNEF Universidad.',
    meta: '23/09/2026 · CUNEF Universidad',
    href: 'introduccion-bloomberg.html',
    date: '2026-09-23'
  },
{
  "type": "evento",
  "label": "Evento pasado",
  "title": "Fondos de value investing con Magallanes",
  "desc": "Encuentro del club dedicado a los fondos de value investing con Magallanes.",
  "meta": "30/04/2026 · Magallanes",
  "href": "fondos-value-investing-magallanes.html",
  "date": "2026-04-30"
},
  {
    type: 'evento',
    label: 'Evento pasado',
    title: 'CUNEF Finance Superday',
    desc: 'Paneles de investment banking, asset management y alternativos con profesionales de firmas globales.',
    meta: 'Abril 2026',
    href: 'finance-superday.html',
    date: '2026-04-15'
  },
{
  "type": "evento",
  "label": "Evento pasado",
  "title": "Claves para el acceso a la Banca de Inversión",
  "desc": "Mesa redonda sobre banca de inversión y M&A con Pablo Alonso Comba, Alejandro Ortiz Cabrero y Guillermo García Paramés. Consejos para preparar entrevistas, planificar candidaturas y valorar el encaje profesional.",
  "meta": "29/10/2025 · CUNEF Alumni · Citi · J.P. Morgan · Jefferies",
  "href": "claves-banca-inversion.html",
  "date": "2025-10-29"
},
{
  "type": "evento",
  "label": "Evento pasado",
  "title": "Insight to Investment Banking",
  "desc": "Sesión de M&A con Luis Armada y Carles Masias Ramírez, de Deutsche Bank, sobre transacciones corporativas, valoración y el papel del asesor financiero.",
  "meta": "10/02/2026 · Deutsche Bank · M&A",
  "href": "insight-investment-banking.html",
  "date": "2026-02-10"
},
{
  "type": "evento",
  "label": "Evento pasado",
  "title": "Insight to Wealth Management",
  "desc": "Sesión con Pablo Carrasco y Jaime Hernández Tellada, de UBS, sobre banca privada, gestión patrimonial y oportunidades profesionales.",
  "meta": "20/03/2026 · UBS · Wealth Management",
  "href": "insight-wealth-management.html",
  "date": "2026-03-20"
},
{
  "type": "entrevista",
  "label": "Entrevista",
  "title": "Entrevista Women In Banking",
  "desc": "Ana, Directora en SG CIB, y Paula Esteban conversan sobre mentoring, desarrollo profesional y su experiencia en el programa Women In Banking.",
  "meta": "Women In Banking · Ana y Paula Esteban",
  "href": "entrevista-women-in-banking.html",
  "date": null
},
  // ── RECURSOS TÉCNICOS GRATUITOS ──
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'Wall Street Prep',
    desc: 'Tutoriales gratuitos sobre financial modeling, valuation y Excel usados en banca de inversión.',
    meta: 'Modeling & Valuation',
    href: 'https://www.wallstreetprep.com/free-resources/',
    date: '2024-01-01'
  },
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'CFI Free Guides',
    desc: 'Guías prácticas y plantillas sobre contabilidad, finanzas corporativas y análisis financiero.',
    meta: 'Finanzas corporativas',
    href: 'https://corporatefinanceinstitute.com/resources/',
    date: '2024-01-02'
  },
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'Damodaran Online',
    desc: 'Datasets, plantillas y materiales de valoración de Stern NYU.',
    meta: 'Valoración',
    href: 'https://aswathdamodaran.blogspot.com/',
    date: '2024-01-03'
  },
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'Mergers & Inquisitions',
    desc: 'Guías detalladas sobre procesos de selección en banca de inversión, private equity y hedge funds.',
    meta: 'Carreras & Procesos',
    href: 'https://mergersandinquisitions.com/articles/',
    date: '2024-01-04'
  },
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'Breaking Into Wall Street',
    desc: 'Recursos gratuitos de modeling, LBO y análisis. Casos prácticos y plantillas de Excel.',
    meta: 'Banca de Inversión',
    href: 'https://breakingintowallstreet.com/resources/',
    date: '2024-01-05'
  },
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'Street of Walls',
    desc: 'Cursos gratuitos de finance training: entrevistas de investment banking, valuation, modeling, private equity, hedge funds, quant y consulting.',
    meta: 'Finance Training',
    href: 'https://www.streetofwalls.com/finance-training-courses/',
    date: '2024-01-06'
  },
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'Investopedia',
    desc: 'Diccionario financiero y guías sobre instrumentos, estrategias y conceptos del mercado.',
    meta: 'Referencia',
    href: 'https://www.investopedia.com/financial-term-dictionary-4769738',
    date: '2024-01-07'
  },
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'PitchBook News',
    desc: 'Tendencias en private equity, venture capital y M&A con datos y análisis del sector.',
    meta: 'VC & Private Equity',
    href: 'https://pitchbook.com/news/articles',
    date: '2024-01-08'
  },
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'Coursera — Finance',
    desc: 'Cursos gratuitos de universidades como Wharton, Columbia e IESE sobre finanzas y mercados.',
    meta: 'Online Learning',
    href: 'https://www.coursera.org/courses?query=financial%20modeling',
    date: '2024-01-09'
  },
  {
    type: 'recurso',
    label: 'Recurso',
    title: 'CFA Institute Research',
    desc: 'Papers, informes y materiales de estudio del CFA Institute. Referencia para el sector.',
    meta: 'Research & CFA',
    href: 'https://www.cfainstitute.org/en/research',
    date: '2024-01-10'
  },
  // ── BASES DE DATOS PROFESIONALES ──
  {
    type: 'base-datos',
    label: 'Base de datos',
    title: 'Bloomberg Terminal',
    desc: 'La plataforma de referencia global en datos financieros, análisis de mercados, fixed income, renta variable, derivados y economía macro.',
    meta: 'Acceso vía Biblioteca CUNEF',
    href: 'https://encuentra.cunef.edu/discovery/fulldisplay?context=L&vid=34CUNEF_INST:VU1&search_scope=MyInstitution&tab=LibraryCatalog&docid=alma991000191979708131',
    date: '2023-01-01'
  },
  {
    type: 'base-datos',
    label: 'Base de datos',
    title: 'Capital IQ',
    desc: 'Plataforma de S&P Global con datos de empresas, transacciones de M&A, financiación y análisis de crédito. Muy usada en private equity y banca de inversión.',
    meta: 'Acceso vía Biblioteca CUNEF',
    href: 'https://encuentra.cunef.edu/permalink/34CUNEF_INST/tmg4lg/alma991000208929708131',
    date: '2023-01-02'
  },
  {
    type: 'base-datos',
    label: 'Base de datos',
    title: 'Wharton Research Data Services (WRDS)',
    desc: 'Plataforma de investigación financiera de Wharton con datasets profesionales para mercados, compañías y research académico.',
    meta: 'Acceso vía Biblioteca CUNEF',
    href: 'https://encuentra.cunef.edu/discovery/fulldisplay?context=L&vid=34CUNEF_INST:VU1&search_scope=MyInstitution&tab=LibraryCatalog&docid=alma991000544209308131',
    date: '2023-01-03'
  },
  {
    type: 'base-datos',
    label: 'Base de datos',
    title: 'LSEG (Refinitiv)',
    desc: 'London Stock Exchange Group ofrece datos de mercados globales, análisis de derivados y herramientas de trading profesional.',
    meta: 'Acceso vía Biblioteca CUNEF',
    href: 'https://encuentra.cunef.edu/permalink/34CUNEF_INST/tmg4lg/alma991000542709608131',
    date: '2023-01-04'
  },
  {
    type: 'base-datos',
    label: 'Base de datos',
    title: 'LSEG IBES Guidance',
    desc: 'Base de datos de estimaciones de analistas y guidance de empresas. Fundamental para análisis de renta variable y modelos de valoración.',
    meta: 'Acceso vía Biblioteca CUNEF',
    href: 'https://encuentra.cunef.edu/permalink/34CUNEF_INST/tmg4lg/alma991000558773908131',
    date: '2023-01-05'
  },
  {
    type: 'base-datos',
    label: 'Base de datos',
    title: 'SABI',
    desc: 'Información financiera de empresas españolas y portuguesas. Cuentas anuales, balances y datos sectoriales de más de 2,5 millones de compañías.',
    meta: 'Acceso vía CUNEF SSO',
    href: 'https://login.cunef.idm.oclc.org/login?url=https://sabi.informa.es/ip',
    date: '2023-01-06'
  },
];
const requestedExploreType = new URLSearchParams(window.location.search).get('tipo');
let activeExploreFilter = document.querySelector(`.filter-chip[data-filter="${CSS.escape(requestedExploreType || 'todos')}"]`) ? (requestedExploreType || 'todos') : 'todos';
let activeExploreSector = 'todos';

const exploreSectorLabels = {
  'todos': 'Todos',
  'investment-banking': 'Investment Banking',
  'asset-management': 'Asset Management',
  'private-equity': 'Private Equity',
  'trading': 'Trading',
  'macro-research': 'Macro & Research'
};

function getExploreSector(item) {
  if (item.type === 'career-path') return { key: 'transversal', label: 'Preparación profesional · Varios sectores' };
  if (item.type === 'newsletter') {
    return { key: 'macro-research', label: exploreSectorLabels['macro-research'] };
  }
  const title = item.title.toLowerCase();
  const meta = item.meta.toLowerCase();
  if (title.includes('private equity') || title.includes('pitchbook') || title.includes('lbo') || meta.includes('private equity')) {
    return { key: 'private-equity', label: exploreSectorLabels['private-equity'] };
  }
  if (title.includes('bloomberg') || title.includes('trading') || title.includes('lseg') || title.includes('investopedia') || meta.includes('trading')) {
    return { key: 'trading', label: exploreSectorLabels.trading };
  }
  if (title.includes('macro') || title.includes('cfa') || title.includes('ibes') || title.includes('damodaran') || title.includes('wrds') || title.includes('wharton') || meta.includes('research')) {
    return { key: 'macro-research', label: exploreSectorLabels['macro-research'] };
  }
  if (title.includes('renta fija') || title.includes('wealth management') || title.includes('magallanes') || title.includes('coursera') || meta.includes('asset')) {
    return { key: 'asset-management', label: exploreSectorLabels['asset-management'] };
  }
  return { key: 'investment-banking', label: exploreSectorLabels['investment-banking'] };
}

function renderExplore() {
  const grid = document.getElementById('explorarGrid');
  const search = document.getElementById('explorarSearch');
  const count = document.getElementById('explorarCount');
  const empty = document.getElementById('explorarEmpty');
  const sortSelect = document.getElementById('explorarSort');
  if (!grid || !search || !count || !empty) return;

  const query = search.value.trim().toLowerCase();
  const sortBy = sortSelect ? sortSelect.value : 'recent';

  let results = exploreItems.filter(item => {
    const sector = getExploreSector(item);
    const matchesFilter = activeExploreFilter === 'todos' || item.type === activeExploreFilter || (activeExploreFilter === 'recurso' && item.type === 'career-path');
    const matchesSector = activeExploreSector === 'todos' || sector.key === activeExploreSector || item.type === 'career-path';
    const text = `${item.label} ${item.title} ${item.desc} ${item.meta} ${sector.label} ${item.keywords || ''}`.toLowerCase();
    return matchesFilter && matchesSector && (!query || text.includes(query));
  });

  // Apply Sorting
  results.sort((a, b) => {
    if (a.type === 'career-path' && b.type === 'career-path') return a.module - b.module;
    if ((sortBy === 'recent' || sortBy === 'oldest') && (!a.date || !b.date)) return Number(!a.date) - Number(!b.date);
    if (sortBy === 'recent') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'az') return a.title.localeCompare(b.title);
    if (sortBy === 'za') return b.title.localeCompare(a.title);
    return 0;
  });

  const careerIntro = document.getElementById('careerExploreIntro');
  if (careerIntro) careerIntro.hidden = activeExploreFilter !== 'career-path';

  grid.innerHTML = results.map(item => {
    if (item.label === 'Próximo evento') {
      return '<article class="explorar-card event-pending" data-type="evento"><div aria-hidden="true"><div class="explorar-type">Próximo evento</div><h3 class="explorar-title">Nuevo encuentro del club</h3><p class="explorar-desc">Estamos preparando la próxima agenda de actividades y encuentros.</p></div><span class="event-pending-label">Próximamente · Por confirmar</span></article>';
    }
    const sector = getExploreSector(item);
    const canOpenModal = item.modal && document.getElementById(item.modal);
    const action = canOpenModal
      ? `<button class="explorar-link" type="button" onclick="openModal('${item.modal}')" style="border:0;background:transparent;padding:0;cursor:pointer;font-family:'Inter',sans-serif;">Ver detalle</button>`
      : `<a class="explorar-link" href="${item.href}" ${item.href.startsWith('http') ? 'target="_blank"' : ''}>Abrir →</a>`;
    return `<article class="explorar-card" data-type="${item.type}">
      <div class="explorar-type">${item.label}</div>
      <h3 class="explorar-title">${item.title}</h3>
      <p class="explorar-desc">${item.desc}</p>
      <div class="explorar-meta">
        <span>${item.meta} · ${sector.label}</span>
        ${action}
      </div>
    </article>`;
  }).join('');

  count.textContent = results.length === 1 ? "1 contenido encontrado" : `${results.length} contenidos encontrados`;
  empty.style.display = results.length ? 'none' : 'block';

  // Re-attach fade-in observer to newly rendered cards
  grid.querySelectorAll('.explorar-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

function toggleFilterGroup(type) {
  const group = type === 'type' ? 'filterGroupType' : 'filterGroupSector';
  const el = document.getElementById(group);
  const btn = el.previousElementSibling; // The mobile label button
  if (el) el.classList.toggle('active');
  if (btn) btn.classList.toggle('active');
}

// SCROLL FADE IN (must be before renderExplore so cards can use it)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });

document.querySelectorAll('.filter-chip[data-filter]').forEach(chip => {
  chip.addEventListener('click', () => {
    activeExploreFilter = chip.dataset.filter;
    document.querySelectorAll('.filter-chip[data-filter]').forEach(c => { c.classList.remove('active'); c.setAttribute('aria-pressed', 'false'); });
    chip.classList.add('active');
    chip.setAttribute('aria-pressed', 'true');
    renderExplore();
  });
});
document.querySelectorAll('.filter-chip[data-sector]').forEach(chip => {
  chip.addEventListener('click', () => {
    activeExploreSector = chip.dataset.sector;
    document.querySelectorAll('.filter-chip[data-sector]').forEach(c => { c.classList.remove('active'); c.setAttribute('aria-pressed', 'false'); });
    chip.classList.add('active');
    chip.setAttribute('aria-pressed', 'true');
    renderExplore();
  });
});
document.querySelectorAll('.filter-chip[data-filter]').forEach(chip => {
  const active = chip.dataset.filter === activeExploreFilter;
  chip.classList.toggle('active', active);
  chip.setAttribute('aria-pressed', String(active));
});
document.querySelectorAll('.filter-chip[data-sector]').forEach(chip => chip.setAttribute('aria-pressed', String(chip.classList.contains('active'))));
const exploreSearch = document.getElementById('explorarSearch');
if (exploreSearch) exploreSearch.addEventListener('input', renderExplore);
const exploreSort = document.getElementById('explorarSort');
if (exploreSort) exploreSort.addEventListener('change', renderExplore);
renderExplore();

// Observe static cards on index.html
document.querySelectorAll('.market-widget-card, .db-card, .recurso-card, .evento-card, .testimonial-card, .team-card, .join-panel').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Event photo viewer: one gallery per event page.
const eventPhotos = Array.from(document.querySelectorAll('.event-photo img, .event-gallery img'));
if (eventPhotos.length) {
  const viewer = document.createElement('dialog');
  viewer.className = 'photo-viewer';
  viewer.setAttribute('aria-label', 'Galería de fotos del evento');
  viewer.innerHTML = `
    <button type="button" class="photo-viewer-close" aria-label="Cerrar visor" autofocus>×</button>
    <button type="button" class="photo-viewer-prev" aria-label="Foto anterior">‹</button>
    <figure><img alt=""><figcaption aria-live="polite"></figcaption></figure>
    <button type="button" class="photo-viewer-next" aria-label="Foto siguiente">›</button>`;
  document.body.appendChild(viewer);
  const largePhoto = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  let photoIndex = 0;
  let opener;
  let previousOverflow;
  const showPhoto = (index) => {
    photoIndex = (index + eventPhotos.length) % eventPhotos.length;
    const photo = eventPhotos[photoIndex];
    largePhoto.src = photo.currentSrc || photo.src;
    largePhoto.alt = photo.alt;
    const description = photo.closest('figure')?.querySelector('figcaption')?.textContent || photo.alt;
    caption.textContent = `${photoIndex + 1} / ${eventPhotos.length} · ${description}`;
  };
  eventPhotos.forEach((photo, index) => {
    let trigger = photo.closest('a');
    if (!trigger) {
      trigger = document.createElement('button');
      trigger.type = 'button';
      photo.before(trigger);
      trigger.appendChild(photo);
    } else {
      trigger.removeAttribute('target');
      trigger.setAttribute('role', 'button');
      trigger.addEventListener('keydown', (event) => {
        if (event.key === ' ') { event.preventDefault(); trigger.click(); }
      });
    }
    trigger.classList.add('photo-viewer-trigger');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', `Ampliar foto ${index + 1}: ${photo.alt}`);
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      opener = trigger;
      showPhoto(index);
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      viewer.showModal();
    });
  });
  viewer.querySelector('.photo-viewer-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.photo-viewer-prev').addEventListener('click', () => showPhoto(photoIndex - 1));
  viewer.querySelector('.photo-viewer-next').addEventListener('click', () => showPhoto(photoIndex + 1));
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(photoIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    opener?.focus();
  });
  let touchStart;
  largePhoto.addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }, { passive: true });
  largePhoto.addEventListener('touchend', (event) => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showPhoto(photoIndex + (dx < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });
  largePhoto.addEventListener('touchcancel', () => { touchStart = null; });
}

// COOKIE CONSENT
document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem('cookieChoice')) {
    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.innerHTML = `
      <div class="cookie-text">
        Utilizamos cookies para mejorar tu experiencia en nuestra web. Puedes aceptar todas las cookies, solo las necesarias, o denegarlas. Lee más en nuestra <a href="https://www.cunef.edu/politica-de-cookies/" target="_blank" rel="noopener" style="color: var(--orange); text-decoration: underline; font-weight: 500;">política de cookies</a>.
      </div>
      <div class="cookie-actions">
        <button class="cookie-btn cookie-btn-primary" id="acceptAllCookies">Aceptar todas</button>
        <button class="cookie-btn cookie-btn-secondary" id="acceptNecessaryCookies">Solo necesarias</button>
        <button class="cookie-btn cookie-btn-ghost" id="denyCookies">Denegar</button>
      </div>
    `;
    document.body.appendChild(banner);
    
    // Fade in banner after a slight delay
    setTimeout(() => {
      banner.classList.add('show');
    }, 500);

    const closeBanner = (choice) => {
      localStorage.setItem('cookieChoice', choice);
      banner.classList.remove('show');
      setTimeout(() => banner.remove(), 400); // Wait for transition
    };

    document.getElementById('acceptAllCookies').addEventListener('click', () => closeBanner('all'));
    document.getElementById('acceptNecessaryCookies').addEventListener('click', () => closeBanner('necessary'));
    document.getElementById('denyCookies').addEventListener('click', () => closeBanner('denied'));
  }
});

// STATS COUNTER ANIMATION
document.addEventListener("DOMContentLoaded", () => {
  const statElements = document.querySelectorAll('.hero-stat-num');
  
  if (statElements.length > 0) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          
          if (!el.hasAttribute('data-original-text')) {
            el.setAttribute('data-original-text', el.innerText.trim());
          }
          
          const text = el.getAttribute('data-original-text');
          const isPlus = text.includes('+');
          const target = parseInt(text.replace(/\D/g, ''), 10);
          
          if (!isNaN(target)) {
            el.innerText = isPlus ? '+0' : '0';
            
            const duration = 2000; // ms
            const start = performance.now();
            
            const animate = (timestamp) => {
              const progress = Math.min((timestamp - start) / duration, 1);
              const easeOutProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
              const current = Math.ceil(easeOutProgress * target);
              
              el.innerText = (isPlus ? '+' : '') + current;
              
              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                el.innerText = text;
              }
            };
            
            requestAnimationFrame(animate);
          }
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.1 });
    
    statElements.forEach(el => {
      statsObserver.observe(el);
    });
  }
});
