/* ═══════════════════════════════════════════
   TERRA VIVA ALAGOINHAS — JAVASCRIPT
   Site Oficial | 2026
═══════════════════════════════════════════ */

'use strict';

/* ── NAV SCROLL ── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('btn-top').classList.toggle('show', window.scrollY > 400);
});

/* ── MOBILE MENU ── */
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.textContent = '☰';
  });
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── SCROLL TO TOP ── */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── COUNTER ANIMATION ── */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const suffix = el.textContent.includes('+') ? '+' : '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

/* ── INTERSECTION OBSERVER ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Counter animation
      const counter = entry.target.querySelector('.ic-num');
      if (counter && !counter.dataset.animated) {
        counter.dataset.animated = 'true';
        animateCounter(counter);
      }

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

// Observe all animated elements
document.querySelectorAll('.animate, .pilar-card, .produto-card, .turismo-card, .projeto-item, .equipe-card, .impacto-card, .morador-card').forEach(el => {
  el.classList.add('animate');
  observer.observe(el);
});

// Observe impact section
document.querySelectorAll('.impacto-card').forEach(el => observer.observe(el));

/* ── WHATSAPP ── */
function openWhatsApp(product) {
  const msg = encodeURIComponent(`Olá! Vim pelo site da Terra Viva Alagoinhas e gostaria de pedir: ${product}`);
  window.open(`https://wa.me/55?text=${msg}`, '_blank');
}

/* ── FORM ── */
function sendForm(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('input[type="text"]').value;
  const subject = form.querySelector('select').value;
  const message = form.querySelector('textarea').value;
  const msg = encodeURIComponent(`Olá! Meu nome é ${name}. Assunto: ${subject}. ${message}`);
  window.open(`https://wa.me/55?text=${msg}`, '_blank');
  showToast('✅ Redirecionando para o WhatsApp!');
  form.reset();
}

/* ── TOAST ── */
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── LAZY IMAGES ── */
if ('IntersectionObserver' in window) {
  const imgObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        imgObs.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });
  document.querySelectorAll('img[loading="lazy"]').forEach(img => imgObs.observe(img));
}

/* ── ACTIVE NAV LINK ── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sTop = section.offsetTop - 100;
    if (window.scrollY >= sTop) current = section.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}`
      ? 'var(--bright)' : '';
  });
}, { passive: true });

/* ── PARALLAX HERO ── */
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-img');
  if (hero) hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
}, { passive: true });

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  console.log('🌿 Terra Viva Alagoinhas — Site iniciado.');
  // Animate stagger delays
  document.querySelectorAll('.pilar-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
  });
  document.querySelectorAll('.produto-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.06}s`;
  });
  document.querySelectorAll('.equipe-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.1}s`;
  });
});
