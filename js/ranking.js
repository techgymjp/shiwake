/*
 * ランキング（この端末に保存する自分たちの記録）
 * ジャンルごとに上位10件を保存。正解数が多い順、同点ならタイムが速い順。
 */
const Ranking = (() => {
  const KEY = 'shiwake.records';
  const NAME_KEY = 'shiwake.name';
  const MAX = 10;

  function loadAll() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  }
  function saveAll(all) {
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* 保存できなくても遊べる */ }
  }

  const compare = (a, b) => b.score - a.score || a.time - b.time || a.date.localeCompare(b.date);

  function list(genre) {
    return (loadAll()[genre] || []).slice().sort(compare);
  }

  // 記録を追加し、何位に入ったか（圏外なら 0）を返す
  function add(genre, entry) {
    const all = loadAll();
    const rec = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, date: new Date().toISOString(), ...entry };
    const sorted = [...(all[genre] || []), rec].sort(compare).slice(0, MAX);
    all[genre] = sorted;
    saveAll(all);
    return { id: rec.id, rank: sorted.findIndex((r) => r.id === rec.id) + 1 };
  }

  function clear(genre) {
    const all = loadAll();
    delete all[genre];
    saveAll(all);
  }

  function getName() {
    try { return localStorage.getItem(NAME_KEY) || ''; } catch { return ''; }
  }
  function setName(name) {
    try { localStorage.setItem(NAME_KEY, name.trim().slice(0, 10)); } catch { /* 保存できなくても遊べる */ }
  }

  // 83456ms → "1分23.5秒"。ほかの言語は端末の書き方にまかせる（英語 "1m 23.5s"、ドイツ語 "1 Min. 23,5 s" など）
  function formatTime(ms, lang = 'ja') {
    const total = Math.round(ms / 100) / 10;
    const m = Math.floor(total / 60);
    const s = total - m * 60;
    if (lang === 'ja') return m ? `${m}分${s.toFixed(1).padStart(4, '0')}秒` : `${s.toFixed(1)}秒`;
    try {
      const unit = (u, v, digits) => new Intl.NumberFormat(lang, { style: 'unit', unit: u, unitDisplay: 'narrow', minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
      const sec = unit('second', s, 1);
      return m ? new Intl.ListFormat(lang, { type: 'unit', style: 'narrow' }).format([unit('minute', m, 0), sec]) : sec;
    } catch {
      return m ? `${m}m ${s.toFixed(1).padStart(4, '0')}s` : `${s.toFixed(1)}s`;
    }
  }

  // 月/日（言語ごとの並びにする）
  function formatDate(iso, lang = 'ja') {
    const d = new Date(iso);
    try { return d.toLocaleDateString(lang, { month: 'numeric', day: 'numeric' }); } catch { return `${d.getMonth() + 1}/${d.getDate()}`; }
  }

  return { list, add, clear, getName, setName, formatTime, formatDate, MAX };
})();
