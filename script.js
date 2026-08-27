/* ================================================
   M.C. BOOKS — MAIN JAVASCRIPT
   js/main.js
   ================================================ */

// ---- Navbar: scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
  root: null,
  rootMargin: '-50% 0px -50% 0px',
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, observerOptions);

sections.forEach(sec => sectionObserver.observe(sec));

// ---- Hamburger Menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobLinks   = document.querySelectorAll('.mob-link');

function toggleMenu(open) {
  hamburger.classList.toggle('open', open);
  mobileMenu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('open');
  toggleMenu(!isOpen);
});

// Close mobile menu when a link is clicked
mobLinks.forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false);
});

// ---- Animate elements on scroll (fade-up) ----
const fadeEls = document.querySelectorAll(
  '.book-card, .feature-item, .contact-item, .about-img-main, .about-img-float, .about-stat'
);

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  fadeObserver.observe(el);
});

// ---- Contact Form ----
function sendMessage() {
  const inputs = document.querySelectorAll('.contact-form-card input, .contact-form-card textarea');
  let valid = true;
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#ff4444';
      valid = false;
    } else {
      input.style.borderColor = '';
    }
  });

  if (valid) {
    const successEl = document.getElementById('formSuccess');
    successEl.classList.add('show');
    inputs.forEach(input => input.value = '');
    setTimeout(() => successEl.classList.remove('show'), 5000);
  }
}

// ---- Newsletter ----
function subscribeNewsletter() {
  const input = document.querySelector('.newsletter input');
  if (input && input.value.includes('@')) {
    const btn = document.querySelector('.newsletter button');
    btn.textContent = '✓';
    btn.style.background = '#00c896';
    input.value = '';
    setTimeout(() => {
      btn.textContent = '→';
      btn.style.background = '';
    }, 3000);
  } else if (input) {
    input.style.borderColor = '#ff4444';
    setTimeout(() => input.style.borderColor = '', 2000);
  }
}

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});









const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});