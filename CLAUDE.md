# blog.mozumasu.com

<https://blog.mozumasu.com/> のブログ (Astro の静的出力を Cloudflare Workers の static assets で配信)。
概要と運用は README.md を読む。ここには作業時に間違えやすい点だけ書く。

## 構成の要点

- 共通のスタイルと背景は mozumasu.com (`mozumasu/mozumasu.com`) の `brand.css` / `water.js` / アイコンを URL で読む。
  このリポジトリにコピーしない。共通部分を直すときは mozumasu.com 側で直す
- ブログ固有のスタイルは `src/styles/blog.css` だけに置く
- 記事ページは「潜る」構成にしている。タイトルまでは水面の上に置き、本文の手前で深い青 (`--abyss`) に溶かして、
  本文は動くもののない無地の上で読ませる。背景が動くと読むときに気が散るため。`Base.astro` の `dive` と `blog.css` の `html.dive` / `.abyss` で作る
- 本文側に `filter` / `backdrop-filter` / `mask` を足さない。water.js の上で四角い影が出る
- 記事ページの右の水深計 (brand.css の `.depth`) は、本文をどこまで読んだかを 0〜30 m で示す
- `.glass` 要素を JS で後から足したら `document.dispatchEvent(new Event("glasschange"))` で water.js に知らせる
- `/posts.json` は mozumasu.com のトップページが読む想定。形を変えるときは mozumasu.com 側も直す

## ローカル確認

- Node.js と pnpm は `nix develop` で入る (pnpm は package.json の `packageManager` と同じ版)
- `astro dev` はエージェントの環境を検出すると、自動でバックグラウンドで動く。ghost で動かすときは、次のように `--ignore-lock` を付けてフォアグラウンドで動かす。
  `ghost run -- nix develop -c portless blog sh -c 'exec ./node_modules/.bin/astro dev --ignore-lock --port "$PORT" --host 127.0.0.1'`
  → <https://blog.localhost:1355/>
- `?t=<秒>` を付けると水面が固定フレームになる (water.js の機能)
- `astro check` は TypeScript 7 に未対応なので typescript は 6 に留めている

## 変更のたびに確認すること

- `pnpm build` と `pnpm check` がエラーなく終わる
- デスクトップ幅とスマホ幅 (390px) で一覧と記事ページを描画して崩れがないか見る
- `pnpm exec wrangler deploy --dry-run` で設定にエラーがないか確認する
