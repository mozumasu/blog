import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  // src/content/posts/<slug>.md(x) → /posts/<slug>/
  loader: glob({ base: "./src/content/posts", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // カードのサムネイル。無ければ emoji のタイルになる
    emoji: z.string().default("📝"),
    // true のものは本番ビルドに出さない (astro dev では見える)
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
