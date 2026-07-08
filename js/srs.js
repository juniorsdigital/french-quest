// French Quest - Spaced Repetition System (SM-2)
const SRS = (() => {
  const cards = {};
  const INITIAL_EF = 2.5;
  const MIN_EF = 1.3;

  function getCard(id) {
    if (!cards[id]) {
      cards[id] = { id, repetitions: 0, easiness: INITIAL_EF, interval: 0,
        nextReview: Date.now(), totalReviews: 0, correctStreak: 0 };
    }
    return cards[id];
  }

  function review(id, quality) {
    const card = getCard(id);
    card.totalReviews++;
    let { repetitions, easiness, interval } = card;
    if (quality >= 3) {
      if (repetitions === 0) interval = 1;
      else if (repetitions === 1) interval = 6;
      else interval = Math.round(interval * easiness);
      repetitions++;
      card.correctStreak++;
      easiness = easiness + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
      if (easiness < MIN_EF) easiness = MIN_EF;
    } else {
      repetitions = 0; interval = 1; card.correctStreak = 0;
    }
    card.repetitions = repetitions;
    card.easiness = easiness;
    card.interval = interval;
    card.nextReview = Date.now() + interval * 24 * 60 * 60 * 1000;
    return card;
  }

  function isDue(id) { return Date.now() >= getCard(id).nextReview; }
  function getDueCards(ids) { return ids.filter(id => isDue(id)); }

  function getCardStatus(id) {
    const card = getCard(id);
    if (card.totalReviews === 0) return 'new';
    if (card.correctStreak >= 3) return 'mastered';
    if (card.correctStreak >= 1) return 'learning';
    return 'struggling';
  }

  function getStats(ids) {
    const stats = { new: 0, learning: 0, mastered: 0, struggling: 0, due: 0 };
    ids.forEach(id => {
      stats[getCardStatus(id)]++;
      if (isDue(id) && getCardStatus(id) !== 'new') stats.due++;
    });
    return stats;
  }

  function sortDeck(ids) {
    return [...ids].sort((a, b) => {
      const ca = getCard(a), cb = getCard(b);
      if (ca.totalReviews === 0 && cb.totalReviews > 0) return -1;
      if (cb.totalReviews === 0 && ca.totalReviews > 0) return 1;
      return ca.nextReview - cb.nextReview;
    });
  }

  return { review, isDue, getDueCards, getCardStatus, getStats, sortDeck, getCard };
})();
