(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Procedural Pure-Black Starfield Canvas
  const starCanvas = document.getElementById('starfield-canvas');
  if (starCanvas) {
    const sCtx = starCanvas.getContext('2d');
    let starTimer;

    function drawStarfield() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      starCanvas.width = Math.floor(w * dpr);
      starCanvas.height = Math.floor(h * dpr);
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sCtx.clearRect(0, 0, w, h);

      let seed = 13374209;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };

      const count = Math.floor((w * h) / 4600);
      for (let i = 0; i < count; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const tier = rand();
        const radius = tier > 0.95 ? 1.45 : tier > 0.72 ? 0.95 : 0.6;
        const alpha = tier > 0.95 ? 0.88 : tier > 0.6 ? 0.46 : 0.22;

        sCtx.beginPath();
        sCtx.arc(x, y, radius, 0, Math.PI * 2);
        sCtx.fillStyle = `rgba(247, 247, 248, ${alpha})`;
        sCtx.fill();
      }
    }

    drawStarfield();
    window.addEventListener('resize', () => {
      clearTimeout(starTimer);
      starTimer = setTimeout(drawStarfield, 140);
    });
  }

  // 2. Polar Planet Rim Canvas Fallback (always visible immediately + mobile/reduced-motion)
  const rimCanvas = document.getElementById('planet-rim-canvas');
  if (rimCanvas) {
    const rCtx = rimCanvas.getContext('2d');
    function drawPlanetRim() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = rimCanvas.getBoundingClientRect();
      const w = Math.max(rect.width, 320);
      const h = Math.max(rect.height, 300);
      rimCanvas.width = Math.floor(w * dpr);
      rimCanvas.height = Math.floor(h * dpr);
      rCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rCtx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const radius = Math.max(w * 0.78, 720);
      const cy = -radius + Math.min(h * 0.43, 295);

      const outerGrad = rCtx.createRadialGradient(cx, cy, radius * 0.94, cx, cy, radius * 1.16);
      outerGrad.addColorStop(0.0, 'rgba(116, 87, 255, 0)');
      outerGrad.addColorStop(0.28, 'rgba(143, 120, 255, 0.48)');
      outerGrad.addColorStop(0.45, 'rgba(233, 228, 255, 0.85)');
      outerGrad.addColorStop(0.56, 'rgba(116, 87, 255, 0.34)');
      outerGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

      rCtx.fillStyle = outerGrad;
      rCtx.fillRect(0, 0, w, h);

      rCtx.save();
      rCtx.beginPath();
      rCtx.arc(cx, cy, radius, 0, Math.PI * 2);
      rCtx.fillStyle = '#100b21';
      rCtx.fill();

      rCtx.lineWidth = 2.2;
      const strokeGrad = rCtx.createLinearGradient(cx - w * 0.45, 0, cx + w * 0.45, 0);
      strokeGrad.addColorStop(0, 'rgba(116, 87, 255, 0.05)');
      strokeGrad.addColorStop(0.25, 'rgba(143, 120, 255, 0.65)');
      strokeGrad.addColorStop(0.5, 'rgba(233, 228, 255, 0.95)');
      strokeGrad.addColorStop(0.75, 'rgba(143, 120, 255, 0.65)');
      strokeGrad.addColorStop(1, 'rgba(116, 87, 255, 0.05)');
      rCtx.strokeStyle = strokeGrad;
      rCtx.stroke();
      rCtx.restore();
    }

    drawPlanetRim();
    window.addEventListener('resize', drawPlanetRim);
  }

  // 3. Desktop Royal Violet Glow Video (screen-blended, 0.8s fade-in when ready)
  const glowVideo = document.getElementById('planet-glow-video');
  if (glowVideo && !prefersReducedMotion) {
    const isDesktopLandscape = () => window.innerWidth > 900 && window.innerWidth >= window.innerHeight;
    if (isDesktopLandscape()) {
      const revealVideo = () => glowVideo.classList.add('ready');
      glowVideo.addEventListener('canplay', revealVideo, { once: true });
      glowVideo.play().then(revealVideo).catch(() => {});
    }
  }

  // 4. Interactive Portfolio Command Dashboard Switcher (Home Page)
  const dashTabs = document.querySelectorAll('[data-dash-tab]');
  if (dashTabs.length) {
    const dashData = {
      overview: {
        crumb: 'Overview',
        stat1Label: 'Ventures & Active Brands',
        stat1Val: '03 Brands',
        stat1Badge: 'CHAEN · VYNTRO · BLOOM',
        stat2Label: 'Selected Digital & Creative Projects',
        stat2Val: '04 Projects',
        stat2Badge: 'Web · Apps · Branding',
        chartTitle: 'Creative & Digital Output',
        chartSub: 'Design · Web · Brand Systems',
        rows: [
          ['Primary Focus', 'Brand & Web Design'],
          ['Flagship Apparel', 'CHAEN CLOTHING'],
          ['Creative Studio', 'VYNTRO CREATIVES'],
          ['Base Location', 'Sri Lanka']
        ]
      },
      ventures: {
        crumb: 'Businesses & Brands',
        stat1Label: 'E-Commerce & Apparel',
        stat1Val: 'CHAEN CLOTHING',
        stat1Badge: 'Founder',
        stat2Label: 'Design & Web Agency',
        stat2Val: 'VYNTRO CREATIVES',
        stat2Badge: 'Creative Director',
        chartTitle: 'Venture Ecosystem Reach',
        chartSub: 'Apparel · Design · Events',
        rows: [
          ['CHAEN CLOTHING', 'Online Clothing Brand'],
          ['VYNTRO CREATIVES', 'Graphic & Web Design'],
          ['BLOOM CREATIVES', 'Visual Gallery Showcase'],
          ['Event Planning', 'DJ Shows & Music Events']
        ]
      },
      projects: {
        crumb: 'Projects & Builds',
        stat1Label: 'Productivity App Concept',
        stat1Val: 'LifeFlow',
        stat1Badge: 'Supabase · App',
        stat2Label: 'Interactive Web Builds',
        stat2Val: 'VYNTRO & BLOOM',
        stat2Badge: 'HTML · CSS · JS',
        chartTitle: 'Project Architecture Stack',
        chartSub: 'Front-End · UI · Product',
        rows: [
          ['01 · LifeFlow', 'Daily Organization App'],
          ['02 · VYNTRO Portfolio', 'Creative Services Site'],
          ['03 · BLOOM CREATIVES', 'Interactive Gallery Web'],
          ['04 · CHAEN CLOTHING', 'Brand & Marketing']
        ]
      },
      skills: {
        crumb: 'Capabilities & Stack',
        stat1Label: 'Visual & Photo Suite',
        stat1Val: 'Photoshop · Lightroom',
        stat1Badge: 'Visual Design',
        stat2Label: 'Web Development Stack',
        stat2Val: 'HTML · CSS · JS · PHP',
        stat2Badge: 'Responsive UI',
        chartTitle: 'Multidisciplinary Craft',
        chartSub: 'Design + Code + Strategy',
        rows: [
          ['Visual Design', 'Posters & Social Media'],
          ['Web Engineering', 'HTML, CSS, JS, PHP'],
          ['Brand Strategy', 'Identity & Direction'],
          ['Next Milestone', 'French Language Study']
        ]
      }
    };

    const elCrumb = document.getElementById('dash-crumb');
    const elS1Label = document.getElementById('dash-s1-label');
    const elS1Val = document.getElementById('dash-s1-val');
    const elS1Badge = document.getElementById('dash-s1-badge');
    const elS2Label = document.getElementById('dash-s2-label');
    const elS2Val = document.getElementById('dash-s2-val');
    const elS2Badge = document.getElementById('dash-s2-badge');
    const elChartTitle = document.getElementById('dash-chart-title');
    const elChartSub = document.getElementById('dash-chart-sub');
    const elRows = document.getElementById('dash-rows');

    dashTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-dash-tab');
        const info = dashData[key];
        if (!info) return;

        dashTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        if (elCrumb) elCrumb.textContent = info.crumb;
        if (elS1Label) elS1Label.textContent = info.stat1Label;
        if (elS1Val) elS1Val.textContent = info.stat1Val;
        if (elS1Badge) elS1Badge.textContent = info.stat1Badge;
        if (elS2Label) elS2Label.textContent = info.stat2Label;
        if (elS2Val) elS2Val.textContent = info.stat2Val;
        if (elS2Badge) elS2Badge.textContent = info.stat2Badge;
        if (elChartTitle) elChartTitle.textContent = info.chartTitle;
        if (elChartSub) elChartSub.textContent = info.chartSub;
        if (elRows) {
          elRows.innerHTML = info.rows
            .map(([k, v]) => `<div class="dash-row-item"><span>${k}</span><strong>${v}</strong></div>`)
            .join('');
        }
      });
    });
  }

  // 5. Mobile Navigation Toggle
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      toggle.textContent = isOpen ? '×' : '☰';
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      });
    });
  }

  // 6. Scroll Reveal Observer
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

  // 7. Dynamic Footer Year & Mailto Contact Form
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();
      const subject = encodeURIComponent('Portfolio enquiry from ' + name);
      const body = encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
      window.location.href = 'mailto:?subject=' + subject + '&body=' + body;
    });
  }
})();
