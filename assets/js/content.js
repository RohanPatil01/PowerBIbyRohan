/**
 * content.js
 * Handles: TOC, breadcrumb, prev/next, reading progress,
 * interview card accordion.
 *
 * MCQ logic moved to quiz.js.
 * Tab logic moved to tabs.js.
 *
 * Depends on: navigation.js, app.js
 */


// ─── PATH RESOLUTION ──────────────────────────────────────────

function getContentBasePath() {
  const path  = window.location.pathname.replace(/\\/g, '/');
  const parts = path.split('/').filter(Boolean);
  return parts.indexOf('content') !== -1 ? '../../' : '';
}


// ─── READING PROGRESS BAR ─────────────────────────────────────

function initReadingProgress() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;
  const update = () => {
    const doc    = document.documentElement;
    const scroll = doc.scrollTop || document.body.scrollTop;
    const height = doc.scrollHeight - doc.clientHeight;
    const pct    = height <= 0 ? 100 : Math.min(100, Math.round((scroll / height) * 100));
    bar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}


// ─── TABLE OF CONTENTS ────────────────────────────────────────
// Scans only the notes tab panel for headings.
// Called on page load and again when switching back to Notes tab.

function buildTOC() {
  const tocList = document.getElementById('toc-list');
  if (!tocList) return;

  // Prefer the notes panel if tabs are active, otherwise scan full body
  const notesPanel = document.getElementById('panel-notes');
  const scanTarget = notesPanel || document.querySelector('.article__body');
  if (!scanTarget) return;

  const headings = scanTarget.querySelectorAll('h2, h3');
  if (headings.length === 0) {
    document.querySelector('.toc-col')?.style.setProperty('display', 'none');
    return;
  }

  headings.forEach((h, i) => {
    if (!h.id) h.id = `heading-${i}`;
  });

  tocList.innerHTML = Array.from(headings).map(h => `
    <a href="#${h.id}"
      class="toc__link ${h.tagName === 'H3' ? 'toc__link--sub' : ''}"
      data-toc-target="${h.id}"
    >${h.textContent}</a>
  `).join('');

  tocList.querySelectorAll('.toc__link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(link.dataset.tocTarget);
      if (!target) return;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    });
  });

  initTOCScroll();
}


// ─── ACTIVE TOC HIGHLIGHT ─────────────────────────────────────

function initTOCScroll() {
  const links = document.querySelectorAll('.toc__link[data-toc-target]');
  if (links.length === 0) return;

  const topbarH = parseInt(
    getComputedStyle(document.documentElement)
      .getPropertyValue('--topbar-height')
  ) || 60;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('is-active'));
        document.querySelector(
          `.toc__link[data-toc-target="${entry.target.id}"]`
        )?.classList.add('is-active');
      }
    });
  }, { rootMargin: `-${topbarH}px 0px -70% 0px` });

  links.forEach(link => {
    const el = document.getElementById(link.dataset.tocTarget);
    if (el) observer.observe(el);
  });
}


// ─── BREADCRUMB ───────────────────────────────────────────────

function buildBreadcrumb() {
  const container = document.getElementById('breadcrumb');
  if (!container) return;

  const topicId = getPageTopicId();
  if (!topicId) return;

  const section = getSectionByTopicId(topicId);
  const topic   = getAllTopics().find(t => t.id === topicId);
  if (!section || !topic) return;

  const base = getContentBasePath();
  container.innerHTML = `
    <a href="${base}index.html"
      class="topbar__breadcrumb-item topbar__breadcrumb-item--home">Home</a>
    <span class="topbar__breadcrumb-sep">&#8250;</span>
    <span class="topbar__breadcrumb-item">${section.title}</span>
    <span class="topbar__breadcrumb-sep">&#8250;</span>
    <span class="topbar__breadcrumb-current">${topic.title}</span>
  `;
}


// ─── PREV / NEXT ──────────────────────────────────────────────

function buildPrevNext() {
  const container = document.getElementById('prev-next');
  if (!container) return;

  const topicId = getPageTopicId();
  if (!topicId) return;

  const { prev, next } = getPrevNext(topicId);
  const base = getContentBasePath();

  const makeBtn = (topic, direction) => {
    if (!topic) {
      return `<div class="prev-next__btn prev-next__btn--${direction} prev-next__btn--empty"></div>`;
    }
    const label = direction === 'prev' ? '&#8592; Previous Topic' : 'Next Topic &#8594;';
    return `
      <a href="${base}${topic.path}"
        class="prev-next__btn prev-next__btn--${direction}">
        <span class="prev-next__label">${label}</span>
        <span class="prev-next__title">${topic.title}</span>
        <span class="prev-next__section">${topic.sectionTitle}</span>
      </a>
    `;
  };

  container.innerHTML = makeBtn(prev, 'prev') + makeBtn(next, 'next');
}


// ─── INTERVIEW CARD ACCORDION ─────────────────────────────────

function initInterviewCards() {
  document.querySelectorAll('.interview-card').forEach(card => {
    const trigger = card.querySelector('.interview-card__question');
    if (!trigger) return;

    trigger.setAttribute('tabindex', '0');
    trigger.setAttribute('role', 'button');

    const toggle = () => {
      const isOpen = card.classList.contains('is-open');
      // Close all others first
      document.querySelectorAll('.interview-card.is-open').forEach(c => {
        c.classList.remove('is-open');
        c.querySelector('.interview-card__question')
          ?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        card.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    };

    trigger.addEventListener('click', toggle);
    trigger.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
}


// ─── HELPER ───────────────────────────────────────────────────

function getPageTopicId() {
  // Target main[data-topic-id] specifically.
  // Sidebar topic links also carry data-topic-id attributes so
  // a plain querySelector('[data-topic-id]') finds the active sidebar
  // link instead of the page's own topic id.
  return document.querySelector('main[data-topic-id]')?.dataset.topicId || null;
}


// ─── INIT ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  buildBreadcrumb();
  buildTOC();
  buildPrevNext();
  initReadingProgress();
  initInterviewCards();
});
