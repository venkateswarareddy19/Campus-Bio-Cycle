/* ═══════════════════════════════════════════════════════════════
   BioCycle — Campus Sustainability | script.js
   Handles: Nav scroll, Dark mode, Counters, Charts, Carousel, Form
   ═══════════════════════════════════════════════════════════════ */

/* ── Utility: wait for DOM ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════
     1. NAV — scroll shrink & burger
  ══════════════════════════════════ */
  const navbar  = document.getElementById('navbar');
  const burger  = document.getElementById('burger');
  const mobileM = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  burger.addEventListener('click', () => {
    mobileM.classList.toggle('open');
  });

  // Close mobile menu on link click
  mobileM.querySelectorAll('.nav__mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileM.classList.remove('open'));
  });


  /* ══════════════════════════════════
     2. DARK MODE TOGGLE
  ══════════════════════════════════ */
  const themeBtn  = document.getElementById('themeToggle');
  const themeIcon = themeBtn.querySelector('.theme-toggle__icon');
  const root      = document.documentElement;

  // Restore saved theme
  const saved = localStorage.getItem('biocycle-theme') || 'light';
  root.setAttribute('data-theme', saved);
  document.body.setAttribute('data-theme', saved);
  themeIcon.textContent = saved === 'dark' ? '☀️' : '🌙';

  themeBtn.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    root.setAttribute('data-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('biocycle-theme', next);
  });


  /* ══════════════════════════════════
     3. INTERSECTION OBSERVER — reveal
  ══════════════════════════════════ */
  const revealEls = document.querySelectorAll('.reveal, .fade-up');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger sibling reveals
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal, .fade-up')];
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 0.08}s`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ══════════════════════════════════
     4. ANIMATED COUNTERS
  ══════════════════════════════════ */
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start    = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  const counterEls = document.querySelectorAll('.counter, .pill__num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => counterObserver.observe(el));


  /* ══════════════════════════════════
     5. CHART.JS CHARTS
  ══════════════════════════════════ */
  // --- Weekly Waste & Biogas Line Chart ---
  const weeklyCtx = document.getElementById('weeklyChart');
  if (weeklyCtx) {
    new Chart(weeklyCtx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Waste (kg)',
            data: [95, 120, 108, 135, 112, 85, 70],
            borderColor: '#2e7d32',
            backgroundColor: 'rgba(46,125,50,0.08)',
            tension: 0.45,
            fill: true,
            pointBackgroundColor: '#2e7d32',
            pointRadius: 5,
            pointHoverRadius: 8,
            borderWidth: 2.5,
          },
          {
            label: 'Biogas (m³)',
            data: [32, 45, 38, 52, 41, 29, 22],
            borderColor: '#1976d2',
            backgroundColor: 'rgba(25,118,210,0.06)',
            tension: 0.45,
            fill: true,
            pointBackgroundColor: '#1976d2',
            pointRadius: 5,
            pointHoverRadius: 8,
            borderWidth: 2.5,
          }
        ]
      },
      options: {
        responsive: true,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1a2e1a',
            titleColor: '#e8f5e9',
            bodyColor: '#a5c8a7',
            padding: 12,
            cornerRadius: 10,
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(0,0,0,0.04)' },
            ticks: { font: { family: 'DM Sans' }, color: '#7a9479' }
          },
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,0.04)' },
            ticks: { font: { family: 'DM Sans' }, color: '#7a9479' }
          }
        },
        animation: { duration: 1200, easing: 'easeInOutQuart' }
      }
    });
  }

  // --- Compost Doughnut Chart ---
  const compostCtx = document.getElementById('compostChart');
  if (compostCtx) {
    new Chart(compostCtx, {
      type: 'doughnut',
      data: {
        labels: ['Campus Garden', 'Local Farmer', 'Available Stock', 'In Use'],
        datasets: [{
          data: [95, 45, 35, 35],
          backgroundColor: [
            '#2e7d32',
            '#43a047',
            '#81c784',
            '#c8e6c9'
          ],
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        cutout: '68%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: { family: 'DM Sans', size: 12 },
              padding: 16,
              usePointStyle: true,
              pointStyleWidth: 10,
              color: '#4a6449'
            }
          },
          tooltip: {
            backgroundColor: '#1a2e1a',
            titleColor: '#e8f5e9',
            bodyColor: '#a5c8a7',
            padding: 12,
            cornerRadius: 10,
            callbacks: {
              label: ctx => ` ${ctx.label}: ${ctx.raw} kg`
            }
          }
        },
        animation: { animateRotate: true, duration: 1400, easing: 'easeInOutQuart' }
      }
    });
  }

  // Redraw charts on theme change for color updates (optional enhancement)
  themeBtn.addEventListener('click', () => {
    // Charts auto-adapt via CSS vars — no extra action needed
  });


  /* ══════════════════════════════════
     6. CAROUSEL
  ══════════════════════════════════ */
  const track     = document.getElementById('carouselTrack');
  const prevBtn   = document.getElementById('prevBtn');
  const nextBtn   = document.getElementById('nextBtn');
  const dotsWrap  = document.getElementById('carouselDots');

  if (!track) return;

  const slides     = track.querySelectorAll('.carousel__slide');
  const totalSlides = slides.length;
  let slidesPerView = getSlidesPerView();
  let currentIdx    = 0;
  let autoTimer;

  function getSlidesPerView() {
    return window.innerWidth <= 768 ? 1 : 3;
  }

  // Build dots
  const maxDots = Math.ceil(totalSlides / getSlidesPerView());
  dotsWrap.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  }

  function goTo(idx) {
    slidesPerView = getSlidesPerView();
    const max = totalSlides - slidesPerView;
    currentIdx = Math.max(0, Math.min(idx, max));
    const percent = (100 / slidesPerView) * currentIdx;
    track.style.transform = `translateX(-${percent}%)`;

    // Update dots
    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIdx);
    });
  }

  function next() { goTo(currentIdx + 1 >= totalSlides - slidesPerView + 1 ? 0 : currentIdx + 1); }
  function prev() { goTo(currentIdx - 1 < 0 ? totalSlides - slidesPerView : currentIdx - 1); }

  nextBtn.addEventListener('click', () => { next(); resetAuto(); });
  prevBtn.addEventListener('click', () => { prev(); resetAuto(); });

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 4000);
  }

  // Auto play when section in view
  const carouselSection = document.getElementById('preview');
  const autoObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      resetAuto();
    } else {
      clearInterval(autoTimer);
    }
  }, { threshold: 0.3 });
  if (carouselSection) autoObserver.observe(carouselSection);

  // Touch/swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
  });

  // Recalculate on resize
  window.addEventListener('resize', () => goTo(currentIdx), { passive: true });


  /* ══════════════════════════════════
     7. CONTACT FORM
  ══════════════════════════════════ */
  const form        = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Simulate async send (replace with actual endpoint)
      await new Promise(r => setTimeout(r, 1400));

      form.reset();
      btn.textContent = '✅ Sent!';
      formSuccess.classList.add('visible');

      setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.disabled = false;
        formSuccess.classList.remove('visible');
      }, 5000);
    });
  }


  /* ══════════════════════════════════
     8. SMOOTH ACTIVE NAV LINKS
  ══════════════════════════════════ */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.background = '';
          link.style.color = '';
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.style.background = 'var(--green-light)';
            link.style.color = 'var(--green-dark)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));


  /* ══════════════════════════════════
     9. STORAGE BAR ANIMATION
  ══════════════════════════════════ */
  const storageBar = document.querySelector('.storage-bar__fill');
  if (storageBar) {
    const storageObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        storageBar.style.width = '63%';
        storageObserver.disconnect();
      }
    }, { threshold: 0.5 });
    storageObserver.observe(storageBar);
  }

});