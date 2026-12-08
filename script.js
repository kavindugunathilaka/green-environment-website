(() => {
  const WHATSAPP = '[WHATSAPP]'; // international format, digits only, e.g. 9477XXXXXXX
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.getElementById('menu');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  // Services dropdown (click / keyboard)
  document.querySelectorAll('.has-sub').forEach(li => {
    const btn = li.querySelector('.sub-btn');
    btn.addEventListener('click', () => {
      const open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    li.addEventListener('focusout', e => {
      if (!li.contains(e.relatedTarget)) { li.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  });

  // Hero slider
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.dot')];
  const pauseBtn = document.querySelector('.pause');
  let i = 0, timer = null, paused = reduce;
  const show = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', k !== i); });
    dots.forEach((d, k) => { d.classList.toggle('is-active', k === i); d.setAttribute('aria-current', k === i); });
  };
  const play = () => { clearInterval(timer); if (!paused) timer = setInterval(() => show(i + 1), 6000); };
  dots.forEach((d, k) => d.addEventListener('click', () => { show(k); play(); }));
  const setPauseUi = () => {
    pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    pauseBtn.innerHTML = paused
      ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m7 4 13 8-13 8z"/></svg>'
      : '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>';
  };
  pauseBtn.addEventListener('click', () => { paused = !paused; setPauseUi(); play(); });
  setPauseUi(); play();

  // Gallery filter
  const filters = document.querySelectorAll('.filter');
  const items = document.querySelectorAll('.gallery figure');
  filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => { x.classList.toggle('is-active', x === f); x.setAttribute('aria-pressed', x === f); });
    items.forEach(it => { it.hidden = !(f.dataset.filter === 'all' || it.dataset.cat === f.dataset.filter); });
  }));

  // Count-up stats + reveal on scroll
  const countUp = el => {
    const end = +el.dataset.count; if (reduce) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(end * p); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const revealEls = document.querySelectorAll('.card, .svc, .pkg, .mv-card, .gallery figure, .steps li');
  if ('IntersectionObserver' in window && !reduce) {
    revealEls.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      if (e.target.dataset.count) countUp(e.target); else e.target.classList.add('in');
      io.unobserve(e.target);
    }), { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
    document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
  }

  // Quote form → WhatsApp
  const form = document.getElementById('quote');
  const err = form.querySelector('.form-err');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim() || !d.phone.trim()) { err.hidden = false; (d.name.trim() ? form.phone : form.name).focus(); return; }
    err.hidden = true;
    const text = `Hello, I'd like a quotation.\nName: ${d.name}\nPhone: ${d.phone}\nService: ${d.service}\nTown: ${d.town || '-'}\nDetails: ${d.message || '-'}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
