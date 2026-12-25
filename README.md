# 魚仕分け

寿司屋の大将の「マグロを一丁たのむ！」という注文にこたえて、そっくりな2匹の魚のイラストから正しい方を選ぶ2択クイズゲームです。

## 遊び方

15 言語に対応しています（日本語・英語・スペイン語・ポルトガル語（ブラジル）・ドイツ語・フランス語・イタリア語・韓国語・中国語（繁体字）・インドネシア語・ロシア語・ベトナム語・トルコ語・タイ語・アラビア語）。初回は端末の言語に合わせて自動で選び、右上の言語メニューで切り替えられます。Web 版は `?lang=de` のように言語コード（ja en es pt de fr it ko zh id ru vi tr th ar）を付けた URL でその言語を直接開けます。アラビア語は右から左の表示になります。

▶ **https://techgymjp.github.io/shiwake/** で遊べます。


`index.html` をブラウザで開くだけで遊べます（ビルド不要・外部ライブラリなし）。

- ジャンルを選んで「板場に立つ！」で出題（やさしい問題から順に難しくなります）。大将の注文を聞いて、左右どちらかのイラストをタップ
- 回答後に **見分けポイント** を表示
- 結果画面では、まちがえた魚をおさらい
- 「見分け図鑑」で全ペアの特徴を確認
- BGM・効果音・大将の声（音声読み上げ）は右上のボタンで ON/OFF
- 回答タイムを計測し、ジャンルごとの上位10件を「🏆 ランキング」に保存（この端末のブラウザ内に保存。タイトルで名前を入力できます）
- 結果画面から X・LINE・Facebook でシェア、または結果をコピー（スマホでは「その他」から各アプリへ）。共有する URL は Web 版（https://techgymjp.github.io/shiwake/）で、ハッシュタグ #techgym もつく
- キーボード：`←` / `1` で左、`→` / `2` で右

## 収録ペア（100組・145種）

ジャンル（ぜんぶ／寿司ネタ・市場／磯・沿岸／川・池／イカ・エビ・貝）を選んで遊べます。各組には難易度（★やさしい〜★★★むずかしい）があり、1回10問を難易度が混ざるように選んで、やさしい順に出題します。全ペアと見分けポイントはゲーム内の「見分け図鑑」で見られます。

| ジャンル | 組数 | 主な魚 |
| --- | --- | --- |
| 🍣 寿司ネタ・市場 | 36組 | マグロ・キハダ・メバチ・ビンナガ・カジキ、カツオ・ソウダガツオ・ハガツオ、ブリ・ヒラマサ・カンパチ、アジ・サバ・サワラ、マダイ・チダイ・キダイ、サケ・ギンザケ・ベニザケ・カラフトマス、アマダイ・アカムツ、マトウダイ・カガミダイ など |
| 🌊 磯・沿岸 | 30組 | イシダイ・イシガキダイ、メバル・カサゴ・クロソイ、クエ・マハタ・キジハタ、メジナ、フグ・クサフグ・ハリセンボン、マンボウ、タツノオトシゴ、クマノミ、サメ・シュモクザメ、エイ・マンタ、イルカ・シャチ など |
| 🏞️ 川・池 | 20組 | コイ・ニシキゴイ・フナ・キンギョ、ナマズ・アメリカナマズ・ライギョ、ドジョウ・シマドジョウ、ヤマメ・アマゴ・イワナ・サクラマス、ブラックバス・スモールマウスバス、メダカ・グッピー、ヤツメウナギ など |
| 🦑 イカ・エビ・貝 | 14組 | イカ・タコ・コウイカ、クルマエビ・シャコ・ザリガニ、イセエビ・ロブスター、ズワイガニ・タラバガニ、ホタテ・カキ・ムール貝、ハマグリ・アサリ・シジミ、サザエ・アワビ・ツブ貝、ウニ・ガンガゼ など |

## ファイル構成

- `index.html` … 画面
- `css/style.css` … スタイル
- `js/fish.js` … 魚のイラスト（SVG をコードで生成）
- `js/data.js` … 出題ペアと見分けポイント
- `js/sound.js` … 効果音・BGM（Web Audio で合成）と大将の声（音声合成）
- `img/ogp.png` … SNS でリンクを貼ったときに表示される画像
- `js/ranking.js` … ランキングの保存と並べ替え
- `js/i18n.js` … 言語の一覧・自動選択・切り替え（文言そのものは書かない）
- `js/lang/<言語>.js` … 言語ごとの文言（画面・大将のセリフ・ジャンル・難易度・魚の名前・見分けポイント）。日本語の魚の名前と見分けポイントは `js/data.js`
- `js/ads.js` … 広告（Android アプリのときだけ動く）
- `js/ads-config.js`・`js/build-info.js` … 広告のモードとバージョン表示（アプリのビルド時に生成し直す）
- `android/` … Android アプリのプロジェクト（Capacitor）
- `ios/` … iOS アプリのプロジェクト（Capacitor）
- `docs/IOS_BUILD.md` … iOS 版を Mac でビルドして App Store に出す手順
- `assets/` … アプリのアイコンと起動画面の元画像
- `js/game.js` … ゲーム進行・大将のセリフ

## 問題の追加方法

1. `js/fish.js` の `art` に新しい魚の描画関数を追加（`spindle()` を使うと紡錘形の魚を簡単に描けます）
2. `js/data.js` の `FISH_PAIRS` にペアと見分けポイントを追加

## 公開（GitHub Pages）

`.github/workflows/pages.yml` が push のたびにサイトをデプロイします。
初回のみ、リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定してください。

## Android アプリ

[Capacitor](https://capacitorjs.com/) でゲームのファイルをアプリに同梱し、Android アプリにしています（オフラインで遊べます。フォントだけは通信できるときに Google Fonts から読み込み、できないときは端末の丸ゴシックで表示します）。
構成は techgymjp/jet-fighter の `docs/ANDROID_PORTING.md`、techgymjp/jackal と同じです。

- パッケージ名: `jp.techgym.shiwake`
- アプリ名: ホーム画面で「魚仕分け」（ほかの言語の端末ではその言語の名前。`android/app/src/main/res/values-<言語>/strings.xml`）
- 縦画面固定・全画面・プレイ中は画面を消さない
- 戻るボタン: プレイ中は一時停止（一時停止中なら再開）、タイトル・結果画面ではアプリを終了、図鑑・ランキングではタイトルへ
- 別アプリに切り替えると自動で一時停止して音を止める（止めている間はタイムに数えない）。問題画面の左上の「❚❚」でも一時停止できる
- シェアは Android の共有メニュー（X・LINE・Facebook のボタンは Web 版だけ）
- 大将の声（音声読み上げ）は Android の WebView では使えないため、アプリでは「声」ボタンを出さない
- 広告（AdMob）
  - バナー: 問題に答えている間以外の画面（タイトル・図鑑・ランキング・一時停止・結果）の下中央
  - 全画面広告（インタースティシャル）: 「板場に立つ！」（プレイ開始）、結果画面の「もう一回！」、「のれんへ戻る」（結果・一時停止・図鑑・ランキングから）、一時停止からの「再開する」のたびに毎回
  - リワード広告（チート）: 問題をまちがえたら「広告を見てやり直す」（1 ゲーム 3 回まで。解説を読めるよう 2.5 秒後に出し、8 秒で自動的に消える）。
    見終わると、その問題の成績（不正解・タイム・連続正解の途切れ）を取り消して、同じジャンル・同じ難易度の**別の問題**でやり直す（2 択の同じ問題では答えがわかってしまうため）。
    使ったことは結果画面・ランキング・シェア文に「やり直し N 回」と出る
  - EU など同意が必要な地域ではタイトル画面に「広告の設定」
- タイトル画面の下にバージョン（ビルド番号）とプライバシーポリシーへのリンク

ビルドは GitHub Actions（`.github/workflows/android.yml`）で行います。

1. `npm ci` → `npm run build:app`（`www/` に Web ファイルをコピーし、`js/ads-config.js` と `js/build-info.js` を生成。Web 版だけの部分は取り除く。下記）→ `npx cap sync android` → `./gradlew assembleDebug`
2. 既定ブランチなら、Release `android-latest` の `shiwake.apk` を差し替え（動作確認用・テスト広告）
   - リリース画面: https://github.com/techgymjp/shiwake/releases/tag/android-latest
   - APK 直接: https://github.com/techgymjp/shiwake/releases/latest/download/shiwake.apk
   - QR コード（リリース画面）: `docs/apk-qr.png`

     ![Android 版のリリース画面の QR コード](docs/apk-qr.png)
3. GitHub Secrets に署名鍵（`ANDROID_KEYSTORE_BASE64` / `ANDROID_KEYSTORE_PASSWORD` / `ANDROID_KEY_ALIAS` / `ANDROID_KEY_PASSWORD`）があれば、本番広告で署名付き AAB を作り Artifact に上げる

AdMob のアプリ ID は `android/app/src/main/res/values/strings.xml` の `admob_app_id`、本番の広告ユニット ID は `js/ads.js` の `UNITS.android.production` にあります。
動作確認用 APK はどれもテスト広告、Google Play 用の AAB は本番の広告です（広告ユニット ID が空の種類は出さない）。

手元で試すとき: `npm install` → `npm run android:sync` → `npm run android:open`（Android Studio が必要）。

**Web 版だけの部分はアプリに入れない**：Google Play へのリンクと、結果画面の X・LINE・Facebook のボタンは Web 版だけのものです。
`index.html` では `<!-- web-only -->` 〜 `<!-- /web-only -->`、`js/game.js`・`js/i18n.js`・`js/lang/*.js` では `// web-only:start` 〜 `// web-only:end` で囲んであり、
アプリ用のビルド（`npm run build:app`。`android:sync`・`ios:sync`・`ios:release` と GitHub Actions はこれを使う）で取り除きます。
取り除いたあとに Google Play などへのリンクが残っていたら、ビルドが止まります。
アプリの中で隠しているだけの機能は、iOS の審査で「審査中に隠した機能」（Guideline 5.6）と見なされるためです。Web 版だけの部分を足すときは、必ずこの目印で囲んでください。
アイコンと起動画面は `assets/` の元画像から `npx @capacitor/assets generate --android` で生成しています。
Google Play のストア掲載情報（日英の紹介文・アイコン・フィーチャーグラフィック・スクリーンショット）は `docs/store/` にあります。

## iOS アプリ

Android 版と同じ Capacitor のプロジェクトに `ios/` を足して作っています。構成は techgymjp/jet-fighter（JET STRIKE）・techgymjp/shutoko と同じです。

- Bundle ID: `jp.techgym.shiwake`（Android と同じ）、iPhone 専用・縦画面固定・全画面・プレイ中は画面を消さない
- アプリ名はホーム画面で「魚仕分け」（英語の端末では Fish Shiwake）
- カメラの切り欠き（Dynamic Island）とホームバーに重ならないよう、画面の上下に余白を取る（`viewport-fit=cover` と `env(safe-area-inset-*)`）
- 広告は Android と同じルール。起動時に App Tracking Transparency の確認を出す。iOS では大将の声（読み上げ）も使える
- AdMob の iOS 用の ID は `ios/App/App/Info.plist`（アプリ ID）と `js/ads.js` の `UNITS.ios.production`（広告ユニット）
- GitHub Actions: `.github/workflows/ios.yml` で push のたびに Xcode でビルドできるかを確認（署名なし）、`.github/workflows/ios-release.yml` で本番広告の設定でビルドして TestFlight にアップロード（ビルド番号は実行回数 + 100。Secrets を登録するまでは何もしない）
- ビルドと App Store への提出は Mac の Xcode で行う。手順は `docs/IOS_BUILD.md`
- App Store 用の掲載情報と画像は `docs/store/ios/`（スクリーンショット 1206×2622〔縦〕日英各 4 枚、ヘッダ 3840×1646、検索結果 3840×2560）

## ライセンス

著作権はテックジム株式会社に帰属します（All rights reserved）。許可なく複製・改変・再配布すること、Web サイトやアプリとして公開・販売すること、名前・ロゴ・アイコン・画像を使うことを禁止します。
テックジムの受講生が学習目的で複製・改変することは許可しますが、アプリストアでの公開・広告の掲載・販売などの商用利用は禁止し、著作権表示を残してください。
詳しくは [LICENSE](LICENSE) を見てください。

