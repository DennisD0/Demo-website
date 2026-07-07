/* ─── Sticky nav shadow ──────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 8);
}, { passive: true });

/* ─── Mobile menu ────────────────────────────────────────── */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  burger.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', closeMobileMenu);
});

function closeMobileMenu() {
  navLinks.classList.remove('is-open');
  burger.classList.remove('is-open');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ─── Gallery filter ─────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter');
const tiles = document.querySelectorAll('.tile');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    tiles.forEach(tile => {
      const show = f === 'all' || tile.dataset.cat === f;
      tile.classList.toggle('is-hidden', !show);
    });
  });
});

/* ─── KakaoTalk toast ────────────────────────────────────── */
const toast = document.getElementById('toastKakao');

function openToast() {
  toast.classList.add('is-open');
  toast.setAttribute('aria-hidden', 'false');
  document.getElementById('toastClose')?.focus();
}
function closeToast() {
  toast.classList.remove('is-open');
  toast.setAttribute('aria-hidden', 'true');
}

['kakaoBtn', 'kakaoBar', 'kakaoQuote', 'kakaoVisit'].forEach(id => {
  document.getElementById(id)?.addEventListener('click', openToast);
});
document.getElementById('toastClose')?.addEventListener('click', closeToast);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeToast(); });

/* ─── Scroll reveal ──────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObs.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

/* Stagger siblings in the same grid/flex parent */
const staggerParents = new Map();
revealEls.forEach(el => {
  const key = el.parentElement;
  if (!staggerParents.has(key)) staggerParents.set(key, []);
  staggerParents.get(key).push(el);
});
staggerParents.forEach(els => {
  if (els.length > 1) {
    els.forEach((el, i) => {
      el.style.transitionDelay = `${i * 80}ms`;
    });
  }
});

revealEls.forEach(el => revealObs.observe(el));

/* ─── Stats count-up animation ───────────────────────────── */
const animateStat = (stat) => {
  const target = Number(stat.dataset.count) || 0;
  const valEl = stat.querySelector('.cstat__val');
  const fill = stat.querySelector('.cstat__fill');
  if (!valEl) return;

  if (fill) {
    const w = fill.dataset.w || target;
    requestAnimationFrame(() => { fill.style.width = w + '%'; });
  }

  const duration = 1400;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    valEl.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const cstats = document.getElementById('cstats');
if (cstats) {
  let fired = false;
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !fired) {
      fired = true;
      cstats.querySelectorAll('.cstat').forEach(animateStat);
    }
  }, { threshold: 0.25 }).observe(cstats);
}

/* ─── Quote form validation ──────────────────────────────── */
document.getElementById('quoteForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;

  const fields = [
    { el: form.querySelector('#qName'),  val: () => form.querySelector('#qName').value.trim() },
    { el: form.querySelector('#qPhone'), val: () => form.querySelector('#qPhone').value.trim() },
    { el: form.querySelector('#qMsg'),   val: () => form.querySelector('#qMsg').value.trim() },
  ];

  let valid = true;
  let firstError = null;

  fields.forEach(({ el, val }) => {
    if (!val()) {
      el.classList.add('is-error');
      if (!firstError) firstError = el;
      valid = false;
      el.addEventListener('input', () => el.classList.remove('is-error'), { once: true });
    } else {
      el.classList.remove('is-error');
    }
  });

  if (!valid) {
    firstError?.focus();
    return;
  }

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = '✓ Sent! We\'ll be in touch soon.';
  btn.disabled = true;
  btn.style.background = 'var(--accent-deep)';
  btn.style.boxShadow = 'none';
  form.querySelectorAll('input, select, textarea').forEach(el => el.disabled = true);
});

/* ─── Footer year ────────────────────────────────────────── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
