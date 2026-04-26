/* ============================================
   IFSA Spanish School 2026 - Tracker Module
   Mentee progress tracking with server sync
   localStorage = cache, Cloudflare KV = source of truth
   ============================================ */

const Tracker = (() => {
  const STORAGE_KEY = 'ifsa_tracker';
  const API_BASE = '/api/tracker';
  let selectedMentee = null;
  let selectedWeek = null;
  let syncTimeout = null;
  let isSyncing = false;

  // ---- Data Access (localStorage as cache) ----
  function getAllData() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveAllData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getData(menteeId, week) {
    const all = getAllData();
    if (!all[menteeId]) all[menteeId] = { weeks: {} };
    if (!all[menteeId].weeks[week]) all[menteeId].weeks[week] = {};
    return all[menteeId].weeks[week];
  }

  function set(menteeId, week, key, value) {
    const all = getAllData();
    if (!all[menteeId]) all[menteeId] = { weeks: {} };
    if (!all[menteeId].weeks[week]) all[menteeId].weeks[week] = {};
    all[menteeId].weeks[week][key] = value;
    saveAllData(all);
    // Debounced sync to server (waits 500ms after last change)
    debouncedSyncToServer();
  }

  // ---- Server Sync ----
  function getPin() {
    try {
      const session = JSON.parse(localStorage.getItem('ifsa_session'));
      return session ? session.pin : null;
    } catch {
      return null;
    }
  }

  function debouncedSyncToServer() {
    if (syncTimeout) clearTimeout(syncTimeout);
    syncTimeout = setTimeout(() => syncToServer(), 500);
  }

  async function syncToServer() {
    const pin = getPin();
    if (!pin) return;
    if (isSyncing) return;

    isSyncing = true;
    showSyncStatus('syncing');

    try {
      const data = getAllData();
      const response = await fetch(`${API_BASE}/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin, data }),
      });

      if (response.ok) {
        showSyncStatus('saved');
      } else {
        showSyncStatus('error');
        console.warn('Tracker sync failed:', response.status);
      }
    } catch (err) {
      // Network error - data is safe in localStorage
      showSyncStatus('offline');
      console.warn('Tracker sync offline, data saved locally:', err.message);
    } finally {
      isSyncing = false;
    }
  }

  async function syncFromServer() {
    showSyncStatus('syncing');

    try {
      const response = await fetch(`${API_BASE}/get`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const result = await response.json();

      if (result.data && Object.keys(result.data).length > 0) {
        // Merge: server data wins, but keep any local-only entries
        const local = getAllData();
        const server = result.data;
        const merged = deepMerge(local, server);
        saveAllData(merged);
        showSyncStatus('saved');
        return true;
      } else {
        // Server is empty, push local data up
        showSyncStatus('saved');
        const local = getAllData();
        if (Object.keys(local).length > 0) {
          await syncToServer();
        }
        return true;
      }
    } catch (err) {
      showSyncStatus('offline');
      console.warn('Could not fetch from server, using local data:', err.message);
      return false;
    }
  }

  // Deep merge: server values overwrite local, but local-only keys are preserved
  function deepMerge(local, server) {
    const result = { ...local };
    for (const key of Object.keys(server)) {
      if (
        server[key] && typeof server[key] === 'object' && !Array.isArray(server[key]) &&
        result[key] && typeof result[key] === 'object' && !Array.isArray(result[key])
      ) {
        result[key] = deepMerge(result[key], server[key]);
      } else {
        result[key] = server[key];
      }
    }
    return result;
  }

  // ---- Sync Status Indicator ----
  function showSyncStatus(status) {
    let indicator = document.getElementById('sync-status');
    if (!indicator) {
      indicator = document.createElement('div');
      indicator.id = 'sync-status';
      indicator.style.cssText = `
        position: fixed; top: 62px; right: 12px; z-index: 200;
        padding: 4px 10px; border-radius: 100px; font-size: 0.65rem;
        font-weight: 600; transition: all 0.3s ease; pointer-events: none;
      `;
      document.body.appendChild(indicator);
    }

    const configs = {
      syncing: { text: '⟳ Guardando...', bg: '#fffbeb', color: '#f59e0b' },
      saved:   { text: '✓ Guardado en servidor', bg: '#ecfdf5', color: '#10b981' },
      error:   { text: '✗ Error al guardar', bg: '#fef2f2', color: '#ef4444' },
      offline: { text: '⚡ Guardado local (sin conexión)', bg: '#eff6ff', color: '#3b82f6' },
    };

    const cfg = configs[status] || configs.saved;
    indicator.textContent = cfg.text;
    indicator.style.background = cfg.bg;
    indicator.style.color = cfg.color;
    indicator.style.opacity = '1';

    // Auto-hide after 2.5s (except syncing)
    if (status !== 'syncing') {
      setTimeout(() => { indicator.style.opacity = '0'; }, 2500);
    }
  }

  // ---- Selection State ----
  function getSelectedMentee() {
    return selectedMentee || localStorage.getItem('ifsa_tracker_mentee');
  }

  function selectMentee(id) {
    selectedMentee = id;
    localStorage.setItem('ifsa_tracker_mentee', id);
  }

  function getSelectedWeek() {
    if (selectedWeek) return selectedWeek;
    const saved = localStorage.getItem('ifsa_tracker_week');
    return saved ? parseInt(saved) : null;
  }

  function selectWeek(w) {
    selectedWeek = w;
    localStorage.setItem('ifsa_tracker_week', w);
  }

  function prevWeek() {
    const current = getSelectedWeek() || App.getCurrentWeek();
    if (current > 1) selectWeek(current - 1);
  }

  function nextWeek() {
    const current = getSelectedWeek() || App.getCurrentWeek();
    if (current < 9) selectWeek(current + 1);
  }

  // ---- Reports ----
  function generateWeeklyReport(menteeId, week) {
    const mentees = App.getMenteeInfo();
    const mentee = mentees[menteeId];
    const data = getData(menteeId, week);

    const weeks = typeof LESSON_DATA !== 'undefined' ? LESSON_DATA.weeks : [];
    const weekData = weeks[week - 1];
    const topic = weekData ? weekData.topic : `Semana ${week}`;

    let report = '';
    report += '═══════════════════════════════════════════\n';
    report += `  IFSA SPANISH SCHOOL 2026 - REPORTE SEMANAL\n`;
    report += '═══════════════════════════════════════════\n\n';
    report += `Mentee: ${mentee ? mentee.name : menteeId}\n`;
    report += `País: ${mentee ? mentee.country : 'N/A'}\n`;
    report += `Mentor: ${mentee ? mentee.mentor : 'N/A'}\n`;
    report += `Semana: ${week} - ${topic}\n`;
    report += `Fecha del reporte: ${new Date().toLocaleDateString('es')}\n`;
    report += '\n───────────────────────────────────────────\n\n';
    report += `ASISTENCIA: ${data.attendance === true ? '✓ Asistió' : data.attendance === false ? '✗ No asistió' : '— Sin registro'}\n\n`;
    report += `PARTICIPACIÓN: ${'★'.repeat(data.participation || 0)}${'☆'.repeat(5 - (data.participation || 0))} (${data.participation || 0}/5)\n\n`;
    report += `COMPRENSIÓN: ${'★'.repeat(data.comprehension || 0)}${'☆'.repeat(5 - (data.comprehension || 0))} (${data.comprehension || 0}/5)\n\n`;
    report += `NOTAS:\n${data.notes || '(Sin notas)'}\n\n`;
    report += '───────────────────────────────────────────\n';
    report += 'Generado por IFSA Spanish School Dashboard\n';
    report += `ifsa.appstudiouniversal.com\n`;

    return report;
  }

  function generateFullReport(menteeId) {
    const mentees = App.getMenteeInfo();
    const mentee = mentees[menteeId];
    const all = getAllData();
    const menteeData = all[menteeId] || { weeks: {} };

    let report = '';
    report += '═══════════════════════════════════════════════\n';
    report += `  IFSA SPANISH SCHOOL 2026 - REPORTE COMPLETO\n`;
    report += '═══════════════════════════════════════════════\n\n';
    report += `Mentee: ${mentee ? mentee.name : menteeId}\n`;
    report += `País: ${mentee ? mentee.country : 'N/A'}\n`;
    report += `Zona horaria: ${mentee ? mentee.timezone : 'N/A'}\n`;
    report += `Mentor asignado: ${mentee ? mentee.mentor : 'N/A'}\n`;
    report += `Fecha del reporte: ${new Date().toLocaleDateString('es')}\n`;
    report += '\n';

    let totalAttended = 0;
    let totalSessions = 0;
    let totalParticipation = 0;
    let totalComprehension = 0;
    let ratedSessions = 0;

    for (let w = 1; w <= 9; w++) {
      const wd = menteeData.weeks[w] || {};
      totalSessions++;
      if (wd.attendance) totalAttended++;
      if (wd.participation) { totalParticipation += wd.participation; ratedSessions++; }
      if (wd.comprehension) totalComprehension += wd.comprehension;
    }

    report += '── RESUMEN GENERAL ──────────────────────────\n\n';
    report += `Asistencia total: ${totalAttended}/${totalSessions} sesiones\n`;
    report += `Participación promedio: ${ratedSessions > 0 ? (totalParticipation / ratedSessions).toFixed(1) : 'N/A'}/5\n`;
    report += `Comprensión promedio: ${ratedSessions > 0 ? (totalComprehension / ratedSessions).toFixed(1) : 'N/A'}/5\n`;
    report += '\n';

    report += '── DETALLE POR SEMANA ──────────────────────\n\n';

    const weeks = typeof LESSON_DATA !== 'undefined' ? LESSON_DATA.weeks : [];

    for (let w = 1; w <= 9; w++) {
      const wd = menteeData.weeks[w] || {};
      const weekInfo = weeks[w - 1];
      const topic = weekInfo ? weekInfo.topic : '';

      report += `SEMANA ${w}: ${topic}\n`;
      report += `  Asistencia: ${wd.attendance === true ? '✓' : wd.attendance === false ? '✗' : '—'}\n`;
      report += `  Participación: ${'★'.repeat(wd.participation || 0)}${'☆'.repeat(5 - (wd.participation || 0))}\n`;
      report += `  Comprensión: ${'★'.repeat(wd.comprehension || 0)}${'☆'.repeat(5 - (wd.comprehension || 0))}\n`;
      if (wd.notes) report += `  Notas: ${wd.notes}\n`;
      report += '\n';
    }

    report += '═══════════════════════════════════════════════\n';
    report += 'Generado por IFSA Spanish School Dashboard\n';
    report += 'ifsa.appstudiouniversal.com\n';

    return report;
  }

  function downloadReport(menteeId, type, week) {
    let content, filename;

    if (type === 'weekly') {
      content = generateWeeklyReport(menteeId, week);
      filename = `reporte_${menteeId}_semana${week}.txt`;
    } else {
      content = generateFullReport(menteeId);
      filename = `reporte_completo_${menteeId}.txt`;
    }

    downloadFile(content, filename, 'text/plain');
  }

  function downloadAll() {
    const data = getAllData();
    const content = JSON.stringify(data, null, 2);
    const filename = `ifsa_tracker_backup_${new Date().toISOString().split('T')[0]}.json`;
    downloadFile(content, filename, 'application/json');
  }

  function importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      saveAllData(data);
      syncToServer(); // Push imported data to server
      return true;
    } catch {
      return false;
    }
  }

  // ---- File Download Utility ----
  function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type: `${type};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return {
    getAllData, saveAllData, getData, set,
    getSelectedMentee, selectMentee,
    getSelectedWeek, selectWeek, prevWeek, nextWeek,
    downloadReport, downloadAll, importData,
    syncFromServer, syncToServer,
  };
})();
