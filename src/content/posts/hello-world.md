---
title: ブログをはじめました
description: blog.mozumasu.com を Astro で作りました。
date: 2026-12-07
tags: [astro, blog]
emoji: 🌊
draft: true
---

blog.mozumasu.com を作りました。これまで記事は [Zenn](https://zenn.dev/mozumasu) に書いていました。

## 構成

- [Astro](https://astro.build/) で Markdown から静的な HTML を作る
- Cloudflare Workers の static assets で配信する
- 見た目は [mozumasu.com](https://mozumasu.com/) の `brand.css` と `water.js` を読んで揃える

```sh
pnpm dev    # http://localhost:4321/
pnpm build  # dist/ に出力する
```

> この記事は雛形の動作確認用です。公開前に書き直すか消してください。
