/* =====================================================
   FRED ANDERSON TOYOTA OF CAPE CORAL – SCRIPT
   ===================================================== */

(function () {
  'use strict';

  /* -------------------------------------------------------
     HERO SLIDER
  ------------------------------------------------------- */
  const slides      = document.querySelectorAll('.slide');
  const dots        = document.querySelectorAll('.dot');
  const prevBtn     = document.getElementById('prevBtn');
  const nextBtn     = document.getElementById('nextBtn');
  let current       = 0;
  let autoplayTimer = null;
  const INTERVAL    = 5500;

  function goToSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function nextSlide() { goToSlide(current + 1); }
  function prevSlide() { goToSlide(current - 1); }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, INTERVAL);
  }

  function stopAutoplay() {
    if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; }
  }

  if (slides.length > 0) {
    nextBtn && nextBtn.addEventListener('click', function () {
      nextSlide(); stopAutoplay(); startAutoplay();
    });
    prevBtn && prevBtn.addEventListener('click', function () {
      prevSlide(); stopAutoplay(); startAutoplay();
    });

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goToSlide(i); stopAutoplay(); startAutoplay();
      });
    });

    // Touch / swipe support
    const slider = document.getElementById('heroSlider');
    let touchStartX = 0;
    let touchEndX   = 0;

    slider && slider.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    slider && slider.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? nextSlide() : prevSlide();
        stopAutoplay(); startAutoplay();
      }
    }, { passive: true });

    // Pause on hover
    slider && slider.addEventListener('mouseenter', stopAutoplay);
    slider && slider.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
  }

  /* -------------------------------------------------------
     MOBILE NAVIGATION
  ------------------------------------------------------- */
  const hamburger    = document.getElementById('hamburger');
  const mobileNav    = document.getElementById('mobileNav');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileClose  = document.getElementById('mobileClose');
  const toggleBtns   = document.querySelectorAll('.mobile-nav-toggle');

  function openMobileNav() {
    hamburger && hamburger.classList.add('open');
    hamburger && hamburger.setAttribute('aria-expanded', 'true');
    mobileNav && mobileNav.classList.add('open');
    mobileNav && mobileNav.setAttribute('aria-hidden', 'false');
    mobileOverlay && mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    hamburger && hamburger.classList.remove('open');
    hamburger && hamburger.setAttribute('aria-expanded', 'false');
    mobileNav && mobileNav.classList.remove('open');
    mobileNav && mobileNav.setAttribute('aria-hidden', 'true');
    mobileOverlay && mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger    && hamburger.addEventListener('click', openMobileNav);
  mobileClose  && mobileClose.addEventListener('click', closeMobileNav);
  mobileOverlay && mobileOverlay.addEventListener('click', closeMobileNav);

  // Accordion submenus
  toggleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const isActive = btn.classList.contains('active');

      // Close all
      toggleBtns.forEach(function (b) {
        b.classList.remove('active');
        const sub = b.nextElementSibling;
        if (sub) sub.classList.remove('open');
      });

      // Open clicked (unless it was already open)
      if (!isActive) {
        btn.classList.add('active');
        const sub = btn.nextElementSibling;
        if (sub) sub.classList.add('open');
      }
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMobileNav();
  });

  /* -------------------------------------------------------
     STICKY HEADER + TOP-BAR SCROLL HIDE
  ------------------------------------------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const topBar     = document.getElementById('topBar');

  let lastScrollY  = 0;
  let ticking      = false;

  function onScroll() {
    const scrollY = window.scrollY || window.pageYOffset;

    // Add shadow to header when scrolled
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 10);
    }

    // Hide top bar on scroll down, show on scroll up
    if (topBar) {
      if (scrollY > lastScrollY && scrollY > 80) {
        topBar.style.transform = 'translateY(-100%)';
        topBar.style.transition = 'transform 0.3s ease';
        siteHeader.style.top = '0';
      } else {
        topBar.style.transform = 'translateY(0)';
        siteHeader.style.top = 'var(--topbar-h)';
      }
    }

    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  /* -------------------------------------------------------
     VEHICLE CARD LAZY-LOAD FALLBACK IMAGES
  ------------------------------------------------------- */
  const vehicleImgs = document.querySelectorAll('.vehicle-img-wrap img');
  const fallbackImages = [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/25_Toyota_Camry_XSE.jpg/960px-25_Toyota_Camry_XSE.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/2020_Toyota_Camry_XSE_front.jpg/960px-2020_Toyota_Camry_XSE_front.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/2021_Toyota_RAV4_XLE_AWD%2C_front_right.jpg/960px-2021_Toyota_RAV4_XLE_AWD%2C_front_right.jpg',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/2022_Toyota_4Runner_TRD_Pro.jpg/960px-2022_Toyota_4Runner_TRD_Pro.jpg',
  ];
  vehicleImgs.forEach(function (img, i) {
    img.addEventListener('error', function () {
      this.src = fallbackImages[i % fallbackImages.length];
    });
  });

  /* -------------------------------------------------------
     SMOOTH SCROLL for anchor links
  ------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* -------------------------------------------------------
     INTERSECTION OBSERVER – animate cards on scroll
  ------------------------------------------------------- */
  const animItems = document.querySelectorAll(
    '.vehicle-card, .service-card, .promo-card, .qa-tile, .stat-item'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('anim-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    animItems.forEach(function (el, i) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
      el.style.transition = 'opacity 0.5s ease ' + (i % 4) * 0.08 + 's, transform 0.5s ease ' + (i % 4) * 0.08 + 's';
      observer.observe(el);
    });

    // Inject anim-in style dynamically
    const style = document.createElement('style');
    style.textContent = '.anim-in { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);
  }

  /* -------------------------------------------------------
     YEAR COUNTER – footer copyright
  ------------------------------------------------------- */
  const copyYear = document.querySelector('.footer-copy');
  if (copyYear) {
    const year = new Date().getFullYear();
    copyYear.innerHTML = copyYear.innerHTML.replace('2026', year);
  }

  /* -------------------------------------------------------
     NAV ACTIVE STATE – highlight current section
  ------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
              link.classList.remove('nav-active');
            });
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );
    sections.forEach(function (sec) { sectionObserver.observe(sec); });
  }

  /* -------------------------------------------------------
     COUNTER ANIMATION – stats section
  ------------------------------------------------------- */
  function animateCounter(el, target) {
    let start = 0;
    const duration = 1800;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = progress < 0.5
        ? 2 * progress * progress
        : -1 + (4 - 2 * progress) * progress;
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString() + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const statNumbers = document.querySelectorAll('.stat-number');
  if ('IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const text = el.textContent.trim();
            // Only animate purely numeric stats
            const num = parseInt(text.replace(/[^0-9]/g, ''));
            if (!isNaN(num) && num > 0 && !text.includes('★')) {
              el.dataset.suffix = text.replace(/[0-9,]/g, '');
              animateCounter(el, num);
            }
            statObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNumbers.forEach(function (el) { statObserver.observe(el); });
  }

  /* -------------------------------------------------------
     INIT COMPLETE
  ------------------------------------------------------- */
  console.log('%c🚗 Fred Anderson Toyota of Cape Coral — Site Loaded', 'color:#eb0a1e;font-weight:bold;font-size:13px;');

})();
