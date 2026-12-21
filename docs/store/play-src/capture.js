// ストア画像のもとになるゲーム画面（1080×1920）を、言語ごとに撮る
// 出力: docs/store/shots/<言語>-<場面>.png（make.js がキャプションの帯をつけてストア画像にする）
// 使い方: リポジトリの直下で node docs/store/play-src/capture.js [言語コード…]（Playwright が必要）
// アプリと同じ中身（Google Play へのリンクなどを除いたもの）を撮るため、APP_BUILD=1 で www/ を作ってから開く。
// 端末にある各言語のフォント（Android の Noto）の代わりに、Google Fonts の Noto を読み込んで撮る。
// 乱数を固定しているので、どの言語でも同じ問題・同じ並びになる。
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const REPO = path.join(__dirname, '..', '..', '..');
const OUT = path.join(REPO, 'docs', 'store', 'shots');
const ALL = ['ja', 'en', 'es', 'pt', 'de', 'fr', 'it', 'ko', 'zh', 'id', 'ru', 'vi', 'tr', 'th', 'ar'];
const FONTS = 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@500;800;900&family=Noto+Sans+TC:wght@500;800;900&family=Noto+Sans+Thai:wght@500;800;900&family=Noto+Sans+Arabic:wght@500;800;900&display=block';
// 各言語の板前の名前（ランキングと結果画面に出る）
const PLAYER = { ja: 'たけし', en: 'Alex', es: 'Sofía', pt: 'Lucas', de: 'Lena', fr: 'Léa', it: 'Marco', ko: '민준', zh: '小明', id: 'Budi', ru: 'Иван', vi: 'Minh', tr: 'Elif', th: 'สมชาย', ar: 'سارة' };

const langs = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
execFileSync('node', [path.join(REPO, 'scripts', 'build-web.js')], { env: { ...process.env, APP_BUILD: '1' }, stdio: 'inherit' });
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  for (const code of langs) {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    await ctx.addInitScript(([code, name]) => {
      // 乱数を固定（mulberry32）
      let a = 20261217;
      Math.random = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      localStorage.setItem('shiwake.lang', code);
      // アプリの WebView と同じく音声読み上げなし（「声」ボタンが出ない）にする
      delete window.speechSynthesis;
      Object.defineProperty(window, 'speechSynthesis', { value: undefined });
      localStorage.setItem('shiwake.name', name);
    }, [code, PLAYER[code]]);
    const page = await ctx.newPage();
    await page.goto('file://' + path.join(REPO, 'www', 'index.html'));
    await page.addStyleTag({ url: FONTS });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1200);
    const shot = (scene) => page.screenshot({ path: path.join(OUT, `${code}-${scene}.png`) });
    const settle = () => page.waitForTimeout(900);
    const answerRight = async () => {
      await page.evaluate(() => {
        const target = document.querySelector('#question .target').textContent;
        [...document.querySelectorAll('#choices .card')].find((c) => c.querySelector('.name').textContent === target).click();
      });
      await settle();
    };

    await shot('1-title');
    await page.click('#btn-start');
    await page.waitForTimeout(1500);
    await shot('2-order');
    // 3問続けて正解したところ
    for (let i = 0; i < 3; i++) {
      if (i) { await page.click('#btn-next'); await settle(); }
      await answerRight();
    }
    await page.waitForTimeout(600);
    await shot('3-correct');
    // 最後まで正解して結果画面へ
    while (await page.isVisible('#screen-quiz.active')) {
      await page.click('#btn-next');
      await settle();
      if (await page.isVisible('#screen-quiz.active')) await answerRight();
    }
    await page.waitForTimeout(2500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await shot('5-result');
    await page.click('#btn-home');
    await settle();
    await page.click('#btn-zukan');
    await settle();
    await shot('4-guide');
    await ctx.close();
    console.log('captured', code);
  }
  await browser.close();
})();
