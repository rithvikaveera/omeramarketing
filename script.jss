
const navbar = document.querySelector('.navbar');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const scrollTopBtn = document.getElementById('scrollTop');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

function updateScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  scrollTopBtn.classList.toggle('show', window.scrollY > 500);
}

window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

function closeMenu() {
  navLinks.classList.remove('active');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('active');
  menuBtn.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
  });
});

document.querySelectorAll('[data-service]').forEach(a => {
  a.addEventListener('click', () => {
    contactForm.elements.service.value = a.dataset.service;
  });
});

contactForm.addEventListener('submit', event => {
  event.preventDefault();

  const d = new FormData(contactForm);
  const subject = 'Omera inquiry: ' + d.get('service');

  const body = [
    'Name: ' + d.get('name'),
    'Email: ' + d.get('email'),
    'Service: ' + d.get('service'),
    'Budget: ' + d.get('budget'),
    '',
    'Project details:',
    d.get('message')
  ].join('\n');

  formMessage.style.display = 'block';

  formMessage.textContent =
    'Send the draft in your email app to complete your inquiry. If it does not open, email hello@omeramarketing.com directly.';

  window.location.href =
    'mailto:hello@omeramarketing.com?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(body);
});

