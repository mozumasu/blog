// 記事ページの動き: コードブロックのコピーと、目次の「読んでいるところ」の表示

// コードブロックのコピーボタン。差分の +/- は ::before なのでコピーに入らない。消した行 (.diff.remove) は除く
for (const pre of document.querySelectorAll<HTMLElement>(".prose pre")) {
  const host = pre.closest<HTMLElement>(".code") ?? pre;
  const btn = Object.assign(document.createElement("button"), { type: "button", className: "copy", textContent: "copy" });
  btn.setAttribute("aria-label", "コードをコピー");
  btn.addEventListener("click", async () => {
    const code = pre.querySelector("code");
    if (!code) return;
    const lines = [...code.querySelectorAll(".line")];
    const text = lines.length
      ? lines.filter((l) => !l.classList.contains("remove")).map((l) => l.textContent).join("\n")
      : (code.textContent ?? "");
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "copied";
    } catch {
      btn.textContent = "failed";
    }
    btn.classList.add("done");
    setTimeout(() => { btn.textContent = "copy"; btn.classList.remove("done"); }, 1600);
  });
  host.appendChild(btn);
}

// 目次 (Toc.astro が出す)。画面の上から 30% の線を越えた最後の見出しを「読んでいるところ」にし、
// その項目に .active、属する h2 の項目に .open を付ける。縦線は --read の割合まで光らせる
const toc = document.querySelector<HTMLElement>(".toc");
const prose = document.querySelector<HTMLElement>(".prose");
if (toc && prose) {
  const root = toc.querySelector<HTMLElement>(":scope > ol")!;
  const toggle = document.querySelector<HTMLButtonElement>(".toc-toggle");
  const inline = document.querySelector<HTMLElement>(".toc-inline");
  const items = [...toc.querySelectorAll<HTMLAnchorElement>("a[href^='#']")]
    .map((a) => ({ a, h: document.getElementById(decodeURIComponent(a.hash.slice(1))), top: a.closest<HTMLElement>(".toc > ol > li") }))
    .filter((x): x is { a: HTMLAnchorElement; h: HTMLElement; top: HTMLElement } => !!x.h && !!x.top);

  let current: (typeof items)[number] | null | undefined;
  let queued = false;
  const update = () => {
    queued = false;
    const line = innerHeight * 0.3;
    let active: (typeof items)[number] | null = null;
    for (const it of items) {
      if (it.h.getBoundingClientRect().top <= line) active = it;
      else break;
    }
    const r = prose.getBoundingClientRect();
    toc.classList.toggle("shown", r.top < innerHeight * 0.8);
    // ボタンは、冒頭の目次が画面の上に消えてから出す (ページの先頭ではヘッダーと重なるため)
    if (toggle) toggle.classList.toggle("shown", (inline?.getBoundingClientRect().bottom ?? r.top) < 0);
    root.style.setProperty("--read", `${(Math.min(1, Math.max(0, (line - r.top) / r.height)) * 100).toFixed(1)}%`);
    if (active === current) return;
    current = active;
    for (const it of items) {
      it.a.classList.toggle("active", it === active);
      it.top.classList.toggle("open", it.top === active?.top);
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  update();
  // 幅が 1340px をまたぐと、PC の目次とパネルで見た目が入れ替わる。そのときにアニメーションで一瞬開いて見えないよう、1 フレームだけ止める
  matchMedia("(max-width: 1340px)").addEventListener("change", () => {
    toc.classList.add("no-anim");
    requestAnimationFrame(() => requestAnimationFrame(() => toc.classList.remove("no-anim")));
  });
}

// 狭い画面: 「目次」ボタンでパネルを開く。項目を押したとき、パネルの外を押したとき、Esc で閉じる
const toggle = document.querySelector<HTMLButtonElement>(".toc-toggle");
if (toc && toggle) {
  const setOpen = (open: boolean) => {
    toc.classList.toggle("panel-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(!toc.classList.contains("panel-open")));
  toc.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) setOpen(false); });
  document.addEventListener("click", (e) => {
    if (!toc.contains(e.target as Node) && !toggle.contains(e.target as Node)) setOpen(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toc.classList.contains("panel-open")) { setOpen(false); toggle.focus(); }
  });
}

// X の埋め込み: 本文に <blockquote class="twitter-tweet"> があるときだけ、X のスクリプトを読み込んでカードにする。
// 読み込めなくても、引用とリンクとして読める。カードの上下の余白を付けるため、先に .embed で包む (blog.css)
const tweets = document.querySelectorAll<HTMLElement>(".prose blockquote.twitter-tweet");
for (const quote of tweets) {
  const wrap = Object.assign(document.createElement("div"), { className: "embed" });
  quote.replaceWith(wrap);
  wrap.appendChild(quote);
}
if (tweets.length > 0) {
  const script = Object.assign(document.createElement("script"), { src: "https://platform.twitter.com/widgets.js", async: true, charset: "utf-8" });
  document.body.appendChild(script);
}
