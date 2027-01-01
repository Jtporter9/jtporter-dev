// Homepage behaviour: draggable portrait, active nav, EN/ES toggle, Room Matrix demo.
/* ---------- portrait: drag to snap onto the grid ---------- */
const S = 32;
const pf = document.getElementById('portrait');
let px = 0, py = 0, pd = null;
const hint = document.getElementById('drag-hint');
const setP = (x, y) => { px = x; py = y; pf.style.transform = `translate(${x}px, ${y}px)`; };
function snap() {
  const r = pf.getBoundingClientRect();
  let x = px + (Math.round(r.left / S) * S - r.left), y = py + (Math.round(r.top / S) * S - r.top);
  // keep it on screen
  const nl = r.left + (x - px), nt = r.top + (y - py);
  if (nl < 0) x += Math.ceil(-nl / S) * S; if (nl + r.width > innerWidth) x -= Math.ceil((nl + r.width - innerWidth) / S) * S;
  if (nt < 0) y += Math.ceil(-nt / S) * S; if (nt + r.height > innerHeight) y -= Math.ceil((nt + r.height - innerHeight) / S) * S;
  setP(x, y);
}
const foot = () => { const r = pf.getBoundingClientRect(); window.__foot = r; window.__redraw?.(); };
pf.addEventListener('pointerdown', e => {
  if (e.button !== 0) return;
  e.preventDefault(); pf.setPointerCapture(e.pointerId);
  pd = { sx: e.clientX, sy: e.clientY, ox: px, oy: py }; pf.classList.add('dragging');
});
pf.addEventListener('pointermove', e => { if (!pd) return; setP(pd.ox + e.clientX - pd.sx, pd.oy + e.clientY - pd.sy); foot(); });
const end = () => {
  if (!pd) return; const moved = px !== pd.ox || py !== pd.oy; pd = null;
  pf.classList.remove('dragging'); window.__foot = null;
  if (moved) { pf.style.transition = 'transform 0.18s ease'; snap(); hint.classList.add('gone'); }
  window.__redraw?.();
};
pf.addEventListener('pointerup', end); pf.addEventListener('pointercancel', end);
pf.addEventListener('dblclick', () => setP(0, 0));
pf.addEventListener('keydown', e => {
  const d = { ArrowLeft: [-S, 0], ArrowRight: [S, 0], ArrowUp: [0, -S], ArrowDown: [0, S] }[e.key];
  if (e.key === 'Escape') { setP(0, 0); return; }
  if (!d) return; e.preventDefault();
  // measure without the slide, so quick presses can't push the photo off screen
  pf.style.transition = 'none'; const r = pf.getBoundingClientRect(); pf.style.transition = '';
  if (r.left + d[0] < 0 || r.right + d[0] > document.documentElement.clientWidth || r.top + d[1] < 0 || r.bottom + d[1] > innerHeight) return;
  setP(px + d[0], py + d[1]); hint.classList.add('gone');
});
addEventListener('resize', () => setP(0, 0));

/* ---------- active nav ---------- */
const links = [...document.querySelectorAll('.nav a, .jump a')], jump = document.querySelector('.jump-in'), ind = jump.querySelector('.ind');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
// Phone menu: the underline and the row glide to the current section together, and can change direction mid-way.
const glide = { x: 0, w: 0, s: 0, tx: 0, tw: 0, ts: 0, raf: 0, last: 0, held: false, set: false };
function glideTo(a, snap) {
  if (!a || !jump.clientWidth) return;
  const w = a.offsetWidth, max = jump.scrollWidth - jump.clientWidth;
  glide.tx = a.offsetLeft; glide.tw = w; glide.ts = Math.max(0, Math.min(max, a.offsetLeft - (jump.clientWidth - w) / 2)); glide.held = false;
  if (snap || !glide.set || calm.matches) { glide.x = glide.tx; glide.w = glide.tw; glide.s = glide.ts; glide.set = true; paintGlide(); return; }
  if (!glide.raf) { glide.s = jump.scrollLeft; glide.last = 0; glide.raf = requestAnimationFrame(stepGlide); }
}
function paintGlide() { ind.style.transform = `translateX(${glide.x}px) scaleX(${glide.w / 100})`; if (!glide.held) jump.scrollLeft = glide.s; }
function stepGlide(now) {
  const dt = glide.last ? Math.min(now - glide.last, 40) : 16; glide.last = now;
  const k = 1 - Math.exp(-dt / 95), ks = 1 - Math.exp(-dt / 130);
  glide.x += (glide.tx - glide.x) * k; glide.w += (glide.tw - glide.w) * k; glide.s += (glide.ts - glide.s) * ks;
  const done = Math.abs(glide.tx - glide.x) < 0.3 && Math.abs(glide.tw - glide.w) < 0.3 && (glide.held || Math.abs(glide.ts - glide.s) < 0.5);
  if (done) { glide.x = glide.tx; glide.w = glide.tw; glide.s = glide.ts; }
  paintGlide(); glide.raf = done ? 0 : requestAnimationFrame(stepGlide);
}
jump.addEventListener('pointerdown', () => { glide.held = true; }); // a finger on the menu wins
let current = 'top', lock = '', lockT = 0;
function setActive(id, snap) {
  current = id;
  links.forEach(a => {
    const on = a.getAttribute('href') === '#' + id; a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    if (on && a.parentElement === jump) glideTo(a, snap);
  });
}
// After a tap the menu goes straight to that item and does not flicker through the sections it passes.
let seen = 'top';
const unlock = () => { if (!lock) return; lock = ''; clearTimeout(lockT); if (seen !== current) setActive(seen); };
links.forEach(a => a.addEventListener('click', () => {
  const h = a.getAttribute('href'); if (h[0] !== '#') return;
  setActive(h.slice(1)); lock = current; clearTimeout(lockT); lockT = setTimeout(unlock, 1600);
}));
['wheel', 'touchmove'].forEach(t => addEventListener(t, unlock, { passive: true }));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  seen = e.target.id;
  if (lock) { if (seen === lock) unlock(); return; }
  if (seen !== current) setActive(seen);
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => io.observe(s));
const settle = () => setActive(current, true);
settle(); addEventListener('resize', settle); document.fonts?.ready.then(settle);

/* ---------- design dial: recolors the site, and the color goes along to Detent ---------- */
(() => {
  const dial = document.getElementById('dial'), root = document.documentElement; if (!dial) return;
  const face = dial.querySelector('.dial-face'), knob = dial.querySelector('.knob'), radios = [...dial.querySelectorAll('input')], out = [...document.querySelectorAll('[data-detent], [data-hub]')].map(a => [a, a.href]);
  const deg = r => +r.dataset.deg, turn = d => knob.style.setProperty('--turn', `${d}deg`), near = d => radios.reduce((a, b) => Math.abs(deg(b) - d) < Math.abs(deg(a) - d) ? b : a);
  const links = v => out.forEach(([a, h]) => { a.href = v ? `${h}?palette=${v}` : h; });
  const pick = r => {
    r.checked = true; if (r.value) root.dataset.palette = r.value; else delete root.dataset.palette;
    try { sessionStorage.setItem('palette', r.value); } catch (e) {}
    links(r.value); window.__recolor?.(); const b = face.getBoundingClientRect(); window.__wave?.(b.left + b.width / 2, b.top + b.height / 2);
  };
  const start = radios.find(r => r.value === (root.dataset.palette || '')) || radios[0]; start.checked = true; turn(deg(start)); links(start.value);
  radios.forEach(r => r.addEventListener('change', () => { pick(r); turn(deg(r)); }));
  const angle = e => { const b = face.getBoundingClientRect(); return Math.atan2(e.clientX - b.left - b.width / 2, b.top + b.height / 2 - e.clientY) * 180 / Math.PI; };
  let held = false, base = 0, by = 0, last = 0, moved = false;
  knob.addEventListener('pointerdown', e => { if (e.button) return; knob.setPointerCapture(e.pointerId); held = true; moved = false; by = 0; last = angle(e); base = deg(radios.find(r => r.checked)); dial.dataset.held = ''; });
  knob.addEventListener('pointermove', e => {
    if (!held) return; const a = angle(e); let s = a - last; if (s > 180) s -= 360; if (s < -180) s += 360; last = a; by += s; if (Math.abs(by) > 4) moved = true;
    const free = Math.max(-132, Math.min(132, base + by)), r = near(free), off = free - deg(r);
    turn(deg(r) + Math.sign(off) * Math.pow(Math.min(Math.abs(off), 30) / 30, 1.8) * 30); if (!r.checked) pick(r); // pulled toward the nearest stop
  });
  const drop = () => { if (!held) return; held = false; delete dial.dataset.held; let r = radios.find(x => x.checked); if (!moved) { r = radios[(radios.indexOf(r) + 1) % radios.length]; pick(r); } turn(deg(r)); };
  knob.addEventListener('pointerup', drop); knob.addEventListener('pointercancel', () => { moved = true; drop(); });
})();

/* ---------- i18n ---------- */
const ES = {
  hero_h: 'Interfaces rápidas.<br> Agentes de IA que entregan.',
  hero_p: 'Ingeniero full-stack sénior, con más peso en frontend. Arrastra una estancia: es una versión pequeña del tablero que reconstruí para empresas de resorts como Vidanta y Hyatt, donde la carga bajó de 30–90 segundos a 1–10.',
  hs1v: '10 años', hs1: 'creando productos con React y TypeScript', hs2: 'pull requests fusionados por mi equipo de agentes', hs3: 'ingenieros en el equipo que dirigí',
  nav_top: 'Prueba el tablero', nav_top_s: 'Tablero', email_me: 'Escríbeme', now_page: 'Ahora', at: 'en',
  board_name: 'Tablero de habitaciones con estancias de ejemplo', board_help: 'Enfoca una estancia y usa las flechas del teclado para moverla a otra noche o habitación.',
  t_ppl: 'Fundador e ingeniero de IA', t_tsw: 'Ingeniero de Software Sénior', t_rd: 'Líder del equipo de ingeniería', t_pfg: 'Ingeniero de Software', t_rmn: 'Ingeniero de Software', t_lm: 'Ingeniero full-stack',
  role: 'Ingeniero Sénior de Software e IA',
  nav_design: 'Diseño', to_design: 'Mis sistemas de diseño', pal_amber: 'Ámbar',
  ds_meta: 'Sistemas de diseño, de 2019 a hoy', ds_title: 'Diseño las piezas y luego construyo con ellas',
  ds_lede: 'Ayudé a crear la librería de diseño que usa toda una empresa Fortune 250 y después fui el referente de estilos en una plataforma que opera cientos de resorts. Ahora tengo mi propio sistema, Detent. Un detent es el clic que sientes cuando un dial llega a un tope.',
  dial_hint: 'Gíralo. Esta página toma el color.', dial_p: '73 componentes de React que se sienten igual, todos en vivo en el sitio con su código. Se abre en el color que elijas aquí.', dial_open: 'Abrir Detent', dial_code: 'Ver el código',
  ds1: '<strong>Detent.</strong> Cuatro paletas, claras y oscuras, con el contraste revisado en todas. Cada cambio se prueba en los motores de Chrome, Firefox y Safari. <a href="/work/detent/">Lee cómo lo construí</a>.',
  ds2: '<strong>TimeShareWare.</strong> Ingeniero de referencia para diseño y estilos. Llevé la apariencia modernizada a gran parte de la aplicación y escribí una guía de diseño que enseñó nuestro lenguaje visual a los agentes de IA de todo el equipo.',
  ds3: '<strong>Principal Financial Group.</strong> Ayudé a crear la librería de diseño que usa toda la empresa.',
  p_dt: 'Detent, mi propio sistema de diseño', p_dt_d: 'Componentes de React que se sienten igual, probados en tres motores de navegador, gratis y en vivo en design.jtporter.dev.',
  nav_about: 'Sobre mí', nav_ai: 'Trabajo con IA', nav_exp: 'Experiencia',
  nav_now: 'TimeShareWare', nav_work: 'Proyectos',
  hint_photo: 'Arrástrame. Me ajusto a la cuadrícula.',
  tsw_meta: 'Ingeniero de Software Sénior, 2022 a 2026',
  tsw_title: 'Las herramientas con las que operan los resorts',
  tsw_lede: 'TimeShareWare crea la plataforma que de 7 a 10 empresas de resorts, incluidas Vidanta y Hyatt, usan para operar cientos de resorts. En un equipo de UI de unas siete personas, desarrollé con React, Redux y TypeScript sobre un backend en C# / .NET, revisé código, gestioné lanzamientos y fui el ingeniero de referencia para diseño y estilos.',
  b1: '<strong>Reconstruí la Room Matrix con arrastrar y soltar.</strong> El personal asigna reservaciones a habitaciones, cambia fechas y bloquea habitaciones por mantenimiento directamente en el tablero.',
  b2: '<strong>Reemplacé un tablero que no permitía arrastrar</strong> y tenía problemas constantes al asignar habitaciones y al mostrar las estancias correctamente.',
  b3: '<strong>La hice rápida.</strong> Una API de datos más veloz y carga diferida redujeron los tiempos de carga de 30–90 segundos a 1–10, en miles de habitaciones.',
  pl1: 'Reservaciones', pl1d: 'Construí las pantallas de búsqueda de habitaciones, reservación y pago con uso/puntos, integradas de cerca con las APIs del backend.',
  pl2: 'Diseño y estilos', pl2d: 'Fui el ingeniero de referencia en estilos. Implementé la apariencia modernizada en gran parte de la aplicación.',
  pl3: 'Desarrollo con IA', pl3d: 'Adopté Claude Code desde el inicio. Enseñé Claude Skills al equipo y configuré nuestro contexto compartido de IA.',

  about1: 'Antes de eso pasé cuatro años como ingeniero sénior en <strong>TimeShareWare</strong>, donde reconstruí la <strong>Room Matrix</strong>, el tablero de arrastrar y soltar que empresas de resorts como Vidanta y Hyatt usan para gestionar miles de habitaciones, y reduje su tiempo de carga de hasta 90 segundos a 10 o menos. Es el tipo de interfaz que me encanta: densa, rápida y difícil de hacer bien.',
  about2: 'Antes dirigí un equipo de siete en <strong>Readeo</strong> para lanzar una app de lectura familiar, y fui uno de los primeros cinco empleados de <strong>LowestMed</strong>, que creció 7 veces y fue adquirida por RetailMeNot.',
  about3: 'Trabajo principalmente con React y TypeScript, uso Claude Code a diario y con gusto resuelvo problemas en inglés o en español. También llevo años creando temas de WordPress en PHP y alojando y administrando los sitios donde funcionan. Busco un equipo a largo plazo, idealmente uno que construya productos o herramientas de IA, donde pueda seguir programando y ayudar a definir las decisiones de arquitectura y diseño que mejoran un producto.',
  about_ai: 'Construyo sistemas de IA de tiempo completo en mi propio estudio, <strong>Pixel Peak Labs</strong>: una recepcionista de voz que contesta una línea telefónica real, un equipo de <strong>agentes Hermes</strong> que planea, construye y revisa código a través de GitHub, y la memoria y las herramientas MCP que construí para ellos. Pruebo antes de elegir. Siete modelos y cinco voces pasaron por pruebas comparativas antes de que Pip tuviera su cerebro y su voz.',
  ai_meta: 'Pixel Peak Labs, noviembre de 2026 a la fecha',
  ai_title: 'Construir con agentes, voz y modelos locales',
  ai_lede: 'Después de TimeShareWare abrí mi propio estudio para trabajar en IA de tiempo completo. Todo esto ya está construido y funciona hoy: un agente de voz en un número telefónico real, un equipo de agentes que publica el sitio de mi estudio, la memoria y las herramientas que comparten y un modelo local rápido en una PC para juegos.',
  as1: 'Pull requests fusionados por mis agentes', as2: 'Modelos probados para elegir el cerebro de Pip', as3: 'Velocidad del modelo local en una GPU de 8 GB',
  p_pip_s: 'Nuevo', p_pip: 'Pip, una recepcionista de voz con IA', p_pip_d: 'El primer producto de mi estudio, ya construido y funcionando. Contesta una línea telefónica real y agenda citas. Usa Claude Haiku, elegido tras probar 7 modelos.',
  p_team: 'Un equipo de agentes que publica código real', p_team_d: 'Pull requests fusionados por tres agentes Hermes autoalojados que planean, construyen y revisan a través de GitHub. Yo apruebo lo que se publica.',
  p_hd: 'Contribuyo a Hermes Desktop', p_hd_d: 'Arrastrar y soltar para archivar chats y tres correcciones de errores, ahora en revisión, para el agente de código abierto que uso todos los días.',
  p_mem: 'Una sola memoria para todos los agentes', p_mem_d: 'Una memoria MCP autoalojada que Claude, Hermes y otros agentes leen y escriben. Código abierto, con una tarea nocturna de limpieza.',
  p_mcp: 'Mis propias herramientas MCP', p_mcp_d: 'Un servidor MCP en Python que da a Claude y a mis agentes herramientas de YouTube, Reddit y Hacker News en web, teléfono y terminal, detrás de un inicio de sesión.',
  p_loc: 'Un modelo local más rápido en una GPU de 8 GB', p_loc_d: 'Velocidad ganada con llama.cpp sin dejar de pasar mis pruebas de calidad, y luego conectado a mis agentes.',
  also_title: 'También en GitHub',
  al2: '<strong><a href="https://github.com/Jtporter9/carthing-homelab-status">carthing-homelab-status</a>.</strong> Un Spotify Car Thing descontinuado convertido en panel de estado para mis servidores caseros.',
  al3: '<strong><a href="https://github.com/Jtporter9/pixel-android-tv-launcher">pixel-android-tv-launcher</a>.</strong> Una pantalla de inicio de matriz de puntos de 20 KB para Android TV, en Java puro y sin bibliotecas.',
  ai_next: '<span class="chip">En progreso</span> Wrenchbook, un asistente de manuales de servicio que cita la página exacta. Primero construí el conjunto de evaluación: un manual de prueba de 44 páginas generado a partir de 159 datos, con 30 preguntas ligadas a ellos.',
  ai_next2: '<span class="chip">En progreso</span> Un modelo local entrenado con el material publicado de un médico local. El plan combina recuperación para datos citados y ajuste fino en mi GPU de 8 GB, usando solo datos de entrenamiento con licencia para uso comercial, y evalúa cada versión con un conjunto fijo de preguntas. Todavía no se ha ejecutado ningún entrenamiento.',
  d_ppl: '2026 a la fecha',
  j_ppl: 'Construí Pip, una recepcionista de voz con IA en una línea telefónica real, y dirijo un equipo autoalojado de agentes Hermes que ha fusionado más de 260 pull requests. Publiqué como código abierto la memoria que comparten.',
  j_tsw: 'Reconstruí la Room Matrix (cargas de 30–90 s a 1–10 s), construí pantallas clave de reservación y fui el ingeniero de referencia en el diseño modernizado para empresas de resorts como Vidanta y Hyatt.',
  j_readeo: 'Contratado como líder. Dirigí un equipo de 7 ingenieros además de sprints y planeación, y ayudé a lanzar la app de Readeo en App Store y Google Play, construida con React Native.',
  j_pfg: 'Desarrollé y mantuve temas de WordPress y gestioné los sitios en varios servicios de hosting, ayudé a crear la biblioteca de diseño usada en toda esta empresa Fortune 250 y actualicé principal.com.',
  j_rmn: 'Ayudé a migrar Rx Saver de Angular a React/Redux y aumenté la cobertura de pruebas un 40%. Rx Saver fue adquirida después por GoodRx.',
  j_lm: 'Uno de los primeros cinco empleados. Creé la búsqueda de medicamentos mientras escribes y ayudé a construir un sistema que enviaba archivos por fax a farmacias y médicos, mientras las transacciones mensuales crecían de 7 mil a más de 50 mil.',
  tenure: '10 años de experiencia', nav_contact: 'Contacto',
  st1: 'Tiempo de carga de la Room Matrix', st2: 'Reconstrucción', st2v: '~2 meses', st3: 'Escala', st3v: 'Cientos de resorts',
  p_ppl_s: '8 días', p_ppl: 'El lanzamiento de Pixel Peak Labs, mi estudio', p_ppl_d: 'Del plan aprobado al sitio en vivo, para el estudio de software que fundé y dirijo.',
  p_mb_s: '31 días', p_mb: 'Un sitio nuevo para el fotógrafo Michael Biggins', p_mb_d: 'Del plan de diseño al sitio en vivo, con una apertura de estilo cine, 33 proyectos de fotografía y un editor para que él mismo agregue trabajo nuevo.',
  p_pd: 'PowDex: un pronóstico de nieve para Utah', p_pd_d: 'Menor error en el pronóstico del día siguiente, en pruebas, para la app gratuita de nieve a 15 días que diseñé, construí y mantengo.',
  p_hw_s: 'En línea', p_hw_d: 'Proyecto personal: ayudé a construir el sitio web de un negocio de bienestar.',
  rm_more: 'Leer la historia de la Room Matrix',
  p_rm: 'Cómo reconstruí la Room Matrix', p_rm_d: 'Tiempo de carga tras la reconstrucción, antes de 30–90 segundos, en cientos de resorts.',
  ct_title: 'Busco mi próximo equipo',
  ct_body: 'Busco puestos de ingeniería de producto, full-stack o forward-deployed en empresas que construyen IA: modelos, agentes y las herramientas que los rodean. También me interesan puestos de frontend sénior y de líder de ingeniería. Idealmente remotos y a largo plazo. La forma más rápida de contactarme es por correo o LinkedIn.',
  cv: 'Ver currículum completo', resume: 'Currículum',
  p_lm: 'De los primeros cinco empleados a la adquisición', p_lm_d: 'Transacciones mensuales en LowestMed antes de que RetailMeNot la comprara.',
  p_rx: 'Rx Saver reescrito en React', p_rx_d: 'Más cobertura de pruebas unitarias tras migrar el frontend de Angular a React.',
  p_rd: 'Un equipo, dos tiendas de apps', p_rd_d: 'Ingenieros que dirigí para lanzar Readeo en iOS y Android.'
};
const EN = {}; document.querySelectorAll('[data-i18n]').forEach(el => { EN[el.dataset.i18n] ??= el.innerHTML; });
let lang = 'en';
const fine = matchMedia('(pointer: fine)').matches;
const TITLE = { en: document.title, es: 'JT Porter | Ingeniero sénior de software e IA: React, TypeScript, agentes' };
const T = { en: { moved: (g, r, n) => `Moved ${g} to room ${r}, nights ${n}.`, clash: (g, o) => `Can’t drop ${g} there. It overlaps ${o}.`, out: g => `${g} doesn’t fit in that window.`, hint: fine ? 'Drag any stay, or select one and use the arrow keys.' : 'Drag any stay to another night or room.', label: (g, r, a, b) => `${g}, room ${r}, nights ${a} to ${b}` },
            es: { moved: (g, r, n) => `${g} movido a la habitación ${r}, noches ${n}.`, clash: (g, o) => `No se puede soltar ${g} ahí. Se traslapa con ${o}.`, out: g => `${g} no cabe en ese rango.`, hint: fine ? 'Arrastra una estancia, o selecciona una y usa las flechas.' : 'Arrastra una estancia a otra noche o habitación.', label: (g, r, a, b) => `${g}, habitación ${r}, noches ${a} a ${b}` } };
function setLang(l) {
  lang = l; document.documentElement.lang = l; document.title = TITLE[l];
  document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.dataset.i18n; el.innerHTML = (l === 'es' ? ES[k] : EN[k]) ?? EN[k]; });
  document.getElementById('lang-en').setAttribute('aria-pressed', l === 'en');
  document.getElementById('lang-es').setAttribute('aria-pressed', l === 'es');
  renderHead(); say(T[lang].hint);
  stays.forEach((st, i) => { if (st.m) els[i].textContent = l === 'es' ? 'Mantenimiento' : 'Maintenance'; });
  layout(); settle();
  try { localStorage.setItem('jt-lang', l); } catch (e) {}
}
document.getElementById('lang-en').onclick = () => setLang('en');
document.getElementById('lang-es').onclick = () => setLang('es');

/* ---------- Room Matrix demo ---------- */
const ROOMS = [
  { n: '101', en: '1BD Garden', es: '1Rec Jardín' }, { n: '102', en: '1BD Garden', es: '1Rec Jardín' },
  { n: '201', en: '2BD Oceanview', es: '2Rec Vista al mar' }, { n: '202', en: '2BD Oceanview', es: '2Rec Vista al mar' },
  { n: '301', en: '3BD Penthouse', es: '3Rec Penthouse' }
];
const NIGHTS = 7;
const stays = [
  { g: 'Rivera', id: 204, r: 0, s: 0, n: 3 }, { g: 'Okafor', id: 37, r: 0, s: 4, n: 3 },
  { g: 'Chen', id: 1180, r: 1, s: 1, n: 4 }, { g: 'Larsen', id: 562, r: 2, s: 0, n: 2 },
  { g: 'Morales', id: 91, r: 3, s: 2, n: 5 }, { g: 'Nguyen', id: 318, r: 4, s: 3, n: 2 },
  { g: 'Maintenance', r: 2, s: 4, n: 2, m: true }
];
const nm = st => st.m ? (lang === 'es' ? 'Mantenimiento' : 'Maintenance') : `${st.g}:${st.id}`;
const lanes = document.getElementById('lanes'), statusEl = document.getElementById('status');
function say(msg, err) { statusEl.textContent = msg; statusEl.classList.toggle('err', !!err); }
function renderHead() {
  const base = new Date(2026, 9, 14);
  const fmt = new Intl.DateTimeFormat(lang === 'es' ? 'es-MX' : 'en-US', { weekday: 'short', day: 'numeric' });
  document.getElementById('rooms').innerHTML = ROOMS.map(r => `<span><b>${r.n}</b><i>${r[lang]}</i></span>`).join('');
  document.getElementById('days').innerHTML = Array.from({ length: NIGHTS }, (_, i) => `<span>${fmt.format(new Date(base.getTime() + i * 864e5))}</span>`).join('');
}
lanes.innerHTML = ROOMS.map(() => '<div class="lane"></div>').join('');
const els = stays.map((st, i) => {
  const el = document.createElement('div'); el.className = st.m ? 'res maint' : 'res'; el.innerHTML = st.m ? st.g : `${st.g}<i>:${st.id}</i>`; el.tabIndex = 0;
  el.setAttribute('role', 'button'); el.dataset.i = i; if (st.m) el.dataset.i18nName = '1'; lanes.appendChild(el); return el;
});
function place(el, r, s, n) { el.style.width = `calc(${(n / NIGHTS) * 100}% - 6px)`; el.style.transform = `translate(calc((100% + 6px) * ${s / n} + 3px), calc(${r} * var(--rowh)))`; }
function layout() { stays.forEach((st, i) => { place(els[i], st.r, st.s, st.n); els[i].setAttribute('aria-label', T[lang].label(nm(st), ROOMS[st.r].n, st.s + 1, st.s + st.n)); }); }
function clash(i, r, s) { const n = stays[i].n; return stays.find((o, j) => j !== i && o.r === r && s < o.s + o.n && o.s < s + n); }

let drag = null;
lanes.addEventListener('pointerdown', e => {
  const el = e.target.closest('.res'); if (!el) return;
  const i = +el.dataset.i, box = lanes.getBoundingClientRect(), eb = el.getBoundingClientRect();
  drag = { i, el, ox: e.clientX - eb.left, oy: e.clientY - eb.top, box, r: stays[i].r, s: stays[i].s };
  el.setPointerCapture(e.pointerId); el.classList.add('dragging');
});
lanes.addEventListener('pointermove', e => {
  if (!drag) return;
  const { box, i, el } = drag, colW = box.width / NIGHTS, rowH = box.height / ROOMS.length;
  const x = e.clientX - box.left - drag.ox, y = e.clientY - box.top - drag.oy;
  el.style.transform = `translate(${x}px, ${y}px)`;
  drag.s = Math.round(x / colW); drag.r = Math.max(0, Math.min(ROOMS.length - 1, Math.round(y / rowH)));
  const bad = drag.s < 0 || drag.s + stays[i].n > NIGHTS || clash(i, drag.r, drag.s);
  el.classList.toggle('bad', !!bad);
});
function drop() {
  if (!drag) return;
  const { i, el, r, s } = drag, st = stays[i]; drag = null;
  el.classList.remove('dragging', 'bad');
  if (s < 0 || s + st.n > NIGHTS) { say(T[lang].out(nm(st)), true); bump(el); }
  else { const o = clash(i, r, s); if (o) { say(T[lang].clash(nm(st), nm(o)), true); bump(el); } else if (r !== st.r || s !== st.s) { st.r = r; st.s = s; say(T[lang].moved(nm(st), ROOMS[r].n, `${s + 1}–${s + st.n}`)); } }
  layout();
}
function bump(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
lanes.addEventListener('pointerup', drop); lanes.addEventListener('pointercancel', drop);
// keyboard: arrows move the focused stay
lanes.addEventListener('keydown', e => {
  const el = e.target.closest('.res'); if (!el) return;
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); say(document.getElementById('board-help').textContent); return; }
  const d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key]; if (!d) return;
  e.preventDefault(); const i = +el.dataset.i, st = stays[i];
  drag = { i, el, r: Math.max(0, Math.min(ROOMS.length - 1, st.r + d[0])), s: st.s + d[1] }; drop(); el.focus();
});

layout();
let saved = 'en'; try { saved = localStorage.getItem('jt-lang') || 'en'; } catch (e) {}
setLang(saved);

/* ---------- opening: the dot drops onto a big jt, the letters check in, the name flies to its place and the stays drop into their rooms ---------- */
(function opening() {
  const root = document.documentElement, logo = document.getElementById('logo'), intro = document.getElementById('intro'), big = document.getElementById('intro-logo');
  els.forEach((el, i) => el.style.setProperty('--i', i));
  const wait = ms => new Promise(r => setTimeout(r, ms)), frame = () => new Promise(r => requestAnimationFrame(r));
  const painted = () => new Promise(r => {
    try { new PerformanceObserver((l, o) => { o.disconnect(); r(); }).observe({ type: 'paint', buffered: true }); } catch (e) { r(); }
  });
  let off = 0;
  const drop = dot => {
    root.classList.remove('play', 'play-dot'); void root.offsetWidth; root.classList.add('play'); if (dot) root.classList.add('play-dot');
    clearTimeout(off); off = setTimeout(() => root.classList.remove('play', 'play-dot'), 900);
  };
  const ring = el => { const r = el.getBoundingClientRect(); window.__wave?.(r.left + r.width / 2, r.top + r.height / 2); };
  logo.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0 }); if (!calm.matches) { drop(true); ring(logo); } });

  const clear = () => { root.classList.remove('intro-on', 'intro-run', 'intro-go'); intro.remove(); big.remove(); };
  if (!root.classList.contains('intro-on')) { clear(); return; }
  let over = false;
  const finish = () => { if (over) return; over = true; clear(); };
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(t => addEventListener(t, finish, { once: true, passive: true }));
  (async () => {
    // Start only once something is on the screen: fonts (briefly), then the browser's own first-paint signal, then a frame.
    await Promise.race([document.fonts?.load('700 1em "Bricolage Grotesque"'), wait(500)]);
    await frame();
    await Promise.race([painted(), wait(1200)]);
    await frame();
    if (over) return;
    root.classList.add('intro-run');
    await wait(330); if (over) return;
    ring(big.querySelector('.bar'));
    await wait(520); if (over) return;
    const name = big.firstElementChild, a = name.getBoundingClientRect(), b = logo.getBoundingClientRect(), size = el => parseFloat(getComputedStyle(el).fontSize);
    root.classList.add('intro-go');
    if (b.bottom > 0) {
      const k = size(logo) / size(name), ma = name.querySelector('.mk').getBoundingClientRect(), mb = logo.querySelector('.mk').getBoundingClientRect();
      name.style.transform = `translate(${mb.left - a.left - (ma.left - a.left) * k}px, ${mb.top - a.top - (ma.top - a.top) * k}px) scale(${k})`;
    } else name.style.opacity = 0;
    drop(false);
    await wait(480); finish();
  })();
})();
