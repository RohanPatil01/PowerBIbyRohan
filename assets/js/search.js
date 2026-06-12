/**
 * search.js
 * Full-text search engine for PowerBIbyRohan.
 * Reads from search-index.js (SEARCH_INDEX array).
 *
 * Features:
 * - Searches title, keywords, and excerpt
 * - Title matches ranked higher than keyword matches
 * - Results grouped by section
 * - Keyboard navigation (arrow keys, enter, escape)
 * - Works on both homepage and content pages
 */


// ─── SEARCH ENGINE ────────────────────────────────────────────

function searchTopics(query) {
  if (!query || query.trim().length < 2) return [];

  const terms  = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const scored = [];

  SEARCH_INDEX.forEach(entry => {
    const titleLower    = entry.title.toLowerCase();
    const keywordsLower = entry.keywords.toLowerCase();
    const excerptLower  = entry.excerpt.toLowerCase();

    let score = 0;

    terms.forEach(term => {
      // Exact title match - highest score
      if (titleLower === term) score += 20;
      // Title starts with term
      else if (titleLower.startsWith(term)) score += 12;
      // Title contains term
      else if (titleLower.includes(term)) score += 8;
      // Keywords contain term
      if (keywordsLower.includes(term)) score += 4;
      // Excerpt contains term
      if (excerptLower.includes(term)) score += 2;
    });

    if (score > 0) {
      scored.push({ ...entry, score });
    }
  });

  // Sort by score descending, then alphabetically by title
  return scored
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, 12);
}


// ─── PATH HELPER ──────────────────────────────────────────────
// Works on both homepage (no base) and content pages (../../ base)

function getSearchBasePath() {
  const path  = window.location.pathname.replace(/\\/g, '/');
  const parts = path.split('/').filter(Boolean);
  return parts.indexOf('content') !== -1 ? '../../' : '';
}


// ─── HIGHLIGHT MATCH ──────────────────────────────────────────

function highlightSearchMatch(text, query) {
  const terms = query.trim().split(/\s+/).filter(Boolean);
  let result  = text;
  terms.forEach(term => {
    const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    result = result.replace(regex, '<mark>$1</mark>');
  });
  return result;
}


// ─── RENDER RESULTS ───────────────────────────────────────────

function renderSearchResults(results, query, container) {
  if (results.length === 0) {
    container.innerHTML = `
      <div class="search-empty">
        <div class="search-empty__icon">🔍</div>
        <div class="search-empty__text">No results for "<strong>${query}</strong>"</div>
        <div class="search-empty__hint">Try different keywords or browse the curriculum</div>
      </div>
    `;
    return;
  }

  const base = getSearchBasePath();

  container.innerHTML = results.map((result, idx) => `
    <a href="${base}${result.path}"
      class="search-result"
      data-search-idx="${idx}"
      tabindex="-1">
      <div class="search-result__header">
        <span class="search-result__section">${result.section}</span>
      </div>
      <div class="search-result__title">
        ${highlightSearchMatch(result.title, query)}
      </div>
      <div class="search-result__excerpt">
        ${highlightSearchMatch(result.excerpt, query)}
      </div>
    </a>
  `).join('');
}


// ─── SEARCH MODAL ─────────────────────────────────────────────

let searchModal     = null;
let searchInput     = null;
let searchResults   = null;
let searchTimer     = null;
let activeResultIdx = -1;

function openSearchModal() {
  if (searchModal) { searchModal.classList.add('is-open'); searchInput?.focus(); return; }

  // Build modal HTML
  searchModal = document.createElement('div');
  searchModal.className = 'search-modal';
  searchModal.setAttribute('role', 'dialog');
  searchModal.setAttribute('aria-label', 'Search topics');
  searchModal.innerHTML = `
    <div class="search-modal__backdrop"></div>
    <div class="search-modal__box">
      <div class="search-modal__header">
        <div class="search-modal__input-wrap">
          <svg class="search-modal__icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="16" height="16"><circle cx="6.5" cy="6.5" r="4"/><path d="M11 11l2.5 2.5"/></svg>
          <input
            type="search"
            class="search-modal__input"
            id="search-modal-input"
            placeholder="Search topics, DAX functions, concepts..."
            autocomplete="off"
            spellcheck="false"
          />
          <kbd class="search-modal__esc">ESC</kbd>
        </div>
      </div>
      <div class="search-modal__results" id="search-modal-results">
        <div class="search-modal__hint">
          <span>Type to search across all ${SEARCH_INDEX.length} topics</span>
          <span class="search-modal__shortcuts">
            <kbd>↑↓</kbd> navigate &nbsp; <kbd>↵</kbd> open &nbsp; <kbd>ESC</kbd> close
          </span>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(searchModal);
  searchInput   = document.getElementById('search-modal-input');
  searchResults = document.getElementById('search-modal-results');

  // Wire events
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => runSearch(searchInput.value), 150);
  });

  searchInput.addEventListener('keydown', handleSearchKeydown);

  searchModal.querySelector('.search-modal__backdrop')
    .addEventListener('click', closeSearchModal);

  searchModal.classList.add('is-open');
  searchInput.focus();
}

function closeSearchModal() {
  searchModal?.classList.remove('is-open');
  activeResultIdx = -1;
}

function runSearch(query) {
  activeResultIdx = -1;
  if (!query || query.trim().length < 2) {
    searchResults.innerHTML = `
      <div class="search-modal__hint">
        <span>Type to search across all ${SEARCH_INDEX.length} topics</span>
      </div>
    `;
    return;
  }
  const results = searchTopics(query);
  renderSearchResults(results, query, searchResults);
}

function handleSearchKeydown(e) {
  const items = searchResults.querySelectorAll('.search-result');
  if (items.length === 0) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    activeResultIdx = Math.min(activeResultIdx + 1, items.length - 1);
    updateActiveResult(items);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    activeResultIdx = Math.max(activeResultIdx - 1, 0);
    updateActiveResult(items);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (activeResultIdx >= 0) {
      window.location.href = items[activeResultIdx].href;
    } else if (items.length > 0) {
      window.location.href = items[0].href;
    }
  } else if (e.key === 'Escape') {
    closeSearchModal();
  }
}

function updateActiveResult(items) {
  items.forEach((item, idx) => {
    item.classList.toggle('is-focused', idx === activeResultIdx);
    if (idx === activeResultIdx) {
      item.scrollIntoView({ block: 'nearest' });
    }
  });
}


// ─── WIRE SEARCH TRIGGERS ─────────────────────────────────────

function initSearch() {
  // Wire all search trigger buttons (topbar search button, etc.)
  document.querySelectorAll('[data-search-trigger]').forEach(el => {
    el.addEventListener('click', openSearchModal);
  });

  // Keyboard shortcut: / or Ctrl+K to open search
  document.addEventListener('keydown', e => {
    // Don't trigger if typing in an input
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === '/' || (e.ctrlKey && e.key === 'k') || (e.metaKey && e.key === 'k')) {
      e.preventDefault();
      openSearchModal();
    }
  });
}


// ─── INIT ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  if (typeof SEARCH_INDEX !== 'undefined') initSearch();
});
