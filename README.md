# hobcraft.github.io

hobcraft のトップページ。`https://hobcraft.github.io/` で公開される。

このリポジトリの主目的は **`app-ads.txt` をドメインのルートに置くこと**。
AdMob はアプリのデベロッパWebサイトの「ドメインのルート」しかクロールしないため、
`hobcraft.github.io/machiscore/` のようなサブディレクトリに置いても認識されない。
`.nojekyll` は、Jekyll 処理を挟まずに全ファイルをそのまま配信させるために置いている。

アプリごとの紹介ページは各アプリのリポジトリ側（例: `machiscore` の `docs/`）にある。

## 公開の手順

GitHub 側に `hobcraft/hobcraft.github.io`（public）が必要。
ユーザーサイトなので `main` ブランチのルートが自動で Pages になる。

```
git remote add origin git@github.com:hobcraft/hobcraft.github.io.git
git push -u origin main
```

## 公開後に必ず確認すること

```
curl -sI https://hobcraft.github.io/app-ads.txt | head -1
```

200 が返らないと AdMob の検証は通らない。404 のままなら
Settings → Pages の Source が `main` / `/ (root)` かを確認する。
