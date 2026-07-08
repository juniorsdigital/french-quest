// French Quest - Quiz Engine
const Quiz = (() => {
  let currentSession = null;

  function createSession(exercises, options = {}) {
    currentSession = {
      exercises: FQ.shuffle(exercises),
      currentIndex: 0, correct: 0, incorrect: 0, answers: [],
      startTime: Date.now(), topic: options.topic || 'mixed', level: options.level || FQ.state.userLevel,
    };
    return currentSession;
  }

  function getCurrent() {
    if (!currentSession) return null;
    return currentSession.exercises[currentSession.currentIndex] || null;
  }

  function checkAnswer(q, userAnswer) {
    const normalize = s => s.toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, ' ');
    const expected = normalize(q.answer);
    const given = normalize(userAnswer);
    if (q.type === 'fill') return expected === given || given.includes(expected) || expected.includes(given);
    return expected === given;
  }

  function answer(userAnswer) {
    const q = getCurrent();
    if (!q) return null;
    const correct = checkAnswer(q, userAnswer);
    const result = { question: q, userAnswer, correct, correctAnswer: q.answer };
    currentSession.answers.push(result);
    if (correct) currentSession.correct++;
    else currentSession.incorrect++;
    FQ.recordQuizAnswer(correct);
    currentSession.currentIndex++;
    return result;
  }

  function isFinished() { return !currentSession || currentSession.currentIndex >= currentSession.exercises.length; }

  function getProgress() {
    if (!currentSession) return { current: 0, total: 0, percent: 0 };
    const total = currentSession.exercises.length;
    const current = currentSession.currentIndex;
    return { current, total, percent: total > 0 ? Math.round((current / total) * 100) : 0 };
  }

  function getResults() {
    if (!currentSession) return null;
    const elapsed = Math.round((Date.now() - currentSession.startTime) / 1000);
    const { correct, incorrect, answers } = currentSession;
    const total = currentSession.exercises.length;
    return { total, correct, incorrect, accuracy: total > 0 ? Math.round((correct / total) * 100) : 0, elapsed, answers, topic: currentSession.topic, level: currentSession.level };
  }

  function reset() { currentSession = null; }

  function buildQuiz(cefr, topic = null, count = 10) {
    let pool = typeof EXERCISES !== 'undefined' ? [...EXERCISES] : [];
    const [minNclc, maxNclc] = FQ.nclcForCEFR(cefr);
    pool = pool.filter(e => e.nclc >= minNclc && e.nclc <= maxNclc);
    if (topic) pool = pool.filter(e => e.topic === topic);
    return FQ.pickRandom(pool, Math.min(count, pool.length));
  }

  return { createSession, getCurrent, answer, isFinished, getProgress, getResults, reset, buildQuiz };
})();
