/**
 * tabs.js
 * Reads data-tab blocks from .article__body and builds tab navigation.
 * Topic files only need data-tab wrapper divs - no other tab markup.
 */

const TAB_CONFIG = [
  { id: 'notes',     label: 'Notes',     icon: 'book-open'    },
  { id: 'mcq',       label: 'MCQs',      icon: 'check-circle' },
  { id: 'interview', label: 'Interview', icon: 'briefcase'    },
  { id: 'practice',  label: 'Practice',  icon: 'pencil'       },
];

const TAB_STATE_PREFIX = 'rp_tab_';


// ─── INIT ─────────────────────────────────────────────────────

function initTabs() {
  // .article is the <article> element
  // .article__body is the div inside it that holds content
  const articleEl = document.querySelector('.article');
  const bodyEl    = document.querySelector('.article__body');
  if (!articleEl || !bodyEl) return;

  // Find data-tab blocks that exist and are non-empty
  const activeTabs = TAB_CONFIG.filter(tab => {
    const block = bodyEl.querySelector(`[data-tab="${tab.id}"]`);
    return block && block.textContent.trim().length > 0;
  });

  // If only one tab or none, strip data-tab attributes and show content normally
  if (activeTabs.length <= 1) {
    bodyEl.querySelectorAll('[data-tab]').forEach(b => b.removeAttribute('data-tab'));
    return;
  }

  const topicId    = document.querySelector('main[data-topic-id]')?.dataset.topicId || null;
  const savedTab   = topicId ? sessionStorage.getItem(TAB_STATE_PREFIX + topicId) : null;
  const defaultTab = (savedTab && activeTabs.find(t => t.id === savedTab))
    ? savedTab
    : activeTabs[0].id;

  buildTabNav(articleEl, bodyEl, activeTabs, defaultTab, topicId);
  buildTabPanels(bodyEl, activeTabs, defaultTab);
}


// ─── BUILD TAB NAV ────────────────────────────────────────────

function buildTabNav(articleEl, bodyEl, tabs, activeTabId, topicId) {
  const nav = document.createElement('div');
  nav.className = 'topic-tabs';
  nav.setAttribute('role', 'tablist');
  nav.setAttribute('aria-label', 'Topic sections');

  nav.innerHTML = tabs.map(tab => {
    const isActive = tab.id === activeTabId;
    return `<button
      class="topic-tab ${isActive ? 'is-active' : ''}"
      role="tab"
      aria-selected="${isActive}"
      aria-controls="panel-${tab.id}"
      id="tab-${tab.id}"
      data-tab-target="${tab.id}"
      tabindex="${isActive ? '0' : '-1'}"
    ><i data-lucide="${tab.icon}" style="width:14px;height:14px;vertical-align:middle;margin-right:5px;"></i>${tab.label}</button>`;
  }).join('');

  // Insert nav between .article__header and .article__body
  articleEl.insertBefore(nav, bodyEl);

  // Wire click events
  nav.querySelectorAll('.topic-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tabTarget, topicId));
  });

  // Keyboard arrow navigation
  nav.addEventListener('keydown', e => {
    const btns = [...nav.querySelectorAll('.topic-tab')];
    const idx  = btns.indexOf(document.activeElement);
    if (idx === -1) return;
    let next = -1;
    if (e.key === 'ArrowRight') next = (idx + 1) % btns.length;
    if (e.key === 'ArrowLeft')  next = (idx - 1 + btns.length) % btns.length;
    if (next !== -1) { e.preventDefault(); btns[next].focus(); btns[next].click(); }
  });

  // Render Lucide icons with retry for CDN load timing
  tryRenderIcons();
}


// ─── BUILD TAB PANELS ─────────────────────────────────────────

function buildTabPanels(bodyEl, tabs, activeTabId) {
  // Collect the data-tab blocks BEFORE touching the DOM
  const collected = [];
  tabs.forEach(tab => {
    const block = bodyEl.querySelector(`[data-tab="${tab.id}"]`);
    if (!block) return;
    block.removeAttribute('data-tab');
    collected.push({ tab, block });
  });

  // Build panels wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'topic-tab-panels';

  collected.forEach(({ tab, block }) => {
    const panel = document.createElement('div');
    panel.className = `topic-tab-panel ${tab.id === activeTabId ? 'is-active' : ''}`;
    panel.id        = `panel-${tab.id}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `tab-${tab.id}`);
    panel.setAttribute('data-panel', tab.id);
    panel.appendChild(block);
    wrapper.appendChild(panel);
  });

  // Clear body and append wrapper
  // Use replaceChildren if available (modern browsers), else manual loop
  if (typeof bodyEl.replaceChildren === 'function') {
    bodyEl.replaceChildren(wrapper);
  } else {
    while (bodyEl.firstChild) bodyEl.removeChild(bodyEl.firstChild);
    bodyEl.appendChild(wrapper);
  }

  // Tell quiz.js panels are ready
  if (typeof initQuiz === 'function') initQuiz();
}


// ─── SWITCH TAB ───────────────────────────────────────────────

function switchTab(tabId, topicId) {
  document.querySelectorAll('.topic-tab-panel').forEach(panel => {
    panel.classList.toggle('is-active', panel.id === `panel-${tabId}`);
  });

  document.querySelectorAll('.topic-tab').forEach(btn => {
    const active = btn.dataset.tabTarget === tabId;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
    btn.setAttribute('tabindex', active ? '0' : '-1');
  });

  // Hide TOC on non-notes tabs to prevent layout width shifting
  const tocCol = document.querySelector('.toc-col');
  if (tocCol) tocCol.classList.toggle('is-hidden', tabId !== 'notes');

  if (topicId) sessionStorage.setItem(TAB_STATE_PREFIX + topicId, tabId);

  if (tabId === 'notes' && typeof buildTOC === 'function') {
    setTimeout(buildTOC, 50);
  }
}


// ─── LUCIDE HELPER ────────────────────────────────────────────

function tryRenderIcons() {
  const ready = () => window.lucide && typeof window.lucide.createIcons === 'function';
  if (ready()) { window.lucide.createIcons(); return; }
  let n = 0;
  const t = setInterval(() => {
    if (ready())        { clearInterval(t); window.lucide.createIcons(); }
    else if (++n >= 60)   clearInterval(t);
  }, 50);
}


// ─── INIT ON DOM READY ────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
});
