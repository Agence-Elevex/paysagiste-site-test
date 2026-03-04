// ============================
// HEADER — scroll effect
// ============================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ============================
// BURGER MENU
// ============================
const burger = document.getElementById('nav-burger');
const menu   = document.getElementById('nav-menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => menu.classList.remove('open'));
});

// ============================
// SCROLL REVEAL
// ============================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(
  '.service-card, .portfolio-item, .temoignage-card, .about__content, .about__visual'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// ============================
// CONTACT FORM
// ============================
const form = document.getElementById('contact-form');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Message envoyé !';
  btn.style.background = '#1f7a3d';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Envoyer ma demande';
    btn.style.background = '';
    btn.disabled = false;
    form.reset();
  }, 3000);
});
