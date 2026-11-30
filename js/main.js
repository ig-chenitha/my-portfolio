(() => {
  'use strict';
  const canvas = document.getElementById('starfield-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let resizeTimer;
    function drawStars() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth, h = window.innerHeight;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      let seed = 13374209;
      const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      const count = Math.floor((w * h) / 4800);
      for (let i = 0; i < count; i++) {
        const x = rand() * w, y = rand() * h, t = rand();
        ctx.beginPath(); ctx.arc(x, y, t > .94 ? 1.45 : t > .72 ? 1 : .65, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(247,247,248,' + (t > .94 ? .85 : t > .6 ? .48 : .24) + ')'; ctx.fill();
      }
    }
    drawStars();
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawStars, 120); });
  }
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      toggle.textContent = open ? '×' : '☰';
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileNav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰';
    }));
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
  }, {threshold: .08}) : null;
  document.querySelectorAll('.reveal').forEach(el => observer ? observer.observe(el) : el.classList.add('visible'));
  const toast = document.querySelector('.toast');
  document.querySelectorAll('[data-toast]').forEach(el => el.addEventListener('click', () => {
    if (!toast) return; toast.textContent = el.getAttribute('data-toast'); toast.classList.add('show');
    window.clearTimeout(window.__portfolioToast); window.__portfolioToast = window.setTimeout(() => toast.classList.remove('show'), 2200);
  }));
  const form = document.querySelector('#contact-form');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent('Portfolio enquiry from ' + name);
    const body = encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
    window.location.href = 'mailto:hello@chenitha.com?subject=' + subject + '&body=' + body;
  });
  const year = document.querySelector('[data-year]'); if (year) year.textContent = new Date().getFullYear();
})();