/**
 * quiz.js
 * MCQ quiz system. Depends on app.js (Store) and tabs.js.
 * tabs.js calls initQuiz() directly after building panels.
 */

let _quizInitialized = false;

function initQuiz() {
  if (_quizInitialized) return;
  _quizInitialized = true;

  const cards = document.querySelectorAll('.mcq-card');
  if (cards.length === 0) return;

  const topicId = getTopicIdForQuiz();

  // Show previous attempt stats above questions
  renderQuizProgress(topicId);

  // Set up each question
  cards.forEach((card, index) => setupMCQCard(card, index));

  // Add submit/retry footer below questions
  renderQuizFooter(topicId, cards.length);
}


// ─── SETUP MCQ CARD ───────────────────────────────────────────

function setupMCQCard(card, index) {
  const options = card.querySelectorAll('.mcq-option');

  // Add Q number label
  const question = card.querySelector('.mcq-card__question');
  if (question && !question.querySelector('.mcq-card__num')) {
    const num = document.createElement('span');
    num.className   = 'mcq-card__num';
    num.textContent = `Q${index + 1}`;
    question.insertBefore(num, question.firstChild);
  }

  // Hide explanation until submit
  const explanation = card.querySelector('.mcq-card__explanation');
  if (explanation) explanation.classList.remove('is-visible');

  // Wire option selection
  options.forEach(option => {
    option.setAttribute('role', 'radio');
    option.setAttribute('tabindex', '0');
    option.addEventListener('click', () => selectOption(card, option));
    option.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); selectOption(card, option); }
    });
  });
}


// ─── SELECT OPTION ────────────────────────────────────────────

function selectOption(card, selected) {
  if (card.dataset.submitted === 'true') return;
  card.querySelectorAll('.mcq-option').forEach(opt => {
    opt.classList.remove('is-selected');
    opt.setAttribute('aria-checked', 'false');
  });
  selected.classList.add('is-selected');
  selected.setAttribute('aria-checked', 'true');
  updateSubmitButton();
}


// ─── UPDATE SUBMIT BUTTON ─────────────────────────────────────

function updateSubmitButton() {
  const allAnswered = [...document.querySelectorAll('.mcq-card')]
    .every(card => card.querySelector('.mcq-option.is-selected'));
  const btn = document.getElementById('quiz-submit-btn');
  if (btn) btn.disabled = !allAnswered;
}


// ─── RENDER QUIZ PROGRESS ─────────────────────────────────────
// Shows stats from previous attempts above the questions.
// Uses prepend so no insertBefore positioning issues.

function renderQuizProgress(topicId) {
  const mcqPanel = document.querySelector('.topic-tab-panel[data-panel="mcq"]');
  if (!mcqPanel) return;

  // Remove existing progress card if present
  mcqPanel.querySelector('.quiz-progress-card')?.remove();

  const quizData = topicId ? Store.getQuiz(topicId) : null;
  if (!quizData || quizData.attempts === 0) return;

  const card = document.createElement('div');
  card.className = 'quiz-progress-card';
  card.innerHTML = `
    <div class="quiz-progress-card__title">Your Quiz Progress</div>
    <div class="quiz-progress-card__stats">
      <div class="quiz-stat">
        <span class="quiz-stat__value">${quizData.bestScore}%</span>
        <span class="quiz-stat__label">Best Score</span>
      </div>
      <div class="quiz-stat">
        <span class="quiz-stat__value">${quizData.lastScore}%</span>
        <span class="quiz-stat__label">Last Score</span>
      </div>
      <div class="quiz-stat">
        <span class="quiz-stat__value">${quizData.attempts}</span>
        <span class="quiz-stat__label">${quizData.attempts === 1 ? 'Attempt' : 'Attempts'}</span>
      </div>
    </div>
  `;

  // Use prepend - always safe regardless of what else is in the panel
  mcqPanel.prepend(card);
}


// ─── RENDER QUIZ FOOTER ───────────────────────────────────────

function renderQuizFooter(topicId, totalQuestions) {
  const mcqPanel = document.querySelector('.topic-tab-panel[data-panel="mcq"]');
  if (!mcqPanel) return;

  mcqPanel.querySelector('.quiz-footer')?.remove();

  const footer = document.createElement('div');
  footer.className = 'quiz-footer';
  footer.innerHTML = `
    <div class="quiz-score-display" id="quiz-score-display" style="display:none;"></div>
    <button class="quiz-submit-btn" id="quiz-submit-btn" disabled>Submit Answers</button>
    <button class="quiz-retry-btn"  id="quiz-retry-btn"  style="display:none;">Try Again</button>
  `;

  mcqPanel.appendChild(footer);

  document.getElementById('quiz-submit-btn')
    ?.addEventListener('click', () => submitQuiz(topicId, totalQuestions));
  document.getElementById('quiz-retry-btn')
    ?.addEventListener('click', () => retryQuiz(topicId));
}


// ─── SUBMIT QUIZ ──────────────────────────────────────────────

function submitQuiz(topicId, totalQuestions) {
  const cards = document.querySelectorAll('.mcq-card');
  let correct = 0;

  cards.forEach(card => {
    const selected    = card.querySelector('.mcq-option.is-selected');
    const explanation = card.querySelector('.mcq-card__explanation');
    const options     = card.querySelectorAll('.mcq-option');

    card.dataset.submitted = 'true';
    options.forEach(opt => opt.classList.add('is-disabled'));

    if (!selected) return;

    const isCorrect = selected.dataset.correct === 'true';
    if (isCorrect) {
      correct++;
      selected.classList.add('is-correct');
    } else {
      selected.classList.add('is-wrong');
      options.forEach(opt => {
        if (opt.dataset.correct === 'true') opt.classList.add('is-correct');
      });
    }

    if (explanation) explanation.classList.add('is-visible');
  });

  const total    = cards.length;
  const pct      = total > 0 ? Math.round((correct / total) * 100) : 0;
  let quizResult = null;

  if (topicId) {
    quizResult = Store.saveQuizResult(topicId, { score: correct, total });
    if (typeof refreshSidebarProgress === 'function') refreshSidebarProgress();
  }

  showScoreDisplay(correct, total, pct, quizResult);

  const submitBtn = document.getElementById('quiz-submit-btn');
  const retryBtn  = document.getElementById('quiz-retry-btn');
  if (submitBtn) submitBtn.style.display = 'none';
  if (retryBtn)  retryBtn.style.display  = 'inline-flex';

  // Refresh progress card with new stats
  renderQuizProgress(topicId);
}


// ─── SHOW SCORE ───────────────────────────────────────────────

function showScoreDisplay(score, total, pct, quizResult) {
  const display = document.getElementById('quiz-score-display');
  if (!display) return;

  const grade   = pct >= 80 ? 'excellent' : pct >= 60 ? 'good' : pct >= 40 ? 'fair' : 'low';
  const message = { excellent: 'Excellent work!', good: 'Good job!', fair: 'Keep practicing.', low: 'Review the notes and try again.' }[grade];
  const newBest = quizResult && pct === quizResult.bestScore && quizResult.attempts > 1;

  display.innerHTML = `
    <div class="quiz-score quiz-score--${grade}">
      <div class="quiz-score__number">${pct}%</div>
      <div class="quiz-score__fraction">${score} / ${total} correct</div>
      <div class="quiz-score__message">${message}</div>
      ${newBest ? '<div class="quiz-score__best">New best score!</div>' : ''}
    </div>
  `;
  display.style.display = 'block';
  display.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}


// ─── RETRY QUIZ ───────────────────────────────────────────────

function retryQuiz(topicId) {
  document.querySelectorAll('.mcq-card').forEach(card => {
    delete card.dataset.submitted;
    card.querySelectorAll('.mcq-option').forEach(opt => {
      opt.classList.remove('is-selected','is-correct','is-wrong','is-disabled');
      opt.setAttribute('aria-checked', 'false');
    });
    const expl = card.querySelector('.mcq-card__explanation');
    if (expl) expl.classList.remove('is-visible');
  });

  const display   = document.getElementById('quiz-score-display');
  const submitBtn = document.getElementById('quiz-submit-btn');
  const retryBtn  = document.getElementById('quiz-retry-btn');
  if (display)   { display.style.display = 'none'; display.innerHTML = ''; }
  if (submitBtn) { submitBtn.style.display = ''; submitBtn.disabled = true; }
  if (retryBtn)  { retryBtn.style.display  = 'none'; }
}


// ─── HELPER ───────────────────────────────────────────────────

function getTopicIdForQuiz() {
  // Use main[data-topic-id] to avoid picking up sidebar link attributes
  return document.querySelector('main[data-topic-id]')?.dataset.topicId || null;
}


// ─── INIT ─────────────────────────────────────────────────────
// On tab pages: tabs.js calls initQuiz() after panels are built.
// On non-tab pages: self-init on DOMContentLoaded.

document.addEventListener('DOMContentLoaded', () => {
  if (!document.querySelector('[data-tab]')) initQuiz();
});
