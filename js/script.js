// Mobile Navigation
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.getElementById('header');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('click', (e) => {
  if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// Header scroll effect
const onScrollHeader = () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
};
window.addEventListener('scroll', onScrollHeader);
onScrollHeader();

// Active navigation on scroll
const sections = document.querySelectorAll('section[id]');
const setActiveNav = () => {
  const scrollY = window.scrollY + 120;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!link) return;
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
};
window.addEventListener('scroll', setActiveNav);
setActiveNav();

// Reveal on scroll
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
revealElements.forEach((el) => revealObserver.observe(el));

// Skill bars animation
const skillCards = document.querySelectorAll('.skill-card');
const skillObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector('.skill-progress');
      if (bar) bar.style.width = bar.dataset.progress + '%';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
skillCards.forEach((card) => skillObserver.observe(card));

// Back to top
const backToTop = document.getElementById('back-to-top');
const toggleBackToTop = () => {
  backToTop.classList.toggle('show', window.scrollY > 500);
};
window.addEventListener('scroll', toggleBackToTop);
toggleBackToTop();
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Contact form validation
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const formSuccess = document.getElementById('form-success');

const setError = (input, errorEl, message) => {
  errorEl.textContent = message;
  input.classList.toggle('input-error', Boolean(message));
};

const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.textContent = '';
  let valid = true;

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (!name) { setError(nameInput, nameError, 'Nama wajib diisi.'); valid = false; }
  else if (name.length < 2) { setError(nameInput, nameError, 'Nama minimal 2 karakter.'); valid = false; }
  else setError(nameInput, nameError, '');

  if (!email) { setError(emailInput, emailError, 'Email wajib diisi.'); valid = false; }
  else if (!validateEmail(email)) { setError(emailInput, emailError, 'Format email tidak valid.'); valid = false; }
  else setError(emailInput, emailError, '');

  if (!message) { setError(messageInput, messageError, 'Pesan wajib diisi.'); valid = false; }
  else if (message.length < 10) { setError(messageInput, messageError, 'Pesan minimal 10 karakter.'); valid = false; }
  else setError(messageInput, messageError, '');

  if (valid) {
    formSuccess.textContent = 'Terima kasih! Pesan Anda berhasil divalidasi. Silakan hubungi saya melalui email atau WhatsApp.';
    form.reset();
  }
});

[nameInput, emailInput, messageInput].forEach((input) => {
  input.addEventListener('input', () => {
    const err = document.getElementById(`${input.id}-error`);
    setError(input, err, '');
    formSuccess.textContent = '';
  });
});