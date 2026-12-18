// アプリ一覧のデータ（ここだけ編集すれば日本語・英語の両ページに反映される）。
// アプリを足すときは、配列に1件足す。
//   en を書かないアプリは英語ページに出ない（UI が日本語のみ／海外で未配信のもの）。
//   ja / en それぞれ name・desc（一言）・points（一覧のカード用。3個）・page（紹介ページ）・store（App Store）。
//   video（省ける）は YouTube ショートの番号。紹介ページに出る。表紙の画像を videos/<番号>.jpg（縦 540×960）に置く。
//   詳しい「できること」（5個ほど）は、各アプリの紹介ページ側に書く。
//   icon は App Store の画像（…/256x256bb.png）。
//   store の末尾 ?pt=…&ct=site は計測用の印（キャンペーンリンク）。pt は提供元トークン、ct=site は「このサイトのリンク」。
//   アプリを足すときも同じ形で付ける（mt=8。Mac アプリも App Store Connect が作るリンクは mt=8）。見方は claude-config の app-dev/recipes/asc-campaign-links.md。
window.HOBCRAFT_APPS = [
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ba/10/c1/ba10c1cb-96fa-8e4a-6c84-7d9497a1297c/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/256x256bb.png",
    ja: { name: "KomaPick", desc: "写真のつもりが、動画だった。\nその動画から、ベストな1枚を。",
          points: ["処理はすべて iPhone の中", "写真アプリの共有からも使える", "前後1秒をコマ送りで選び直せる"],
          page: "https://hobcraft.github.io/komapick/", store: "https://apps.apple.com/jp/app/id6838744439?pt=129307450&ct=site&mt=8", video: "gr4baKjvUvk" },
    en: { name: "Stillbird", desc: "Meant to take a photo, ended up with a video? Stillbird lines up suggested stills so you can save the ones you like.",
          points: ["Everything runs on your iPhone — videos never leave it", "Works from the Share button in Photos", "Step one second back or forward to fine-tune"],
          page: "https://hobcraft.github.io/komapick/en/", store: "https://apps.apple.com/us/app/id6838744439?pt=129307450&ct=site&mt=8", video: "uHsVwLusIxY" }
  },
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/58/66/8d/58668dc7-ede4-6a23-86f2-017dd63fdc7b/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/256x256bb.png",
    ja: { name: "テガケシ", desc: "SNS に載せる前に、写真を点検。\n身バレの手がかりを、ぼかす。",
          points: ["住所・名札・ナンバー・顔を検出", "候補を1つずつ確かめて選べる", "保存時に位置情報を付けない"],
          page: "https://hobcraft.github.io/tegakeshi/", store: "https://apps.apple.com/jp/app/id6839975214?pt=129307450&ct=site&mt=8", video: "Z68DhOzhbn8" }
  },
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f2/ce/8b/f2ce8b13-3721-77f4-6105-43195169d5b6/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/256x256bb.png",
    ja: { name: "ときかさね", desc: "同じ場所の「あの頃」と「今」。\nぴったり重ねて見比べる。",
          points: ["建物の角や窓で、自動で重ねる", "1年以上あいた組を写真から探す", "境目が動く約5秒の動画に書き出し"],
          page: "https://hobcraft.github.io/tokikasane/", store: "https://apps.apple.com/jp/app/id6840516904?pt=129307450&ct=site&mt=8", video: "z9DPUL0_SkE" },
    en: { name: "Yearlap", desc: "Lines up an old photo and a new one of the same place. Drag the divider and the years slide past.",
          points: ["Lines them up on its own, using corners and windows", "Finds photo pairs a year or more apart in your library", "Save a still, or a short video of the divider sweeping across"],
          page: "https://hobcraft.github.io/tokikasane/en/", store: "https://apps.apple.com/us/app/id6840516904?pt=129307450&ct=site&mt=8", video: "Me3b4bSUqcg" }
  },
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/27/fe/21/27fe21da-914c-dd44-1059-c7f3d2268631/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/256x256bb.png",
    ja: { name: "ぬりアラーム", desc: "シフトをカレンダーに塗るだけ。\n起きる時刻が、毎日決まる。",
          points: ["祝日・振替休日は鳴らさない", "早番・遅番・夜勤を塗るだけ", "1日だけ止める・時刻を変える"],
          page: "https://hobcraft.github.io/nurialarm/", store: "https://apps.apple.com/jp/app/id6843836682?pt=129307450&ct=site&mt=8", video: "H3Yjrs0wPdg" },
    en: { name: "Paint Alarm", desc: "Paint your shifts onto the calendar, and each day's wake-up time is set. Public holidays are skipped automatically.",
          points: ["Paint early, late and night shifts onto the calendar", "Public holidays are skipped automatically", "Skip one day, or change just that day's time"],
          page: "https://hobcraft.github.io/nurialarm/en/", store: "https://apps.apple.com/us/app/id6843836682?pt=129307450&ct=site&mt=8", video: "HTc-aWiiCTI" }
  },
  {
    platform: "iPhone",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/7a/c3/6a/7ac36a14-c90c-59b3-5436-60c8f3dcfaf4/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/256x256bb.png",
    ja: { name: "マチスコア", desc: "自分の町は、全国で何位？\nお店の多さを公的統計で採点。",
          points: ["1,896市区町村の順位がわかる", "料理・喫茶・スーパーなど5分野", "100点満点。出典は e-Stat"],
          page: "https://hobcraft.github.io/machiscore/", store: "https://apps.apple.com/jp/app/id6801521730?pt=129307450&ct=site&mt=8", video: "weemI2PFSPI" }
  },
  {
    platform: "Mac",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/5d/aa/5e/5daa5e7b-6c17-ce80-4f7e-2f896d499f46/AppIcon-0-0-85-220-0-5-0-2x.png/256x256bb.png",
    ja: { name: "Kotohako", desc: "会議・講義・ボイスメモを、\nMac の中だけで文字起こし。",
          points: ["音声はインターネットに出ない", "30分の動画がおよそ12秒", "AI に渡す指示文を37種類同梱"],
          page: "https://hobcraft.github.io/kotohako/", store: "https://apps.apple.com/jp/app/id6808834566?pt=129307450&ct=site&mt=8", video: "pxbGbs6t1e8" },
    en: { name: "Clipscript", desc: "Meetings, lectures, voice memos. Transcribes video and audio entirely on your Mac.",
          points: ["The audio never leaves your Mac", "A 30-minute video in about 12 seconds", "37 ready-made AI instructions included"],
          page: "https://hobcraft.github.io/kotohako/en/", store: "https://apps.apple.com/us/app/id6808834566?pt=129307450&ct=site&mt=8", video: "0juFf5wruDk" }
  },
  {
    platform: "Mac",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/42/d5/ba/42d5ba17-bee1-688a-20d8-4953987acce5/AppIcon-0-0-85-220-0-5-0-2x.png/256x256bb.png",
    ja: { name: "SeiriBox", desc: "デスクトップとダウンロードを、\nオンにするだけで自動で片づけ。",
          points: ["ファイルは消さず、ゴミ箱へ", "動かす前に一覧で確認できる", "履歴からいつでも元に戻せる"],
          page: "https://hobcraft.github.io/seiribox/", store: "https://apps.apple.com/jp/app/id6812119609?pt=129307450&ct=site&mt=8", video: "tR-d9A-QWio" },
    en: { name: "Tidyswitch", desc: "Tidies your Desktop and Downloads folder automatically. Just switch it on.",
          points: ["Never deletes — removed files go to the Trash", "Shows exactly what will move before it runs", "Every action can be undone"],
          page: "https://hobcraft.github.io/seiribox/en/", store: "https://apps.apple.com/us/app/id6812119609?pt=129307450&ct=site&mt=8", video: "a_2bg9be-eQ" }
  },
  {
    platform: "Mac",
    icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/82/a2/af/82a2af42-dc02-c505-a110-be5b334e2a9b/AppIcon-0-0-85-220-0-5-0-2x.png/256x256bb.png",
    ja: { name: "Utsushi PDF", desc: "Office も iWork も、\nドラッグするだけで一括 PDF に。",
          points: ["1ファイル＝1PDF。結合しない", "同名は上書きせず番号を付ける", "変換は Mac の中で完結"],
          page: "https://hobcraft.github.io/utsushipdf/", store: "https://apps.apple.com/jp/app/id6814013888?pt=129307450&ct=site&mt=8", video: "RhBzP4iaiOo" },
    // 米国の App Store 上の名前は現状 Batchpress（2026-12-08 確認）。1.1 で名前が変わったら直す。
    en: { name: "Batchpress", desc: "Drag and drop Word, Excel, PowerPoint, Pages, Keynote and Numbers files into individual PDFs.",
          points: ["One file in, one PDF out — never merged", "Never overwrites a file with the same name", "Converted entirely on your Mac"],
          page: "https://hobcraft.github.io/utsushipdf/en/", store: "https://apps.apple.com/us/app/id6814013888?pt=129307450&ct=site&mt=8", video: "ao7juhtwXmQ" }
  }
];
