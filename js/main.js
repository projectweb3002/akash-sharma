/**
 * AKASH SHARMA — Shared Multi-Page Interaction Engine
 */

(function () {
  // ------------------------------------------------------------------
  // 1. Theme Engine (Synchronized Dark / Light Mode)
  // ------------------------------------------------------------------
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('akash-theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);

  function updateThemeLabels(theme) {
    document.querySelectorAll('.theme-toggle-label').forEach((el) => {
      el.textContent = theme === 'dark' ? 'Dark' : 'Light';
    });
  }

  const heroMobileQuery = window.matchMedia('(max-width: 768px)');

  function syncHeroVideos(theme) {
    const device = heroMobileQuery.matches ? 'mobile' : 'desktop';
    document.querySelectorAll('[data-hero-video]').forEach((video) => {
      const isTarget = video.getAttribute('data-hero-video') === theme &&
        video.getAttribute('data-hero-device') === device;
      video.classList.toggle('is-active', isTarget);
      if (isTarget) {
        // Load only the video for the active theme and viewport.
        if (video.readyState === 0) video.load();
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }

  heroMobileQuery.addEventListener('change', () => {
    syncHeroVideos(root.getAttribute('data-theme') || 'dark');
  });

  function toggleTheme() {
    const current = root.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('akash-theme', next);
    updateThemeLabels(next);
    syncHeroVideos(next);
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const activeTheme = root.getAttribute('data-theme') || 'dark';
    updateThemeLabels(activeTheme);
    syncHeroVideos(activeTheme);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', toggleTheme);
    });

    // ----------------------------------------------------------------
    // 2. Sticky Header Scroll Shadow & Mobile Drawer
    // ----------------------------------------------------------------
    const header = document.querySelector('.site-header');
    if (header) {
      const updateHeaderScroll = () => {
        const threshold = document.body.classList.contains('has-hero') ? 40 : 16;
        header.classList.toggle('scrolled', window.scrollY > threshold);
      };
      updateHeaderScroll();
      window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    }

    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (menuBtn && mobileDrawer) {
      menuBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // ----------------------------------------------------------------
    // 3. Scroll Reveal Animations
    // ----------------------------------------------------------------
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('visible'));
    }

    // ----------------------------------------------------------------
    // 4. Work Page: Category Filter + Slide-Over Case Study Drawer
    // ----------------------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('[data-category]');

    if (filterBtns.length && projectCards.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          filterBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const filter = btn.dataset.filter;
          projectCards.forEach((card) => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.style.display = match ? '' : 'none';
          });
        });
      });
    }

    const caseData = {
      'parklane-residences': {
        tag: 'Digital Marketing · Real Estate',
        title: 'Parklane Real Estate',
        client: 'Parklane Real Estate · Delhi NCR',
        summary: 'An end-to-end portfolio project covering the Parklane website, landing pages, SEO, Meta and Google campaign planning, conversion tracking and lead management. The work demonstrates how acquisition, user experience and measurement can be connected in one system.',
        metrics: [],
        deliverables: ['Website & Landing Pages', 'SEO · AEO · GEO', 'Meta Ads & Google Ads', 'Meta Pixel & Conversions API', 'Google Tag Manager & GA4', 'Lead Management Workflow'],
        liveUrl: 'https://projectweb3002.github.io/parklane/',
        images: [
          { src: 'assets/projects/parklane/01-parklane-overview.webp' },
          { src: 'assets/projects/parklane/02-meta-ads-pixel-capi.webp' },
          { src: 'assets/projects/parklane/03-meta-ad-creatives.webp' },
          { src: 'assets/projects/parklane/04-analytics-gtm-ga4.webp' },
          { src: 'assets/projects/parklane/05-google-ads-search.webp' },
          { src: 'assets/projects/parklane/06-landing-pages-lead-system.webp' }
        ]
      }
    };

    const drawer = document.getElementById('case-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const closeBtn = document.getElementById('drawer-close');
    const gallery = document.getElementById('drawer-gallery');
    const galleryImages = document.getElementById('gallery-images');
    const galleryHome = gallery ? gallery.parentElement : null;
    const galleryHomeNext = gallery ? gallery.nextElementSibling : null;
    const drawerContent = drawer ? drawer.querySelector('.case-drawer-content') : null;

    function openDrawer(id) {
      const item = caseData[id];
      if (!item || !drawer || !backdrop) return;
      document.getElementById('drawer-tag').textContent = item.tag;
      document.getElementById('drawer-title').textContent = item.title;
      document.getElementById('drawer-client').textContent = item.client;
      document.getElementById('drawer-summary').textContent = item.summary;

      if (gallery && galleryImages) {
        const hasImages = Array.isArray(item.images) && item.images.length > 0;
        galleryImages.innerHTML = hasImages ? item.images.map((image, index) => `
          <div class="gallery-item">
            <img src="${image.src}" alt="Parklane project visual ${index + 1}" loading="${index < 2 ? 'eager' : 'lazy'}">
          </div>
        `).join('') : '';
        gallery.classList.toggle('open', hasImages);
        gallery.setAttribute('aria-hidden', String(!hasImages));
        if (window.matchMedia('(max-width: 900px)').matches && drawerContent) {
          drawer.insertBefore(closeBtn, drawer.firstChild);
          drawer.insertBefore(gallery, closeBtn.nextSibling);
          gallery.classList.add('mobile-gallery');
        } else {
          gallery.classList.remove('mobile-gallery');
        }
      }
      const liveSite = document.getElementById('drawer-live-site');
      if (liveSite) liveSite.href = item.liveUrl || 'https://projectweb3002.github.io/parklane/';


      const metricsEl = document.getElementById('drawer-metrics');
      metricsEl.innerHTML = (item.metrics || [])
        .map((m) => `<div class="drawer-metric-box"><strong>${m.val}</strong><span>${m.lbl}</span></div>`)
        .join('');
      metricsEl.style.display = item.metrics && item.metrics.length ? 'grid' : 'none';

      const delivEl = document.getElementById('drawer-deliverables');
      delivEl.innerHTML = item.deliverables
        .map((d) => `<span class="chip">${d}</span>`)
        .join('');

      drawer.classList.add('open');
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      if (!drawer || !backdrop) return;
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      if (gallery) {
        gallery.classList.remove('open', 'mobile-gallery');
        gallery.setAttribute('aria-hidden', 'true');
        if (galleryHome) {
          if (galleryHomeNext && galleryHomeNext.parentElement === galleryHome) galleryHome.insertBefore(gallery, galleryHomeNext);
          else galleryHome.appendChild(gallery);
        }
        if (drawerContent && closeBtn && closeBtn.parentElement !== drawerContent) {
          drawerContent.insertBefore(closeBtn, drawerContent.firstChild);
        }
      }
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-case-id]').forEach((el) => {
      el.addEventListener('click', () => openDrawer(el.dataset.caseId));
    });
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });

    // ----------------------------------------------------------------
    // 5. Contact Page: Pill Toggles & Form Submission
    // ----------------------------------------------------------------
    document.querySelectorAll('.pill-toggle').forEach((pill) => {
      pill.addEventListener('click', () => pill.classList.toggle('selected'));
    });

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      // Paste the deployed Google Apps Script Web App URL here after setup.
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyN19cg1rHrntAzvpMCuDS-k6_QV03_LU34UxUopR2DCeRKdOrNLlfMl4OIK7xMPF8u/exec';
      contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const successBox = document.getElementById('form-success');
        const submitButton = contactForm.querySelector('[type="submit"]');
        const selectedServices = Array.from(document.querySelectorAll('.pill-toggle.selected'))
          .map((pill) => pill.textContent.trim());
        const payload = {
          name: document.getElementById('name')?.value.trim() || '',
          email: document.getElementById('email')?.value.trim() || '',
          phone: document.getElementById('phone')?.value.trim() || '',
          brief: document.getElementById('brief')?.value.trim() || '',
          services: selectedServices.join(', '),
          page: window.location.href,
          submittedAt: new Date().toISOString()
        };

        if (!GOOGLE_SCRIPT_URL.startsWith('https://script.google.com/macros/s/')) {
          if (successBox) {
            successBox.style.display = 'block';
            successBox.textContent = 'The enquiry form is ready, but Google Sheets is not connected yet. Follow the Google Sheets setup in README and add your Web App URL in js/main.js.';
          }
          return;
        }

        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = 'Sending...';
        }
        try {
          // Apps Script accepts this simple POST. no-cors prevents browser CORS
          // preflight restrictions; the browser cannot read the response body.
          await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          });
          if (successBox) {
            successBox.style.display = 'block';
            successBox.textContent = 'Your enquiry has been sent. Thank you — I will get back to you soon.';
          }
          contactForm.reset();
          document.querySelectorAll('.pill-toggle.selected').forEach((p) => p.classList.remove('selected'));
        } catch (error) {
          if (successBox) {
            successBox.style.display = 'block';
            successBox.textContent = 'Unable to send right now. Please email akashjangid09092003@gmail.com or call +91 95213 35637.';
          }
        } finally {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = 'Send Project Inquiry →';
          }
        }
      });
    }
  });
})();
