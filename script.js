/* ─────────────────────────────────────────────────────────────────────────────
   RAHAT TASHIN — PORTFOLIO SCRIPTS
   Navbar scroll behaviour · Typed text · Scroll reveal · Counter animation
   ───────────────────────────────────────────────────────────────────────────── */

'use strict';

// ── Navbar: add .scrolled class on scroll, highlight active section ──────────
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Scrolled styling
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlighting
    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.id;
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();

// ── Mobile nav toggle ────────────────────────────────────────────────────────
(function initMobileNav() {
  const toggle  = document.getElementById('navToggle');
  const menu    = document.getElementById('navMenu');
  const navLinks = menu.querySelectorAll('a');

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();

// ── Typed text effect ────────────────────────────────────────────────────────
(function initTyped() {
  const el = document.getElementById('typed');
  if (!el) return;

  const phrases = [
    'QA Engineer',
    'Test Automation Engineer',
    'Playwright Expert',
    'API Testing Specialist',
    'CI/CD Advocate',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let paused    = false;

  function tick() {
    const phrase = phrases[phraseIdx];

    if (!deleting) {
      // Typing
      el.textContent = phrase.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === phrase.length) {
        // Pause before deleting
        paused = true;
        setTimeout(() => { paused = false; deleting = true; tick(); }, 1800);
        return;
      }
    } else {
      // Deleting
      el.textContent = phrase.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
    }

    if (!paused) {
      const speed = deleting ? 45 : 80;
      setTimeout(tick, speed);
    }
  }

  // Slight initial delay so hero animations settle first
  setTimeout(tick, 1200);
})();

// ── Scroll reveal ────────────────────────────────────────────────────────────
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  // Stagger sibling reveals in grids
  function assignStagger() {
    const grids = document.querySelectorAll(
      '.skills-grid, .projects-grid, .about-stats, .contact-cards'
    );
    grids.forEach((grid) => {
      const children = grid.querySelectorAll('.reveal');
      children.forEach((child, i) => {
        child.style.transitionDelay = `${i * 80}ms`;
      });
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  assignStagger();
  items.forEach((item) => observer.observe(item));
})();

// ── Animated counters ────────────────────────────────────────────────────────
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  function animateCount(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const step     = 16;
    const steps    = Math.ceil(duration / step);
    let   current  = 0;
    let   frame    = 0;

    const interval = setInterval(() => {
      frame++;
      // Ease-out: slow down near the end
      const progress = frame / steps;
      const eased    = 1 - Math.pow(1 - progress, 3);
      current = Math.round(eased * target);
      el.textContent = current;

      if (frame >= steps) {
        el.textContent = target;
        clearInterval(interval);
      }
    }, step);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
})();

// ── Smooth scroll for anchor links ──────────────────────────────────────────
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h'),
        10
      ) || 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

// ── Tilt effect on project cards (desktop only) ──────────────────────────────
(function initTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch

  document.querySelectorAll('.project-card, .stat-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -4;
      const rotateY = ((x - cx) / cx) *  4;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();
