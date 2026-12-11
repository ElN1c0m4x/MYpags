'use strict';
/* ===================== APARICIÓN ===================== */
// Va primero: si algo de más abajo fallara, las secciones igual se muestran.
// El registro de los elementos va al final, cuando ya existen las tarjetas de trabajos.
const revealAll = () => document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
addEventListener('error', revealAll);
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 })
  : null;

/* ===================== CONFIG ===================== */
// Tu número de WhatsApp con código de país, sin + ni espacios (ej: 5491123456789).
// Mientras esté vacío, el botón de WhatsApp no aparece y el formulario usa email.
const WHATSAPP = '5493329677182';
const EMAIL = 'Nicorts69@hotmail.com';

// Para agregar un trabajo: sumá un objeto acá y su captura en assets/proyectos/.
// "cat" define los filtros (se crean solos).
const PROYECTOS = [
  { nombre: 'Mariangeles Nutrición', desc: 'Landing para nutricionista: planes, resultados y consultas por WhatsApp.', url: 'https://conclusive-board-489139.framer.app/', img: 'assets/proyectos/framer.webp', cat: ['Landing'], tags: ['Framer', 'Salud'] },
  { nombre: 'Pixeles Creativos Gráfica', desc: 'Sitio con catálogo de productos personalizados y pedidos por WhatsApp.', url: 'https://pixelescreativos.com.ar/', img: 'assets/proyectos/pixeles.webp', cat: ['Sitio web'], tags: ['Catálogo', 'Emprendimiento'] },
  { nombre: 'Nexus Training', desc: 'Landing para gimnasio con clases, horarios en vivo y planes de membresía.', url: 'https://eln1c0m4x.github.io/gymnasio/', img: 'assets/proyectos/gym.webp', cat: ['Landing'], tags: ['Fitness', 'Horarios'] },
  { nombre: 'Casa Malbec', desc: 'Menú digital de restaurante con carta filtrable, carrito y pedido por WhatsApp.', url: 'https://eln1c0m4x.github.io/menurestaurant/', img: 'assets/proyectos/menu.webp', cat: ['Sitio web'], tags: ['Gastronomía', 'Menú digital'] },
];

/* ===================== TRABAJOS ===================== */
const worksEl = document.getElementById('works');
const filtersEl = document.getElementById('filters');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

worksEl.innerHTML = PROYECTOS.map((p, i) => `
  <article class="work reveal" data-cat="${esc(p.cat.join('|'))}">
    <a class="work-view" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Visitar ${esc(p.nombre)}">
      <span class="work-bar" aria-hidden="true"><i></i><i></i><i></i></span>
      <img src="${esc(p.img)}" alt="" loading="lazy" decoding="async" />
      <span class="work-hint mono" aria-hidden="true">Visitar sitio ↗</span>
    </a>
    <div class="work-meta">
      <span class="work-num">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(p.nombre)}</h3>
      <a class="work-link" href="${esc(p.url)}" target="_blank" rel="noopener">Visitar <span class="arrow" aria-hidden="true"><i>↗</i></span></a>
      <p>${esc(p.desc)}</p>
      <div class="work-tags">${[...p.cat, ...p.tags].map(t => `<span>${esc(t)}</span>`).join('')}</div>
    </div>
  </article>`).join('');

// Velocidad del auto-scroll según el largo de la captura
worksEl.querySelectorAll('.work-view img').forEach(img => {
  const set = () => img.parentElement.style.setProperty('--dur', Math.max(3, img.offsetHeight / 450).toFixed(1) + 's');
  img.complete ? set() : img.addEventListener('load', set);
});

// Filtros (generados desde las categorías)
const cats = ['Todos', ...new Set(PROYECTOS.flatMap(p => p.cat))];
const count = c => c === 'Todos' ? PROYECTOS.length : PROYECTOS.filter(p => p.cat.includes(c)).length;
filtersEl.innerHTML = cats.map((c, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c)}<small>${count(c)}</small></button>`).join('');
filtersEl.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  filtersEl.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
  const c = b.dataset.cat;
  worksEl.querySelectorAll('.work').forEach(w => { w.hidden = c !== 'Todos' && !w.dataset.cat.split('|').includes(c); });
});

/* ===================== CONTACTO ===================== */
const direct = document.getElementById('direct');
if (WHATSAPP) {
  direct.insertAdjacentHTML('afterbegin', `<a href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Nik, quiero consultar por una página web.')}" target="_blank" rel="noopener"><span><small>WhatsApp</small><strong>Escribime ahora</strong></span><span class="arrow" aria-hidden="true"><i>↗</i></span></a>`);
  document.getElementById('f-submit').firstChild.textContent = 'Enviar por WhatsApp ';
  document.getElementById('f-note').textContent = 'Se abre WhatsApp con tu mensaje listo para enviar.';
}

// Botones de planes: preseleccionan la opción en el formulario
document.querySelectorAll('[data-plan]').forEach(b => b.addEventListener('click', () => { document.getElementById('f-plan').value = b.dataset.plan; }));

document.getElementById('brief').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const name = f.nombre.value.trim(), msg = f.mensaje.value.trim();
  if (!name) return f.nombre.focus();
  if (!msg) return f.mensaje.focus();
  const text = `Hola Nik, soy ${name}${f.negocio.value.trim() ? ' (' + f.negocio.value.trim() + ')' : ''}.\nMe interesa: ${f.plan.value}\n\n${msg}`;
  if (WHATSAPP) window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  else location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Consulta web — ' + f.plan.value)}&body=${encodeURIComponent(text)}`;
});

/* ===================== UI ===================== */
// Reloj de Buenos Aires
const clock = document.getElementById('clock');
const fmt = new Intl.DateTimeFormat('es-AR', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
const tick = () => { clock.textContent = fmt.format(new Date()).replace(/\./g, ''); };
tick(); setInterval(tick, 30000);

// Botones: onda al hacer clic + efecto magnético (solo con mouse)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.btn'); if (!b || calm) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
  const w = document.createElement('span');
  w.className = 'ripple';
  w.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.appendChild(w); w.addEventListener('animationend', () => w.remove());
});
if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px');
      b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px');
    });
    b.addEventListener('pointerleave', () => { b.style.removeProperty('--tx'); b.style.removeProperty('--ty'); });
  });
}


// Nav con fondo al scrollear
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
onScroll(); addEventListener('scroll', onScroll, { passive: true });

// Aparición: registrar todo lo animable (incluye las tarjetas creadas arriba)
if (io) document.querySelectorAll('.reveal').forEach(el => io.observe(el)); else revealAll();
