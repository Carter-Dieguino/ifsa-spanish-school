/* ============================================
   IFSA Spanish School 2026 - Flashcards Module
   Anki-style spaced repetition (SM-2 algorithm)
   ============================================ */

const Flashcards = (() => {
  const STORAGE_KEY = 'ifsa_flashcards';
  let currentDeck = null;
  let currentCards = [];
  let currentIndex = 0;
  let isFlipped = false;
  let sessionStats = { correct: 0, again: 0, total: 0 };

  // ---- SM-2 intervals (in minutes) ----
  // Level 0 = new, Level 1 = learning, Level 2+ = review
  const INTERVALS = [
    1,        // 0: 1 min (Again → see immediately)
    10,       // 1: 10 min
    60,       // 2: 1 hour
    480,      // 3: 8 hours
    1440,     // 4: 1 day
    4320,     // 5: 3 days
    10080,    // 6: 7 days
    20160,    // 7: 14 days
    43200,    // 8: 30 days
  ];

  // ---- Progress Data ----
  function getProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }

  function saveProgress(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getCardData(deckKey, cardId) {
    const prog = getProgress();
    if (!prog[deckKey]) return { level: 0, nextReview: 0, easeFactor: 2.5, reviews: 0, streak: 0 };
    return prog[deckKey][cardId] || { level: 0, nextReview: 0, easeFactor: 2.5, reviews: 0, streak: 0 };
  }

  function updateCard(deckKey, cardId, quality) {
    // quality: 0 = Again, 1 = Hard, 2 = Good, 3 = Easy
    const prog = getProgress();
    if (!prog[deckKey]) prog[deckKey] = {};

    const card = prog[deckKey][cardId] || { level: 0, nextReview: 0, easeFactor: 2.5, reviews: 0, streak: 0 };

    // SM-2 ease factor adjustment
    let ef = card.easeFactor;
    ef = ef + (0.1 - (3 - quality) * (0.08 + (3 - quality) * 0.02));
    ef = Math.max(1.3, ef);

    let newLevel;
    let newStreak = card.streak;

    if (quality === 0) {
      // Again: reset to level 0
      newLevel = 0;
      newStreak = 0;
    } else if (quality === 1) {
      // Hard: stay same level or go back 1
      newLevel = Math.max(0, card.level);
      newStreak = card.streak;
    } else if (quality === 2) {
      // Good: advance 1 level
      newLevel = Math.min(card.level + 1, INTERVALS.length - 1);
      newStreak = card.streak + 1;
    } else {
      // Easy: advance 2 levels
      newLevel = Math.min(card.level + 2, INTERVALS.length - 1);
      newStreak = card.streak + 1;
    }

    const intervalMin = INTERVALS[newLevel] * (quality === 3 ? ef : 1);
    const nextReview = Date.now() + (intervalMin * 60 * 1000);

    prog[deckKey][cardId] = {
      level: newLevel,
      nextReview,
      easeFactor: ef,
      reviews: card.reviews + 1,
      streak: newStreak,
      lastReview: Date.now(),
    };

    saveProgress(prog);
    return prog[deckKey][cardId];
  }

  function getDeckProgress(deckKey) {
    const prog = getProgress();
    if (!prog[deckKey]) return 0;
    return Object.values(prog[deckKey]).filter(c => c.level >= 4).length;
  }

  function getDeckStats(deckKey, totalCards) {
    const prog = getProgress();
    const dp = prog[deckKey] || {};
    const cards = Object.values(dp);
    const now = Date.now();

    return {
      new: totalCards - cards.length,
      learning: cards.filter(c => c.level > 0 && c.level < 4).length,
      review: cards.filter(c => c.level >= 4 && c.nextReview <= now).length,
      mastered: cards.filter(c => c.level >= 4 && c.nextReview > now).length,
      totalReviews: cards.reduce((sum, c) => sum + c.reviews, 0),
    };
  }

  // ---- Study Session ----
  function startStudy(deckKey, deck, container) {
    currentDeck = deckKey;
    sessionStats = { correct: 0, again: 0, total: 0 };

    const prog = getProgress();
    const deckProg = prog[deckKey] || {};
    const now = Date.now();

    // Separate cards into buckets
    const newCards = [];
    const dueCards = [];
    const learningCards = [];

    deck.cards.forEach(card => {
      const data = deckProg[card.id];
      if (!data || data.level === 0) {
        newCards.push(card);
      } else if (data.nextReview <= now) {
        if (data.level < 4) learningCards.push(card);
        else dueCards.push(card);
      }
    });

    // Anki order: due reviews first, then learning, then new cards
    // Limit: 10 new cards + all due
    const shuffled = arr => [...arr].sort(() => Math.random() - 0.5);
    currentCards = [
      ...shuffled(dueCards),
      ...shuffled(learningCards),
      ...shuffled(newCards).slice(0, 10),
    ];

    // If nothing due, just show some new cards
    if (currentCards.length === 0) {
      currentCards = shuffled(deck.cards).slice(0, 10);
    }

    currentIndex = 0;
    isFlipped = false;

    renderStudyUI(container, deck);
  }

  function renderStudyUI(container, deck) {
    if (currentIndex >= currentCards.length) {
      renderComplete(container);
      return;
    }

    const card = currentCards[currentIndex];
    const cardData = getCardData(currentDeck, card.id);
    const total = currentCards.length;
    const pct = Math.round((currentIndex / total) * 100);

    // Determine card status
    let statusLabel, statusColor;
    if (cardData.level === 0 && cardData.reviews === 0) {
      statusLabel = 'Nueva / New';
      statusColor = 'var(--info)';
    } else if (cardData.level < 4) {
      statusLabel = 'Aprendiendo / Learning';
      statusColor = 'var(--warning)';
    } else {
      statusLabel = 'Repaso / Review';
      statusColor = 'var(--success)';
    }

    // Next review info
    let intervalText = '';
    if (cardData.level > 0) {
      const mins = INTERVALS[Math.min(cardData.level, INTERVALS.length - 1)];
      if (mins < 60) intervalText = `${mins}min`;
      else if (mins < 1440) intervalText = `${Math.round(mins / 60)}h`;
      else intervalText = `${Math.round(mins / 1440)}d`;
    }

    container.innerHTML = `
      <div class="flashcard-progress-bar">
        <div class="flashcard-progress-fill" style="width:${pct}%"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;width:100%;max-width:360px">
        <span class="flashcard-counter">${currentIndex + 1} / ${total}</span>
        <span style="font-size:0.65rem;padding:2px 8px;border-radius:100px;background:${statusColor}15;color:${statusColor};font-weight:600">${statusLabel}</span>
      </div>

      <div class="flashcard${isFlipped ? ' flipped' : ''}" id="flashcard" onclick="Flashcards.flip()">
        <div class="flashcard-inner">
          <div class="flashcard-front">
            <div class="flashcard-lang">Español 🇪🇸</div>
            <div class="flashcard-text">${card.es}</div>
            ${cardData.streak > 2 ? `<div style="font-size:0.7rem;color:var(--warning);margin-top:0.5rem">🔥 Racha: ${cardData.streak}</div>` : ''}
            <div class="flashcard-hint">Toca para ver la respuesta</div>
          </div>
          <div class="flashcard-back">
            <div class="flashcard-lang">English 🇬🇧</div>
            <div class="flashcard-text">${card.en}</div>
            ${intervalText ? `<div style="font-size:0.65rem;opacity:0.7;margin-top:0.5rem">Nivel ${cardData.level} · ${intervalText}</div>` : ''}
          </div>
        </div>
      </div>

      <div class="flashcard-actions" id="fc-actions" style="opacity:${isFlipped ? '1' : '0'};transform:${isFlipped ? 'translateY(0)' : 'translateY(10px)'};pointer-events:${isFlipped ? 'auto' : 'none'}">
        <button class="fc-btn fc-btn-again" onclick="Flashcards.rate(0)">
          <span class="fc-btn-label">Otra vez</span>
          <span class="fc-btn-sub">&lt;1min</span>
        </button>
        <button class="fc-btn fc-btn-hard" onclick="Flashcards.rate(1)">
          <span class="fc-btn-label">Difícil</span>
          <span class="fc-btn-sub">${INTERVALS[Math.max(0, cardData.level)]}min</span>
        </button>
        <button class="fc-btn fc-btn-good" onclick="Flashcards.rate(2)">
          <span class="fc-btn-label">Bien</span>
          <span class="fc-btn-sub">${formatInterval(INTERVALS[Math.min(cardData.level + 1, INTERVALS.length - 1)])}</span>
        </button>
        <button class="fc-btn fc-btn-easy" onclick="Flashcards.rate(3)">
          <span class="fc-btn-label">Fácil</span>
          <span class="fc-btn-sub">${formatInterval(INTERVALS[Math.min(cardData.level + 2, INTERVALS.length - 1)])}</span>
        </button>
      </div>
    `;
  }

  function formatInterval(mins) {
    if (mins < 60) return mins + 'min';
    if (mins < 1440) return Math.round(mins / 60) + 'h';
    return Math.round(mins / 1440) + 'd';
  }

  function flip() {
    isFlipped = !isFlipped;
    const fc = document.getElementById('flashcard');
    if (fc) fc.classList.toggle('flipped', isFlipped);

    const actions = document.getElementById('fc-actions');
    if (actions) {
      actions.style.opacity = isFlipped ? '1' : '0';
      actions.style.transform = isFlipped ? 'translateY(0)' : 'translateY(10px)';
      actions.style.pointerEvents = isFlipped ? 'auto' : 'none';
    }
  }

  function rate(quality) {
    const card = currentCards[currentIndex];
    updateCard(currentDeck, card.id, quality);

    // Track session stats
    sessionStats.total++;
    if (quality >= 2) sessionStats.correct++;
    if (quality === 0) sessionStats.again++;

    // If "Again", put card back near end of queue
    if (quality === 0) {
      const reinsert = Math.min(currentIndex + 3 + Math.floor(Math.random() * 3), currentCards.length);
      currentCards.splice(reinsert, 0, card);
    }

    currentIndex++;
    isFlipped = false;

    const container = document.getElementById('flashcard-area');
    if (container) {
      const decks = typeof FLASHCARD_DECKS !== 'undefined' ? FLASHCARD_DECKS : {};
      renderStudyUI(container, decks[currentDeck]);
    }
  }

  function renderComplete(container) {
    const mastered = getDeckProgress(currentDeck);
    const decks = typeof FLASHCARD_DECKS !== 'undefined' ? FLASHCARD_DECKS : {};
    const deck = decks[currentDeck];
    const total = deck ? deck.cards.length : 0;
    const stats = getDeckStats(currentDeck, total);
    const accuracy = sessionStats.total > 0 ? Math.round((sessionStats.correct / sessionStats.total) * 100) : 0;

    // Save session to game scores
    GameScores.save('flashcards_' + currentDeck, accuracy);

    container.innerHTML = `
      <div class="text-center" style="padding:1.5rem 0">
        <div style="font-size:4rem;margin-bottom:0.75rem">${accuracy >= 80 ? '🏆' : accuracy >= 50 ? '👍' : '💪'}</div>
        <h3 style="font-size:1.25rem;font-weight:700;margin-bottom:0.25rem">¡Sesión completada!</h3>
        <p class="text-muted text-sm">Session complete!</p>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem;margin:1.25rem 0;max-width:300px;margin-left:auto;margin-right:auto">
          <div class="stat-card">
            <div class="stat-value text-success">${sessionStats.correct}</div>
            <div class="stat-label">Bien</div>
          </div>
          <div class="stat-card">
            <div class="stat-value text-danger">${sessionStats.again}</div>
            <div class="stat-label">Otra vez</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${accuracy}%</div>
            <div class="stat-label">Precisión</div>
          </div>
        </div>

        <div class="card" style="text-align:left;max-width:300px;margin:0 auto 1rem">
          <div class="text-xs font-semibold text-muted mb-1">Estado del mazo / Deck status</div>
          <div style="display:flex;gap:0.5rem;font-size:0.75rem">
            <span style="color:var(--info)">● ${stats.new} nuevas</span>
            <span style="color:var(--warning)">● ${stats.learning} aprendiendo</span>
            <span style="color:var(--success)">● ${stats.mastered} dominadas</span>
          </div>
          <div class="deck-progress mt-1">
            <div class="deck-progress-fill" style="width:${total > 0 ? Math.round(((stats.mastered) / total) * 100) : 0}%"></div>
          </div>
        </div>

        <div class="flex gap-1" style="justify-content:center">
          <button class="btn btn-primary" onclick="location.hash='study/${currentDeck}'">Practicar más</button>
          <button class="btn btn-outline" onclick="location.hash='flashcards'">Todos los mazos</button>
        </div>
      </div>
    `;
  }

  return { getDeckProgress, getDeckStats, startStudy, flip, rate };
})();
