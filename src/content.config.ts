import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  // src/content/posts/<slug>.md(x) → /posts/<slug>/
  loader: glob({ base: "./src/content/posts", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    // 記事一覧で、タイトルの下に出る概要
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // ブログには出さない。mozumasu.com のトップページが読む /posts.json のアイコンにだけ使う
    emoji: z.string().default("📝"),
    // true のものは本番ビルドに出さない (astro dev では見える)
    draft: z.boolean().default(false),
  }),
});

// ほかのサイト (note など) に書いた記事。記事一覧にだけ並べ、リンクはそのサイトへ飛ぶ
const external = defineCollection({
  loader: file("./src/content/external.json"),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    url: z.url({ protocol: /^https?$/ }),
    // 記事一覧で、タイトルの横に出すサイトの名前
    site: z.string(),
  }),
});

export const collections = { posts, external };
