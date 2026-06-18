/* ============================================================
   RANAI — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Intro loader (home only) ---------- */
  const loader = document.querySelector('.loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('done'), 1500);
    });
    // safety: never trap the page
    setTimeout(() => loader.classList.add('done'), 3200);
  }

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('.header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Graceful image fallback ----------
     Any <img data-fallback> that fails to load (e.g. before the
     real photo is dropped into /assets) is swapped for an elegant
     on-brand placeholder tile. Real images appear automatically
     once the files exist. */
  const makePlaceholder = (img) => {
    const ph = document.createElement('div');
    ph.className = 'ph' + (img.dataset.light !== undefined ? ' ph--light' : '');
    if (img.dataset.label) ph.setAttribute('data-label', img.dataset.label);
    const sweep = document.createElement('span');
    sweep.className = 'sweep';
    ph.appendChild(sweep);
    if (img.parentNode) img.parentNode.replaceChild(ph, img);
  };
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      makePlaceholder(img);
    } else {
      img.addEventListener('error', () => makePlaceholder(img), { once: true });
    }
  });

  /* Logo: if logo.png is missing, hide it and reveal the text wordmark. */
  const revealWordmark = (img) => {
    img.style.display = 'none';
    const word = img.parentNode && img.parentNode.querySelector('.wordmark');
    if (word) word.hidden = false;
  };
  document.querySelectorAll('img[data-logo]').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      revealWordmark(img);
    } else {
      img.addEventListener('error', () => revealWordmark(img), { once: true });
    }
  });

  /* ---------- Subtle hero parallax ---------- */
  const heroMedia = document.querySelector('.hero__media');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroMedia && !reduce) {
    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, 700);
      heroMedia.style.transform = 'translateY(' + y * 0.18 + 'px) scale(1.05)';
    }, { passive: true });
  }

  /* ---------- Shop filters ---------- */
  const filterBar = document.querySelector('.filters');
  if (filterBar) {
    const items = document.querySelectorAll('[data-cat]');
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      filterBar.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      items.forEach((item) => {
        const show = f === 'all' || item.dataset.cat === f;
        item.style.display = show ? '' : 'none';
        if (show) { item.classList.remove('in'); requestAnimationFrame(() => item.classList.add('in')); }
      });
    });
  }

  /* ---------- Forms (front-end demo) ---------- */
  document.querySelectorAll('form[data-demo]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('.form-note') || (() => {
        const n = document.createElement('p');
        n.className = 'form-note';
        n.style.cssText = 'margin-top:14px;font-size:.8rem;letter-spacing:.04em;color:var(--gold)';
        form.appendChild(n);
        return n;
      })();
      note.textContent = form.dataset.demo || 'Thank you — we will be in touch shortly.';
      form.reset();
    });
  });

  /* ---------- Current year ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
