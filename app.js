// ============================================================
// CASTEEL CHIROPRACTIC — MAIN JAVASCRIPT
// ============================================================

// ── Sticky Navbar ──────────────────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

// ── Hamburger Menu ─────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });
  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
  // Close on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// ── Scroll Reveal (IntersectionObserver) ───────────────────
const revealTargets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
if (revealTargets.length > 0) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach((el, i) => {
    // Staggered delay based on --i CSS var
    const delay = parseFloat(getComputedStyle(el).getPropertyValue('--i') || 0) * 100;
    el.style.transitionDelay = delay + 'ms';
    revealObserver.observe(el);
  });
}

// ── Testimonials Carousel ──────────────────────────────────
const track  = document.getElementById('testi-track');
const prev   = document.getElementById('testi-prev');
const next   = document.getElementById('testi-next');
const dots   = document.querySelectorAll('.carousel-dot');
const slides = document.querySelectorAll('.testimonial-slide');

let current = 0;
let autoSlide;

function goTo(index) {
  current = (index + slides.length) % slides.length;
  if (track) track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((dot, i) => {
    const active = i === current;
    dot.classList.toggle('active', active);
    dot.setAttribute('aria-selected', active);
  });
}

if (track && slides.length > 0) {
  prev?.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  next?.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => { goTo(+dot.dataset.index); resetAuto(); });
  });

  // Touch swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) { goTo(current + (delta > 0 ? 1 : -1)); resetAuto(); }
  });

  // Auto-advance
  function startAuto() { autoSlide = setInterval(() => goTo(current + 1), 5500); }
  function resetAuto()  { clearInterval(autoSlide); startAuto(); }

  startAuto();

  // Pause on hover / focus
  const section = document.getElementById('testimonials');
  section?.addEventListener('mouseenter', () => clearInterval(autoSlide));
  section?.addEventListener('mouseleave', startAuto);
  section?.addEventListener('focusin',    () => clearInterval(autoSlide));
  section?.addEventListener('focusout',   startAuto);
}

// ── FAQ Accordion ──────────────────────────────────────────
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
    });

    // Open this one
    if (!wasOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ── Active nav link (single-page detection) ────────────────
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  link.classList.toggle('active', href === currentPath);
  if (href === currentPath) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
});

// ── Respect reduced motion ──────────────────────────────────
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.setProperty('--transition', '0s');
  clearInterval(autoSlide);
}

// ── Contact form (basic validation) ────────────────────────
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('.form-submit');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'var(--green)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
      contactForm.reset();
    }, 4000);
  });
}
