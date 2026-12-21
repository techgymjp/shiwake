// 魚仕分け - 日本語（魚の名前と見分けポイントは js/data.js にある）
// 画面の文言・大将のセリフ・ジャンル名・難易度名
I18N.register('ja', {
  ui: {
    "htmlTitle": "魚仕分け",
    "langAria": "言語",
    "logoSub": "",
    "welcome": "へい、らっしゃい！<br>おまえさんの<strong>目利き</strong>の腕前、<br>見せてもらおうか！",
    "chefLabel": "寿司屋の大将",
    "genreTitle": "ジャンルをえらぶ",
    "genreAria": "ジャンル",
    "genreNote": "問題は「やさしい」から「むずかしい」の順に出ます",
    "nameLabel": "板前の名前",
    "defaultName": "名無しの板前",
    "start": "板場に立つ！（{n}問）",
    "rankingBtn": "🏆 ランキング",
    "zukanBtn": "📖 見分け図鑑",
    "bestTop": "🏆 {g}の1位：{s} / {t}（{time}）",
    "bestScore": "🏆 {g}のベスト：{s} / {t}",
    "pairs": "{n}組",
    "correct": "正解 {n}",
    "combo": "🔥 {n}連続",
    "leftFish": "左の魚",
    "rightFish": "右の魚",
    "verdictOk": "せいかい！",
    "verdictNg": "ざんねん…",
    "pointLabel": "見分けポイント",
    "nextOrder": "次の注文へ ▶",
    "seeResult": "結果を見る ▶",
    "resultTitle": "本日の仕分け結果",
    "time": "⏱ タイム {t}",
    "rankInTop": "🎉 ランキング 1位 更新！",
    "rankIn": "ランキング {n}位 にランクイン！",
    "reviewTitle": "まちがえた魚をおさらい",
    "shareTitle": "結果をシェアする",
    "sharePost": "𝕏 ポスト",
    "shareMore": "📤 その他",
    "shareCopy": "🔗 コピー",
    "copied": "コピーしました！",
    "shareText": "魚仕分け【{g}】で {s}/{t}問正解！（{time}）\n称号：{title}\n{marks}",
    "hashtag": "魚仕分け",
    "retry": "もう一回！",
    "home": "のれんへ戻る",
    "rankingTitle": "🏆 ランキング",
    "rankingNote": "この端末での記録です（ジャンルごとに上位10件）",
    "clear": "記録を消す",
    "clearConfirm": "「{g}」のランキングを消しますか？",
    "empty": "まだ記録がないよ。板場に立ってみよう！",
    "zukanTitle": "📖 見分け図鑑",
    "zukanCount": "全{n}組",
    "bgm": "♪ BGM",
    "se": "🔔 効果音",
    "voice": "🗣 声",
    "privacy": "プライバシーポリシー",
    "privacyUrl": "https://techgym.jp/privacy-policy/",
    "adSettings": "広告の設定",
    "pauseTitle": "ひと休み",
    "resume": "再開する",
    "shareApp": "📤 シェア",
    "redoNote": "広告を見ると、この問題を別の問題でやり直せます（あと{n}回）",
    "redoWatch": "▶ 広告を見てやり直す",
    "redoSkip": "やめる（{s}）",
    "redoLoading": "広告を読み込み中…",
    "redoFail": "広告を読み込めませんでした",
    "redoUsed": "やり直し {n}回",
    "shareRedo": "・やり直し{n}回",
    "redoLine": "よし、仕切り直しだ！",
    "orders": [
      "へいっ！{n}を一丁たのむ！",
      "おう、{n}を持ってきてくんな！",
      "お客さんから{n}の注文だ！どっちだ？",
      "次は{n}だ。目利きの見せどころだぞ！",
      "{n}、急ぎで頼むよ！",
      "いい{n}が入ってる。取ってきてくれ！"
    ],
    "praises": [
      "いい目してるねぇ！",
      "お見事！それが{n}だ！",
      "よっ、目利き！",
      "さすがだ、わかってるねぇ！",
      "そうそう、それだよ！"
    ],
    "comboPraises": [
      "{c}連続！こいつぁ大したもんだ！",
      "{c}連続正解！板前の素質ありだな！"
    ],
    "scolds": [
      "おいおい、そいつは{w}だ！",
      "ちがうちがう、それは{w}だよ！",
      "あちゃー、それは{w}だ。よく見な！"
    ],
    "levelUp": {
      "2": "ここから少し難しくなるぞ。",
      "3": "さあ、ここからは上級編だ！"
    },
    "ranks": [
      {
        "title": "👑 大将も認める目利き",
        "msg": "全問正解！明日から板場に立ってくれ！"
      },
      {
        "title": "🍣 一人前の板前",
        "msg": "いい腕だ！あと少しで店を任せられるな。"
      },
      {
        "title": "🔪 見習い板前",
        "msg": "まずまずだ。見分け図鑑で修行しな！"
      },
      {
        "title": "🫧 皿洗いから修行",
        "msg": "まだまだだな…図鑑でみっちり修行だ！"
      }
    ],
    // web-only:start
    "storeLink": "📱 Android アプリ版（Google Play）"
    // web-only:end
  },
  genres: {
    "all": "ぜんぶ",
    "sushi": "寿司ネタ・市場",
    "iso": "磯・沿岸",
    "river": "川・池",
    "shell": "イカ・エビ・貝"
  },
  levels: {
    "1": "やさしい",
    "2": "ふつう",
    "3": "むずかしい"
  },
});
