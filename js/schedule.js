/* ============================================
   IFSA Spanish School 2026 - Schedule Module
   Timezone utilities and schedule management
   ============================================ */

const Schedule = (() => {
  // UTC offsets (CEST for Europe from late March)
  const TIMEZONES = {
    mx: { label: 'México/CR', offset: -6, flag: '🇲🇽' },
    ng: { label: 'Nigeria', offset: 1, flag: '🇳🇬' },
    fr: { label: 'Francia/Alemania', offset: 2, flag: '🇫🇷🇩🇪' },
    tr: { label: 'Turquía', offset: 3, flag: '🇹🇷' },
  };

  function convertTime(hourMX, minuteMX) {
    const results = {};
    Object.entries(TIMEZONES).forEach(([key, tz]) => {
      const diff = tz.offset - TIMEZONES.mx.offset;
      let h = hourMX + diff;
      let m = minuteMX || 0;
      let dayShift = '';

      if (h >= 24) { h -= 24; dayShift = ' (+1 día)'; }
      if (h < 0) { h += 24; dayShift = ' (-1 día)'; }

      results[key] = {
        time: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
        dayShift,
        label: tz.label,
        flag: tz.flag,
      };
    });
    return results;
  }

  function getTimezoneTable() {
    const rows = [];
    for (let h = 6; h <= 23; h++) {
      const converted = convertTime(h, 0);
      rows.push({
        mx: `${String(h).padStart(2, '0')}:00`,
        ng: `${converted.ng.time}${converted.ng.dayShift}`,
        fr: `${converted.fr.time}${converted.fr.dayShift}`,
        tr: `${converted.tr.time}${converted.tr.dayShift}`,
        highlight: h === 9 || h === 11, // Diego's 9AM, Camila's 11AM
      });
    }
    return rows;
  }

  function convert(timeStr) {
    const [h, m] = timeStr.split(':').map(Number);
    const results = convertTime(h, m);
    const el = document.getElementById('converted-times');
    if (el) {
      el.innerHTML = Object.entries(results).map(([key, r]) => {
        if (key === 'mx') return '';
        return `<div class="phrase-card" style="margin-bottom:0.35rem;padding:0.5rem 0.75rem">
          <span>${r.flag}</span>
          <strong>${r.time}</strong>
          <span class="text-xs text-muted">${r.label}${r.dayShift}</span>
        </div>`;
      }).join('');
    }
  }

  return { convertTime, getTimezoneTable, convert };
})();
