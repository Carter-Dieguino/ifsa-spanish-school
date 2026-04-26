/* ============================================
   IFSA Spanish School 2026 - Game Scores
   Persistent score tracking across sessions
   ============================================ */

const GameScores = (() => {
  const KEY = 'ifsa_game_scores';

  function getAll() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  }

  function save(gameId, score) {
    const all = getAll();
    if (!all[gameId]) all[gameId] = { plays: 0, best: 0, history: [] };
    all[gameId].plays++;
    all[gameId].best = Math.max(all[gameId].best, score);
    all[gameId].history.push({ score, date: Date.now() });
    if (all[gameId].history.length > 20) all[gameId].history = all[gameId].history.slice(-20);
    localStorage.setItem(KEY, JSON.stringify(all));
  }

  function get(gameId) {
    const all = getAll();
    return all[gameId] || { plays: 0, best: 0, history: [] };
  }

  return { save, get, getAll };
})();

/* ============================================
   IFSA Spanish School 2026 - Games Module
   Interactive games with visual feedback & scores
   ============================================ */

const Games = (() => {

  function getVocab() {
    const week = App.getCurrentWeek();
    const weeks = typeof LESSON_DATA !== 'undefined' ? LESSON_DATA.weeks : [];
    const wd = weeks[week - 1];
    if (wd && wd.vocabulary && wd.vocabulary.length >= 6) return wd.vocabulary;
    // Fallback
    return [
      { es: 'Hola', en: 'Hello' }, { es: 'Adiós', en: 'Goodbye' },
      { es: 'Gracias', en: 'Thank you' }, { es: 'Por favor', en: 'Please' },
      { es: 'Buenos días', en: 'Good morning' }, { es: 'Buenas noches', en: 'Good night' },
      { es: 'Amigo', en: 'Friend' }, { es: 'Casa', en: 'House' },
      { es: 'Agua', en: 'Water' }, { es: 'Comida', en: 'Food' },
      { es: 'Familia', en: 'Family' }, { es: 'Escuela', en: 'School' },
    ];
  }

  function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

  function start(gameType, container) {
    switch (gameType) {
      case 'memory': startMemory(container); break;
      case 'quiz': startQuiz(container); break;
      case 'fillblank': startFillBlank(container); break;
      case 'wordsearch': startWordSearch(container); break;
      case 'memoryglobal': startMemoryGlobal(container); break;
      default: container.innerHTML = '<p class="text-muted">Juego no encontrado</p>';
    }
  }

  // Get words the user has already reviewed in flashcards
  function getReviewedWords() {
    const prog = JSON.parse(localStorage.getItem('ifsa_flashcards') || '{}');
    const decks = typeof FLASHCARD_DECKS !== 'undefined' ? FLASHCARD_DECKS : {};
    const reviewed = [];

    Object.entries(prog).forEach(([deckKey, cards]) => {
      const deck = decks[deckKey];
      if (!deck) return;
      Object.entries(cards).forEach(([cardId, data]) => {
        if (data.reviews > 0) {
          const card = deck.cards.find(c => c.id === cardId);
          if (card) reviewed.push({ es: card.es, en: card.en });
        }
      });
    });

    return reviewed;
  }

  // ══════════════════════════════════════════
  // MEMORY MATCH - with timer & best score
  // ══════════════════════════════════════════
  function startMemory(container) {
    const vocab = getVocab();
    const pairs = shuffle(vocab).slice(0, 6);
    let cards = [];
    pairs.forEach((p, i) => {
      cards.push({ idx: cards.length, text: p.es, lang: 'es', pairId: i });
      cards.push({ idx: cards.length, text: p.en, lang: 'en', pairId: i });
    });
    cards = shuffle(cards).map((c, i) => ({ ...c, idx: i }));

    const state = {
      cards, pairs, selected: [], matched: new Set(), moves: 0,
      startTime: Date.now(), container,
    };
    Games._mem = state;

    function render() {
      const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
      const best = GameScores.get('memory');

      state.container.innerHTML = `
        <div class="text-center mb-2">
          <h3 class="section-title">🧠 Memory Match</h3>
          <p class="text-xs text-muted">Encuentra los pares Español ↔ English</p>
          <div style="display:flex;justify-content:center;gap:1rem;margin-top:0.5rem">
            <span class="text-sm">Movimientos: <strong>${state.moves}</strong></span>
            <span class="text-sm">⏱ ${elapsed}s</span>
            ${best.best > 0 ? `<span class="text-xs text-muted">Mejor: ${best.best} pts</span>` : ''}
          </div>
        </div>
        <div class="memory-grid">
          ${state.cards.map(card => {
            const isMatched = state.matched.has(card.pairId);
            const isSelected = state.selected.includes(card.idx);
            const show = isMatched || isSelected;
            const cls = isMatched ? 'matched' : isSelected ? 'selected' : 'face-down';
            return `<div class="memory-card ${cls}" onclick="Games._memClick(${card.idx})">${show ? card.text : ''}</div>`;
          }).join('')}
        </div>
      `;

      // Check win
      if (state.matched.size === pairs.length) {
        const time = Math.floor((Date.now() - state.startTime) / 1000);
        const score = Math.max(0, 100 - state.moves * 3 - time);
        GameScores.save('memory', score);

        state.container.innerHTML += `
          <div class="game-result">
            <div class="game-result-icon">🎉</div>
            <div class="game-result-title">¡Completado! / Complete!</div>
            <div class="game-result-stats">
              <div class="stat-card"><div class="stat-value">${state.moves}</div><div class="stat-label">Movimientos</div></div>
              <div class="stat-card"><div class="stat-value">${time}s</div><div class="stat-label">Tiempo</div></div>
              <div class="stat-card"><div class="stat-value">${score}</div><div class="stat-label">Puntaje</div></div>
            </div>
            <button class="btn btn-primary mt-2" onclick="Games.start('memory', document.getElementById('game-area'))">Jugar de nuevo / Play again</button>
          </div>
        `;
      }
    }

    state.render = render;
    render();
  }

  // ══════════════════════════════════════════
  // QUIZ - with streak, feedback, scoring
  // ══════════════════════════════════════════
  function startQuiz(container) {
    const vocab = getVocab();
    const questions = shuffle(vocab).slice(0, 10);
    const state = {
      questions, vocab, currentQ: 0, score: 0, streak: 0,
      maxStreak: 0, container, answers: [],
    };
    Games._quiz = state;

    function renderQ() {
      if (state.currentQ >= state.questions.length) {
        renderResults();
        return;
      }

      const q = state.questions[state.currentQ];
      const isEsToEn = Math.random() > 0.5;
      const prompt = isEsToEn ? q.es : q.en;
      const correct = isEsToEn ? q.en : q.es;
      const lang = isEsToEn ? 'English' : 'Español';

      let opts = [correct];
      const others = shuffle(state.vocab.filter(v => (isEsToEn ? v.en : v.es) !== correct));
      for (let i = 0; i < Math.min(3, others.length); i++) {
        opts.push(isEsToEn ? others[i].en : others[i].es);
      }
      opts = shuffle(opts);

      // Store correct answer for checking
      state._currentCorrect = correct;

      state.container.innerHTML = `
        <div class="text-center mb-2">
          <h3 class="section-title">❓ Quiz Rápido</h3>
          <div style="display:flex;justify-content:center;gap:1rem;font-size:0.8rem">
            <span>Pregunta ${state.currentQ + 1}/${state.questions.length}</span>
            <span class="text-success">✓ ${state.score}</span>
            ${state.streak > 1 ? `<span style="color:var(--warning)">🔥 x${state.streak}</span>` : ''}
          </div>
        </div>
        <div class="quiz-question">
          <div class="text-xs text-muted mb-1">¿Cómo se dice en ${lang}? / How do you say in ${lang}?</div>
          <div style="font-size:1.3rem;font-weight:700">${prompt}</div>
        </div>
        <div class="quiz-options" id="quiz-opts">
          ${opts.map((opt, i) => `
            <button class="quiz-option" data-answer="${encodeURIComponent(opt)}" data-correct="${encodeURIComponent(correct)}" onclick="Games._quizPick(this)">
              <span class="quiz-option-letter">${'ABCD'[i]}</span> ${opt}
            </button>
          `).join('')}
        </div>
      `;
    }

    function renderResults() {
      const pct = Math.round((state.score / state.questions.length) * 100);
      GameScores.save('quiz', pct);
      const best = GameScores.get('quiz');

      state.container.innerHTML = `
        <div class="game-result">
          <div class="game-result-icon">${pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'}</div>
          <div class="game-result-title">${pct >= 80 ? '¡Excelente!' : pct >= 50 ? '¡Buen trabajo!' : '¡Sigue practicando!'}</div>
          <div class="game-result-stats">
            <div class="stat-card"><div class="stat-value text-primary">${state.score}/${state.questions.length}</div><div class="stat-label">Correctas</div></div>
            <div class="stat-card"><div class="stat-value">${pct}%</div><div class="stat-label">Precisión</div></div>
            <div class="stat-card"><div class="stat-value" style="color:var(--warning)">🔥 ${state.maxStreak}</div><div class="stat-label">Mejor racha</div></div>
          </div>
          ${best.plays > 1 ? `<p class="text-xs text-muted mt-1">Mejor puntaje: ${best.best}% · Jugado ${best.plays} veces</p>` : ''}

          <div style="margin-top:1rem">
            <div class="text-xs font-semibold mb-1">Respuestas / Answers:</div>
            ${state.answers.map((a, i) => `
              <div style="display:flex;gap:0.5rem;align-items:center;padding:0.25rem 0;font-size:0.75rem">
                <span>${a.correct ? '✅' : '❌'}</span>
                <span>${a.question}</span>
                ${!a.correct ? `<span class="text-muted">→ ${a.correctAnswer}</span>` : ''}
              </div>
            `).join('')}
          </div>

          <button class="btn btn-primary mt-2" onclick="Games.start('quiz', document.getElementById('game-area'))">Jugar de nuevo</button>
        </div>
      `;
    }

    state.renderQ = renderQ;
    state.renderResults = renderResults;
    renderQ();
  }

  // ══════════════════════════════════════════
  // FILL IN THE BLANK - with hints & scoring
  // ══════════════════════════════════════════
  function startFillBlank(container) {
    const weeks = typeof LESSON_DATA !== 'undefined' ? LESSON_DATA.weeks : [];
    const week = App.getCurrentWeek();
    const wd = weeks[week - 1];

    let lines = [];
    if (wd && wd.dialogue && wd.dialogue.lines) {
      lines = wd.dialogue.lines.filter(l => l.es && l.es.split(' ').filter(w => w.length > 3).length > 0);
    }
    if (lines.length < 3) {
      lines = [
        { speaker: 'A', es: 'Hola, buenos días, ¿cómo estás?', en: 'Hello, good morning, how are you?' },
        { speaker: 'B', es: 'Estoy bien, gracias por preguntar', en: "I'm fine, thanks for asking" },
        { speaker: 'A', es: '¿Tuviste un buen día en el trabajo?', en: 'Did you have a good day at work?' },
        { speaker: 'B', es: 'Sí, fue un día muy productivo', en: 'Yes, it was a very productive day' },
        { speaker: 'A', es: 'Me alegro mucho por ti', en: "I'm very happy for you" },
      ];
    }

    const selected = shuffle(lines).slice(0, 6);
    const state = { lines: selected, current: 0, score: 0, total: selected.length, container, attempts: [] };
    Games._fill = state;

    function blankOut(text) {
      const words = text.split(' ').filter(w => w.replace(/[¿¡?,!.]/g, '').length > 3);
      if (words.length === 0) return { blanked: text, answer: text.split(' ')[0] };
      const target = words[Math.floor(Math.random() * words.length)];
      return { blanked: text.replace(target, '<span class="fill-blank-slot">_______</span>'), answer: target };
    }

    function renderLine() {
      if (state.current >= state.lines.length) {
        const pct = Math.round((state.score / state.total) * 100);
        GameScores.save('fillblank', pct);
        const best = GameScores.get('fillblank');

        state.container.innerHTML = `
          <div class="game-result">
            <div class="game-result-icon">✏️</div>
            <div class="game-result-title">${pct >= 70 ? '¡Muy bien!' : '¡Sigue practicando!'}</div>
            <div class="game-result-stats">
              <div class="stat-card"><div class="stat-value">${state.score}/${state.total}</div><div class="stat-label">Correctas</div></div>
              <div class="stat-card"><div class="stat-value">${pct}%</div><div class="stat-label">Precisión</div></div>
            </div>
            ${best.plays > 1 ? `<p class="text-xs text-muted">Mejor: ${best.best}% · Jugado ${best.plays}x</p>` : ''}
            <button class="btn btn-primary mt-2" onclick="Games.start('fillblank', document.getElementById('game-area'))">Jugar de nuevo</button>
          </div>
        `;
        return;
      }

      const line = state.lines[state.current];
      const { blanked, answer } = blankOut(line.es);
      state._answer = answer;

      // Hint: first letter + length
      const clean = answer.replace(/[¿¡?,!.]/g, '');
      const hint = clean[0] + '_'.repeat(clean.length - 1) + ` (${clean.length} letras)`;

      state.container.innerHTML = `
        <div class="text-center mb-2">
          <h3 class="section-title">✏️ Completa el Diálogo</h3>
          <div class="text-sm">${state.current + 1}/${state.total} · Puntaje: <strong>${state.score}</strong></div>
        </div>
        <div class="card mb-2">
          <div class="dialogue-line">
            <div class="dialogue-speaker ${line.speaker === 'B' ? 'b' : ''}">${line.speaker}</div>
            <div class="dialogue-text">
              <div class="dialogue-es" style="font-size:1.05rem">${blanked}</div>
              <div class="dialogue-en mt-1">${line.en}</div>
            </div>
          </div>
        </div>
        <div class="text-xs text-muted mb-1">Pista / Hint: <strong>${hint}</strong></div>
        <div class="flex gap-1 items-center">
          <input type="text" id="fill-input" placeholder="Escribe la palabra / Type the word..."
                 style="flex:1;padding:0.65rem 0.75rem;border:2px solid var(--border);border-radius:var(--radius-sm);font-family:var(--font);font-size:0.9rem;transition:all 0.2s"
                 autocomplete="off" autocapitalize="off"
                 onkeydown="if(event.key==='Enter')Games._fillGo()">
          <button class="btn btn-primary" onclick="Games._fillGo()">OK</button>
        </div>
        <div id="fill-feedback" class="mt-1 text-center" style="min-height:2rem"></div>
      `;
      document.getElementById('fill-input').focus();
    }

    state.renderLine = renderLine;
    renderLine();
  }

  // ══════════════════════════════════════════
  // WORD SEARCH - interactive selection
  // ══════════════════════════════════════════
  function startWordSearch(container) {
    const vocab = getVocab();
    const words = shuffle(vocab).slice(0, 5).map(v => ({
      word: v.es.toUpperCase().replace(/\s+/g, '').replace(/[¿¡?,!.]/g, ''),
      en: v.en,
      found: false,
    })).filter(w => w.word.length <= 8 && w.word.length >= 3);

    const SIZE = 10;
    const grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(''));
    const placements = [];

    // Place words
    words.forEach(w => {
      const dirs = shuffle([
        { dr: 0, dc: 1 },  // horizontal
        { dr: 1, dc: 0 },  // vertical
        { dr: 1, dc: 1 },  // diagonal
      ]);

      for (const dir of dirs) {
        let placed = false;
        for (let attempt = 0; attempt < 30 && !placed; attempt++) {
          const maxR = SIZE - (dir.dr * w.word.length);
          const maxC = SIZE - (dir.dc * w.word.length);
          if (maxR <= 0 || maxC <= 0) continue;

          const r = Math.floor(Math.random() * maxR);
          const c = Math.floor(Math.random() * maxC);
          let ok = true;
          const cells = [];

          for (let i = 0; i < w.word.length; i++) {
            const nr = r + dir.dr * i;
            const nc = c + dir.dc * i;
            if (grid[nr][nc] !== '' && grid[nr][nc] !== w.word[i]) { ok = false; break; }
            cells.push({ r: nr, c: nc });
          }

          if (ok) {
            cells.forEach((cell, i) => { grid[cell.r][cell.c] = w.word[i]; });
            placements.push({ ...w, cells });
            placed = true;
          }
        }
      }
    });

    // Fill empty
    const letters = 'ABCDEFGHIJLMNÑOPQRSTUVXYZ';
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++)
        if (grid[r][c] === '') grid[r][c] = letters[Math.floor(Math.random() * letters.length)];

    const state = {
      grid, SIZE, placements, selectedCells: [], found: new Set(), container,
      isSelecting: false, startCell: null,
    };
    Games._ws = state;

    function render() {
      const foundCount = state.found.size;
      const totalWords = state.placements.length;

      state.container.innerHTML = `
        <div class="text-center mb-2">
          <h3 class="section-title">🔍 Sopa de Letras / Word Search</h3>
          <p class="text-xs text-muted">Arrastra para seleccionar palabras / Drag to select words</p>
          <p class="text-sm mt-1">Encontradas / Found: <strong>${foundCount}/${totalWords}</strong></p>
        </div>
        <div class="ws-grid" id="ws-grid"
             style="display:grid;grid-template-columns:repeat(${SIZE},1fr);gap:2px;max-width:380px;margin:0 auto;user-select:none;-webkit-user-select:none">
          ${grid.map((row, r) => row.map((cell, c) => {
            const cellId = r * SIZE + c;
            const isSel = state.selectedCells.some(s => s.r === r && s.c === c);
            const isFound = state.placements.some(p => state.found.has(p.word) && p.cells.some(pc => pc.r === r && pc.c === c));
            let cls = 'ws-cell';
            if (isFound) cls += ' ws-found';
            else if (isSel) cls += ' ws-selected';
            return `<div class="${cls}" data-r="${r}" data-c="${c}"
                         onmousedown="Games._wsDown(${r},${c})" onmouseover="Games._wsOver(${r},${c})"
                         ontouchstart="Games._wsDown(${r},${c})" ontouchmove="Games._wsTouchMove(event)">${cell}</div>`;
          }).join('')).join('')}
        </div>
        <div style="margin-top:1rem;display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:center">
          ${state.placements.map(p => `
            <span class="ws-word-tag ${state.found.has(p.word) ? 'ws-word-found' : ''}">
              ${p.word} <span class="text-xs text-muted">(${p.en})</span>
            </span>
          `).join('')}
        </div>
      `;

      if (foundCount === totalWords && totalWords > 0) {
        GameScores.save('wordsearch', 100);
        state.container.innerHTML += `
          <div class="game-result" style="margin-top:1rem">
            <div class="game-result-icon">🎉</div>
            <div class="game-result-title">¡Todas encontradas! / All found!</div>
            <button class="btn btn-primary mt-1" onclick="Games.start('wordsearch', document.getElementById('game-area'))">Jugar de nuevo</button>
          </div>
        `;
      }
    }

    state.render = render;
    render();

    // Mouse up listener
    document.onmouseup = () => { if (Games._ws) Games._wsUp(); };
    document.ontouchend = () => { if (Games._ws) Games._wsUp(); };
  }

  // ══════════════════════════════════════════
  // MEMORY GLOBAL - uses all reviewed words
  // ══════════════════════════════════════════
  function startMemoryGlobal(container) {
    let reviewed = getReviewedWords();

    if (reviewed.length < 6) {
      container.innerHTML = `
        <div class="text-center" style="padding:2rem">
          <div style="font-size:3rem;margin-bottom:0.75rem">🔒</div>
          <h3 style="font-size:1.1rem;font-weight:700">Necesitas repasar más tarjetas</h3>
          <p class="text-sm text-muted mt-1">Practica al menos 6 tarjetas en los mazos para desbloquear este juego.</p>
          <p class="text-sm text-muted">You need to review at least 6 flashcards first.</p>
          <a href="#flashcards" class="btn btn-primary mt-2">Ir a tarjetas / Go to flashcards</a>
        </div>
      `;
      return;
    }

    // Use up to 8 pairs from reviewed words (prioritize recently reviewed)
    const pairs = shuffle(reviewed).slice(0, 8);
    let cards = [];
    pairs.forEach((p, i) => {
      cards.push({ idx: cards.length, text: p.es, lang: 'es', pairId: i });
      cards.push({ idx: cards.length, text: p.en, lang: 'en', pairId: i });
    });
    cards = shuffle(cards).map((c, i) => ({ ...c, idx: i }));

    const state = {
      cards, pairs, selected: [], matched: new Set(), moves: 0,
      startTime: Date.now(), container,
    };
    // Reuse the same memory logic
    Games._mem = state;

    function render() {
      const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
      const best = GameScores.get('memoryglobal');
      const cols = pairs.length <= 6 ? 4 : 4;

      state.container.innerHTML = `
        <div class="text-center mb-2">
          <h3 class="section-title">🌍 Memory Global</h3>
          <p class="text-xs text-muted">Palabras que ya repasaste en tarjetas / Words you already reviewed</p>
          <div style="display:flex;justify-content:center;gap:1rem;margin-top:0.5rem">
            <span class="text-sm">Movimientos: <strong>${state.moves}</strong></span>
            <span class="text-sm">⏱ ${elapsed}s</span>
            ${best.best > 0 ? `<span class="text-xs text-muted">Mejor: ${best.best} pts</span>` : ''}
          </div>
        </div>
        <div class="memory-grid" style="grid-template-columns:repeat(${cols},1fr)">
          ${state.cards.map(card => {
            const isMatched = state.matched.has(card.pairId);
            const isSelected = state.selected.includes(card.idx);
            const show = isMatched || isSelected;
            const cls = isMatched ? 'matched' : isSelected ? 'selected' : 'face-down';
            return `<div class="memory-card ${cls}" onclick="Games._memClick(${card.idx})">${show ? card.text : ''}</div>`;
          }).join('')}
        </div>
      `;

      if (state.matched.size === pairs.length) {
        const time = Math.floor((Date.now() - state.startTime) / 1000);
        const score = Math.max(0, 100 - state.moves * 2 - time);
        GameScores.save('memoryglobal', score);

        state.container.innerHTML += `
          <div class="game-result">
            <div class="game-result-icon">🎉</div>
            <div class="game-result-title">¡Completado!</div>
            <div class="game-result-stats">
              <div class="stat-card"><div class="stat-value">${state.moves}</div><div class="stat-label">Movimientos</div></div>
              <div class="stat-card"><div class="stat-value">${time}s</div><div class="stat-label">Tiempo</div></div>
              <div class="stat-card"><div class="stat-value">${score}</div><div class="stat-label">Puntaje</div></div>
            </div>
            <button class="btn btn-primary mt-2" onclick="Games.start('memoryglobal', document.getElementById('game-area'))">Jugar de nuevo</button>
          </div>
        `;
      }
    }

    state.render = render;
    render();
  }

  return { start };
})();

// ── Global game callbacks ──────────────────

Games._memClick = function(idx) {
  const s = Games._mem;
  if (!s || s.matched.has(s.cards[idx].pairId) || s.selected.includes(idx) || s.selected.length >= 2) return;

  s.selected.push(idx);
  s.render();

  if (s.selected.length === 2) {
    s.moves++;
    const c1 = s.cards[s.selected[0]], c2 = s.cards[s.selected[1]];
    if (c1.pairId === c2.pairId && c1.lang !== c2.lang) {
      s.matched.add(c1.pairId);
      s.selected = [];
      setTimeout(() => s.render(), 300);
    } else {
      setTimeout(() => { s.selected = []; s.render(); }, 900);
    }
  }
};

Games._quizPick = function(el) {
  const s = Games._quiz;
  if (!s) return;
  const selected = decodeURIComponent(el.dataset.answer);
  const correct = decodeURIComponent(el.dataset.correct);
  const isCorrect = selected === correct;

  // Disable all buttons
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.style.pointerEvents = 'none';
    const ans = decodeURIComponent(btn.dataset.answer);
    if (ans === correct) { btn.classList.add('correct'); btn.innerHTML = '✓ ' + btn.textContent; }
    if (ans === selected && !isCorrect) { btn.classList.add('wrong'); }
  });

  if (isCorrect) {
    s.score++;
    s.streak++;
    s.maxStreak = Math.max(s.maxStreak, s.streak);
  } else {
    s.streak = 0;
  }

  s.answers.push({
    question: s.questions[s.currentQ].es + ' / ' + s.questions[s.currentQ].en,
    correct: isCorrect,
    correctAnswer: correct,
  });

  s.currentQ++;
  setTimeout(() => s.renderQ(), isCorrect ? 600 : 1200);
};

Games._fillGo = function() {
  const s = Games._fill;
  if (!s) return;
  const input = document.getElementById('fill-input');
  const feedback = document.getElementById('fill-feedback');
  if (!input || !feedback) return;

  const answer = s._answer;
  const userVal = input.value.trim();
  const cleanUser = userVal.toLowerCase().replace(/[¿¡?,!.]/g, '');
  const cleanAnswer = answer.toLowerCase().replace(/[¿¡?,!.]/g, '');

  if (cleanUser === cleanAnswer) {
    s.score++;
    input.style.borderColor = 'var(--success)';
    feedback.innerHTML = '<span style="color:var(--success);font-weight:600;font-size:0.9rem">✓ ¡Correcto! / Correct!</span>';
  } else {
    input.style.borderColor = 'var(--danger)';
    feedback.innerHTML = `<span style="color:var(--danger);font-weight:600;font-size:0.9rem">✗ Era: <strong>${answer}</strong></span>`;
  }

  s.current++;
  input.disabled = true;
  setTimeout(() => s.renderLine(), 1500);
};

// Word search interaction
Games._wsDown = function(r, c) {
  const s = Games._ws;
  if (!s) return;
  s.isSelecting = true;
  s.startCell = { r, c };
  s.selectedCells = [{ r, c }];
  s.render();
};

Games._wsOver = function(r, c) {
  const s = Games._ws;
  if (!s || !s.isSelecting || !s.startCell) return;

  // Build line from start to current
  const dr = Math.sign(r - s.startCell.r);
  const dc = Math.sign(c - s.startCell.c);
  // Only allow straight lines (horizontal, vertical, diagonal)
  if (dr !== 0 && dc !== 0 && Math.abs(r - s.startCell.r) !== Math.abs(c - s.startCell.c)) return;
  if (dr === 0 && dc === 0) { s.selectedCells = [{ r, c }]; s.render(); return; }

  const cells = [];
  let cr = s.startCell.r, cc = s.startCell.c;
  while (cr >= 0 && cr < s.SIZE && cc >= 0 && cc < s.SIZE) {
    cells.push({ r: cr, c: cc });
    if (cr === r && cc === c) break;
    cr += dr; cc += dc;
  }
  if (cells[cells.length - 1].r !== r || cells[cells.length - 1].c !== c) return;

  s.selectedCells = cells;
  s.render();
};

Games._wsTouchMove = function(event) {
  event.preventDefault();
  const touch = event.touches[0];
  const el = document.elementFromPoint(touch.clientX, touch.clientY);
  if (el && el.dataset.r !== undefined) {
    Games._wsOver(parseInt(el.dataset.r), parseInt(el.dataset.c));
  }
};

Games._wsUp = function() {
  const s = Games._ws;
  if (!s || !s.isSelecting) return;
  s.isSelecting = false;

  // Check if selected cells match any word
  const selectedWord = s.selectedCells.map(c => s.grid[c.r][c.c]).join('');
  const match = s.placements.find(p => {
    if (s.found.has(p.word)) return false;
    if (p.word !== selectedWord) return false;
    // Verify cells match
    if (p.cells.length !== s.selectedCells.length) return false;
    return p.cells.every((pc, i) => pc.r === s.selectedCells[i].r && pc.c === s.selectedCells[i].c);
  });

  if (match) {
    s.found.add(match.word);
  }

  s.selectedCells = [];
  s.render();
};
