# blog.mozumasu.com

<https://blog.mozumasu.com/> のブログ。[Astro](https://astro.build/) で Markdown から静的な HTML を作り、Cloudflare Workers の static assets で配信する。

ヘッダーとフッターは [mozumasu.com](https://mozumasu.com/) と揃えていて、`brand.css` とアイコンは mozumasu.com から直接読む（talks.mozumasu.com と同じ形）。背景はブログ専用の夜の水族館で、`src/scripts/tank.ts` で描く。

## 開発

Node.js と pnpm は `flake.nix` の devShell で入る。

```sh
nix develop
pnpm install
pnpm dev      # http://localhost:4321/ (draft の記事も見える)
pnpm build    # dist/ に出力 (draft は出さない)
pnpm check    # 型チェック
pnpm preview  # dist/ を wrangler dev で配信 (_headers と 404 を本番と同じ挙動で確かめる)
```

## 記事を書く

`src/content/posts/<slug>.md` を作ると `/posts/<slug>/` になる。front matter のスキーマは `src/content.config.ts`。

```md
---
title: 記事のタイトル
description: 記事一覧と OGP に出る概要
date: 2026-12-07
updated: 2026-12-08   # 任意
tags: [neovim, cli]   # 任意。/tags/<tag>/ ができる
emoji: 🌊             # 任意。ブログには出さず、/posts.json にだけ入る
draft: true           # 任意。true なら本番に出さない
---
```

コードブロックには、次の書き方でファイル名、行のハイライト、差分を付けられる。

````md
```hcl title="eks.tf" {3-7}
...
```

```yaml
controller: ingress.k8s.aws/alb # [!code --]
controller: eks.amazonaws.com/alb # [!code ++]
```
````

X のポストは、次の形で本文に書くと、カードの形で表示される（X のスクリプトは、この要素がある記事でだけ読み込む）。

```html
<blockquote class="twitter-tweet" data-theme="dark" data-dnt="true">
<p>ポストの本文</p>
<a href="https://twitter.com/<アカウント>/status/<ID>">@<アカウント> の投稿</a>
</blockquote>
```

参照や画像の出典は、本文の文に括弧で入れず、次の段落に `<small>` で書く。`<small>` だけの段落は、直前の文の下に小さく薄く表示される。

```markdown
<small>参照: [リンクの名前](https://example.com/)</small>
```

目立たせたい一言は、GitHub と同じ書き方の callout にする。種類は `NOTE`、`TIP`、`IMPORTANT`、`WARNING`、`CAUTION` で、種類ごとに色が変わる。箱の上の名前は英語の小文字で出す（`NOTE` だけは memo）。見出しの要らないお知らせの一文などには、独自の種類の `INFO` を使う。`astro.config.mjs` の `callout` が、枠の付いた箱にする。

```markdown
> [!NOTE]
> Chrome を Arc に寄せるのは無理そう。
```

## 出力するもの

| パス | 内容 |
| --- | --- |
| `/` | 記事一覧 |
| `/posts/<slug>/` | 記事 |
| `/og/<slug>.png` | 記事ごとの OGP 画像 (1200x630)。`src/lib/og.ts` が、水槽の背景にタイトルと日付とタグを重ねて作る |
| `/tags/<tag>/` | タグごとの一覧 |
| `/rss.xml` | RSS |
| `/sitemap-index.xml` | サイトマップ |
| `/posts.json` | mozumasu.com のトップページ (Recent) 用の記事一覧。`activities.json` と同じ形。CORS は `public/_headers` で mozumasu.com だけ許可 |

## デプロイ

main への push で GitHub Actions が `pnpm build` と `wrangler deploy` を実行する。リポジトリの secrets に `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` が要る（mozumasu.com と同じもの）。
