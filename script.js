/* Sharmin Akther Mohona — portfolio behavior (vanilla JS) */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- Mobile menu
const burger = $('#burger'), menu = $('.nav nav');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// ---- Active nav link
const links = $$('#menu a');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

// ---- Typing animation for titles
const typed = $('#typed'), titles = ['Graphic Designer', 'Web Designer', 'Digital Marketer', 'Web Developer'];
if (!reduce) {
  let t = 0, c = 0, del = false;
  (function tick() {
    const word = titles[t];
    typed.textContent = word.slice(0, c += del ? -1 : 1);
    let wait = del ? 45 : 90;
    if (!del && c === word.length) { del = true; wait = 1400; }
    else if (del && c === 0) { del = false; t = (t + 1) % titles.length; wait = 300; }
    setTimeout(tick, wait);
  })();
}

// ---- Scroll reveal
const rev = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); }
}), { threshold: .15 });
$$('.reveal').forEach(el => rev.observe(el));

// ---- Skill bars (only for skills where you filled in data-level)
$$('.skills li').forEach(li => {
  const n = parseInt(li.dataset.level, 10);
  if (n >= 0 && n <= 100) li.insertAdjacentHTML('beforeend', `<div class="bar" role="img" aria-label="${n} percent"><i style="width:${n}%"></i></div>`);
});

// ---- Portfolio filter
$$('.filters button').forEach(b => b.addEventListener('click', () => {
  $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
  $$('.work').forEach(w => w.classList.toggle('hide', b.dataset.f !== 'all' && w.dataset.cat !== b.dataset.f));
}));

// ---- Lightbox
const lb = $('#lb');
const open = w => { const i = $('img', w); $('img', lb).src = i.src; $('img', lb).alt = i.alt; $('p', lb).textContent = $('h3', w).textContent; lb.showModal(); };
$$('.work').forEach(w => { $('img', w).addEventListener('click', () => open(w)); $('.view', w).addEventListener('click', () => open(w)); });
$('.x', lb).addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

// ---- Back to top
const top = $('#top');
addEventListener('scroll', () => top.classList.toggle('show', scrollY > 600), { passive: true });
top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

// ---- WhatsApp: the "WhatsApp" social links reuse the floating button's URL
$$('.wa-link').forEach(a => { a.href = $('#wa').href; a.target = '_blank'; a.rel = 'noopener'; });

// ---- Contact form: validate, then send for real (Formspree). Success shows only if the server accepts it.
const form = $('#form'), status = $('#status');
const say = (cls, msg) => { status.className = cls; status.textContent = msg; };
form.addEventListener('submit', async e => {
  e.preventDefault(); say('', '');
  let valid = true;
  $$('[required]', form).forEach(f => {
    let m = '';
    if (!f.value.trim()) m = 'This field is required.';
    else if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) m = 'Enter a valid email address, like name@example.com.';
    f.nextElementSibling.textContent = m; f.setAttribute('aria-invalid', !!m);
    if (m) valid = false;
  });
  if (!valid) return $('[aria-invalid=true]', form).focus();
  const url = form.getAttribute('action');
  if (url.includes('YOUR_FORM_ID')) return say('bad', 'This form is not connected to a service yet, so nothing was sent. Please email me directly.');
  try {
    const r = await fetch(url, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error(r.status);
    form.reset(); say('ok', 'Thank you! Your message has been sent.');
  } catch { say('bad', 'Your message could not be sent. Please try again or email me directly.'); }
});
