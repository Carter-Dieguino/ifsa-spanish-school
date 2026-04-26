/* ============================================
   IFSA Spanish School 2026 - Main App
   Router, Auth, Page Rendering
   ============================================ */

const App = (() => {
  // ---- PIN Configuration ----
  // In production these would be hashed and stored in KV
  // For now, simple PIN mapping
  const USERS = {
    '3205': { role: 'mentor', name: 'Diego', id: 'diego' },
    '4631': { role: 'mentor', name: 'Camila', id: 'camila' },
    '6959': { role: 'mentee', name: 'Obioma', id: 'obioma' },
    '2010': { role: 'mentee', name: 'Ricarda', id: 'ricarda' },
    '5258': { role: 'mentee', name: 'Juliette', id: 'juliette' },
    '3573': { role: 'mentee', name: 'Ahmet', id: 'ahmet' },
  };

  const PROGRAM_START = new Date('2026-03-28');
  const TOTAL_WEEKS = 9;

  let currentUser = null;
  let currentPage = 'dashboard';

  // ---- Initialization ----
  function init() {
    setupLogin();
    setupNavigation();
    checkSession();
  }

  // ---- Session ----
  function checkSession() {
    const saved = localStorage.getItem('ifsa_session');
    if (saved) {
      try {
        currentUser = JSON.parse(saved);
        showApp();
      } catch (e) {
        localStorage.removeItem('ifsa_session');
      }
    }
  }

  function saveSession() {
    localStorage.setItem('ifsa_session', JSON.stringify(currentUser));
  }

  function logout() {
    currentUser = null;
    localStorage.removeItem('ifsa_session');
    document.body.className = '';
    document.getElementById('app').classList.remove('active');
    document.getElementById('login-screen').classList.add('active');
    resetPinInput();
  }

  // ---- Login ----
  function setupLogin() {
    const keys = document.querySelectorAll('.key[data-key]');
    const pinInput = document.getElementById('pin-input');
    let pin = '';

    keys.forEach(key => {
      key.addEventListener('click', () => {
        const val = key.dataset.key;
        if (val === 'del') {
          pin = pin.slice(0, -1);
        } else if (pin.length < 4) {
          pin += val;
        }
        updatePinDots(pin);
        if (pin.length === 4) {
          attemptLogin(pin);
          setTimeout(() => { pin = ''; updatePinDots(''); }, 500);
        }
      });
    });

    // Also support keyboard input
    document.addEventListener('keydown', (e) => {
      if (!document.getElementById('login-screen').classList.contains('active')) return;
      if (e.key >= '0' && e.key <= '9' && pin.length < 4) {
        pin += e.key;
        updatePinDots(pin);
        if (pin.length === 4) {
          attemptLogin(pin);
          setTimeout(() => { pin = ''; updatePinDots(''); }, 500);
        }
      } else if (e.key === 'Backspace') {
        pin = pin.slice(0, -1);
        updatePinDots(pin);
      }
    });

    document.getElementById('btn-logout').addEventListener('click', logout);
  }

  function updatePinDots(pin) {
    const dots = document.querySelectorAll('#pin-dots .dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('filled', i < pin.length);
      dot.classList.remove('error');
    });
  }

  function resetPinInput() {
    updatePinDots('');
    document.getElementById('login-error').textContent = '';
  }

  function attemptLogin(pin) {
    const user = USERS[pin];
    if (user) {
      currentUser = { ...user, pin };
      saveSession();
      showApp();
    } else {
      const dots = document.querySelectorAll('#pin-dots .dot');
      dots.forEach(d => { d.classList.add('error'); d.classList.remove('filled'); });
      document.getElementById('login-error').textContent = 'PIN incorrecto / Wrong PIN';
      setTimeout(() => {
        dots.forEach(d => d.classList.remove('error'));
        document.getElementById('login-error').textContent = '';
      }, 1500);
    }
  }

  // ---- Show App ----
  function showApp() {
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('app').classList.add('active');

    // Set role class
    document.body.className = `role-${currentUser.role}`;

    // Update user badge
    const badge = document.getElementById('user-badge');
    badge.textContent = currentUser.role === 'mentor'
      ? `${currentUser.name} (Mentor)`
      : `${currentUser.name}`;

    // Build nav based on role
    buildNav();

    // Sync tracker data from server on login (mentor only)
    if (currentUser.role === 'mentor') {
      Tracker.syncFromServer();
    }
    // Sync exam attempts from server on login (mentees see own, mentors see all)
    if (typeof Exams !== 'undefined' && Exams.syncFromServer) {
      Exams.syncFromServer();
    }

    // Navigate to current hash or default
    const hash = window.location.hash.slice(1) || 'dashboard';
    navigate(hash);
  }

  // ---- Build Navigation by Role ----
  function buildNav() {
    const nav = document.getElementById('bottom-nav');

    const resourcesIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>';
    const examIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>';

    const mentorNav = [
      { page: 'dashboard', label: 'Inicio', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' },
      { page: 'roadmap', label: 'Semanas', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>' },
      { page: 'resources', label: 'Recursos', icon: resourcesIcon },
      { page: 'exams', label: 'Examen', icon: examIcon },
      { page: 'tracker', label: 'Tracker', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>' },
    ];

    const menteeNav = [
      { page: 'dashboard', label: 'Inicio', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' },
      { page: 'roadmap', label: 'Lecciones', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>' },
      { page: 'flashcards', label: 'Tarjetas', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>' },
      { page: 'games', label: 'Juegos', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>' },
      { page: 'exams', label: 'Examen', icon: examIcon },
      { page: 'resources', label: 'Recursos', icon: resourcesIcon },
    ];

    const items = currentUser.role === 'mentor' ? mentorNav : menteeNav;

    nav.innerHTML = items.map(item => `
      <a href="#${item.page}" class="nav-item" data-page="${item.page}">
        ${item.icon}
        <span>${item.label}</span>
      </a>
    `).join('');
  }

  // ---- Navigation ----
  function setupNavigation() {
    window.addEventListener('hashchange', () => {
      if (currentUser) {
        navigate(window.location.hash.slice(1) || 'dashboard');
      }
    });
  }

  function navigate(page) {
    // Handle sub-pages like "lesson/3"
    const parts = page.split('/');
    const basePage = parts[0];
    const param = parts[1];

    // Access control - mentor-only pages
    const mentorOnlyPages = ['tracker', 'schedule', 'whitepaper', 'evaluation'];
    if (mentorOnlyPages.includes(basePage) && currentUser.role !== 'mentor') {
      page = 'dashboard';
      window.location.hash = 'dashboard';
      renderPage('dashboard');
      return;
    }

    currentPage = basePage;
    window.location.hash = page;

    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === basePage);
    });

    // Render page
    renderPage(basePage, param);
  }

  // ---- Page Rendering ----
  function renderPage(page, param) {
    const content = document.getElementById('content');
    content.scrollTop = 0;
    window.scrollTo(0, 0);

    switch (page) {
      case 'dashboard': renderDashboard(content); break;
      case 'roadmap': renderRoadmap(content); break;
      case 'lesson': renderLesson(content, parseInt(param)); break;
      case 'flashcards': renderFlashcards(content); break;
      case 'study': renderStudy(content, param); break;
      case 'games': renderGames(content); break;
      case 'game': renderGame(content, param); break;
      case 'tracker': renderTracker(content); break;
      case 'schedule': renderSchedule(content); break;
      case 'whitepaper': renderWhitepaper(content); break;
      case 'evaluation': renderEvaluation(content, param); break;
      case 'resources': renderResources(content); break;
      case 'exams': renderExams(content); break;
      case 'examtake': renderExamTake(content, param); break;
      case 'examresults': renderExamResults(content, param); break;
      default: renderDashboard(content);
    }
  }

  // ---- Utility Functions ----
  function getCurrentWeek() {
    const now = new Date();
    const diff = now - PROGRAM_START;
    const weekNum = Math.floor(diff / (7 * 24 * 60 * 60 * 1000)) + 1;
    return Math.max(1, Math.min(weekNum, TOTAL_WEEKS));
  }

  function getWeekDates(weekNum) {
    const start = new Date(PROGRAM_START);
    start.setDate(start.getDate() + (weekNum - 1) * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    const opts = { month: 'short', day: 'numeric' };
    return `${start.toLocaleDateString('es', opts)} - ${end.toLocaleDateString('es', opts)}`;
  }

  function getWeekStatus(weekNum) {
    const current = getCurrentWeek();
    if (weekNum < current) return 'completed';
    if (weekNum === current) return 'current';
    return 'upcoming';
  }

  function getMenteeInfo() {
    if (typeof LESSON_DATA !== 'undefined' && LESSON_DATA.menteeInfo) {
      return LESSON_DATA.menteeInfo;
    }
    return {
      obioma: { name: 'Obioma Nmesoma Favour', country: 'Nigeria', timezone: 'UTC+1', flag: '🇳🇬', mentor: 'Diego' },
      ricarda: { name: 'Ricarda Härig', country: 'Alemania', timezone: 'UTC+2', flag: '🇩🇪', mentor: 'Diego' },
      juliette: { name: 'Juliette Bessard', country: 'Francia', timezone: 'UTC+2', flag: '🇫🇷', mentor: 'Camila' },
      ahmet: { name: 'Ahmet Melih Şeker', country: 'Turquía', timezone: 'UTC+3', flag: '🇹🇷', mentor: 'Camila' },
    };
  }

  // ---- DASHBOARD ----
  function renderDashboard(el) {
    const week = getCurrentWeek();
    const weekData = typeof LESSON_DATA !== 'undefined' ? LESSON_DATA.weeks[week - 1] : null;
    const mentees = getMenteeInfo();
    const isMentor = currentUser.role === 'mentor';

    const mentorPhotos = { diego: 'img/diego.jpg', camila: 'img/camila.jpg' };

    let html = `
      <div class="dashboard-header">
        <div style="display:flex;align-items:center;gap:0.75rem">
          ${mentorPhotos[currentUser.id] ? `<img src="${mentorPhotos[currentUser.id]}" class="mentor-photo-lg" alt="${currentUser.name}" onerror="this.style.display='none'">` : ''}
          <div>
            <h2 style="margin:0">¡Hola, ${currentUser.name}!</h2>
            <p style="margin:0">${isMentor ? 'Panel de mentor' : 'Tu espacio de aprendizaje / Your learning space'}</p>
          </div>
        </div>
        <div class="week-indicator">
          <span class="pulse"></span>
          Semana ${week} de ${TOTAL_WEEKS}${weekData ? ` — ${weekData.topic}` : ''}
        </div>
      </div>
    `;

    if (isMentor) {
      // Mentor stats
      const trackerData = Tracker.getAllData();
      let totalSessions = 0;
      let totalAttended = 0;
      Object.values(trackerData).forEach(mentee => {
        Object.values(mentee.weeks || {}).forEach(w => {
          totalSessions++;
          if (w.attendance) totalAttended++;
        });
      });

      html += `
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">${week}/${TOTAL_WEEKS}</div>
            <div class="stat-label">Semana actual</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">4</div>
            <div class="stat-label">Mentees</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${totalAttended}</div>
            <div class="stat-label">Asistencias</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${Math.round((week / TOTAL_WEEKS) * 100)}%</div>
            <div class="stat-label">Progreso</div>
          </div>
        </div>
      `;

      // WhatsApp group
      html += `
        <a href="javascript:void(0)" onclick="window.open(atob('aHR0cHM6Ly9jaGF0LndoYXRzYXBwLmNvbS9JUUZjdFpFenZ4eDQ0elZuZGhWYTFz'),'_blank')"
           class="card mb-2" style="text-decoration:none;color:inherit;display:flex;align-items:center;gap:0.75rem;padding:0.85rem 1rem;background:linear-gradient(135deg,#25d366 0%,#128c7e 100%);color:white;border:none">
          <div style="font-size:1.5rem">💬</div>
          <div>
            <div style="font-weight:700;font-size:0.9rem">Grupo de WhatsApp</div>
            <div style="font-size:0.7rem;opacity:0.85">Únete al grupo del equipo IFSA Spanish School</div>
          </div>
          <div style="margin-left:auto;font-size:1.2rem">→</div>
        </a>
      `;

      // Quick actions
      html += `
        <div class="section-title">Acciones rápidas</div>
        <div class="flex gap-1 flex-wrap mb-2">
          <a href="#tracker" class="btn btn-primary btn-sm">📋 Tracker</a>
          <a href="#roadmap" class="btn btn-secondary btn-sm">📅 Cronograma</a>
          <a href="#lesson/${week}" class="btn btn-secondary btn-sm">📖 Clase Sem. ${week}</a>
          <a href="#whitepaper" class="btn btn-outline btn-sm">💬 Guía comunicación</a>
          <a href="#schedule" class="btn btn-outline btn-sm">🕐 Horarios</a>
        </div>
      `;

      // Mentees list
      html += `<div class="section-title mt-2">Tus mentees</div><div class="mentee-cards">`;
      Object.entries(mentees).forEach(([id, m]) => {
        const initial = m.name.charAt(0);
        const badgeClass = m.mentor === 'Diego' ? 'badge-diego' : 'badge-camila';
        html += `
          <div class="mentee-card" onclick="location.hash='tracker'">
            <div class="mentee-avatar">${m.flag || initial}</div>
            <div class="mentee-info">
              <div class="mentee-name">${m.name}</div>
              <div class="mentee-detail">${m.country} · ${m.timezone}</div>
            </div>
            <span class="mentee-badge ${badgeClass}">${m.mentor}</span>
          </div>
        `;
      });
      html += `</div>`;
    } else {
      // Mentee dashboard - bilingual, friendly, focused on learning
      const menteeId = currentUser.id;
      const menteeDetails = mentees[menteeId];
      const mentorName = menteeDetails ? menteeDetails.mentor : '';

      // Flashcard progress
      const fcDecks = typeof FLASHCARD_DECKS !== 'undefined' ? FLASHCARD_DECKS : {};
      let fcTotal = 0, fcMastered = 0;
      Object.keys(fcDecks).forEach(k => {
        const deck = fcDecks[k];
        if (deck.cards) {
          fcTotal += deck.cards.length;
          fcMastered += Flashcards.getDeckProgress(k);
        }
      });
      const fcPct = fcTotal > 0 ? Math.round((fcMastered / fcTotal) * 100) : 0;

      html += `
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">${week}/${TOTAL_WEEKS}</div>
            <div class="stat-label">Semana / Week</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${fcPct}%</div>
            <div class="stat-label">Tarjetas / Cards</div>
          </div>
        </div>

        ${mentorName ? `
        <div class="card mb-2">
          <div class="card-header">
            <img src="img/${mentorName.toLowerCase()}.jpg" class="mentor-photo" alt="${mentorName}" onerror="this.style.display='none'">
            <div>
              <div class="card-title">Tu mentor / Your mentor: ${mentorName}</div>
              <div class="card-subtitle">${mentorName === 'Diego' ? 'México 🇲🇽' : 'Costa Rica 🇨🇷'}</div>
            </div>
          </div>
        </div>
        ` : ''}

        <a href="javascript:void(0)" onclick="window.open(atob('aHR0cHM6Ly9jaGF0LndoYXRzYXBwLmNvbS9JUUZjdFpFenZ4eDQ0elZuZGhWYTFz'),'_blank')"
           class="card mb-2" style="text-decoration:none;color:inherit;display:flex;align-items:center;gap:0.75rem;padding:0.85rem 1rem;background:linear-gradient(135deg,#25d366 0%,#128c7e 100%);color:white;border:none">
          <div style="font-size:1.5rem">💬</div>
          <div>
            <div style="font-weight:700;font-size:0.85rem">WhatsApp Group</div>
            <div style="font-size:0.65rem;opacity:0.85">Join the IFSA Spanish School team chat</div>
          </div>
          <div style="margin-left:auto;font-size:1.2rem">→</div>
        </a>

        <div class="section-title mt-2">¿Qué hacer hoy? / What to do today?</div>
        <div class="flex flex-col gap-1">
          <a href="#lesson/${week}" class="card" style="text-decoration:none;color:inherit">
            <div class="card-header">
              <div class="card-icon">📖</div>
              <div>
                <div class="card-title">Lección de la semana / This week's lesson</div>
                <div class="card-subtitle">Semana ${week}${weekData ? ': ' + weekData.topic : ''}</div>
              </div>
            </div>
          </a>
          <a href="#flashcards" class="card" style="text-decoration:none;color:inherit">
            <div class="card-header">
              <div class="card-icon">🃏</div>
              <div>
                <div class="card-title">Practicar tarjetas / Practice flashcards</div>
                <div class="card-subtitle">Vocabulario con repetición espaciada / Spaced repetition vocabulary</div>
              </div>
            </div>
          </a>
          <a href="#games" class="card" style="text-decoration:none;color:inherit">
            <div class="card-header">
              <div class="card-icon">🎮</div>
              <div>
                <div class="card-title">Juegos / Games</div>
                <div class="card-subtitle">Aprende jugando / Learn by playing</div>
              </div>
            </div>
          </a>
        </div>
      `;
    }

    el.innerHTML = html;
  }

  // ---- ROADMAP ----
  function renderRoadmap(el) {
    const currentWeek = getCurrentWeek();
    const weeks = typeof LESSON_DATA !== 'undefined' ? LESSON_DATA.weeks : [];

    let html = `
      <div class="section-title">Cronograma de 9 Semanas</div>
      <p class="section-subtitle">28 marzo — 30 mayo 2026</p>
      <div class="timeline">
    `;

    for (let i = 1; i <= TOTAL_WEEKS; i++) {
      const status = getWeekStatus(i);
      const weekData = weeks[i - 1];
      const topic = weekData ? weekData.topic : `Semana ${i}`;
      const icon = weekData ? weekData.icon : '📚';

      html += `
        <div class="timeline-item ${status}" onclick="location.hash='lesson/${i}'">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <div class="timeline-week">Semana ${i}</div>
            <div class="timeline-title">${icon} ${topic}</div>
            <div class="timeline-date">${getWeekDates(i)}</div>
            <div class="timeline-status status-${status}">
              ${status === 'completed' ? '✓ Completada' : status === 'current' ? '● En curso' : '○ Próxima'}
            </div>
          </div>
        </div>
      `;
    }

    html += `</div>`;
    el.innerHTML = html;
  }

  // ---- LESSON PLAN ----
  function renderLesson(el, weekNum) {
    if (!weekNum || weekNum < 1 || weekNum > TOTAL_WEEKS) weekNum = getCurrentWeek();

    const weeks = typeof LESSON_DATA !== 'undefined' ? LESSON_DATA.weeks : [];
    const week = weeks[weekNum - 1];

    if (!week) {
      el.innerHTML = `
        <button class="lesson-back" onclick="location.hash='roadmap'">← Volver al cronograma</button>
        <div class="card text-center" style="padding:3rem">
          <p class="text-muted">El contenido de la semana ${weekNum} se está cargando...</p>
        </div>
      `;
      return;
    }

    let html = `
      <button class="lesson-back" onclick="location.hash='roadmap'">← Volver al cronograma</button>
      <div class="lesson-header">
        <h2>${week.icon} Semana ${weekNum}: ${week.topic}</h2>
        <p>${week.description}</p>
        <p class="text-xs text-muted mt-1">${getWeekDates(weekNum)}</p>
      </div>

      <!-- Session Plan -->
      <div class="section-title">Plan de sesión (60 min)</div>
      <div class="session-timeline">
    `;

    const sections = [
      { key: 'warmup', title: 'Calentamiento / Warm-up', icon: '🔥' },
      { key: 'topicIntro', title: 'Introducción del tema', icon: '📋' },
      { key: 'dialogue', title: 'Diálogo modelo', icon: '💬' },
      { key: 'mainConversation', title: 'Conversación principal', icon: '🗣️' },
      { key: 'activity', title: 'Actividad', icon: '🎯' },
      { key: 'wrapup', title: 'Cierre / Wrap-up', icon: '✅' },
    ];

    sections.forEach(s => {
      const data = week.sessionPlan[s.key];
      if (!data) return;
      html += `
        <div class="session-block">
          <div class="session-block-header">
            <div class="session-block-title">${s.icon} ${s.title}</div>
            <span class="session-block-time">${data.duration}</span>
          </div>
          <div class="session-block-content">
            <p>${data.contentEs || data.activityEs || ''}</p>
            <p class="text-xs text-muted">${data.content || data.activity || ''}</p>
          </div>
          ${data.mentorTipEs && currentUser.role === 'mentor' ? `
            <div class="camila-note">
              <div class="camila-note-label">💡 Tip para el mentor</div>
              <p>${data.mentorTipEs}</p>
              <p class="text-xs text-muted mt-1">${data.mentorTip || ''}</p>
            </div>
          ` : ''}
        </div>
      `;
    });

    html += `</div>`;

    // Vocabulary
    if (week.vocabulary && week.vocabulary.length > 0) {
      html += `
        <hr class="divider">
        <div class="section-title">Vocabulario clave</div>
        <div class="card">
          <table class="vocab-table">
            <thead><tr><th>Español 🇪🇸</th><th>English 🇬🇧</th></tr></thead>
            <tbody>
              ${week.vocabulary.map(v => `<tr><td><strong>${v.es}</strong></td><td>${v.en}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    // Dialogue
    if (week.dialogue && week.dialogue.lines) {
      html += `
        <hr class="divider">
        <div class="section-title">Diálogo de práctica</div>
        <div class="dialogue-container">
          ${week.dialogue.lines.map(l => `
            <div class="dialogue-line">
              <div class="dialogue-speaker ${l.speaker === 'B' ? 'b' : ''}">${l.speaker}</div>
              <div class="dialogue-text">
                <div class="dialogue-es">${l.es}</div>
                <div class="dialogue-en">${l.en}</div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    // Camila notes
    if (week.camilaNotesEs && currentUser.role === 'mentor') {
      html += `
        <hr class="divider">
        <div class="camila-note">
          <div class="camila-note-label">🌸 Notas para Camila</div>
          <p>${week.camilaNotesEs}</p>
          <p class="text-xs text-muted mt-1">${week.camilaNotes || ''}</p>
        </div>
      `;
    }

    // Competencies (mentor only - internal tracking)
    if (week.competenciesEs && currentUser.role === 'mentor') {
      html += `
        <hr class="divider">
        <div class="section-title">Competencias de la semana</div>
        <ul class="competency-list">
          ${week.competenciesEs.map((c, i) => `
            <li class="competency-item">
              <span class="competency-check" onclick="this.classList.toggle('checked')">✓</span>
              <span>${c}</span>
            </li>
          `).join('')}
        </ul>
      `;
    }

    // Navigation
    html += `
      <hr class="divider">
      <div class="flex justify-between">
        ${weekNum > 1 ? `<a href="#lesson/${weekNum - 1}" class="btn btn-outline btn-sm">← Semana ${weekNum - 1}</a>` : '<span></span>'}
        ${weekNum < TOTAL_WEEKS ? `<a href="#lesson/${weekNum + 1}" class="btn btn-primary btn-sm">Semana ${weekNum + 1} →</a>` : '<span></span>'}
      </div>
    `;

    el.innerHTML = html;
  }

  // ---- FLASHCARDS ----
  function renderFlashcards(el) {
    const decks = typeof FLASHCARD_DECKS !== 'undefined' ? FLASHCARD_DECKS : {};
    const currentWeek = getCurrentWeek();

    // Deck ordering: weekly decks first (unlockable), then general decks
    const weeklyKeys = [];
    const generalKeys = [];
    Object.keys(decks).forEach(key => {
      if (key.startsWith('week')) weeklyKeys.push(key);
      else generalKeys.push(key);
    });
    weeklyKeys.sort((a, b) => parseInt(a.replace('week', '')) - parseInt(b.replace('week', '')));

    let html = `
      <div class="section-title">Tarjetas de Estudio / Flashcards</div>
      <p class="section-subtitle">Los mazos semanales se desbloquean con tu avance</p>
    `;

    // Weekly decks section
    html += `<div class="text-xs font-semibold text-muted mb-1" style="text-transform:uppercase;letter-spacing:0.05em">Mazos por semana / Weekly decks</div>`;
    html += `<div class="decks-grid mb-2">`;

    weeklyKeys.forEach(key => {
      const deck = decks[key];
      const weekNum = parseInt(key.replace('week', ''));
      const isUnlocked = weekNum <= currentWeek;
      const total = deck.cards ? deck.cards.length : 0;
      const stats = Flashcards.getDeckStats(key, total);
      const pct = total > 0 ? Math.round((stats.mastered / total) * 100) : 0;

      html += `
        <div class="deck-card ${isUnlocked ? '' : 'locked'}" ${isUnlocked ? `onclick="location.hash='study/${key}'"` : ''}>
          <div class="deck-icon">${deck.icon || '📚'}</div>
          <div class="deck-name">${deck.name}</div>
          <div class="deck-count">${total} tarjetas</div>
          ${isUnlocked ? `
            <div class="deck-progress"><div class="deck-progress-fill" style="width:${pct}%"></div></div>
            <div style="display:flex;justify-content:center;gap:0.4rem;font-size:0.6rem;margin-top:0.3rem">
              <span style="color:var(--info)">●${stats.new}</span>
              <span style="color:var(--warning)">●${stats.learning}</span>
              <span style="color:var(--success)">●${stats.mastered}</span>
            </div>
          ` : `<div class="text-xs text-muted mt-1">Semana ${weekNum}</div>`}
        </div>
      `;
    });
    html += `</div>`;

    // General decks section
    html += `<div class="text-xs font-semibold text-muted mb-1" style="text-transform:uppercase;letter-spacing:0.05em">Mazos generales / General decks</div>`;
    html += `<div class="decks-grid">`;

    generalKeys.forEach(key => {
      const deck = decks[key];
      const total = deck.cards ? deck.cards.length : 0;
      const stats = Flashcards.getDeckStats(key, total);
      const pct = total > 0 ? Math.round((stats.mastered / total) * 100) : 0;

      html += `
        <div class="deck-card" onclick="location.hash='study/${key}'">
          <div class="deck-icon">${deck.icon || '📚'}</div>
          <div class="deck-name">${deck.name}</div>
          <div class="deck-count">${total} tarjetas</div>
          <div class="deck-progress"><div class="deck-progress-fill" style="width:${pct}%"></div></div>
          <div style="display:flex;justify-content:center;gap:0.4rem;font-size:0.6rem;margin-top:0.3rem">
            <span style="color:var(--info)">●${stats.new}</span>
            <span style="color:var(--warning)">●${stats.learning}</span>
            <span style="color:var(--success)">●${stats.mastered}</span>
          </div>
        </div>
      `;
    });
    html += `</div>`;

    el.innerHTML = html;
  }

  function renderStudy(el, deckKey) {
    const decks = typeof FLASHCARD_DECKS !== 'undefined' ? FLASHCARD_DECKS : {};
    const deck = decks[deckKey];

    if (!deck || !deck.cards || deck.cards.length === 0) {
      el.innerHTML = `
        <button class="lesson-back" onclick="location.hash='flashcards'">← Volver a mazos</button>
        <p class="text-muted text-center mt-3">Mazo no encontrado o vacío.</p>
      `;
      return;
    }

    el.innerHTML = `
      <button class="lesson-back" onclick="location.hash='flashcards'">← ${deck.name}</button>
      <div class="flashcard-study" id="flashcard-area"></div>
    `;

    Flashcards.startStudy(deckKey, deck, document.getElementById('flashcard-area'));
  }

  // ---- GAMES ----
  function renderGames(el) {
    const currentWeek = getCurrentWeek();
    const scores = GameScores.getAll();

    function bestLabel(id) {
      const s = scores[id];
      if (!s || s.plays === 0) return '';
      return `<div class="text-xs" style="margin-top:0.25rem;color:var(--primary)">Mejor: ${s.best} · ${s.plays}x</div>`;
    }

    el.innerHTML = `
      <div class="section-title">Juegos / Games</div>
      <p class="section-subtitle">Aprende jugando — Semana ${currentWeek}</p>
      <div class="games-grid">
        <div class="game-card" onclick="location.hash='game/memory'">
          <div class="game-icon">🧠</div>
          <div class="game-name">Memory Match</div>
          <div class="game-desc">Empareja ES ↔ EN</div>
          ${bestLabel('memory')}
        </div>
        <div class="game-card" onclick="location.hash='game/quiz'">
          <div class="game-icon">❓</div>
          <div class="game-name">Quiz Rápido</div>
          <div class="game-desc">Opción múltiple</div>
          ${bestLabel('quiz')}
        </div>
        <div class="game-card" onclick="location.hash='game/fillblank'">
          <div class="game-icon">✏️</div>
          <div class="game-name">Completa el diálogo</div>
          <div class="game-desc">Llena los espacios</div>
          ${bestLabel('fillblank')}
        </div>
        <div class="game-card" onclick="location.hash='game/wordsearch'">
          <div class="game-icon">🔍</div>
          <div class="game-name">Sopa de Letras</div>
          <div class="game-desc">Encuentra palabras</div>
          ${bestLabel('wordsearch')}
        </div>
        <div class="game-card" onclick="location.hash='game/memoryglobal'" style="grid-column:span 2">
          <div class="game-icon">🌍</div>
          <div class="game-name">Memory Global</div>
          <div class="game-desc">Empareja con todas las palabras que ya repasaste en tarjetas</div>
          ${bestLabel('memoryglobal')}
        </div>
      </div>
    `;
  }

  function renderGame(el, gameType) {
    el.innerHTML = `
      <button class="lesson-back" onclick="location.hash='games'">← Volver a juegos</button>
      <div id="game-area"></div>
    `;
    Games.start(gameType, document.getElementById('game-area'));
  }

  // ---- TRACKER (Mentor only) ----
  // Uses in-place DOM updates for instant visual feedback (no full re-render)
  function renderTracker(el) {
    if (currentUser.role !== 'mentor') {
      el.innerHTML = '<p>Acceso no autorizado.</p>';
      return;
    }

    el.innerHTML = '<div id="tracker-root"></div>';
    trackerRender();
  }

  function trackerRender() {
    const root = document.getElementById('tracker-root');
    if (!root) return;

    const mentees = getMenteeInfo();
    const menteeIds = Object.keys(mentees);
    const selectedMentee = Tracker.getSelectedMentee() || menteeIds[0];
    const selectedWeek = Tracker.getSelectedWeek() || getCurrentWeek();
    const m = mentees[selectedMentee];
    const data = Tracker.getData(selectedMentee, selectedWeek);
    const allData = Tracker.getAllData();
    const menteeData = allData[selectedMentee] || { weeks: {} };
    const weeksData = typeof LESSON_DATA !== 'undefined' ? LESSON_DATA.weeks : [];
    const weekInfo = weeksData[selectedWeek - 1];

    // Summary stats
    let totalAtt = 0, totalPart = 0, totalComp = 0, rated = 0;
    for (let w = 1; w <= 9; w++) {
      const wd = menteeData.weeks[w] || {};
      if (wd.attendance) totalAtt++;
      if (wd.participation) { totalPart += wd.participation; totalComp += (wd.comprehension || 0); rated++; }
    }

    root.innerHTML = `
      <div class="section-title">Tracker de Mentees</div>

      <!-- Mentee selector -->
      <div class="tk-mentee-row">
        ${menteeIds.map(id => {
          const mi = mentees[id];
          const isActive = id === selectedMentee;
          return `<button class="tk-mentee-btn ${isActive ? 'tk-active' : ''}" data-mentee="${id}">
            <span class="tk-mentee-flag">${mi.flag || mi.name.charAt(0)}</span>
            <span class="tk-mentee-name">${mi.name.split(' ')[0]}</span>
          </button>`;
        }).join('')}
      </div>

      <!-- Profile card -->
      <div class="tk-profile">
        <div class="tk-profile-top">
          <div class="tk-avatar">${m.flag || m.name.charAt(0)}</div>
          <div class="tk-profile-info">
            <div class="tk-profile-name">${m.name}</div>
            <div class="tk-profile-meta">${m.country} · ${m.timezone} · Mentor: ${m.mentor}</div>
          </div>
        </div>
        <div class="tk-summary">
          <div class="tk-summary-item">
            <div class="tk-summary-val" style="color:var(--primary)" id="tk-sum-att">${totalAtt}/9</div>
            <div class="tk-summary-label">Asistencia</div>
          </div>
          <div class="tk-summary-item">
            <div class="tk-summary-val" style="color:var(--warning)" id="tk-sum-part">${rated > 0 ? (totalPart / rated).toFixed(1) : '—'}</div>
            <div class="tk-summary-label">Participación</div>
          </div>
          <div class="tk-summary-item">
            <div class="tk-summary-val" style="color:var(--success)" id="tk-sum-comp">${rated > 0 ? (totalComp / rated).toFixed(1) : '—'}</div>
            <div class="tk-summary-label">Comprensión</div>
          </div>
        </div>
      </div>

      <!-- Week pills -->
      <div class="tk-weeks">
        ${Array.from({length: 9}, (_, i) => i + 1).map(w => {
          const wd = menteeData.weeks[w] || {};
          let cls = 'tk-week-pill';
          if (w === selectedWeek) cls += ' tk-week-active';
          else if (wd.attendance === true) cls += ' tk-week-done';
          else if (wd.attendance === false) cls += ' tk-week-missed';
          return `<button class="${cls}" data-week="${w}">${w}</button>`;
        }).join('')}
      </div>

      <!-- Week form -->
      <div class="tk-form" id="tk-form">
        <div class="tk-form-header">
          <div>
            <div class="tk-form-title">Semana ${selectedWeek}</div>
            <div class="tk-form-sub">${weekInfo ? weekInfo.topic : ''} · ${getWeekDates(selectedWeek)}</div>
          </div>
          <div class="tk-form-nav">
            <button class="tk-nav-btn" data-week="${Math.max(1, selectedWeek - 1)}">‹</button>
            <button class="tk-nav-btn" data-week="${Math.min(9, selectedWeek + 1)}">›</button>
          </div>
        </div>

        <!-- Attendance -->
        <div class="tk-field">
          <div class="tk-field-label">Asistencia</div>
          <div class="tk-toggle-row" id="tk-attendance">
            <button class="tk-toggle ${data.attendance === true ? 'tk-toggle-yes' : ''}" data-val="true">✓ Asistió</button>
            <button class="tk-toggle ${data.attendance === false ? 'tk-toggle-no' : ''}" data-val="false">✗ No asistió</button>
          </div>
        </div>

        <!-- Participation -->
        <div class="tk-field">
          <div class="tk-field-label">Participación <span class="tk-field-val" id="tk-part-val">${data.participation || 0}/5</span></div>
          <div class="tk-stars" id="tk-participation" data-key="participation">
            ${[1,2,3,4,5].map(i => `<span class="tk-star ${i <= (data.participation || 0) ? 'tk-star-on' : ''}" data-val="${i}">★</span>`).join('')}
          </div>
        </div>

        <!-- Comprehension -->
        <div class="tk-field">
          <div class="tk-field-label">Comprensión del tema <span class="tk-field-val" id="tk-comp-val">${data.comprehension || 0}/5</span></div>
          <div class="tk-stars" id="tk-comprehension" data-key="comprehension">
            ${[1,2,3,4,5].map(i => `<span class="tk-star ${i <= (data.comprehension || 0) ? 'tk-star-on' : ''}" data-val="${i}">★</span>`).join('')}
          </div>
        </div>

        <!-- Notes -->
        <div class="tk-field">
          <div class="tk-field-label">Notas personales <span class="tk-field-val tk-saved-hint" id="tk-notes-saved"></span></div>
          <textarea class="tk-notes" id="tk-notes" placeholder="Ej: Pronuncia bien la R, le costó conjugar en pasado...">${data.notes || ''}</textarea>
        </div>
      </div>

      <!-- Downloads -->
      <div class="tk-downloads">
        <button class="btn-download" onclick="Tracker.downloadReport('${selectedMentee}', 'weekly', ${selectedWeek})">📄 Semana ${selectedWeek}</button>
        <button class="btn-download" onclick="Tracker.downloadReport('${selectedMentee}', 'full')">📊 Completo</button>
        <button class="btn-download" onclick="Tracker.downloadAll()">💾 JSON</button>
      </div>
    `;

    // ---- Attach event listeners (no more inline onclick + location.hash) ----
    const selMentee = selectedMentee;
    const selWeek = selectedWeek;

    // Mentee buttons
    root.querySelectorAll('.tk-mentee-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Tracker.selectMentee(btn.dataset.mentee);
        trackerRender();
      });
    });

    // Week pills & nav
    root.querySelectorAll('.tk-week-pill, .tk-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Tracker.selectWeek(parseInt(btn.dataset.week));
        trackerRender();
      });
    });

    // Attendance toggles — in-place update
    root.querySelectorAll('#tk-attendance .tk-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.val === 'true';
        Tracker.set(selMentee, selWeek, 'attendance', val);

        // Visual update
        root.querySelectorAll('#tk-attendance .tk-toggle').forEach(b => b.classList.remove('tk-toggle-yes', 'tk-toggle-no'));
        btn.classList.add(val ? 'tk-toggle-yes' : 'tk-toggle-no');
        flashConfirm(btn);
        updateSummary(selMentee);
        updateWeekPill(selWeek, val);
      });
    });

    // Star ratings — in-place update
    root.querySelectorAll('.tk-stars').forEach(group => {
      const key = group.dataset.key;
      group.querySelectorAll('.tk-star').forEach(star => {
        star.addEventListener('click', () => {
          const val = parseInt(star.dataset.val);
          Tracker.set(selMentee, selWeek, key, val);

          // Visual update stars
          group.querySelectorAll('.tk-star').forEach((s, i) => {
            s.classList.toggle('tk-star-on', (i + 1) <= val);
          });
          // Animate clicked star
          star.style.transform = 'scale(1.4)';
          setTimeout(() => { star.style.transform = ''; }, 200);

          // Update value label
          const valEl = document.getElementById('tk-' + key.substring(0, 4) + '-val');
          if (valEl) valEl.textContent = val + '/5';

          updateSummary(selMentee);
        });
      });
    });

    // Notes — auto-save on typing with debounce
    const notesEl = root.querySelector('#tk-notes');
    let notesTimer = null;
    if (notesEl) {
      notesEl.addEventListener('input', () => {
        clearTimeout(notesTimer);
        const hint = document.getElementById('tk-notes-saved');
        if (hint) { hint.textContent = 'escribiendo...'; hint.style.color = 'var(--warning)'; }
        notesTimer = setTimeout(() => {
          Tracker.set(selMentee, selWeek, 'notes', notesEl.value);
          if (hint) { hint.textContent = '✓ guardado'; hint.style.color = 'var(--success)'; }
          setTimeout(() => { if (hint) hint.textContent = ''; }, 2000);
        }, 600);
      });
    }

    // Helper: flash green on element
    function flashConfirm(el) {
      el.style.transition = 'box-shadow 0.2s';
      el.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.4)';
      setTimeout(() => { el.style.boxShadow = ''; }, 600);
    }

    // Helper: update week pill color after attendance change
    function updateWeekPill(week, attended) {
      const pill = root.querySelector(`.tk-week-pill[data-week="${week}"]`);
      if (!pill) return;
      pill.classList.remove('tk-week-done', 'tk-week-missed');
      pill.classList.add(attended ? 'tk-week-done' : 'tk-week-missed');
    }

    // Helper: recalculate summary stats without re-render
    function updateSummary(menteeId) {
      const ad = Tracker.getAllData();
      const md = ad[menteeId] || { weeks: {} };
      let att = 0, part = 0, comp = 0, r = 0;
      for (let w = 1; w <= 9; w++) {
        const wd = md.weeks[w] || {};
        if (wd.attendance) att++;
        if (wd.participation) { part += wd.participation; comp += (wd.comprehension || 0); r++; }
      }
      const attEl = document.getElementById('tk-sum-att');
      const partEl = document.getElementById('tk-sum-part');
      const compEl = document.getElementById('tk-sum-comp');
      if (attEl) attEl.textContent = att + '/9';
      if (partEl) partEl.textContent = r > 0 ? (part / r).toFixed(1) : '—';
      if (compEl) compEl.textContent = r > 0 ? (comp / r).toFixed(1) : '—';
    }
  }

  // ---- SCHEDULE (Mentor only) ----
  function renderSchedule(el) {
    if (currentUser.role !== 'mentor') { el.innerHTML = ''; navigate('dashboard'); return; }
    const scheduleData = Schedule.getTimezoneTable();

    let html = `
      <div class="section-title">Horarios y Zonas Horarias 🕐</div>

      <div class="card mb-2">
        <div class="card-title mb-1">Horarios fijos de sesiones</div>
        <div class="flex flex-col gap-1">
          <div class="phrase-card">
            <div class="phrase-en">👨‍🏫 Diego → Obioma + Ricarda</div>
            <div class="phrase-es">Sábados/Domingos 9:00 AM (México)</div>
            <div class="phrase-context">= 4:00 PM Nigeria | 5:00 PM Alemania</div>
          </div>
          <div class="phrase-card">
            <div class="phrase-en">👩‍🏫 Camila → Juliette + Ahmet</div>
            <div class="phrase-es">Jueves/Sábados 11:00 AM (Costa Rica)</div>
            <div class="phrase-context">= 7:00 PM Francia | 8:00 PM Turquía</div>
          </div>
        </div>
      </div>

      <div class="card mb-2">
        <div class="card-title mb-1">Tabla de zonas horarias</div>
        <table class="vocab-table">
          <thead>
            <tr><th>Hora MX/CR</th><th>🇳🇬 Nigeria</th><th>🇫🇷🇩🇪 FR/DE</th><th>🇹🇷 Turquía</th></tr>
          </thead>
          <tbody>
            ${scheduleData.map(row => `
              <tr${row.highlight ? ' style="background:var(--primary-light)"' : ''}>
                <td><strong>${row.mx}</strong></td>
                <td>${row.ng}</td>
                <td>${row.fr}</td>
                <td>${row.tr}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-title mb-1">Convertidor rápido</div>
        <div class="flex items-center gap-1">
          <input type="time" id="time-converter" value="09:00"
                 style="padding:0.4rem;border:1px solid var(--border);border-radius:var(--radius-sm);font-family:var(--font)"
                 onchange="Schedule.convert(this.value)">
          <span class="text-sm text-muted">hora México/CR</span>
        </div>
        <div id="converted-times" class="mt-1"></div>
      </div>
    `;

    el.innerHTML = html;
  }

  // ---- WHITE PAPER (Mentor only) ----
  function renderWhitepaper(el) {
    if (currentUser.role !== 'mentor') { el.innerHTML = ''; navigate('dashboard'); return; }
    const phrases = {
      firstContact: [
        { en: "Hi [Name]! 😊 I'm [Diego/Camila], your Spanish mentor for the IFSA Language School.", es: "Hola [Nombre]! Soy [Diego/Camila], tu mentor(a) de español para la Escuela de Idiomas IFSA." },
        { en: "I'm really excited to be your partner for the next 9 weeks!", es: "¡Estoy muy emocionado/a de ser tu compañero/a las próximas 9 semanas!" },
        { en: "Would you like to schedule our first meeting? What times work best for you?", es: "¿Te gustaría programar nuestra primera reunión? ¿Qué horarios te funcionan?" },
        { en: "We'll use Google Meet for our sessions. Is that okay with you?", es: "Usaremos Google Meet para nuestras sesiones. ¿Te parece bien?" },
      ],
      beforeSession: [
        { en: "Hey [Name]! 👋 Just a reminder, our session is tomorrow at [time] your time.", es: "¡Hey [Nombre]! Solo un recordatorio, nuestra sesión es mañana a las [hora] tu hora." },
        { en: "This week we'll be working on [topic]. See you there! 😄", es: "Esta semana trabajaremos en [tema]. ¡Nos vemos ahí!" },
        { en: "Don't forget to review the flashcards on the website!", es: "¡No olvides repasar las tarjetas en la página web!" },
      ],
      afterSession: [
        { en: "Great session today! 🎉 You're making really good progress.", es: "¡Gran sesión hoy! Estás haciendo muy buen progreso." },
        { en: "You did an amazing job with [specific thing]. Keep it up!", es: "Hiciste un trabajo increíble con [cosa específica]. ¡Sigue así!" },
        { en: "Here's a quick summary of what we covered today: [topics]", es: "Aquí un resumen rápido de lo que vimos hoy: [temas]" },
        { en: "Practice the vocabulary on the website when you get a chance! 📚", es: "¡Practica el vocabulario en la web cuando puedas!" },
      ],
      reschedule: [
        { en: "Hey [Name], I'm sorry but I won't be able to make it to our session this [day]. Can we reschedule?", es: "Hey [Nombre], lo siento pero no podré asistir a nuestra sesión este [día]. ¿Podemos reprogramar?" },
        { en: "No worries at all! Let me know when works for you and we'll find a new time. 😊", es: "¡No te preocupes para nada! Dime cuando te funciona y encontramos un nuevo horario." },
      ],
      encouragement: [
        { en: "Don't worry about making mistakes, that's how we learn! 💪", es: "¡No te preocupes por los errores, así es cómo aprendemos!" },
        { en: "Your pronunciation is getting better every week!", es: "¡Tu pronunciación mejora cada semana!" },
        { en: "I'm proud of your progress. Keep practicing! 🌟", es: "Estoy orgulloso/a de tu progreso. ¡Sigue practicando!" },
      ],
    };

    let html = `
      <button class="lesson-back" onclick="location.hash='dashboard'">← Inicio</button>
      <div class="section-title">Guía de Comunicación 💬</div>
      <p class="section-subtitle">Frases útiles en inglés para comunicarte con tus mentees. La traducción en español es para tu referencia.</p>
    `;

    const sections = [
      { key: 'firstContact', title: '👋 Primer contacto', titleEn: 'First Contact' },
      { key: 'beforeSession', title: '📅 Antes de la sesión', titleEn: 'Before Session' },
      { key: 'afterSession', title: '✅ Después de la sesión', titleEn: 'After Session' },
      { key: 'reschedule', title: '🔄 Reprogramar', titleEn: 'Reschedule' },
      { key: 'encouragement', title: '💪 Motivación', titleEn: 'Encouragement' },
    ];

    sections.forEach(s => {
      html += `
        <div class="whitepaper-section">
          <h3>${s.title}</h3>
          ${phrases[s.key].map(p => `
            <div class="phrase-card">
              <div class="phrase-en">${p.en}</div>
              <div class="phrase-es">${p.es}</div>
            </div>
          `).join('')}
        </div>
      `;
    });

    el.innerHTML = html;
  }

  // ---- RESOURCES (Mentor + Mentee, with role-aware sections) ----
  function renderResources(el) {
    const data = typeof RESOURCES_DATA !== 'undefined' ? RESOURCES_DATA : null;
    if (!data) {
      el.innerHTML = '<p class="text-muted">No hay recursos cargados.</p>';
      return;
    }
    const isMentor = currentUser.role === 'mentor';
    const currentWeek = getCurrentWeek();

    const typeMeta = {
      audio:    { badge: 'AUDIO',     cls: 'rs-badge-audio' },
      web:      { badge: 'WEB',       cls: 'rs-badge-web' },
      docx:     { badge: 'WORD',      cls: 'rs-badge-doc' },
      gdoc:     { badge: 'GOOGLE',    cls: 'rs-badge-doc' },
      kahoot:   { badge: 'KAHOOT',    cls: 'rs-badge-game' },
      whatsapp: { badge: 'WHATSAPP',  cls: 'rs-badge-wa' },
      email:    { badge: 'EMAIL',     cls: 'rs-badge-mail' },
    };

    function itemCard(item) {
      const meta = typeMeta[item.type] || { badge: 'LINK', cls: 'rs-badge-web' };
      const downloadAttr = item.download ? ' download' : '';
      const targetAttr = item.url.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
      return `
        <a class="rs-card" href="${item.url}"${targetAttr}${downloadAttr}>
          <div class="rs-card-icon">${item.icon || '🔗'}</div>
          <div class="rs-card-body">
            <div class="rs-card-title">${item.title}</div>
            ${item.subtitle ? `<div class="rs-card-sub">${item.subtitle}</div>` : ''}
          </div>
          <span class="rs-badge ${meta.cls}">${meta.badge}</span>
        </a>
      `;
    }

    function section(title, subtitle, items) {
      if (!items || items.length === 0) return '';
      return `
        <div class="rs-section">
          <div class="rs-section-head">
            <div class="rs-section-title">${title}</div>
            ${subtitle ? `<div class="rs-section-sub">${subtitle}</div>` : ''}
          </div>
          <div class="rs-list">${items.map(itemCard).join('')}</div>
        </div>
      `;
    }

    let html = `
      <div class="section-title">Recursos / Resources 📚</div>
      <p class="section-subtitle">Material oficial IFSA · audios, ejercicios y enlaces por semana</p>
    `;

    // Community link (todos)
    html += section('Comunidad', 'Únete y mantente al día', data.community);

    // Mentor-only docs
    if (isMentor) {
      html += section('Para mentores · Guías oficiales', 'Documentos completos descargables', data.mentorDocs);
    } else {
      html += section('Material del programa', 'Documento completo de las 9 semanas', [data.mentorDocs[1]]);
    }

    // Per-week resources
    const weekSections = data.weeks.map(w => {
      const all = [...(w.audios || []), ...(w.practice || [])];
      if (all.length === 0) return '';
      const isCurrent = w.week === currentWeek;
      const tag = isCurrent ? ' <span class="rs-current-tag">esta semana</span>' : '';
      return `
        <div class="rs-section rs-week ${isCurrent ? 'rs-week-current' : ''}">
          <div class="rs-section-head">
            <div class="rs-section-title">${w.icon} Semana ${w.week} · ${w.topic}${tag}</div>
          </div>
          <div class="rs-list">${all.map(itemCard).join('')}</div>
        </div>
      `;
    }).filter(Boolean).join('');

    html += `<div class="rs-weeks-wrap">${weekSections}</div>`;

    // Extra audios
    html += section('Audios extra · Diálogos adicionales', 'Sección "More Dialogue" del material', data.extraAudios);

    el.innerHTML = html;
  }

  // ---- EXAMS (role-aware: mentees take, mentors see scores dashboard) ----
  function renderExams(el) {
    if (typeof EXAMS_DATA === 'undefined') {
      el.innerHTML = '<p class="text-muted">No hay exámenes cargados.</p>';
      return;
    }
    Exams.clearActive();
    if (currentUser.role === 'mentor') {
      renderExamsMentor(el);
    } else {
      renderExamsMentee(el);
    }
  }

  function renderExamsMentee(el) {
    const currentWeek = getCurrentWeek();
    const exams = Object.values(EXAMS_DATA);
    const myId = currentUser.id;

    let html = `
      <div class="section-title">Exámenes / Exams 📝</div>
      <p class="section-subtitle">Dos exámenes en total. Tienes <strong>3 intentos</strong> en cada uno — <strong>cuenta tu mejor nota</strong>.</p>
    `;

    exams.forEach(ex => {
      const unlocked = currentWeek >= ex.week;
      const attempts = Exams.getOwnAttempts(ex.id);
      const remaining = Exams.getRemainingAttempts(myId, ex.id);
      const best = Exams.getBestScore(myId, ex.id);
      const passed = best !== null && best >= (ex.passingScore || 70);
      const exhausted = remaining <= 0;

      let actionBlock = '';
      if (!unlocked) {
        actionBlock = `<div class="ex-locked-msg">🔒 Disponible en la semana ${ex.week}</div>`;
      } else if (exhausted) {
        actionBlock = `
          <div class="ex-attempts-row">
            <div class="ex-attempts-bar">
              ${[1,2,3].map(n => `<span class="ex-att-dot ${n <= attempts.length ? 'ex-att-done' : ''}">${n}</span>`).join('')}
            </div>
            <span class="ex-attempts-text">3/3 intentos usados</span>
          </div>
          <div class="ex-card-actions">
            <a href="#examresults/${ex.id}" class="btn btn-outline btn-sm">Ver último resultado</a>
          </div>
        `;
      } else {
        actionBlock = `
          <div class="ex-attempts-row">
            <div class="ex-attempts-bar">
              ${[1,2,3].map(n => `<span class="ex-att-dot ${n <= attempts.length ? 'ex-att-done' : ''}">${n}</span>`).join('')}
            </div>
            <span class="ex-attempts-text">${attempts.length}/3 intentos · te quedan ${remaining}</span>
          </div>
          <div class="ex-card-actions">
            <a href="#examtake/${ex.id}" class="btn btn-primary btn-sm">${attempts.length === 0 ? 'Comenzar examen' : 'Intentar de nuevo'}</a>
            ${attempts.length > 0 ? `<a href="#examresults/${ex.id}" class="btn btn-outline btn-sm">Último resultado</a>` : ''}
          </div>
        `;
      }

      html += `
        <div class="ex-card ${unlocked ? '' : 'ex-locked'}">
          <div class="ex-card-head">
            <div class="ex-card-icon">${ex.icon}</div>
            <div class="ex-card-info">
              <div class="ex-card-title">${ex.title}</div>
              <div class="ex-card-sub">${ex.titleEn} · Semana ${ex.week} · ~${ex.estimatedMinutes} min · ${ex.questions.length} preguntas</div>
            </div>
            ${best !== null ? `<div class="ex-card-score ${passed ? 'ex-pass' : 'ex-fail'}" title="Mejor de ${attempts.length} intento(s)">${best}%</div>` : ''}
          </div>
          <p class="ex-card-desc">${ex.description}</p>
          ${actionBlock}
        </div>
      `;
    });

    el.innerHTML = html;
  }

  function renderExamsMentor(el) {
    const exams = Object.values(EXAMS_DATA);
    const mentees = getMenteeInfo();
    const menteeIds = Object.keys(mentees);
    const myMenteeIds = menteeIds.filter(id => mentees[id].mentor === currentUser.name);

    let html = `
      <div class="section-title">Calificaciones de Exámenes 📊</div>
      <p class="section-subtitle">Resultados de tus mentees. La <strong>nota oficial</strong> es la mejor de los 3 intentos permitidos.</p>
    `;

    // Cards per exam
    exams.forEach(ex => {
      html += `
        <div class="ex-mentor-section">
          <div class="ex-mentor-head">
            <div class="ex-card-icon">${ex.icon}</div>
            <div>
              <div class="ex-card-title">${ex.title}</div>
              <div class="ex-card-sub">Semana ${ex.week} · ${ex.questions.length} preguntas · aprobación ${ex.passingScore || 70}%</div>
            </div>
            <a href="#examtake/${ex.id}" class="btn btn-outline btn-sm" style="margin-left:auto">👁 Preview</a>
          </div>

          <div class="ex-mentor-grid">
            <div class="ex-mentor-row ex-mentor-header">
              <div class="ex-mentor-name">Mentee</div>
              <div class="ex-mentor-att" title="Intento 1">1°</div>
              <div class="ex-mentor-att" title="Intento 2">2°</div>
              <div class="ex-mentor-att" title="Intento 3">3°</div>
              <div class="ex-mentor-best" title="Cuenta como nota oficial">Mejor ⭐</div>
            </div>
      `;

      menteeIds.forEach(id => {
        const m = mentees[id];
        const isMine = m.mentor === currentUser.name;
        const attempts = Exams.getMenteeAttempts(id, ex.id);
        const best = Exams.getBestScore(id, ex.id);
        const passed = best !== null && best >= (ex.passingScore || 70);
        function cellFor(idx) {
          const att = attempts[idx];
          if (!att) return '<div class="ex-mentor-att ex-mentor-empty">—</div>';
          const cls = att.percent >= (ex.passingScore || 70) ? 'ex-mentor-att-pass' : 'ex-mentor-att-fail';
          const date = new Date(att.finishedAt).toLocaleDateString('es', { day: 'numeric', month: 'short' });
          return `<div class="ex-mentor-att ${cls}" title="${att.correct}/${att.total} · ${date}">${att.percent}%</div>`;
        }
        const bestCell = best === null
          ? '<div class="ex-mentor-best ex-mentor-empty">—</div>'
          : `<div class="ex-mentor-best ${passed ? 'ex-pass' : 'ex-fail'}">${best}%</div>`;

        html += `
          <div class="ex-mentor-row ${isMine ? 'ex-mentor-row-mine' : 'ex-mentor-row-other'}">
            <div class="ex-mentor-name">
              <span class="ex-mentor-flag">${m.flag || ''}</span>
              <span>${m.name.split(' ')[0]}</span>
              ${isMine ? '<span class="ex-mentor-tag">tú</span>' : `<span class="ex-mentor-tag-other">${m.mentor}</span>`}
            </div>
            ${cellFor(0)}
            ${cellFor(1)}
            ${cellFor(2)}
            ${bestCell}
          </div>
        `;
      });

      html += `
          </div>
        </div>
      `;
    });

    // Footer with summary stats
    let totalAttempts = 0, totalPassed = 0;
    exams.forEach(ex => {
      menteeIds.forEach(id => {
        const att = Exams.getMenteeAttempts(id, ex.id);
        totalAttempts += att.length;
        const best = Exams.getBestScore(id, ex.id);
        if (best !== null && best >= (ex.passingScore || 70)) totalPassed++;
      });
    });

    html += `
      <div class="card mt-2" style="background:var(--primary-light);border:none">
        <div class="card-title mb-1">📈 Resumen</div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;font-size:0.85rem">
          <span><strong>${totalAttempts}</strong> intentos totales</span>
          <span><strong>${totalPassed}</strong>/${menteeIds.length * exams.length} aprobaciones</span>
          <span><strong>${myMenteeIds.length}</strong> mentees a tu cargo</span>
        </div>
      </div>
    `;

    el.innerHTML = html;
  }

  function renderExamTake(el, examId) {
    const exam = EXAMS_DATA && EXAMS_DATA[examId];
    if (!exam) { el.innerHTML = '<p>Examen no encontrado.</p>'; return; }
    const isMentor = currentUser.role === 'mentor';
    const currentWeek = getCurrentWeek();
    if (!isMentor && currentWeek < exam.week) {
      el.innerHTML = `<p class="text-muted">Este examen estará disponible en la semana ${exam.week}.</p>`;
      return;
    }
    if (!isMentor) {
      const remaining = Exams.getRemainingAttempts(currentUser.id, examId);
      if (remaining <= 0) {
        el.innerHTML = `
          <button class="lesson-back" onclick="location.hash='exams'">← Exámenes</button>
          <div class="card text-center" style="padding:2rem">
            <p>Ya usaste tus 3 intentos en este examen.</p>
            <a href="#examresults/${examId}" class="btn btn-primary btn-sm mt-2">Ver tu mejor resultado</a>
          </div>`;
        return;
      }
    }

    let attempt = Exams.getActiveAttempt();
    if (!attempt || attempt.examId !== examId) {
      attempt = Exams.startAttempt(examId);
      if (!attempt) {
        el.innerHTML = `<p class="text-muted">No se pudo iniciar el examen.</p>`;
        return;
      }
    }

    drawExamQuestion(el, exam);
  }

  function drawExamQuestion(el, exam) {
    const attempt = Exams.getActiveAttempt();
    const idx = attempt.currentIndex;
    const q = Exams.getQuestionAt(idx);
    const total = attempt.answers.length;
    const pct = Math.round(((idx + 1) / total) * 100);
    const given = attempt.answers[idx];

    let body = '';
    if (q.type === 'mcq' || q.type === 'listen') {
      if (q.type === 'listen' && q.audio) {
        body += `
          <div class="ex-audio">
            <audio controls preload="metadata" src="${q.audio}"></audio>
          </div>
        `;
      }
      body += `<div class="ex-options">`;
      q.options.forEach((opt, i) => {
        const sel = (given === i) ? ' ex-opt-selected' : '';
        body += `<button class="ex-opt${sel}" data-idx="${i}">${opt}</button>`;
      });
      body += `</div>`;
    } else if (q.type === 'fill') {
      body += `
        <div class="ex-fill">
          <input type="text" id="ex-fill-input" class="ex-fill-input"
                 placeholder="Escribe tu respuesta…"
                 value="${given == null ? '' : String(given).replace(/"/g, '&quot;')}"
                 autocomplete="off" autocapitalize="off" spellcheck="false">
        </div>
      `;
    }

    const answeredCount = attempt.answers.filter(a => a !== null && a !== '').length;

    el.innerHTML = `
      <button class="lesson-back" onclick="if(confirm('¿Salir del examen? Tu progreso no se guardará.')){location.hash='exams';}">← Salir</button>

      <div class="ex-take-head">
        <div class="ex-take-title">${exam.icon} ${exam.title}</div>
        <div class="ex-take-progress-text">Pregunta ${idx + 1} de ${total} · ${answeredCount} respondidas</div>
        <div class="ex-progress"><div class="ex-progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="ex-question">
        <div class="ex-q-topic">${q.topic}</div>
        <div class="ex-q-prompt">${q.prompt}</div>
        ${q.promptEn ? `<div class="ex-q-prompt-en">${q.promptEn}</div>` : ''}
        ${body}
      </div>

      <div class="ex-nav">
        <button class="btn btn-outline btn-sm" id="ex-prev" ${idx === 0 ? 'disabled' : ''}>← Anterior</button>
        ${idx === total - 1
          ? `<button class="btn btn-primary btn-sm" id="ex-submit">Terminar examen ✓</button>`
          : `<button class="btn btn-primary btn-sm" id="ex-next">Siguiente →</button>`}
      </div>
    `;

    // Wire up events
    el.querySelectorAll('.ex-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.idx);
        Exams.setAnswer(idx, i);
        el.querySelectorAll('.ex-opt').forEach(b => b.classList.remove('ex-opt-selected'));
        btn.classList.add('ex-opt-selected');
      });
    });

    const fillInput = el.querySelector('#ex-fill-input');
    if (fillInput) {
      fillInput.addEventListener('input', e => Exams.setAnswer(idx, e.target.value));
      fillInput.focus();
    }

    const prevBtn = el.querySelector('#ex-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => { Exams.goTo(idx - 1); drawExamQuestion(el, exam); });

    const nextBtn = el.querySelector('#ex-next');
    if (nextBtn) nextBtn.addEventListener('click', () => { Exams.goTo(idx + 1); drawExamQuestion(el, exam); });

    const submitBtn = el.querySelector('#ex-submit');
    if (submitBtn) submitBtn.addEventListener('click', async () => {
      const unanswered = attempt.answers.filter(a => a === null || a === '').length;
      const msg = unanswered > 0
        ? `Tienes ${unanswered} pregunta(s) sin responder. ¿Terminar de todas formas?`
        : '¿Terminar examen?';
      if (!confirm(msg)) return;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando…';
      await Exams.submit();
      window.location.hash = 'examresults/' + exam.id;
    });
  }

  function renderExamResults(el, examId) {
    const exam = EXAMS_DATA && EXAMS_DATA[examId];
    if (!exam) { el.innerHTML = '<p>Examen no encontrado.</p>'; return; }
    const attempts = Exams.getOwnAttempts(examId);
    if (attempts.length === 0) {
      el.innerHTML = `
        <button class="lesson-back" onclick="location.hash='exams'">← Exámenes</button>
        <p class="text-muted">Aún no hay intentos registrados.</p>
      `;
      return;
    }
    const last = attempts[attempts.length - 1];
    const summary = Exams.gradeAttempt(examId, last);
    const passed = last.passed;
    const minutes = Math.floor(last.durationSec / 60);
    const seconds = last.durationSec % 60;
    const best = attempts.reduce((b, a) => Math.max(b, a.percent), 0);
    const isMentor = currentUser.role === 'mentor';
    const remaining = isMentor ? Infinity : Exams.getRemainingAttempts(currentUser.id, examId);

    let html = `
      <button class="lesson-back" onclick="location.hash='exams'">← Exámenes</button>

      <div class="ex-result-head ${passed ? 'ex-result-pass' : 'ex-result-fail'}">
        <div class="ex-result-emoji">${passed ? '🎉' : '💪'}</div>
        <div class="ex-result-score">${last.percent}%</div>
        <div class="ex-result-msg">
          ${passed ? '¡Aprobaste! / You passed!' : 'Sigue practicando / Keep practicing'}
        </div>
        <div class="ex-result-meta">
          ${last.correct} de ${last.total} correctas · ${minutes}:${String(seconds).padStart(2, '0')} min
          ${attempts.length > 1 ? ` · 🏆 Mejor: ${best}%` : ''}
        </div>
        ${!isMentor ? `
          <div class="ex-result-meta" style="margin-top:0.4rem">
            Intento ${attempts.length} de ${Exams.MAX_ATTEMPTS}${remaining > 0 ? ` · te quedan ${remaining}` : ' · sin intentos restantes'}
          </div>
        ` : ''}
      </div>

      <div class="section-title">Revisión / Review</div>
    `;

    summary.results.forEach((r, i) => {
      const q = r.question;
      let yourAnswer = '';
      let correctAnswer = '';
      if (q.type === 'mcq' || q.type === 'listen') {
        yourAnswer = (typeof r.given === 'number') ? q.options[r.given] : '<em>(sin responder)</em>';
        correctAnswer = q.options[q.answer];
      } else if (q.type === 'fill') {
        yourAnswer = (r.given && String(r.given).trim()) ? r.given : '<em>(sin responder)</em>';
        correctAnswer = (q.accept || []).join(' / ');
      }

      html += `
        <div class="ex-review ${r.correct ? 'ex-review-correct' : 'ex-review-wrong'}">
          <div class="ex-review-head">
            <span class="ex-review-num">${i + 1}</span>
            <span class="ex-review-status">${r.correct ? '✓ Correcta' : '✗ Incorrecta'}</span>
          </div>
          <div class="ex-review-prompt">${q.prompt}</div>
          <div class="ex-review-row"><span class="ex-review-label">Tu respuesta:</span> ${yourAnswer}</div>
          ${!r.correct ? `<div class="ex-review-row"><span class="ex-review-label">Correcta:</span> <strong>${correctAnswer}</strong></div>` : ''}
          ${q.explanation ? `<div class="ex-review-expl">💡 ${q.explanation}</div>` : ''}
        </div>
      `;
    });

    html += `
      <div class="ex-nav">
        <a href="#exams" class="btn btn-outline btn-sm">← Volver</a>
        ${remaining > 0 || isMentor ? `<a href="#examtake/${examId}" class="btn btn-primary btn-sm">Intentar de nuevo</a>` : ''}
      </div>
    `;

    el.innerHTML = html;
  }

  // ---- EVALUATION (Mentor only) ----
  function renderEvaluation(el, type) {
    if (currentUser.role !== 'mentor') { el.innerHTML = ''; navigate('dashboard'); return; }
    el.innerHTML = `
      <button class="lesson-back" onclick="location.hash='tracker'">← Tracker</button>
      <div class="section-title">Evaluación</div>
      <p class="text-muted">Próximamente...</p>
    `;
  }

  // ---- Public API ----
  return { init, navigate, getCurrentWeek, getMenteeInfo, currentUser: () => currentUser };
})();

// Boot
document.addEventListener('DOMContentLoaded', App.init);
