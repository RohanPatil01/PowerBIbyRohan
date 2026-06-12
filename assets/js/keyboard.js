/**
 * keyboard.js
 * Keyboard shortcuts for PowerBIbyRohan.
 *
 * Shortcuts:
 *   /         - Open search
 *   Ctrl+K    - Open search
 *   N         - Next topic
 *   P         - Previous topic
 *   1         - Switch to Notes tab
 *   2         - Switch to MCQ tab
 *   3         - Switch to Interview tab
 *   4         - Switch to Practice tab
 *   ArrowLeft - Previous tab
 *   ArrowRight- Next tab (when not inside an input)
 *   ?         - Show shortcuts help
 *
 * Depends on: navigation.js, app.js, tabs.js, content.js
 */


// ─── HELPERS ──────────────────────────────────────────────────

function isTyping() {
  const tag = document.activeElement?.tagName;
  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)
    || document.activeElement?.isContentEditable;
}

function getActiveTabs() {
  return [...document.querySelectorAll('.topic-tab')];
}

function getActiveTabIndex() {
  return getActiveTabs().findIndex(t => t.classList.contains('is-active'));
}

function switchToTabByIndex(idx) {
  const tabs = getActiveTabs();
  if (idx < 0 || idx >= tabs.length) return;
  tabs[idx].click();
  tabs[idx].focus();
  showShortcutFeedback(tabs[idx].textContent.trim());
}

function switchToNextTab(direction) {
  const tabs = getActiveTabs();
  if (tabs.length === 0) return;
  const current = getActiveTabIndex();
  const next = (current + direction + tabs.length) % tabs.length;
  tabs[next].click();
  tabs[next].focus();
}


// ─── SHORTCUT FEEDBACK TOAST ──────────────────────────────────

let toastTimer = null;

function showShortcutFeedback(message) {
  let toast = document.getElementById('shortcut-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id        = 'shortcut-toast';
    toast.className = 'shortcut-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 1500);
}


// ─── SHORTCUTS HELP MODAL ─────────────────────────────────────

function showShortcutsHelp() {
  let modal = document.getElementById('shortcuts-help-modal');
  if (modal) {
    modal.classList.toggle('is-open');
    return;
  }

  modal = document.createElement('div');
  modal.id        = 'shortcuts-help-modal';
  modal.className = 'shortcuts-modal';
  modal.innerHTML = `
    <div class="shortcuts-modal__backdrop"></div>
    <div class="shortcuts-modal__box">
      <div class="shortcuts-modal__title">Keyboard Shortcuts</div>
      <div class="shortcuts-modal__grid">
        <div class="shortcuts-modal__group">
          <div class="shortcuts-modal__group-title">Navigation</div>
          <div class="shortcut-row"><kbd>N</kbd><span>Next topic</span></div>
          <div class="shortcut-row"><kbd>P</kbd><span>Previous topic</span></div>
          <div class="shortcut-row"><kbd>/</kbd> or <kbd>Ctrl K</kbd><span>Open search</span></div>
        </div>
        <div class="shortcuts-modal__group">
          <div class="shortcuts-modal__group-title">Tabs</div>
          <div class="shortcut-row"><kbd>1</kbd><span>Notes tab</span></div>
          <div class="shortcut-row"><kbd>2</kbd><span>MCQs tab</span></div>
          <div class="shortcut-row"><kbd>3</kbd><span>Interview tab</span></div>
          <div class="shortcut-row"><kbd>4</kbd><span>Practice tab</span></div>
          <div class="shortcut-row"><kbd>←</kbd> <kbd>→</kbd><span>Previous / Next tab</span></div>
        </div>
        <div class="shortcuts-modal__group">
          <div class="shortcuts-modal__group-title">Other</div>
          <div class="shortcut-row"><kbd>?</kbd><span>Show this help</span></div>
          <div class="shortcut-row"><kbd>ESC</kbd><span>Close any modal</span></div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.classList.add('is-open');

  modal.querySelector('.shortcuts-modal__backdrop')
    ?.addEventListener('click', () => modal.classList.remove('is-open'));
}


// ─── NAVIGATE TO TOPIC ────────────────────────────────────────

function navigateToTopic(direction) {
  const topicId = document.querySelector('main[data-topic-id]')?.dataset.topicId;
  if (!topicId) return;

  const { prev, next } = getPrevNext(topicId);
  const target = direction === 'next' ? next : prev;
  if (!target) return;

  const base = (window.location.pathname.replace(/\\/g, '/').split('/').indexOf('content') !== -1)
    ? '../../' : '';

  showShortcutFeedback(direction === 'next' ? `Next: ${target.title}` : `Prev: ${target.title}`);

  setTimeout(() => {
    window.location.href = `${base}${target.path}`;
  }, 400);
}


// ─── MAIN KEYDOWN HANDLER ─────────────────────────────────────

function handleKeydown(e) {
  // Never fire when typing in inputs
  if (isTyping()) return;

  // Never fire when a modal is open (search modal, shortcuts modal)
  if (document.querySelector('.search-modal.is-open')) return;

  const key = e.key;

  switch (key) {

    // Search
    case '/':
      e.preventDefault();
      if (typeof openSearchModal === 'function') openSearchModal();
      break;

    // Next / Previous topic
    case 'n':
    case 'N':
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        navigateToTopic('next');
      }
      break;

    case 'p':
    case 'P':
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        navigateToTopic('prev');
      }
      break;

    // Tab number shortcuts
    case '1': switchToTabByIndex(0); break;
    case '2': switchToTabByIndex(1); break;
    case '3': switchToTabByIndex(2); break;
    case '4': switchToTabByIndex(3); break;

    // Tab arrow navigation (only when not focused inside tab bar)
    case 'ArrowLeft':
      if (!document.activeElement?.classList.contains('topic-tab')) {
        switchToNextTab(-1);
      }
      break;

    case 'ArrowRight':
      if (!document.activeElement?.classList.contains('topic-tab')) {
        switchToNextTab(1);
      }
      break;

    // Help
    case '?':
      e.preventDefault();
      showShortcutsHelp();
      break;

    // Close modals
    case 'Escape':
      document.getElementById('shortcuts-help-modal')?.classList.remove('is-open');
      if (typeof closeSearchModal === 'function') closeSearchModal();
      break;

  }
}


// ─── INIT ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('keydown', handleKeydown);
});
