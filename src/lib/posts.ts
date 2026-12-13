import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

/** 公開する記事を新しい順に返す。draft は dev でだけ含める */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("posts", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;

/** 記事一覧の 1 行。このブログの記事と、ほかのサイトに書いた記事を同じ形で並べる */
export interface ListItem {
  title: string;
  description?: string;
  date: Date;
  tags: string[];
  href: string;
  draft: boolean;
  /** ほかのサイトの記事なら、そのサイトの名前 */
  site?: string;
}

export const postItem = (post: Post): ListItem => ({
  title: post.data.title,
  description: post.data.description,
  date: post.data.date,
  tags: post.data.tags,
  href: postUrl(post),
  draft: post.data.draft,
});

/** このブログの記事とほかのサイトの記事を、新しい順に返す */
export async function getListItems(): Promise<ListItem[]> {
  const external = (await getCollection("external")).map(({ data }) => ({
    title: data.title,
    description: data.description,
    date: data.date,
    tags: [],
    href: data.url,
    draft: false,
    site: data.site,
  }));
  return [...(await getPosts()).map(postItem), ...external].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}
export const tagUrl = (tag: string) => `/tags/${encodeURIComponent(tag)}/`;

/** 2026.12.07 の形 (mozumasu.com / talks のカードと揃える) */
export const formatDate = (d: Date) =>
  d.toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).replaceAll("/", ".");

/** <time datetime> 用の 2026-12-07 */
export const isoDate = (d: Date) => formatDate(d).replaceAll(".", "-");

/** 読むのにかかる分数の目安。空白を除いた本文 (Markdown のまま) を 1 分 500 字で数える */
export const readingMinutes = (post: Post) => Math.max(1, Math.round((post.body ?? "").replace(/\s/g, "").length / 500));
