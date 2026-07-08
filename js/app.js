// French Quest - Core App
// State management, routing, utilities

const FQ = (() => {
  const state = {
    currentPage: 'dashboard',
    userLevel: 'A1',
    targetLevel: 'B2',
    nclcLevel: 1,
    progress: {
      flashcards: { seen: {}, correct: {}, incorrect: {}, due: {} },
      grammar: { completed: [], started: [] },
      quiz: { totalAnswered: 0, totalCorrect: 0, streak: 0, bestStreak: 0 },
      speaking: { practiced: 0, recordings: [] },
      phrases: { bookmarked: [] },
    },
    theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  };

  const CEFR_TO_NCLC = { A1:[1,3], A2:[4,5], B1:[6,7], B2:[8,9], C1:[10,11], C2:[12,12] };
  const NCLC_TO_CEFR = {};
  for (const [cefr, [min, max]] of Object.entries(CEFR_TO_NCLC)) {
    for (let i = min; i <= max; i++) NCLC_TO_CEFR[i] = cefr;
  }

  const LEVEL_LABELS = {
    A1: { label: 'A1 — Beginner', color: '#6daa45', desc: 'Basic greetings and simple phrases' },
    A2: { label: 'A2 — Elementary', color: '#d19900', desc: 'Everyday topics and simple sentences' },
    B1: { label: 'B1 — Intermediate', color: '#da7101', desc: 'Work, travel, most daily situations' },
    B2: { label: 'B2 — Upper-Intermediate', color: '#01696f', desc: '✅ Quebec PSTQ minimum (NCLC 7+)' },
    C1: { label: 'C1 — Advanced', color: '#006494', desc: 'Complex topics, professional use' },
    C2: { label: 'C2 — Mastery', color: '#7a39bb', desc: 'Native-like fluency' },
  };

  function initTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.querySelector('[data-theme-toggle]');
    if (btn) btn.innerHTML = state.theme === 'dark' ? sunIcon() : moonIcon();
  }

  function sunIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
  }

  function moonIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function recordFlashcard(cardId, correct) {
    const p = state.progress.flashcards;
    p.seen[cardId] = (p.seen[cardId] || 0) + 1;
    if (correct) {
      p.correct[cardId] = (p.correct[cardId] || 0) + 1;
      delete p.incorrect[cardId];
    } else {
      p.incorrect[cardId] = (p.incorrect[cardId] || 0) + 1;
    }
  }

  function recordQuizAnswer(correct) {
    state.progress.quiz.totalAnswered++;
    if (correct) {
      state.progress.quiz.totalCorrect++;
      state.progress.quiz.streak++;
      if (state.progress.quiz.streak > state.progress.quiz.bestStreak) {
        state.progress.quiz.bestStreak = state.progress.quiz.streak;
      }
    } else {
      state.progress.quiz.streak = 0;
    }
  }

  function getQuizAccuracy() {
    const { totalAnswered, totalCorrect } = state.progress.quiz;
    if (totalAnswered === 0) return 0;
    return Math.round((totalCorrect / totalAnswered) * 100);
  }

  function getFlashcardStats() {
    const p = state.progress.flashcards;
    const total = Object.keys(p.seen).length;
    const mastered = Object.keys(p.correct).filter(id => (p.correct[id] || 0) >= 3).length;
    const struggling = Object.keys(p.incorrect).length;
    return { total, mastered, struggling };
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickRandom(arr, count) {
    return shuffle(arr).slice(0, count);
  }

  function nclcForCEFR(cefr) {
    return CEFR_TO_NCLC[cefr] || [1, 3];
  }

  function cefrForNclc(n) {
    return NCLC_TO_CEFR[n] || 'A1';
  }

  function levelColor(cefr) {
    return LEVEL_LABELS[cefr]?.color || 'var(--color-primary)';
  }

  function toast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container') || createToastContainer();
    const t = document.createElement('div');
    t.className = `toast toast--${type}`;
    t.setAttribute('role', 'status');
    t.innerHTML = `<span>${message}</span>`;
    container.appendChild(t);
    requestAnimationFrame(() => t.classList.add('toast--visible'));
    setTimeout(() => {
      t.classList.remove('toast--visible');
      setTimeout(() => t.remove(), 300);
    }, duration);
  }

  function createToastContainer() {
    const div = document.createElement('div');
    div.id = 'toast-container';
    div.setAttribute('aria-live', 'polite');
    document.body.appendChild(div);
    return div;
  }

  function setActiveNav(page) {
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.classList.toggle('active', el.dataset.nav === page);
    });
  }

  return {
    state, initTheme, toggleTheme, sunIcon, moonIcon,
    recordFlashcard, recordQuizAnswer, getQuizAccuracy, getFlashcardStats,
    shuffle, pickRandom, nclcForCEFR, cefrForNclc, levelColor,
    LEVEL_LABELS, CEFR_TO_NCLC, toast, setActiveNav,
  };
})();
