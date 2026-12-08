// mozumasu.com のトップページ (Recent) が読む記事一覧。activities.json と同じ形で返す。
// CORS は public/_headers で mozumasu.com にだけ許可している。
import type { APIContext } from "astro";
import { getPosts, isoDate, postUrl } from "../lib/posts";

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const items = posts.map((post) => ({
    type: "article",
    date: isoDate(post.data.date),
    title: post.data.title,
    url: new URL(postUrl(post), context.site).href,
    thumb: new URL(`/og/${post.id}.png`, context.site).href,
    emoji: post.data.emoji,
    tags: post.data.tags,
  }));
  return new Response(JSON.stringify(items, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
