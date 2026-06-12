/**
 * phase2.js
 * Phase 2 features:
 *  - Homepage "Resume where you left off" banner
 *  - Section completion summary trigger
 *  - Score badge color on sidebar topic ticks
 *
 * Loaded on all pages. Homepage features only activate on index.html.
 * Depends on: navigation.js, app.js
 */


// ─── RESUME BANNER (homepage only) ───────────────────────────

function initResumeBanner() {
  // Only on homepage
  const isHomepage = !document.querySelector('main[data-topic-id]');
  if (!isHomepage) return;

  const lastVisited = Store.getLastVisited();
  if (!lastVisited) return;

  const topic   = getAllTopics().find(t => t.id === lastVisited);
  if (!topic) return;

  const banner = document.createElement('div');
  banner.className = 'resume-banner';
  banner.innerHTML = `
    <div class="resume-banner__inner">
      <div class="resume-banner__text">
        <span class="resume-banner__label">Continue where you left off</span>
        <span class="resume-banner__topic">${topic.sectionIcon} ${topic.title}</span>
      </div>
      <a href="${topic.path}" class="resume-banner__btn">Continue</a>
      <button class="resume-banner__close" aria-label="Dismiss">&times;</button>
    </div>
  `;

  // Insert after the topbar, before the hero
  const hero = document.querySelector('.hero') || document.querySelector('main');
  if (hero) {
    hero.parentNode.insertBefore(banner, hero);
  } else {
    document.body.prepend(banner);
  }

  banner.querySelector('.resume-banner__close')
    ?.addEventListener('click', () => banner.remove());
}


// ─── SECTION COMPLETION CHECK ────────────────────────────────
// Called after every topic is marked complete.
// If all topics in a section are done, show a completion card.

function checkSectionCompletion(topicId) {
  const section = getSectionByTopicId(topicId);
  if (!section) return;

  // Check if all topics in this section are now complete
  const allDone = section.topics.every(t => Store.isComplete(t.id));
  if (!allDone) return;

  // Don't show again if already shown this session
  const key = `rp_section_congrats_${section.id}`;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, '1');

  showSectionCompletionCard(section);
}

function showSectionCompletionCard(section) {
  // Calculate average quiz score for this section
  const scores = section.topics
    .map(t => Store.getQuiz(t.id)?.bestScore)
    .filter(s => s !== null && s !== undefined);
  const avgScore = scores.length > 0
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : null;

  // Find next section
  const sections   = NAV_CONFIG.sections;
  const currentIdx = sections.findIndex(s => s.id === section.id);
  const nextSection = sections[currentIdx + 1] || null;

  const card = document.createElement('div');
  card.className = 'section-complete-card';
  card.innerHTML = `
    <div class="section-complete-card__backdrop"></div>
    <div class="section-complete-card__box">
      <div class="section-complete-card__icon">🎉</div>
      <h2 class="section-complete-card__title">Section Complete!</h2>
      <p class="section-complete-card__section">${section.icon} ${section.title}</p>
      ${avgScore !== null ? `
        <div class="section-complete-card__score">
          <span class="section-complete-card__score-val">${avgScore}%</span>
          <span class="section-complete-card__score-label">Average Quiz Score</span>
        </div>
      ` : ''}
      <div class="section-complete-card__actions">
        ${nextSection ? `
          <a href="../../${nextSection.folder}/${nextSection.topics[0].id}.html"
            class="section-complete-card__btn section-complete-card__btn--primary">
            Start ${nextSection.title} &rarr;
          </a>
        ` : `
          <p style="color:var(--brand-primary);font-weight:600;">
            You have completed all sections!
          </p>
        `}
        <button class="section-complete-card__btn section-complete-card__btn--ghost"
          id="close-section-complete">
          Stay on this page
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(card);
  requestAnimationFrame(() => card.classList.add('is-open'));

  card.querySelector('#close-section-complete')
    ?.addEventListener('click', () => card.remove());
  card.querySelector('.section-complete-card__backdrop')
    ?.addEventListener('click', () => card.remove());
}


// ─── SCORE BADGES ON SIDEBAR ─────────────────────────────────
// Colors the topic tick based on quiz performance.
// green = 80%+, yellow = 60-79%, red = below 60%

function updateSidebarScoreBadges() {
  document.querySelectorAll('.sidebar__topic.is-done').forEach(topicEl => {
    const topicId = topicEl.dataset.topicId;
    if (!topicId) return;

    const quiz = Store.getQuiz(topicId);
    if (!quiz || quiz.attempts === 0) return;

    const score = quiz.bestScore;
    const tick  = topicEl.querySelector('.sidebar__topic-tick');
    if (!tick) return;

    // Remove existing score classes
    tick.classList.remove('score-high', 'score-mid', 'score-low');

    if (score >= 80)      tick.classList.add('score-high');
    else if (score >= 60) tick.classList.add('score-mid');
    else                  tick.classList.add('score-low');
  });
}


// ─── HOOK INTO MARK COMPLETE ──────────────────────────────────
// Override Store.markComplete to also trigger Phase 2 checks

const _originalMarkComplete = Store.markComplete.bind(Store);
Store.markComplete = function(topicId) {
  _originalMarkComplete(topicId);
  checkSectionCompletion(topicId);
  setTimeout(updateSidebarScoreBadges, 100);
};


// ─── INIT ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initResumeBanner();
  // Update score badges on load for topics already completed
  setTimeout(updateSidebarScoreBadges, 300);
});
