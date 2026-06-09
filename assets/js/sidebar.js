/**
 * sidebar.js
 * Sidebar with:
 * - Collapse toggle INSIDE sidebar header
 * - Section icons visible when collapsed (flyout on hover)
 * - SVG icons inline (no Lucide dependency for sidebar)
 * - Clear visual distinction between sections and topics
 */

// ─── SECTION ICONS (inline SVG - no CDN dependency) ──────────
const SECTION_ICONS = {
  '01-introduction':         '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>',
  '02-powerbi-fundamentals': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>',
  '03-power-query':          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
  '04-data-modeling':        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  '05-dax':                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h8M8 10h8M8 14h4"/></svg>',
  '06-visualizations':       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21.21 15.89A10 10 0 118 2.83"/><path d="M22 12A10 10 0 0012 2v10z"/></svg>',
  '07-dashboard-design':     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  '08-projects':             '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>',
  '09-interview-preparation':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>',
  '10-career-guidance':      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
};

const SOCIAL_ICONS = {
  linkedin:  '<svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>',
  github:    '<svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
};

const CHEVRON_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="13" height="13"><path d="M6 4l4 4-4 4"/></svg>';
const TICK_SVG    = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="11" height="11"><path d="M2 6l3 3 5-5"/></svg>';
const MENU_SVG    = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="16" height="16"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
const COLLAPSE_SVG= '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="15" height="15"><path d="M15 18l-6-6 6-6"/></svg>';
const EXPAND_SVG  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="15" height="15"><path d="M9 18l6-6-6-6"/></svg>';


// ─── PATH RESOLUTION ──────────────────────────────────────────

function getBasePath() {
  const path  = window.location.pathname.replace(/\\/g, '/');
  const parts = path.split('/').filter(Boolean);
  return parts.indexOf('content') !== -1 ? '../../' : '';
}

function resolveTopicPath(sectionFolder, topicId) {
  return `${getBasePath()}${sectionFolder}/${topicId}.html`;
}

function resolveHomePath() {
  const base = getBasePath();
  return base ? `${base}index.html` : 'index.html';
}


// ─── FLYOUT ───────────────────────────────────────────────────

let flyoutTimer  = null;
let activeFlyout = null;

function showFlyout(triggerEl, section) {
  clearTimeout(flyoutTimer);
  hideFlyoutImmediate();

  const flyout = document.createElement('div');
  flyout.className = 'sidebar__flyout';
  flyout.id = 'sidebar-flyout';

  const currentTopicId = getCurrentTopicId();

  flyout.innerHTML = `
    <div class="sidebar__flyout-title">${section.title}</div>
    <div class="sidebar__flyout-topics">
      ${section.topics.map(topic => {
        const isActive = topic.id === currentTopicId;
        const isDone   = Store.isComplete(topic.id);
        const href     = resolveTopicPath(section.folder, topic.id);
        return `<a href="${href}" class="sidebar__flyout-topic ${isActive ? 'is-active' : ''}">
          <span class="sidebar__flyout-indicator">${isDone ? TICK_SVG : ''}</span>
          <span>${topic.title}</span>
        </a>`;
      }).join('')}
    </div>
  `;

  const rect = triggerEl.getBoundingClientRect();
  flyout.style.top = `${rect.top}px`;
  document.body.appendChild(flyout);
  activeFlyout = flyout;

  flyout.addEventListener('mouseenter', () => clearTimeout(flyoutTimer));
  flyout.addEventListener('mouseleave', () => { flyoutTimer = setTimeout(hideFlyoutImmediate, 150); });
}

function hideFlyout() {
  flyoutTimer = setTimeout(hideFlyoutImmediate, 150);
}

function hideFlyoutImmediate() {
  clearTimeout(flyoutTimer);
  if (activeFlyout) { activeFlyout.remove(); activeFlyout = null; }
}


// ─── BUILD SIDEBAR ────────────────────────────────────────────

function buildSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const currentTopicId = getCurrentTopicId();
  const openSections   = Store.getOpenSections();
  const { instructor } = NAV_CONFIG;

  // Auto-open section containing active topic
  const activeSection = getSectionByTopicId(currentTopicId);
  if (activeSection && !openSections.includes(activeSection.id)) {
    openSections.push(activeSection.id);
    Store.saveOpenSections(openSections);
  }

  const overallPct = Progress.overallPercent();
  const homePath   = resolveHomePath();

  sidebar.innerHTML = `

    <!-- Header with logo, brand, and collapse button -->
    <div class="sidebar__header">
      <a href="${homePath}" class="sidebar__brand-link" title="Home">
        <div class="sidebar__logo">RP</div>
        <div class="sidebar__brand">
          <div class="sidebar__brand-name"><span style="color:var(--brand-primary);font-weight:800;">PowerBI</span><span style="color:rgba(255,255,255,0.5);font-weight:400;">byRohan</span></div>
          <div class="sidebar__brand-sub">Free Power BI Course</div>
        </div>
      </a>
      <button class="sidebar__collapse-btn" id="sidebar-toggle" aria-label="Collapse sidebar">
        ${COLLAPSE_SVG}
      </button>
    </div>

    <!-- Overall progress -->
    <div class="sidebar__progress">
      <div class="sidebar__progress-label">
        <span class="sidebar__progress-text">Overall Progress</span>
        <span class="sidebar__progress-pct" id="sidebar-overall-pct">${overallPct}%</span>
      </div>
      <div class="sidebar__progress-track">
        <div class="sidebar__progress-fill" id="sidebar-progress-fill" style="width:${overallPct}%"></div>
      </div>
    </div>

    <!-- Search -->
    <div class="sidebar__search">
      <div class="sidebar__search-input-wrap">
        <span class="sidebar__search-icon">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="13" height="13"><circle cx="6.5" cy="6.5" r="4"/><path d="M11 11l2.5 2.5"/></svg>
        </span>
        <input type="search" class="sidebar__search-input" id="sidebar-search"
          placeholder="Search topics..." autocomplete="off" spellcheck="false" />
      </div>
    </div>

    <div class="sidebar__search-results" id="sidebar-search-results"></div>

    <!-- Navigation -->
    <nav class="sidebar__nav" id="sidebar-nav" aria-label="Course navigation">
      ${buildSectionsHTML(openSections, currentTopicId)}
    </nav>

    <!-- Footer -->
    <div class="sidebar__footer">
      <div class="sidebar__instructor">
        <div class="sidebar__avatar">RP</div>
        <div class="sidebar__instructor-info">
          <div class="sidebar__instructor-name">${instructor.name}</div>
          <div class="sidebar__instructor-role">Power BI Instructor</div>
        </div>
      </div>
      <div class="sidebar__social">
        <a href="${instructor.social.linkedin}" target="_blank" rel="noopener" class="sidebar__social-link" title="LinkedIn">${SOCIAL_ICONS.linkedin}</a>
        <a href="${instructor.social.github}"   target="_blank" rel="noopener" class="sidebar__social-link" title="GitHub">${SOCIAL_ICONS.github}</a>
        <a href="${instructor.social.instagram}"target="_blank" rel="noopener" class="sidebar__social-link" title="Instagram">${SOCIAL_ICONS.instagram}</a>
      </div>
    </div>
  `;

  wireSectionEvents();
  wireSearchEvents();
  wireCollapseButton();
  wireCollapsedFlyouts();
}


// ─── BUILD SECTIONS ───────────────────────────────────────────

function buildSectionsHTML(openSections, currentTopicId) {
  return NAV_CONFIG.sections.map(section => {
    const isOpen   = openSections.includes(section.id);
    const pct      = Progress.sectionPercent(section.id);
    const iconSVG  = SECTION_ICONS[section.id] || SECTION_ICONS['01-introduction'];

    return `
      <div class="sidebar__section ${isOpen ? 'is-open' : ''}" data-section-id="${section.id}">
        <div class="sidebar__section-header" role="button" aria-expanded="${isOpen}" tabindex="0" data-section-id="${section.id}">
          <span class="sidebar__section-icon">${iconSVG}</span>
          <span class="sidebar__section-title">${section.title}</span>
          <div class="sidebar__section-meta">
            ${pct > 0 ? `<span class="sidebar__section-pct">${pct}%</span>` : ''}
            <span class="sidebar__section-chevron">${CHEVRON_SVG}</span>
          </div>
        </div>
        <div class="sidebar__topics" role="list">
          ${buildTopicsHTML(section, currentTopicId)}
        </div>
      </div>
    `;
  }).join('');
}


// ─── BUILD TOPICS ─────────────────────────────────────────────

function buildTopicsHTML(section, currentTopicId) {
  return section.topics.map(topic => {
    const isActive = topic.id === currentTopicId;
    const isDone   = Store.isComplete(topic.id);
    const href     = resolveTopicPath(section.folder, topic.id);

    return `
      <a href="${href}"
        class="sidebar__topic ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}"
        role="listitem" data-topic-id="${topic.id}"
        aria-current="${isActive ? 'page' : 'false'}" title="${topic.title}">
        <span class="sidebar__topic-dot"></span>
        <span class="sidebar__topic-title">${topic.title}</span>
        <span class="sidebar__topic-tick">${isDone ? TICK_SVG : ''}</span>
      </a>
    `;
  }).join('');
}


// ─── WIRE EVENTS ──────────────────────────────────────────────

function wireSectionEvents() {
  document.querySelectorAll('.sidebar__section-header').forEach(header => {
    const section   = header.closest('.sidebar__section');
    const sectionId = header.dataset.sectionId;
    if (!sectionId) return;

    const toggle = () => {
      const open    = Store.getOpenSections();
      const isOpen  = open.includes(sectionId);
      const newOpen = isOpen ? open.filter(id => id !== sectionId) : [...open, sectionId];
      Store.saveOpenSections(newOpen);
      section.classList.toggle('is-open', !isOpen);
      header.setAttribute('aria-expanded', String(!isOpen));
    };

    header.addEventListener('click', toggle);
    header.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
}

function wireCollapseButton() {
  document.getElementById('sidebar-toggle')?.addEventListener('click', () => {
    Sidebar.toggle();
    // Update icon direction
    const btn = document.getElementById('sidebar-toggle');
    if (btn) btn.innerHTML = Sidebar.isCollapsed() ? EXPAND_SVG : COLLAPSE_SVG;
  });
}

function wireCollapsedFlyouts() {
  document.querySelectorAll('.sidebar__section-header').forEach(header => {
    const sectionId = header.dataset.sectionId;
    const section   = NAV_CONFIG.sections.find(s => s.id === sectionId);
    if (!section) return;

    header.addEventListener('mouseenter', () => {
      if (!document.getElementById('sidebar')?.classList.contains('collapsed')) return;
      showFlyout(header, section);
    });
    header.addEventListener('mouseleave', () => {
      if (!document.getElementById('sidebar')?.classList.contains('collapsed')) return;
      hideFlyout();
    });
  });
}


// ─── SEARCH ───────────────────────────────────────────────────

function wireSearchEvents() {
  const input   = document.getElementById('sidebar-search');
  const results = document.getElementById('sidebar-search-results');
  if (!input || !results) return;

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => renderSearchResults(input.value.trim(), results), 180);
  });
  document.addEventListener('click', e => {
    if (!input.contains(e.target) && !results.contains(e.target))
      results.classList.remove('is-visible');
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { results.classList.remove('is-visible'); input.value = ''; }
  });
}

function renderSearchResults(query, container) {
  if (!query || query.length < 2) { container.classList.remove('is-visible'); container.innerHTML = ''; return; }

  const lower   = query.toLowerCase();
  const matched = getAllTopics().filter(t =>
    t.title.toLowerCase().includes(lower) || t.sectionTitle.toLowerCase().includes(lower)
  ).slice(0, 8);

  if (matched.length === 0) {
    container.innerHTML = `<div class="sidebar__search-empty">No results for "${query}"</div>`;
    container.classList.add('is-visible');
    return;
  }

  container.innerHTML = matched.map(topic => {
    const section = NAV_CONFIG.sections.find(s => s.id === topic.sectionId);
    const href    = section ? resolveTopicPath(section.folder, topic.id) : '#';
    return `
      <a href="${href}" class="sidebar__search-result-item">
        <span class="sidebar__search-result-title">${highlightMatch(topic.title, query)}</span>
        <span class="sidebar__search-result-section">${topic.sectionTitle}</span>
      </a>
    `;
  }).join('');
  container.classList.add('is-visible');
}

function highlightMatch(text, query) {
  return text.replace(new RegExp(`(${escapeRegex(query)})`, 'gi'), '<mark>$1</mark>');
}
function escapeRegex(str) { return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }


// ─── PROGRESS REFRESH ─────────────────────────────────────────

function refreshSidebarProgress() {
  const pct   = Progress.overallPercent();
  const fill  = document.getElementById('sidebar-progress-fill');
  const pctEl = document.getElementById('sidebar-overall-pct');
  if (fill)  fill.style.width  = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;

  document.querySelectorAll('.sidebar__section').forEach(sectionEl => {
    const sectionId = sectionEl.dataset.sectionId;
    if (!sectionId) return;
    const sPct    = Progress.sectionPercent(sectionId);
    const pctSpan = sectionEl.querySelector('.sidebar__section-pct');
    if (sPct > 0) {
      if (pctSpan) pctSpan.textContent = `${sPct}%`;
      else {
        const meta = sectionEl.querySelector('.sidebar__section-meta');
        if (meta) {
          const span = document.createElement('span');
          span.className = 'sidebar__section-pct';
          span.textContent = `${sPct}%`;
          meta.insertBefore(span, meta.firstChild);
        }
      }
    } else if (pctSpan) pctSpan.remove();
  });

  document.querySelectorAll('.sidebar__topic').forEach(topicEl => {
    const topicId = topicEl.dataset.topicId;
    if (!topicId) return;
    const isDone = Store.isComplete(topicId);
    const tick   = topicEl.querySelector('.sidebar__topic-tick');
    topicEl.classList.toggle('is-done', isDone);
    if (tick) tick.innerHTML = isDone ? TICK_SVG : '';
  });
}


// ─── INIT ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => { buildSidebar(); });
