// 記事ごとの OGP 画像 (1200x630)。水槽の背景 (src/assets/og/background.png) に、記事のタイトルと日付を重ねる。
// satori で文字をパスにした SVG を作り、sharp で背景に合成する (ビルドする環境のフォントに左右されない)。
// 背景は tank.ts の ?t=12 の 1 コマを 1200x630 で書き出したもの。作り直し方は CLAUDE.md にある。
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import sharp from "sharp";

const W = 1200;
const H = 630;
const dir = join(process.cwd(), "src/assets/og");

let assets: Promise<{ fonts: Parameters<typeof satori>[1]["fonts"]; icon: string; background: Buffer }> | undefined;
const load = () =>
  (assets ??= (async () => {
    const [jp, mono, icon, background] = await Promise.all(
      ["ZenKakuGothicNew-Medium.ttf", "MartianMono-Regular.ttf", "icon.png", "background.png"].map((f) => readFile(join(dir, f))),
    );
    return {
      fonts: [
        { name: "Zen Kaku Gothic New", data: jp, weight: 500, style: "normal" },
        { name: "Martian Mono", data: mono, weight: 400, style: "normal" },
      ],
      icon: `data:image/png;base64,${icon.toString("base64")}`,
      background,
    };
  })());

// satori は React の要素の形 ({ type, props }) を受け取る。JSX を使わずに書くための小さな関数
type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

/** タイトルの長さで文字の大きさを変える (3 行に収める) */
const titleSize = (title: string) => (title.length <= 18 ? 64 : title.length <= 30 ? 56 : 46);

export async function renderOgImage({ title, date, tags }: { title: string; date: string; tags: string[] }) {
  const { fonts, icon, background } = await load();
  const mono = { fontFamily: "Martian Mono", letterSpacing: "0.12em" };
  const tree = h(
    "div",
    { width: W, height: H, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 80px" },
    h("div", { display: "flex", ...mono, fontSize: 20, letterSpacing: "0.32em", color: "#7fe3f5" }, "BLOG.MOZUMASU.COM"),
    h(
      "div",
      {
        display: "flex", fontFamily: "Zen Kaku Gothic New", fontSize: titleSize(title), lineHeight: 1.5, color: "#ffffff",
        textShadow: "0 0 30px rgba(127,227,245,0.35)", lineClamp: 3,
      },
      title,
    ),
    h(
      "div",
      { display: "flex", alignItems: "center", justifyContent: "space-between", ...mono, fontSize: 20, color: "rgba(214,240,247,0.75)" },
      h("div", { display: "flex", gap: 24 }, ...[date, ...tags.map((t) => `#${t}`)].map((text) => h("div", {}, text))),
      h(
        "div",
        { display: "flex", alignItems: "center", gap: 14, color: "#e6f7fb" },
        { type: "img", props: { src: icon, width: 40, height: 40, style: { borderRadius: 10 } } },
        "mozumasu",
      ),
    ),
  );
  const svg = await satori(tree as Parameters<typeof satori>[0], { width: W, height: H, fonts });
  return sharp(background).composite([{ input: Buffer.from(svg) }]).png().toBuffer();
}
