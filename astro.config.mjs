// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";
import { transformerMetaHighlight, transformerNotationDiff, transformerNotationHighlight } from "@shikijs/transformers";

/**
 * ```hcl title="eks.tf" のように title があれば、コードブロックの上にファイル名の帯を付ける。
 * 出力は <div class="code"><div class="code-head"><span>eks.tf</span></div><pre>…</pre></div>
 * @returns {ReturnType<typeof transformerMetaHighlight>} (shiki の ShikiTransformer。shiki は直接の依存ではないので、この形で型を取る)
 */
const transformerTitle = () => ({
  name: "blog:title",
  root(root) {
    const title = this.options.meta?.__raw?.match(/title="([^"]+)"/)?.[1];
    if (!title) return;
    const pre = root.children.find((n) => n.type === "element" && n.tagName === "pre");
    if (!pre) return;
    root.children = [{
      type: "element", tagName: "div", properties: { className: ["code"] },
      children: [
        { type: "element", tagName: "div", properties: { className: ["code-head"] },
          children: [{ type: "element", tagName: "span", properties: {}, children: [{ type: "text", value: title }] }] },
        /** @type {any} */ (pre),
      ],
    }];
  },
});

/**
 * GitHub と同じ書き方の callout。> [!NOTE] で始まる引用を <div class="callout callout-note"> にし、先頭に種類の名前を付ける。
 * Astro 7 の Markdown は Sätteri で処理するので、rehype ではなく Sätteri の hast プラグインで書く
 */
// INFO は GitHub にない独自の種類で、見出しを出さない (お知らせの一文など)
const calloutLabels = { NOTE: "memo", TIP: "tip", IMPORTANT: "important", WARNING: "warning", CAUTION: "caution", INFO: "" };
const callout = {
  name: "blog:callout",
  element: {
    filter: ["blockquote"],
    /** @param {any} node @param {any} ctx */
    visit(node, ctx) {
      const kids = node.children.filter((/** @type {any} */ n) => !(n.type === "text" && !n.value.trim()));
      const p = kids[0];
      if (p?.type !== "element" || p.tagName !== "p") return;
      const first = p.children[0];
      const m = first?.type === "text" ? first.value.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION|INFO)\]\s*/) : null;
      if (!m) return;
      const kind = /** @type {keyof typeof calloutLabels} */ (m[1]);
      // 1 段落目から [!NOTE] とそのあとの改行を除く。何も残らなければ段落ごと除く
      const rest = [...p.children];
      const text = first.value.slice(m[0].length);
      if (text) rest[0] = { type: "text", value: text };
      else rest.shift();
      if (rest[0]?.type === "element" && rest[0].tagName === "br") rest.shift();
      const body = rest.length ? [{ type: "element", tagName: "p", properties: {}, children: rest }, ...kids.slice(1)] : kids.slice(1);
      ctx.replaceNode(node, {
        type: "element", tagName: "div", properties: { className: ["callout", `callout-${kind.toLowerCase()}`] },
        children: calloutLabels[kind]
          ? [{ type: "element", tagName: "p", properties: { className: ["callout-title"] }, children: [{ type: "text", value: calloutLabels[kind] }] }, ...body]
          : body,
      });
    },
  },
};

export default defineConfig({
  site: "https://blog.mozumasu.com",
  trailingSlash: "always",
  integrations: [sitemap()],
  markdown: {
    processor: satteri({ hastPlugins: [callout] }), // > [!NOTE]
    shikiConfig: {
      theme: "github-dark-dimmed",
      // 折り返さずに横スクロールにする (行のハイライトの帯を右端まで伸ばすため)
      wrap: false,
      transformers: [
        transformerMetaHighlight(), // ```ts {3-7}
        transformerNotationHighlight(), // // [!code highlight]
        transformerNotationDiff(), // // [!code ++] / [!code --]
        transformerTitle(), // ```ts title="a.ts"
      ],
    },
  },
});
