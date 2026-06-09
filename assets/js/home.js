/**
 * home.js
 * ─────────────────────────────────────────────────────────────
 * Homepage-specific logic.
 *
 * Responsibilities:
 *  - Render curriculum grid from NAV_CONFIG
 *  - Topbar scroll shadow effect
 *  - Mobile nav drawer open/close
 *
 * Depends on: navigation.js, app.js
 * Only loaded on index.html.
 * ─────────────────────────────────────────────────────────────
 */


// ─── RENDER CURRICULUM GRID ───────────────────────────────────
// Builds the 10-section grid from NAV_CONFIG so it never goes
// out of sync with navigation.js.

function renderCurriculumGrid() {
  const grid = document.getElementById('curriculum-grid');
  if (!grid) return;

  grid.innerHTML = NAV_CONFIG.sections.map(section => {
    const topicCount = section.topics.length;
    const firstTopic = section.topics[0];
    const href = firstTopic ? `${section.folder}/${firstTopic.id}.html` : '#';

    return `
      <a href="${href}" class="curriculum-card">
        <div class="curriculum-card__icon">${section.icon}</div>
        <div class="curriculum-card__body">
          <div class="curriculum-card__title">${section.title}</div>
          <div class="curriculum-card__meta">${topicCount} topics</div>
        </div>
        <span class="curriculum-card__arrow">→</span>
      </a>
    `;
  }).join('');
}


// ─── TOPBAR SCROLL EFFECT ─────────────────────────────────────

function initTopbarScroll() {
  const topbar = document.getElementById('home-topbar');
  if (!topbar) return;

  const handler = () => {
    topbar.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', handler, { passive: true });
  handler(); // run once on load
}


// ─── MOBILE NAV ───────────────────────────────────────────────

function initMobileNav() {
  const btn     = document.getElementById('mobile-nav-btn');
  const drawer  = document.getElementById('mobile-nav-drawer');
  const overlay = document.getElementById('mobile-nav-overlay');
  if (!btn || !drawer) return;

  const open = () => {
    drawer.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    btn.setAttribute('aria-expanded', 'true');
  };

  const close = () => {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    btn.setAttribute('aria-expanded', 'false');
  };

  btn.addEventListener('click', () => {
    drawer.classList.contains('open') ? close() : open();
  });

  overlay?.addEventListener('click', close);

  // Close drawer when a nav link is clicked
  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', close);
  });
}


// ─── SMOOTH SCROLL FOR ANCHOR LINKS ──────────────────────────

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 70; // topbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}


// ─── INIT ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderCurriculumGrid();
  initTopbarScroll();
  initMobileNav();
  initSmoothScroll();
});
