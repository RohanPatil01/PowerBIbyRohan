/**
 * app.js
 * Core application logic. Loaded on every page.
 * Depends on navigation.js being loaded first.
 *
 * Handles: theme, progress, bookmarks, copy buttons,
 * sidebar state, localStorage migration.
 *
 * localStorage strategy:
 *   rp_theme   - read before render, stays separate to avoid flash
 *   rp_sidebar - read before render, stays separate for same reason
 *   rp_progress - all student learning state (v2 schema)
 */


// ─── STORAGE KEYS ─────────────────────────────────────────────
const STORAGE = {
  THEME:    'rp_theme',
  SIDEBAR:  'rp_sidebar_collapsed',
  PROGRESS: 'rp_progress',
};


// ─── MIGRATION ────────────────────────────────────────────────
// Runs once. Converts old scattered keys to unified rp_progress v2.
// Safe to run repeatedly - exits immediately if already migrated.

function migrateStorage() {
  try {
    const raw = localStorage.getItem(STORAGE.PROGRESS);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Already on v2 schema - nothing to do
      if (parsed._version === 2) return;
    }

    // Read old keys
    const oldProgress  = JSON.parse(localStorage.getItem(STORAGE.PROGRESS) || '{}');
    const oldBookmarks = JSON.parse(localStorage.getItem('rp_bookmarks')    || '[]');
    const oldSections  = JSON.parse(localStorage.getItem('rp_open_sections')|| '[]');

    // Build v2 schema
    const v2 = {
      _version:     2,
      lastVisited:  null,
      bookmarks:    Array.isArray(oldBookmarks) ? oldBookmarks : [],
      openSections: Array.isArray(oldSections)  ? oldSections  : [],
      topics:       {},
    };

    // Migrate old topic entries
    if (oldProgress && typeof oldProgress === 'object' && !oldProgress._version) {
      Object.entries(oldProgress).forEach(([id, val]) => {
        if (val && val.done) {
          v2.topics[id] = {
            completed:     true,
            completedDate: val.date || null,
            quiz:          null,
          };
        }
      });
    }

    localStorage.setItem(STORAGE.PROGRESS, JSON.stringify(v2));
    localStorage.removeItem('rp_bookmarks');
    localStorage.removeItem('rp_open_sections');

  } catch (e) {
    // Migration failed - start fresh rather than break the site
    console.warn('Storage migration failed, resetting:', e);
    localStorage.setItem(STORAGE.PROGRESS, JSON.stringify({
      _version: 2, lastVisited: null, bookmarks: [],
      openSections: [], topics: {},
    }));
  }
}


// ─── PROGRESS STORE ───────────────────────────────────────────
// Single object that owns all reads and writes to rp_progress.
// All other modules (quiz.js, tabs.js, sidebar.js) call this.

const Store = {

  _data: null,

  _load() {
    if (this._data) return;
    try {
      const raw = localStorage.getItem(STORAGE.PROGRESS);
      this._data = raw ? JSON.parse(raw) : null;
      if (!this._data || this._data._version !== 2) {
        migrateStorage();
        this._data = JSON.parse(localStorage.getItem(STORAGE.PROGRESS));
      }
    } catch {
      this._data = {
        _version: 2, lastVisited: null, bookmarks: [],
        openSections: [], topics: {},
      };
    }
  },

  _save() {
    localStorage.setItem(STORAGE.PROGRESS, JSON.stringify(this._data));
  },

  // ── Topic helpers ──────────────────────────────────────────

  getTopic(topicId) {
    this._load();
    return this._data.topics[topicId] || null;
  },

  ensureTopic(topicId) {
    this._load();
    if (!this._data.topics[topicId]) {
      this._data.topics[topicId] = { completed: false, completedDate: null, quiz: null };
    }
    return this._data.topics[topicId];
  },

  isComplete(topicId) {
    return !!this.getTopic(topicId)?.completed;
  },

  markComplete(topicId) {
    const t = this.ensureTopic(topicId);
    t.completed     = true;
    t.completedDate = new Date().toISOString();
    this._save();
    this._syncCompleteUI(topicId, true);
  },

  markIncomplete(topicId) {
    const t = this.ensureTopic(topicId);
    t.completed     = false;
    t.completedDate = null;
    this._save();
    this._syncCompleteUI(topicId, false);
  },

  toggleComplete(topicId) {
    this.isComplete(topicId)
      ? this.markIncomplete(topicId)
      : this.markComplete(topicId);
  },

  // ── Quiz helpers ───────────────────────────────────────────

  getQuiz(topicId) {
    return this.getTopic(topicId)?.quiz || null;
  },

  saveQuizResult(topicId, { score, total }) {
    const t = this.ensureTopic(topicId);
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;

    if (!t.quiz) {
      t.quiz = { attempts: 0, bestScore: 0, lastScore: 0, lastAttemptDate: null };
    }

    t.quiz.attempts++;
    t.quiz.lastScore       = pct;
    t.quiz.lastAttemptDate = new Date().toISOString();
    if (pct > t.quiz.bestScore) t.quiz.bestScore = pct;

    // Auto-complete topic if score is perfect
    if (pct === 100 && !t.completed) {
      t.completed     = true;
      t.completedDate = new Date().toISOString();
    }

    this._save();
    return t.quiz;
  },

  // ── Section / overall helpers ──────────────────────────────

  sectionPercent(sectionId) {
    this._load();
    const section = NAV_CONFIG.sections.find(s => s.id === sectionId);
    if (!section) return 0;
    const total = section.topics.length;
    const done  = section.topics.filter(t => this.isComplete(t.id)).length;
    return total === 0 ? 0 : Math.round((done / total) * 100);
  },

  overallPercent() {
    this._load();
    const all  = getAllTopics();
    const done = all.filter(t => this.isComplete(t.id)).length;
    return all.length === 0 ? 0 : Math.round((done / all.length) * 100);
  },

  // ── Bookmarks ──────────────────────────────────────────────

  isBookmarked(topicId) {
    this._load();
    return this._data.bookmarks.includes(topicId);
  },

  toggleBookmark(topicId) {
    this._load();
    const idx = this._data.bookmarks.indexOf(topicId);
    if (idx === -1) this._data.bookmarks.push(topicId);
    else            this._data.bookmarks.splice(idx, 1);
    this._save();
    this._syncBookmarkUI(topicId, this.isBookmarked(topicId));
  },

  getBookmarks() {
    this._load();
    return this._data.bookmarks
      .map(id => getAllTopics().find(t => t.id === id))
      .filter(Boolean);
  },

  // ── Open sections ──────────────────────────────────────────

  getOpenSections() {
    this._load();
    return this._data.openSections || [];
  },

  saveOpenSections(ids) {
    this._load();
    this._data.openSections = ids;
    this._save();
  },

  // ── Last visited ───────────────────────────────────────────

  setLastVisited(topicId) {
    this._load();
    this._data.lastVisited = topicId;
    this._save();
  },

  getLastVisited() {
    this._load();
    return this._data.lastVisited;
  },

  // ── UI sync helpers ────────────────────────────────────────

  _syncCompleteUI(topicId, isDone) {
    document.querySelectorAll(`.btn-complete[data-topic-id="${topicId}"]`).forEach(btn => {
      btn.classList.toggle('is-complete', isDone);
      // Preserve the icon element, only update text
      const icon = btn.querySelector('i[data-lucide]');
      [...btn.childNodes].forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) node.remove();
      });
      btn.appendChild(document.createTextNode(isDone ? ' Completed' : ' Mark as Complete'));
    });
    if (typeof refreshSidebarProgress === 'function') refreshSidebarProgress();
  },

  _syncBookmarkUI(topicId, isSaved) {
    document.querySelectorAll(`[data-bookmark="${topicId}"]`).forEach(btn => {
      btn.classList.toggle('is-bookmarked', isSaved);
      btn.setAttribute('aria-label', isSaved ? 'Remove bookmark' : 'Bookmark this topic');
    });
  },

};

// Keep Progress as an alias so sidebar.js calls still work
const Progress = {
  isComplete:     (id)  => Store.isComplete(id),
  sectionPercent: (id)  => Store.sectionPercent(id),
  overallPercent: ()    => Store.overallPercent(),
};

// Keep Bookmarks as alias for any remaining references
const Bookmarks = {
  isBookmarked: (id) => Store.isBookmarked(id),
  toggle:       (id) => Store.toggleBookmark(id),
  getAll:       ()   => Store.getBookmarks(),
};


// ─── THEME ────────────────────────────────────────────────────

const Theme = {

  get() {
    return localStorage.getItem(STORAGE.THEME) || 'light';
  },

  set(theme) {
    localStorage.setItem(STORAGE.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
    this._updateUI(theme);
  },

  toggle() {
    this.set(this.get() === 'dark' ? 'light' : 'dark');
  },

  init() {
    this.set(this.get());
  },

  _updateUI(theme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.setAttribute('aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    btn.querySelector('.icon-sun')?.classList.toggle('hidden', theme === 'dark');
    btn.querySelector('.icon-moon')?.classList.toggle('hidden', theme !== 'dark');
  },

};


// ─── SIDEBAR STATE ────────────────────────────────────────────

const Sidebar = {

  isCollapsed() {
    return localStorage.getItem(STORAGE.SIDEBAR) === 'true';
  },

  setCollapsed(val) {
    localStorage.setItem(STORAGE.SIDEBAR, String(val));
  },

  toggle() {
    const collapsed = !this.isCollapsed();
    this.setCollapsed(collapsed);
    this._applyState(collapsed);
  },

  init() {
    this._applyState(this.isCollapsed());
  },

  _applyState(collapsed) {
    document.getElementById('sidebar')?.classList.toggle('collapsed', collapsed);
    document.getElementById('main')?.classList.toggle('sidebar-collapsed', collapsed);
    const btn = document.getElementById('sidebar-toggle');
    if (btn) btn.setAttribute('aria-expanded', String(!collapsed));
  },

};


// ─── MOBILE SIDEBAR ───────────────────────────────────────────

const MobileSidebar = {

  open() {
    document.getElementById('sidebar')?.classList.add('mobile-open');
    document.getElementById('sidebar-overlay')?.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  close() {
    document.getElementById('sidebar')?.classList.remove('mobile-open');
    document.getElementById('sidebar-overlay')?.classList.remove('active');
    document.body.style.overflow = '';
  },

  toggle() {
    document.getElementById('sidebar')?.classList.contains('mobile-open')
      ? this.close() : this.open();
  },

};


// ─── COPY BUTTONS ─────────────────────────────────────────────

function initCopyButtons() {
  document.querySelectorAll('pre').forEach(pre => {
    if (pre.querySelector('.copy-btn')) return;
    const btn = document.createElement('button');
    btn.className   = 'copy-btn';
    btn.textContent = 'Copy';
    btn.addEventListener('click', async () => {
      const text = pre.querySelector('code')?.innerText || pre.innerText;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Copied!';
      } catch {
        btn.textContent = 'Failed';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
    });
    pre.appendChild(btn);
  });
}


// ─── TOPIC DETECTION ──────────────────────────────────────────

function getCurrentTopicId() {
  const path = window.location.pathname;
  const all  = getAllTopics();
  const match = all.find(t => path.endsWith(`${t.id}.html`));
  return match ? match.id : null;
}


// ─── PAGE INIT ────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // Run migration before anything else touches localStorage
  migrateStorage();

  // Theme and sidebar applied immediately (already set via inline script ideally,
  // but this ensures correct state if inline script is absent)
  Theme.init();
  Sidebar.init();

  // Copy buttons
  initCopyButtons();

  // Theme toggle
  document.getElementById('theme-toggle')
    ?.addEventListener('click', () => Theme.toggle());

  // Sidebar toggle (topbar button)
  document.getElementById('sidebar-toggle')
    ?.addEventListener('click', () => Sidebar.toggle());

  // Mobile menu
  document.getElementById('mobile-menu-btn')
    ?.addEventListener('click', () => MobileSidebar.toggle());

  // Mobile overlay
  document.getElementById('sidebar-overlay')
    ?.addEventListener('click', () => MobileSidebar.close());

  // Mark complete button
  document.querySelectorAll('.btn-complete[data-topic-id]').forEach(btn => {
    const topicId = btn.dataset.topicId;
    const isDone  = Store.isComplete(topicId);
    btn.classList.toggle('is-complete', isDone);
    // Set text without wiping the icon
    const icon = btn.querySelector('i[data-lucide]');
    [...btn.childNodes].forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) node.remove();
    });
    btn.appendChild(document.createTextNode(isDone ? ' Completed' : ' Mark as Complete'));
    btn.addEventListener('click', () => {
      Store.toggleComplete(topicId);
    });
  });

  // Bookmark buttons
  document.querySelectorAll('[data-bookmark]').forEach(btn => {
    const topicId = btn.dataset.bookmark;
    if (!topicId) return;
    btn.classList.toggle('is-bookmarked', Store.isBookmarked(topicId));
    btn.addEventListener('click', () => Store.toggleBookmark(topicId));
  });

  // Track last visited topic
  const topicId = getCurrentTopicId();
  if (topicId) Store.setLastVisited(topicId);

});
