const nav = document.getElementById('nav');
const toggle = document.querySelector('.nav-toggle');

function setNav(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });
document.addEventListener('click', (e) => {
  if (nav.classList.contains('is-open') && !e.target.closest('.site-head')) setNav(false);
});
window.addEventListener('resize', () => { if (innerWidth > 760) setNav(false); });

// Active section in nav
const links = [...nav.querySelectorAll('a[href^="#"]')];
const byId = new Map(links.map((a) => [a.hash.slice(1), a]));
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => a.classList.remove('active'));
    byId.get(entry.target.id)?.classList.add('active');
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));

// Reveal on scroll (sections only; hero stays static)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section').forEach((el) => {
    el.classList.add('reveal');
    reveal.observe(el);
  });
}

// Copy email
const copyBtn = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    copyStatus.textContent = 'Email copied to clipboard.';
  } catch {
    copyStatus.textContent = 'Copy failed — the email is shown on the button.';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
