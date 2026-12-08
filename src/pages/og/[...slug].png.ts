// 記事ごとの OGP 画像。/og/<記事の id>.png にビルドする (src/lib/og.ts)
import type { APIContext } from "astro";
import { formatDate, getPosts, type Post } from "../../lib/posts";
import { renderOgImage } from "../../lib/og";

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export async function GET({ props }: APIContext) {
  const { title, date, tags } = (props as { post: Post }).post.data;
  const png = await renderOgImage({ title, date: formatDate(date), tags });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
