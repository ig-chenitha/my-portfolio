/* ==========================================================================
   CHEN / VYNTRO CREATIVES — INTERACTIVE FUNCTIONALITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Small, upright lime pointer that follows the mouse on every page.
  let customCursor = document.querySelector('.figma-cursor');
  const supportsCustomCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (supportsCustomCursor) {
    if (!customCursor) {
      customCursor = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      customCursor.classList.add('figma-cursor');
      customCursor.setAttribute('viewBox', '0 0 24 32');
      customCursor.setAttribute('aria-hidden', 'true');
      customCursor.innerHTML = '<path d="M2 1.5V27L8.5 20.5L13.5 30.5L18 28.5L13 18.5H23L2 1.5Z" fill="#BCFF00" stroke="#09090b" stroke-width="1.6" stroke-linejoin="round"/>';
      document.body.appendChild(customCursor);
    }

    customCursor.setAttribute('width', '18');
    customCursor.setAttribute('height', '24');

    document.addEventListener('mousemove', (event) => {
      customCursor.style.left = `${event.clientX}px`;
      customCursor.style.top = `${event.clientY}px`;
      customCursor.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      customCursor.style.opacity = '0';
    });
  }
  // 1. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // 2. Projects Page Category Filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 3. Gallery Lightbox Modal
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');

  if (galleryItems.length > 0 && lightbox) {
    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        const title = item.getAttribute('data-title') || 'Design Showcase';
        lightboxImg.src = imgSrc;
        lightboxTitle.textContent = title;
        lightbox.classList.add('open');
      });
    });

    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('open');
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('open');
      }
    });
  }

  // 4. Interactive Feedback Form & Live Review Append
  const feedbackForm = document.getElementById('feedbackForm');
  const starSpans = document.querySelectorAll('#starRating span');
  const ratingInput = document.getElementById('ratingValue');
  const reviewsList = document.getElementById('reviewsList');

  if (starSpans.length > 0) {
    starSpans.forEach((star) => {
      star.addEventListener('click', () => {
        const val = parseInt(star.getAttribute('data-val'), 10);
        ratingInput.value = val;
        starSpans.forEach((s, idx) => {
          s.classList.toggle('active', idx < val);
        });
      });
    });
  }

  if (feedbackForm && reviewsList) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fbName').value.trim();
      const role = document.getElementById('fbRole').value.trim() || 'Client';
      const service = document.getElementById('fbService').value;
      const message = document.getElementById('fbMessage').value.trim();
      const rating = parseInt(ratingInput.value || '5', 10);

      if (!name || !message) return;

      const starsStr = '★'.repeat(rating) + '☆'.repeat(5 - rating);
      const card = document.createElement('div');
      card.className = 'glass-card';
      card.style.marginBottom = '18px';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <div>
            <strong style="color:#fff; font-size:1rem;">${escapeHtml(name)}</strong>
            <span style="color:#9A9AA2; font-size:0.82rem; display:block;">${escapeHtml(role)} • ${escapeHtml(service)}</span>
          </div>
          <span style="color:#BCFF00; font-size:1.05rem; letter-spacing:2px;">${starsStr}</span>
        </div>
        <p style="color:#D4D4D8; font-size:0.9rem;">"${escapeHtml(message)}"</p>
      `;

      reviewsList.prepend(card);
      feedbackForm.reset();
      ratingInput.value = '5';
      starSpans.forEach((s) => s.classList.add('active'));

      const status = document.getElementById('fbStatus');
      if (status) {
        status.textContent = 'Thank you! Your feedback has been published live.';
        status.style.display = 'block';
      }
    });
  }

  // 5. Contact Form Submission Feedback
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('contactStatus');
      if (status) {
        status.style.display = 'block';
      }
      contactForm.reset();
    });
  }
});

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}
