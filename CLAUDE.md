# blog.mozumasu.com

<https://blog.mozumasu.com/> のブログ (Astro の静的出力を Cloudflare Workers の static assets で配信)。
概要と運用は README.md を読む。ここには作業時に間違えやすい点だけ書く。

## 構成の要点

- フォント、ヘッダー、フッターは mozumasu.com (`mozumasu/mozumasu.com`) の `brand.css` とアイコンを URL で読む。
  このリポジトリにコピーしない。共通部分を直すときは mozumasu.com 側で直す
- 背景は mozumasu.com の `water.js` を使わず、ブログ専用の夜の水族館を `src/scripts/tank.ts` で描く。
  水面が動くと本文を読むときに気が散るため、光の筋とマリンスノーだけを遅く小さく動かしている
- ブログ固有のスタイルは `src/styles/blog.css` だけに置く
- 記事ページは `Base.astro` に `depth` を渡し、読み進めるほど背景を暗くする (`.shade` の `--dark`)
- コードブロックは Shiki の transformer (`astro.config.mjs`) で飾る。`title="a.ts"` でファイル名の帯、
  `{3-7}` と `// [!code highlight]` で行のハイライト、`// [!code ++]` と `// [!code --]` で差分になる。
  `wrap` を有効にするとハイライトの帯が右端まで届かなくなるので、横スクロールのままにする
- コピーボタンと、目次の「読んでいるところ」の表示は `src/scripts/post.ts`。目次の項目は `Toc.astro` が `render()` の `headings` から作る。
  目次は h2 だけを出し、読んでいる節とカーソルを乗せた節で h3 を開く。画面幅 1340px 以下では、本文の横に出す代わりに、
  記事の冒頭のたためる目次と、それが画面から消えたあとに右上に出る「目次」ボタンのパネルにする
- `/posts.json` は mozumasu.com のトップページが読む想定。形を変えるときは mozumasu.com 側も直す
- 記事ごとの OGP 画像は、ビルドのときに `src/pages/og/[...slug].png.ts` と `src/lib/og.ts` で作る。satori で文字をパスにした SVG を、sharp で `src/assets/og/background.png` に重ねる。
  フォントは `src/assets/og/` に置いた TTF を使う (satori は woff2 と可変フォントを読めない)。背景は `tank.ts` の `?t=12` の 1 コマを 1200x630 で書き出したもの。
  `tank.ts` の見た目を変えたら、1200x630 の画面で `?t=12` を開き、`#tank` を `toDataURL()` で書き出して差し替える
- satori は `width` と `height` に `padding` を足した大きさで並べるので、外枠には `boxSizing: "border-box"` を付ける

## ローカル確認

- Node.js と pnpm は `nix develop` で入る (pnpm は package.json の `packageManager` と同じ版)
- `astro dev` はエージェントの環境を検出すると、自動でバックグラウンドで動く。ghost で動かすときは、次のように `--ignore-lock` を付けてフォアグラウンドで動かす。
  `ghost run -- nix develop -c portless blog sh -c 'exec ./node_modules/.bin/astro dev --ignore-lock --port "$PORT" --host 127.0.0.1'`
  → <https://blog.localhost:1355/>
- `?t=<秒>` を付けると背景が固定フレームになる (`tank.ts` の機能)
- `astro check` は TypeScript 7 に未対応なので typescript は 6 に留めている

## 変更のたびに確認すること

- `pnpm build` と `pnpm check` がエラーなく終わる
- デスクトップ幅とスマホ幅 (390px) で一覧と記事ページを描画して崩れがないか見る
- `pnpm exec wrangler deploy --dry-run` で設定にエラーがないか確認する
