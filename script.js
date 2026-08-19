const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-menu');
const header = document.querySelector('[data-header]');
const year = document.querySelector('#year');
const mobileContact = document.querySelector('.mobile-contact');

function closeMenu() {
  if (!menuButton || !menu) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('.sr-only').textContent = 'Abrir menú';
  menu.classList.remove('is-open');
}

menuButton?.addEventListener('click', () => {
  const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(willOpen));
  menuButton.querySelector('.sr-only').textContent = willOpen ? 'Cerrar menú' : 'Abrir menú';
  menu?.classList.toggle('is-open', willOpen);
});

menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

let headerTicking = false;
const updateHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 12);
  mobileContact?.classList.toggle('is-visible', window.scrollY > 420);
  headerTicking = false;
};
window.addEventListener('load', updateHeader, { once: true });
window.addEventListener('scroll', () => {
  if (headerTicking) return;
  headerTicking = true;
  window.requestAnimationFrame(updateHeader);
}, { passive: true });

if (year) year.textContent = String(new Date().getFullYear());

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const filterButtons = document.querySelectorAll('[data-filter]');
const galleryItems = document.querySelectorAll('[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((candidate) => {
      const active = candidate === button;
      candidate.classList.toggle('is-active', active);
      candidate.setAttribute('aria-pressed', String(active));
    });

    galleryItems.forEach((item) => {
      item.hidden = selected !== 'all' && item.dataset.category !== selected;
    });
  });
});
