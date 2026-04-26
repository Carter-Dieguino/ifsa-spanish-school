/* ============================================
   IFSA Spanish School 2026 - Exams Engine
   - Mentees: max 3 attempts per exam (enforced both client + server)
   - Question order is shuffled per attempt (mentor preview also shuffles)
   - Attempts saved to localStorage AND synced to Cloudflare KV
     so mentors can see all mentees' scores across devices.

   Storage:
   - Local cache: ifsa_exams_<userId>  →  { midterm: [attempt,...], final: [...] }
   - Server: KV "exams"  →  { menteeId: { midterm: [...], final: [...] }, ... }
   ============================================ */

const Exams = (() => {
  const STORAGE_PREFIX = 'ifsa_exams_';
  const ALL_STORAGE_KEY = 'ifsa_exams_all'; // mentor cache of all mentees' attempts
  const API_BASE = '/api/exams';
  const MAX_ATTEMPTS = 3;

  let activeAttempt = null;

  // ---- Helpers ----
  function currentUser() {
    return (typeof App !== 'undefined' && App.currentUser) ? App.currentUser() : null;
  }

  function getPin() {
    try {
      const session = JSON.parse(localStorage.getItem('ifsa_session'));
      return session ? session.pin : null;
    } catch { return null; }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---- Local cache for own attempts ----
  function ownStorageKey() {
    const u = currentUser();
    return STORAGE_PREFIX + (u ? u.id : 'anonymous');
  }

  function loadOwnAttempts() {
    try { return JSON.parse(localStorage.getItem(ownStorageKey()) || '{}'); }
    catch { return {}; }
  }

  function saveOwnAttempts(data) {
    localStorage.setItem(ownStorageKey(), JSON.stringify(data));
  }

  // ---- Mentor cache: all mentees' attempts ----
  function loadAllMenteesData() {
    try { return JSON.parse(localStorage.getItem(ALL_STORAGE_KEY) || '{}'); }
    catch { return {}; }
  }

  function saveAllMenteesData(data) {
    localStorage.setItem(ALL_STORAGE_KEY, JSON.stringify(data));
  }

  // Returns attempts for a given mentee + exam, falling back to own cache when relevant.
  function getMenteeAttempts(menteeId, examId) {
    const u = currentUser();
    if (u && u.id === menteeId) {
      const own = loadOwnAttempts();
      return (own[examId] || []);
    }
    const all = loadAllMenteesData();
    return ((all[menteeId] || {})[examId] || []);
  }

  function getOwnAttempts(examId) {
    return (loadOwnAttempts()[examId] || []);
  }

  function getBestScore(menteeId, examId) {
    const list = getMenteeAttempts(menteeId, examId);
    if (list.length === 0) return null;
    return list.reduce((best, a) => Math.max(best, a.percent), 0);
  }

  function getRemainingAttempts(menteeId, examId) {
    const u = currentUser();
    if (u && u.role === 'mentor') return Infinity;
    const list = getMenteeAttempts(menteeId, examId);
    return Math.max(0, MAX_ATTEMPTS - list.length);
  }

  // ---- Server sync ----
  async function syncFromServer() {
    const pin = getPin();
    if (!pin) return false;
    try {
      const r = await fetch(`${API_BASE}/get?pin=${encodeURIComponent(pin)}`);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const result = await r.json();
      if (!result.data) return false;
      const u = currentUser();
      if (u && u.role === 'mentor') {
        // Mentor: cache ALL mentees data
        saveAllMenteesData(result.data);
      }
      // Always update OWN attempts from server (mentee or mentor)
      if (u && result.data[u.id]) {
        saveOwnAttempts(result.data[u.id]);
      }
      return true;
    } catch (err) {
      console.warn('Exams sync failed (offline?):', err.message);
      return false;
    }
  }

  async function pushAttempt(examId, attempt) {
    const pin = getPin();
    if (!pin) return { ok: false, error: 'no-session' };
    try {
      const r = await fetch(`${API_BASE}/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin, examId, attempt }),
      });
      if (r.status === 409) {
        return { ok: false, error: 'max-attempts' };
      }
      if (!r.ok) return { ok: false, error: 'http-' + r.status };
      const result = await r.json();
      return { ok: true, ...result };
    } catch (err) {
      return { ok: false, error: 'network', message: err.message };
    }
  }

  // ---- Active attempt lifecycle ----
  function startAttempt(examId) {
    const exam = EXAMS_DATA[examId];
    if (!exam) return null;
    const u = currentUser();
    if (u && u.role === 'mentee') {
      const remaining = getRemainingAttempts(u.id, examId);
      if (remaining <= 0) return null;
    }

    const total = exam.questions.length;
    activeAttempt = {
      examId,
      startedAt: Date.now(),
      currentIndex: 0,
      questionOrder: shuffle(Array.from({ length: total }, (_, i) => i)),
      answers: new Array(total).fill(null),
    };
    return activeAttempt;
  }

  function getActiveAttempt() {
    return activeAttempt;
  }

  function getQuestionAt(displayIndex) {
    if (!activeAttempt) return null;
    const exam = EXAMS_DATA[activeAttempt.examId];
    const realIdx = activeAttempt.questionOrder[displayIndex];
    return exam.questions[realIdx];
  }

  function setAnswer(displayIndex, value) {
    if (!activeAttempt) return;
    activeAttempt.answers[displayIndex] = value;
  }

  function goTo(displayIndex) {
    if (!activeAttempt) return;
    const total = activeAttempt.answers.length;
    activeAttempt.currentIndex = Math.max(0, Math.min(total - 1, displayIndex));
  }

  function clearActive() { activeAttempt = null; }

  // ---- Grading ----
  function isCorrect(q, given) {
    if (q.type === 'mcq' || q.type === 'listen') {
      return typeof given === 'number' && given === q.answer;
    }
    if (q.type === 'fill') {
      if (typeof given !== 'string') return false;
      const norm = s => s.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      const g = norm(given);
      return (q.accept || []).some(a => norm(a) === g);
    }
    return false;
  }

  // Grade an attempt object {questionOrder?, answers}. Returns detailed results.
  function gradeAttempt(examId, attempt) {
    const exam = EXAMS_DATA[examId];
    const order = attempt.questionOrder || exam.questions.map((_, i) => i);
    const results = order.map((realIdx, displayIdx) => {
      const q = exam.questions[realIdx];
      const given = attempt.answers[displayIdx];
      return { displayIdx, realIdx, given, correct: isCorrect(q, given), question: q };
    });
    const correctCount = results.filter(r => r.correct).length;
    const total = exam.questions.length;
    const percent = Math.round((correctCount / total) * 100);
    return { results, correctCount, total, percent, passed: percent >= (exam.passingScore || 70) };
  }

  // ---- Submit ----
  async function submit() {
    if (!activeAttempt) return null;
    const exam = EXAMS_DATA[activeAttempt.examId];
    const summary = gradeAttempt(activeAttempt.examId, activeAttempt);
    const attempt = {
      startedAt: activeAttempt.startedAt,
      finishedAt: Date.now(),
      durationSec: Math.round((Date.now() - activeAttempt.startedAt) / 1000),
      questionOrder: activeAttempt.questionOrder,
      answers: activeAttempt.answers,
      percent: summary.percent,
      correct: summary.correctCount,
      total: summary.total,
      passed: summary.passed,
    };

    // Save locally first (so user sees results immediately even if offline)
    const own = loadOwnAttempts();
    if (!own[activeAttempt.examId]) own[activeAttempt.examId] = [];
    own[activeAttempt.examId].push(attempt);
    saveOwnAttempts(own);

    // Push to server (best-effort)
    const serverResp = await pushAttempt(activeAttempt.examId, attempt);

    const finished = { ...attempt, summary, exam, serverResp };
    activeAttempt = null;
    return finished;
  }

  // ---- Last attempt re-grade (for results page after refresh) ----
  function lastAttempt(examId) {
    const list = getOwnAttempts(examId);
    return list.length > 0 ? list[list.length - 1] : null;
  }

  return {
    MAX_ATTEMPTS,
    startAttempt, getActiveAttempt, getQuestionAt, setAnswer, goTo, submit, clearActive,
    gradeAttempt, lastAttempt,
    getOwnAttempts, getMenteeAttempts, getBestScore, getRemainingAttempts,
    syncFromServer,
    loadAllMenteesData,
  };
})();
