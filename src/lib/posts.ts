import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

/** 公開する記事を新しい順に返す。draft は dev でだけ含める */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("posts", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;
export const tagUrl = (tag: string) => `/tags/${encodeURIComponent(tag)}/`;

/** 2026.12.07 の形 (mozumasu.com / talks のカードと揃える) */
export const formatDate = (d: Date) =>
  d.toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).replaceAll("/", ".");

/** <time datetime> 用の 2026-12-07 */
export const isoDate = (d: Date) => formatDate(d).replaceAll(".", "-");

/** 読むのにかかる分数の目安。空白を除いた本文 (Markdown のまま) を 1 分 500 字で数える */
export const readingMinutes = (post: Post) => Math.max(1, Math.round((post.body ?? "").replace(/\s/g, "").length / 500));
