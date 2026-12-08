// アプリ一覧のデータ（ここだけ編集すれば日本語・英語の両ページに反映される）。
// アプリを足すときは、配列に1件足す。
//   en を書かないアプリは英語ページに出ない（UI が日本語のみ／海外で未配信のもの）。
//   ja / en それぞれ name・desc（一言）・points（一覧のカード用。3個）・page（紹介ページ）・store（App Store）。
//   詳しい「できること」（5個ほど）は、各アプリの紹介ページ側に書く。
//   icon は App Store の画像（…/256x256bb.png）。
window.HOBCRAFT_APPS = [
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ba/10/c1/ba10c1cb-96fa-8e4a-6c84-7d9497a1297c/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/256x256bb.png",
    ja: { name: "KomaPick", desc: "写真を撮りたかったのに、動画だった。そんな動画から、写真にしたい1枚の候補を自動で並べる。",
          points: ["処理はすべて iPhone の中。動画を送信しない", "写真アプリの共有ボタンからも使える", "前後1秒をコマ送りして選び直せる"],
          page: "https://hobcraft.github.io/komapick/", store: "https://apps.apple.com/jp/app/id6838744439" },
    en: { name: "Stillbird", desc: "Meant to take a photo, ended up with a video? Stillbird lines up suggested stills so you can save the ones you like.",
          points: ["Everything runs on your iPhone — videos never leave it", "Works from the Share button in Photos", "Step one second back or forward to fine-tune"],
          page: "https://hobcraft.github.io/komapick/en/", store: "https://apps.apple.com/us/app/id6838744439" }
  },
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/58/66/8d/58668dc7-ede4-6a23-86f2-017dd63fdc7b/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/256x256bb.png",
    ja: { name: "テガケシ", desc: "写真を SNS に載せる前に。写り込んだ場所や身元の手がかりを見つけて、ぼかす。",
          points: ["電柱の札・住所・学校名・ナンバー・名札・顔を自動で探す", "候補を1つずつ確かめて、ぼかすか選べる", "保存する写真に位置情報を付けない"],
          page: "https://hobcraft.github.io/tegakeshi/", store: "https://apps.apple.com/jp/app/id6839975214" }
  },
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f2/ce/8b/f2ce8b13-3721-77f4-6105-43195169d5b6/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/256x256bb.png",
    ja: { name: "ときかさね", desc: "同じ場所で撮った「あの頃」と「今」の写真を、ぴったり重ねて見比べる。",
          points: ["建物の角や窓を手がかりに、自動で重ねる", "写真から、1年以上あいだのある組を探す", "境目が動く約5秒の動画で書き出せる"],
          page: "https://hobcraft.github.io/tokikasane/", store: "https://apps.apple.com/jp/app/id6840516904" }
    // 英語版 Yearlap は、日本以外の App Store でまだ開けない（2026-12-08 確認）。配信されたら en を足す。
  },
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/27/fe/21/27fe21da-914c-dd44-1059-c7f3d2268631/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/256x256bb.png",
    ja: { name: "ぬりアラーム", desc: "シフトをカレンダーに塗るだけで、毎日の起きる時刻が決まる目覚まし。",
          points: ["祝日と振替休日は、自動で鳴らさない", "早番・遅番・夜勤などのシフトを作って塗るだけ", "この日だけ鳴らさない、この日だけ時刻を変える"],
          page: "https://hobcraft.github.io/nurialarm/", store: "https://apps.apple.com/jp/app/id6843836682" }
  },
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7a/c3/6a/7ac36a14-c90c-59b3-5436-60c8f3dcfaf4/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/256x256bb.png",
    ja: { name: "マチスコア", desc: "自分の町は全国何位？ 全国1,896市区町村の「お店の多さ」を、公的統計からスコアにする。",
          points: ["町の名前を検索すると、全国の順位がわかる", "料理店・喫茶店・スーパー・美容室・娯楽の5ジャンルで採点", "100点満点。データの出典は政府統計（e-Stat）"],
          page: "https://hobcraft.github.io/machiscore/", store: "https://apps.apple.com/jp/app/id6801521730" }
  },
  {
    platform: "Mac",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5d/aa/5e/5daa5e7b-6c17-ce80-4f7e-2f896d499f46/AppIcon-0-0-85-220-0-5-0-2x.png/256x256bb.png",
    ja: { name: "Kotohako", desc: "会議の録画、講義、ボイスメモ。動画・音声を、その Mac の中だけで文字起こし。",
          points: ["音声はインターネットに出ない", "30分の動画がおよそ12秒", "AI に渡す指示文を37種類同梱"],
          page: "https://hobcraft.github.io/kotohako/", store: "https://apps.apple.com/jp/app/id6808834566" },
    en: { name: "Kotohako Video Transcription", desc: "Meetings, lectures, voice memos. Transcribes video and audio entirely on your Mac.",
          points: ["The audio never leaves your Mac", "A 30-minute video in about 12 seconds", "37 ready-made AI instructions included"],
          page: "https://hobcraft.github.io/kotohako/en/", store: "https://apps.apple.com/us/app/id6808834566" }
  },
  {
    platform: "Mac",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/42/d5/ba/42d5ba17-bee1-688a-20d8-4953987acce5/AppIcon-0-0-85-220-0-5-0-2x.png/256x256bb.png",
    ja: { name: "SeiriBox", desc: "デスクトップとダウンロードフォルダを、オンにするだけで自動で片づける。",
          points: ["ファイルは消さない。捨てるものはゴミ箱へ", "動かす前に、何をどう動かすか一覧で見せる", "実行履歴からいつでも元に戻せる"],
          page: "https://hobcraft.github.io/seiribox/", store: "https://apps.apple.com/jp/app/id6812119609" },
    en: { name: "Tidyswitch", desc: "Tidies your Desktop and Downloads folder automatically. Just switch it on.",
          points: ["Never deletes — removed files go to the Trash", "Shows exactly what will move before it runs", "Every action can be undone"],
          page: "https://hobcraft.github.io/seiribox/en/", store: "https://apps.apple.com/us/app/id6812119609" }
  },
  {
    platform: "Mac",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/82/a2/af/82a2af42-dc02-c505-a110-be5b334e2a9b/AppIcon-0-0-85-220-0-5-0-2x.png/256x256bb.png",
    ja: { name: "Utsushi PDF", desc: "Word・Excel・PowerPoint・Pages・Keynote・Numbers を、ドラッグ＆ドロップで一括 PDF 化。",
          points: ["1ファイル＝1PDF。結合しない", "同名のファイルは上書きせず、番号を付けて保存", "変換は Mac の中で完結"],
          page: "https://hobcraft.github.io/utsushipdf/", store: "https://apps.apple.com/jp/app/id6814013888" },
    // 米国の App Store 上の名前は現状 Batchpress（2026-12-08 確認）。1.1 で名前が変わったら直す。
    en: { name: "Batchpress", desc: "Drag and drop Word, Excel, PowerPoint, Pages, Keynote and Numbers files into individual PDFs.",
          points: ["One file in, one PDF out — never merged", "Never overwrites a file with the same name", "Converted entirely on your Mac"],
          page: "https://hobcraft.github.io/utsushipdf/en/", store: "https://apps.apple.com/us/app/id6814013888" }
  }
];
