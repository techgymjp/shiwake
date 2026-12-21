// Google Play 用の多言語ストア画像を作る（スクリーンショット 1080×1920 にキャプション帯、フィーチャーグラフィック 1024×500）
// 出力: docs/store/play/<言語>/（play-publisher の Upload store listing 用）と fastlane/metadata/android/<言語>/images/
// 使い方: リポジトリの直下で node docs/store/play-src/make.js（Playwright が必要）。キャプションと各言語のタイトルは captions.json
// ゲーム画面は capture.js で撮った docs/store/shots/<言語>-*.png（captions.json の shots がその言語のコード）
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const REPO = path.join(__dirname, '..', '..', '..');
const FishArt = require(REPO + '/js/fish.js');
const C = JSON.parse(fs.readFileSync(path.join(__dirname, 'captions.json'), 'utf8'));
const OUT = REPO + '/docs/store/play';
const FASTLANE = REPO + '/fastlane/metadata/android';
const SCENES = ['1-title', '2-order', '3-correct', '4-guide', '5-result'];
const FONTS = 'https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@800;900&family=Nunito:wght@800;900&family=Noto+Sans+KR:wght@800;900&family=Noto+Sans+TC:wght@800;900&family=Noto+Sans+Thai:wght@800;900&family=Noto+Sans+Arabic:wght@800;900&display=block';
const bg = 'radial-gradient(circle at 15% 8%,#fff7c2 0 11%,transparent 12%),repeating-linear-gradient(135deg,#7fdcf0 0 40px,#8fe2f3 40px 80px)';
const head = (font, w, h, rtl) => `<!doctype html><html dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><link href="${FONTS}" rel="stylesheet"><style>
html,body{margin:0;word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance;width:${w}px;height:${h}px;overflow:hidden;background:${bg};font-family:'${font}',sans-serif;font-weight:900;color:#233050}svg{display:block}</style></head><body>`;
const card = (k, w, rot) => `<div style="width:${w}px;background:#fff;border:${Math.round(w * 0.022)}px solid #233050;border-radius:${Math.round(w * 0.09)}px;box-shadow:${Math.round(w * 0.03)}px ${Math.round(w * 0.03)}px 0 #233050;transform:rotate(${rot}deg);padding:${Math.round(w * 0.01)}px">${FishArt.render(k)}</div>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [lang, c] of Object.entries(C)) {
    const dir = path.join(OUT, lang, 'screenshots');
    fs.mkdirSync(dir, { recursive: true });
    // スクリーンショット：上にキャプションの帯、下にゲーム画面
    await p.setViewportSize({ width: 1080, height: 1920 });
    for (let i = 0; i < SCENES.length; i++) {
      const shot = 'data:image/png;base64,' + fs.readFileSync(`${REPO}/docs/store/shots/${c.shots}-${SCENES[i]}.png`).toString('base64');
      const size = c.caps[i].length > 34 ? 58 : 66;
      // フランス語は「?」「:」の前で改行しない（ノーブレークスペースにする）
      const fix = (t) => (lang === 'fr-FR' ? t.replace(/ ([?:!;])/g, '\u00a0$1') : t);
      const capHtml = fix(c.caps[i]).split('\n').join('<br>');
      await p.setContent(head(c.font, 1080, 1920, c.rtl) + `
        <div style="position:absolute;left:50px;right:50px;top:50px;height:250px;display:grid;place-items:center;text-align:center;background:#fff;border:8px solid #233050;border-radius:44px;box-shadow:12px 12px 0 #233050;padding:0 40px;box-sizing:border-box;font-size:${size}px;line-height:1.3">${capHtml}</div>
        <img src="${shot}" style="position:absolute;left:${(1080 - 860) / 2}px;top:360px;width:860px;height:${Math.round(860 * 16 / 9)}px;border:10px solid #233050;border-radius:48px;box-shadow:14px 14px 0 #233050">
      </body></html>`);
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(300);
      await p.screenshot({ path: path.join(dir, `${SCENES[i]}.jpg`), type: 'jpeg', quality: 90 });
      // fastlane の置き場所（表示順の番号.png）にも書き出す
      fs.mkdirSync(path.join(FASTLANE, lang, 'images', 'phoneScreenshots'), { recursive: true });
      await p.screenshot({ path: path.join(FASTLANE, lang, 'images', 'phoneScreenshots', `${i + 1}.png`) });
    }
    // フィーチャーグラフィック：その言語のタイトルと、そっくりな2匹
    await p.setViewportSize({ width: 1024, height: 500 });
    const tsize = c.titleLines ? 54 : c.title.length > 26 ? 50 : c.title.length > 18 ? 58 : 66;
    const titleHtml = c.titleLines ? c.titleLines.join('<br>') : (lang === 'fr-FR' ? c.title.replace(/ ([?:!;])/g, '\u00a0$1') : c.title);
    const textSide = c.rtl ? 'right' : 'left';
    const fishSide = c.rtl ? 'left' : 'right';
    await p.setContent(head(c.font, 1024, 500, c.rtl) + `
      <div style="position:absolute;${textSide}:44px;top:0;bottom:0;width:470px;display:flex;align-items:center">
        <div style="font-size:${tsize}px;line-height:1.25;text-shadow:4px 4px 0 #fff;text-align:${c.rtl ? 'right' : 'left'}">${titleHtml}</div>
      </div>
      <div style="position:absolute;${fishSide}:${c.rtl ? 190 : 40}px;top:70px">${card('hirame', 300, -4)}</div>
      <div style="position:absolute;${fishSide}:${c.rtl ? 30 : 200}px;top:265px">${card('karei', 300, 4)}</div>
      <div style="position:absolute;${fishSide}:${c.rtl ? 380 : 330}px;top:200px;width:84px;height:84px;border-radius:50%;background:#ff4d4d;border:6px solid #233050;box-shadow:4px 4px 0 #233050;display:grid;place-items:center;font-family:Nunito,sans-serif;color:#fff;font-size:30px">VS</div>
    </body></html>`);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, lang, 'feature-graphic.png') });
    await p.screenshot({ path: path.join(FASTLANE, lang, 'images', 'featureGraphic.png') });
    // 使ったフォントが本当に読み込めたか
    const ok = await p.evaluate((f) => document.fonts.check(`900 40px '${f}'`), c.font);
    console.log(lang, 'font loaded:', ok);
  }
  await b.close();
})();
