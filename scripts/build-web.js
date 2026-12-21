// Android アプリに同梱する Web ファイルを www/ にコピーする
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
for (const item of ['index.html', 'css', 'js', 'img']) {
  const src = path.join(root, item);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(out, item), { recursive: true });
}
// アプリ（Android / iOS）に同梱するときは、Web 版だけの部分（Google Play へのリンク、X・LINE・Facebook のボタンなど）を取り除く。
// iOS の審査では、アプリの中で隠しているだけの機能は「審査中に隠した機能」（Guideline 5.6）と見なされるため、アプリには最初から入れない
if (process.env.APP_BUILD === '1') {
  const jsMark = /[ \t]*\/\/ web-only:start[\s\S]*?\/\/ web-only:end\n?/g;
  const targets = {
    'index.html': /[ \t]*<!-- web-only[\s\S]*?<!-- \/web-only -->\n?/g,
    'js/game.js': jsMark,
    'js/i18n.js': jsMark,
  };
  // 言語ファイル（js/lang/*.js）の Google Play へのリンクの文言
  for (const f of fs.readdirSync(path.join(out, 'js', 'lang'))) targets[`js/lang/${f}`] = jsMark;
  for (const [rel, re] of Object.entries(targets)) {
    const file = path.join(out, rel);
    const before = fs.readFileSync(file, 'utf8');
    const after = before.replace(re, '');
    if (after === before) {
      console.error(`${rel} に web-only の目印が見つかりません`);
      process.exit(1);
    }
    fs.writeFileSync(file, after);
  }
  // 目印をつけ忘れたファイルも見落とさないよう、HTML と JS はすべて調べる（このあと作り直す ads-config.js・build-info.js は除く）
  const all = ['index.html', ...fs.readdirSync(path.join(out, 'js'), { recursive: true }).filter((f) => f.endsWith('.js') && !['ads-config.js', 'build-info.js'].includes(f)).map((f) => `js/${f}`)];
  for (const rel of all) {
    const text = fs.readFileSync(path.join(out, rel), 'utf8');
    if (/play\.google\.com|Google Play|web-only|twitter\.com\/intent|line\.me\/R|facebook\.com\/sharer|share-x|store-link/.test(text)) {
      console.error(`${rel} に Web 版だけの部分が残っています`);
      process.exit(1);
    }
  }
}
// Google Play 用のビルドでは本番の広告を使う
const mode = process.env.ADMOB_MODE === 'production' ? 'production' : 'test';
fs.writeFileSync(path.join(out, 'js', 'ads-config.js'), `// ビルド時に生成\nwindow.AD_MODE = '${mode}';\n`);
// タイトル画面に出すバージョン（CI では VERSION_NAME / VERSION_CODE を使う）
const version = process.env.VERSION_CODE
  ? `v${process.env.VERSION_NAME || require('../package.json').version} (build ${process.env.VERSION_CODE})`
  : 'dev';
fs.writeFileSync(path.join(out, 'js', 'build-info.js'), `// ビルド時に生成\nwindow.APP_VERSION = '${version}';\n`);
console.log(`built web assets into www/ (${process.env.APP_BUILD === '1' ? 'app' : 'web'}, ads: ${mode}, version: ${version})`);
