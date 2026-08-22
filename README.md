# hobcraft.github.io

hobcraft のトップページ。`https://hobcraft.github.io/` で公開される。

アプリごとの紹介・プライバシーポリシー・サポートは、各アプリのリポジトリ側の
`docs/` にある（例: `machiscore` → `hobcraft.github.io/machiscore/`）。
このリポジトリはルートのトップページだけを持つ。

`app-ads.txt` も置いてあるが、AdMob で必須のものではない。
置くならドメインのルートである必要がある（サブディレクトリはクロールされない）ため、
ここに置いてあるというだけ。

`.nojekyll` は、Jekyll 処理を挟まずに全ファイルをそのまま配信させるために置いている。

## 公開の手順

GitHub 側に `hobcraft/hobcraft.github.io`（public）が必要。
ユーザーサイトなので `main` ブランチのルートが自動で Pages になる。

```
git remote add origin git@github.com:hobcraft/hobcraft.github.io.git
git push -u origin main
```

公開されるまで数分かかる。404 が続く場合は
Settings → Pages の Source が `main` / `/ (root)` かを確認する。
