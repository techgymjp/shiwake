/*
 * 多言語対応（15 言語）
 * 文言は言語ごとのファイル js/lang/<言語>.js にあり、I18N.register で登録する。
 * 言語は ?lang=（Web 版だけ）、保存した設定、端末の言語の順に決める。見つからなければ英語。
 */
const I18N = (() => {
  const KEY = 'shiwake.lang';

  // 対応する言語。name は言語選びに出す名前（その言語での表記）、speech は大将の声の言語、
  // locale は日付・時間の書き方と <html lang>（なければ code）、rtl は右から左に書く言語
  const LANGS = [
    { code: 'ja', name: '日本語', speech: 'ja-JP' },
    { code: 'en', name: 'English', speech: 'en-US' },
    { code: 'es', name: 'Español', speech: 'es-ES' },
    { code: 'pt', name: 'Português', speech: 'pt-BR' },
    { code: 'de', name: 'Deutsch', speech: 'de-DE' },
    { code: 'fr', name: 'Français', speech: 'fr-FR' },
    { code: 'it', name: 'Italiano', speech: 'it-IT' },
    { code: 'ko', name: '한국어', speech: 'ko-KR' },
    { code: 'zh', name: '繁體中文', speech: 'zh-TW', locale: 'zh-TW' },
    { code: 'id', name: 'Indonesia', speech: 'id-ID' },
    { code: 'ru', name: 'Русский', speech: 'ru-RU' },
    { code: 'vi', name: 'Tiếng Việt', speech: 'vi-VN' },
    { code: 'tr', name: 'Türkçe', speech: 'tr-TR' },
    { code: 'th', name: 'ไทย', speech: 'th-TH' },
    { code: 'ar', name: 'العربية', speech: 'ar-SA', rtl: true },
  ];
  const PACKS = {};
  const known = (c) => LANGS.some((l) => l.code === c);

  // 端末の言語（"pt-BR"・"zh-Hant-TW" など）を対応言語に合わせる
  function fromLocale(tag) {
    const base = String(tag || '').toLowerCase().split(/[-_]/)[0];
    return known(base) ? base : null;
  }

  function detect() {
    // web-only:start
    const q = new URLSearchParams(location.search).get('lang');
    if (known(q)) return q;
    // web-only:end
    try {
      const saved = localStorage.getItem(KEY);
      if (known(saved)) return saved;
    } catch { /* 保存できない環境 */ }
    for (const tag of navigator.languages || [navigator.language]) {
      const c = fromLocale(tag);
      if (c) return c;
    }
    return 'en';
  }

  let lang = detect();
  const listeners = [];

  // {n} などの差し込みを埋める
  const fill = (tpl, vars = {}) => tpl.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));

  // 足りない文言は英語、それもなければ日本語で表示する
  function t(key, vars) {
    const v = PACKS[lang]?.ui[key] ?? PACKS.en?.ui[key] ?? PACKS.ja?.ui[key];
    return typeof v === 'string' ? fill(v, vars) : v;
  }

  const info = () => LANGS.find((l) => l.code === lang);

  // HTML の data-i18n 属性がついた要素を書き換える
  function apply(root = document) {
    document.documentElement.lang = info().locale || lang;
    document.documentElement.dir = info().rtl ? 'rtl' : 'ltr';
    document.title = t('htmlTitle');
    root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  }

  function setLang(next) {
    if (!known(next)) return;
    lang = next;
    try { localStorage.setItem(KEY, next); } catch { /* 保存できなくても動く */ }
    apply();
    listeners.forEach((fn) => fn(lang));
  }

  // ---------- 魚の名前・解説・ジャンル（日本語は js/data.js のものを使う） ----------
  const fromPacks = (part, key) => (lang === 'ja' ? null : PACKS[lang]?.[part]?.[key] || PACKS.en?.[part]?.[key]);
  const fishName = (fish) => fromPacks('names', fish.art) || fish.name;
  const pointOf = (pair) => fromPacks('points', pair.id) || pair.point;
  const genreLabel = (g) => (PACKS[lang] || PACKS.en)?.genres?.[g.id] || g.label;
  const levelLabel = (lv) => (PACKS[lang] || PACKS.en)?.levels?.[lv] || LEVELS[lv].label;

  return {
    t, fill, apply, setLang, fishName, pointOf, genreLabel, levelLabel,
    register: (code, p) => { PACKS[code] = p; },
    get lang() { return lang; },
    get langs() { return LANGS; },
    get speech() { return info().speech; },
    get locale() { return info().locale || lang; },
    get rtl() { return !!info().rtl; },
    onChange: (fn) => listeners.push(fn),
  };
})();
