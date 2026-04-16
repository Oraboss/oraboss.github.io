// ===========================
// DARK MODE TOGGLE
// ===========================
const themeToggle = document.getElementById('themeToggle');
const root        = document.documentElement;

const applyTheme = theme => {
  root.setAttribute('data-theme', theme);
  themeToggle.querySelector('i').className =
    theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
};

const savedTheme  = localStorage.getItem('theme');
const systemDark  = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (systemDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

// ===========================
// NAVBAR — scroll effect
// ===========================
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }

  // Active nav link highlight
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    const bottom = top + sec.offsetHeight;
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (link) {
      if (window.scrollY >= top && window.scrollY < bottom) {
        link.style.color = 'var(--primary)';
      } else {
        link.style.color = '';
      }
    }
  });
});

// ===========================
// HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// ===========================
// TYPED TEXT EFFECT
// ===========================
const roles = [
  'Technology Leader',
  'Cybersecurity Researcher',
  'Cloud Architect',
  'ML & Data Analytics Expert',
  'IT Strategy Consultant',
];
let roleIndex = 0;
let charIndex  = 0;
let isDeleting = false;
const typedEl  = document.querySelector('.typed-text');

function type() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(type, speed);
}
type();

// ===========================
// SKILL BARS — animate on scroll
// ===========================
const bars = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      fill.style.width = fill.dataset.width + '%';
      barObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

bars.forEach(bar => barObserver.observe(bar));

// ===========================
// SCROLL-IN ANIMATION
// ===========================
const animateEls = document.querySelectorAll(
  '.timeline-card, .project-card, .portfolio-item, .skill-category, .about-details, .contact-item, .leadership-card'
);

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

animateEls.forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObserver.observe(el);
});

// ===========================
// CONTACT FORM — Formspree
// Sign up at https://formspree.io, create a form, and replace
// YOUR_FORM_ID below with your actual form ID (e.g. "xpwdknqr").
// ===========================
const form       = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
  btn.disabled = true;

  try {
    const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (res.ok) {
      formStatus.textContent = 'Message sent! I will get back to you shortly.';
      formStatus.style.color = '#16a34a';
      form.reset();
    } else {
      const data = await res.json();
      const msg = data?.errors?.map(err => err.message).join(', ') || 'Submission failed.';
      formStatus.textContent = `Error: ${msg} Please email directly.`;
      formStatus.style.color = '#dc2626';
    }
  } catch {
    formStatus.textContent = 'Network error. Please email me directly.';
    formStatus.style.color = '#dc2626';
  }

  btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
  btn.disabled = false;
  setTimeout(() => { formStatus.textContent = ''; }, 6000);
});

// ===========================
// FOOTER YEAR
// ===========================
document.getElementById('year').textContent = new Date().getFullYear();

// ===========================
// SMOOTH SCROLL for all nav links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
