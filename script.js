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
    items.forEach(it => {
      const show = f.dataset.filter === 'all' || it.dataset.cat === f.dataset.filter;
      it.hidden = !show;
      if (show && !reduce) { it.classList.remove('pop'); void it.offsetWidth; it.classList.add('pop'); }
    });
  }));

  // Count-up stats
  const countUp = el => {
    const end = +el.dataset.count; if (reduce) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  // Scroll entrance animations (fade/slide/zoom), staggered among siblings
  document.querySelectorAll('[data-stagger]').forEach(g => [...g.children].forEach(c => c.setAttribute('data-anim', 'up')));
  const animEls = [...document.querySelectorAll('[data-anim]')];
  const groups = new Map();
  animEls.forEach(el => {
    const sibs = groups.get(el.parentElement) || []; sibs.push(el); groups.set(el.parentElement, sibs);
    el.style.setProperty('--d', `${Math.min(sibs.length - 1, 6) * 0.12}s`);
  });
  if ('IntersectionObserver' in window && !reduce) {
    document.documentElement.classList.add('anim-on');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      if (el.dataset.count) { countUp(el); io.unobserve(el); return; }
      el.classList.add('in');
      // once finished, drop the hooks so hover effects and filters behave normally
      el.addEventListener('transitionend', function done(ev) {
        if (ev.target !== el || ev.propertyName !== 'opacity') return;
        el.removeAttribute('data-anim'); el.classList.remove('in'); el.style.removeProperty('--d');
        el.removeEventListener('transitionend', done);
      });
      io.unobserve(el);
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    animEls.forEach(el => io.observe(el));
    document.querySelectorAll('[data-count]').forEach(el => { el.textContent = '0'; io.observe(el); });
  }

  // Mouse parallax on hero leaves
  const hero = document.querySelector('.hero');
  const leaves = document.querySelectorAll('.lf');
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      leaves.forEach(l => { const d = +l.dataset.depth; l.style.transform = `translate(${-x * d}px, ${-y * d}px)`; });
    });
    hero.addEventListener('pointerleave', () => leaves.forEach(l => { l.style.transform = ''; }));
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
