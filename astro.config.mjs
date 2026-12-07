// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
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

export default defineConfig({
  site: "https://blog.mozumasu.com",
  trailingSlash: "always",
  integrations: [sitemap()],
  markdown: {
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
