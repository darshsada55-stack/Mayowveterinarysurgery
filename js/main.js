/* ============================================================
   MAYOW VETERINARY SURGERY — MAIN JS
   ============================================================ */

(function () {
  'use strict';

  /* ── HEADER SCROLL ──────────────────────────────────────── */
  const header = document.getElementById('site-header');
  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ── MOBILE NAV ─────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('main-nav');

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mainNav.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) {
      hamburger.classList.remove('open');
      mainNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Dropdown toggle on mobile
  document.querySelectorAll('.has-dropdown > .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  // Smooth scroll + close nav
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mainNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ── ACTIVE NAV ON SCROLL ───────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => sectionObserver.observe(s));

  /* ── HERO SLIDER ────────────────────────────────────────── */
  const slides    = document.querySelectorAll('.hero-slide');
  const dots      = document.querySelectorAll('.hero-dot');
  const prevBtn   = document.getElementById('hero-prev');
  const nextBtn   = document.getElementById('hero-next');
  let current     = 0;
  let autoTimer;

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5500);
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); startAuto(); }));

  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  { goTo(current - 1); startAuto(); }
    if (e.key === 'ArrowRight') { goTo(current + 1); startAuto(); }
  });

  startAuto();

  /* ── TESTIMONIALS SLIDER ────────────────────────────────── */
  const track     = document.getElementById('testimonials-track');
  const dotsWrap  = document.getElementById('testimonials-dots');
  const tPrev     = document.getElementById('testimonials-prev');
  const tNext     = document.getElementById('testimonials-next');

  const cards = track ? track.querySelectorAll('.testimonial-card') : [];
  let tCurrent = 0;

  function getVisible() {
    if (window.innerWidth <= 640)  return 1;
    if (window.innerWidth <= 1100) return 2;
    return 3;
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    const count = Math.ceil(cards.length / getVisible());
    for (let i = 0; i < count; i++) {
      const d = document.createElement('button');
      d.className = 'testimonial-dot' + (i === tCurrent ? ' active' : '');
      d.setAttribute('aria-label', `Page ${i + 1}`);
      d.addEventListener('click', () => goTestimonial(i));
      dotsWrap.appendChild(d);
    }
  }

  function goTestimonial(idx) {
    const count   = Math.ceil(cards.length / getVisible());
    const visible = getVisible();
    tCurrent      = (idx + count) % count;
    const cardW   = cards[0].offsetWidth;
    const gap     = 24;
    track.style.transform = `translateX(-${tCurrent * visible * (cardW + gap)}px)`;
    dotsWrap.querySelectorAll('.testimonial-dot').forEach((d, i) => {
      d.classList.toggle('active', i === tCurrent);
    });
  }

  if (tPrev) tPrev.addEventListener('click', () => goTestimonial(tCurrent - 1));
  if (tNext) tNext.addEventListener('click', () => goTestimonial(tCurrent + 1));

  buildDots();
  window.addEventListener('resize', () => { tCurrent = 0; buildDots(); goTestimonial(0); });

  /* ── SCROLL ANIMATIONS ──────────────────────────────────── */
  const aosEls = document.querySelectorAll('[data-aos]');
  if ('IntersectionObserver' in window) {
    const aosObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('aos-animate');
          aosObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    aosEls.forEach(el => aosObs.observe(el));
  } else {
    aosEls.forEach(el => el.classList.add('aos-animate'));
  }

  /* ── COUNTER ANIMATION ──────────────────────────────────── */
  const statNums = document.querySelectorAll('.stat-number');
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;
    statNums.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 1800;
      const start = performance.now();
      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const statsObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { animateCounters(); statsObs.disconnect(); }
    }, { threshold: 0.3 });
    statsObs.observe(statsSection);
  }

  /* ── BACK TO TOP ────────────────────────────────────────── */
  const btt = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btt.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── CONTACT FORM ───────────────────────────────────────── */
  const form       = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const requiredFields = form.querySelectorAll('[required]');
      let valid = true;

      requiredFields.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#dc2626';
          valid = false;
        }
      });

      if (!valid) {
        form.querySelector('[required]:invalid, [required][style*="dc2626"]').focus();
        return;
      }

      // Simulate submission
      const btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending…';

      setTimeout(() => {
        form.reset();
        btn.disabled = false;
        btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Appointment Request';
        formSuccess.removeAttribute('hidden');
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(() => formSuccess.setAttribute('hidden', ''), 6000);
      }, 1200);
    });
  }

})();
