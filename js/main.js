/* ==========================================================================
   CHEN / BLOOM — INTERACTIVE FUNCTIONALITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // No custom cursor: use the browser's default pointer.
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

    galleryItems.forEach((item) => item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); }
    }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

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
          <span style="color:#9dff4f; font-size:1.05rem; letter-spacing:2px;">${starsStr}</span>
        </div>
        <p style="color:#D4D4D8; font-size:0.9rem;">"${escapeHtml(message)}"</p>
      `;

      reviewsList.prepend(card);
      feedbackForm.reset();
      ratingInput.value = '5';
      starSpans.forEach((s) => s.classList.add('active'));

      const status = document.getElementById('fbStatus');
      if (status) {
        status.textContent = 'Thank you! This preview is visible only to you and is not saved.';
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
      const v = (id) => document.getElementById(id).value.trim();
      const subject = `Project inquiry: ${v('cCategory')}`;
      const body = `${v('cDetails')}\n\n${v('cName')}\n${v('cEmail')}`;
      window.location.href = `mailto:bloom.creativesss@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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

// Fade sections in as they scroll into view
document.addEventListener('DOMContentLoaded', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.add('in');
    // hand hover transitions back to the card once it has appeared
    setTimeout(() => e.target.classList.remove('reveal', 'in'), 800);
  }), { threshold: 0.1 });
  document.querySelectorAll('.project-card,.pricing-card,.gallery-item,.glass-card,.cta').forEach((el) => {
    el.classList.add('reveal');
    io.observe(el);
  });
});
