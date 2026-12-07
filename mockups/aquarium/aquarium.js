// 水族館の背景: 暗い水槽を下から見上げる。上から差す光の筋と、漂うマリンスノーを描く。
// 画面に固定したキャンバスに描く (要素と位置を合わせる物がないので、ページ座標にする必要がない)。
// 動きは読む邪魔にならない程度に遅く小さく。prefers-reduced-motion と ?t=<秒> では 1 フレームだけ描く。
// body[data-depth] があれば、スクロールした割合で全体を暗くする (記事ページで「潜っていく」)。
(() => {
  const canvas = document.getElementById("tank");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const params = new URLSearchParams(location.search);
  const fixed = params.get("t");
  const still = fixed !== null || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = matchMedia("(max-width: 640px)").matches;
  const dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);
  let W = 0, H = 0;

  // 疑似乱数 (毎回同じ配置にしてスクリーンショットを安定させる)
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const RAYS = Array.from({ length: mobile ? 5 : 8 }, () => ({
    x: rnd(), w: 0.04 + rnd() * 0.10, a: 0.05 + rnd() * 0.07, sp: 0.04 + rnd() * 0.06, ph: rnd() * 6.28, tilt: -0.12 + rnd() * 0.08,
  }));
  const SNOW = Array.from({ length: mobile ? 70 : 150 }, () => ({
    x: rnd(), y: rnd(), z: rnd(), ph: rnd() * 6.28,
  }));

  const resize = () => {
    W = innerWidth; H = innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const draw = (t) => {
    // 水の色: 水面に近い上ほど青く明るく、下は黒に近い紺
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#0e4a63"); g.addColorStop(0.35, "#082a40"); g.addColorStop(1, "#020a14");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // 水面のゆらめき (上端の明るい帯)
    const s = ctx.createRadialGradient(W * 0.5, -H * 0.25, 0, W * 0.5, -H * 0.25, H * 0.9);
    s.addColorStop(0, "rgba(140,230,255,0.28)"); s.addColorStop(1, "rgba(140,230,255,0)");
    ctx.fillStyle = s; ctx.fillRect(0, 0, W, H);

    // 光の筋: 上から斜めに差し、ゆっくり揺れて明滅する
    ctx.globalCompositeOperation = "lighter";
    for (const r of RAYS) {
      const sway = Math.sin(t * r.sp + r.ph) * 0.03;
      const x0 = (r.x + sway) * W, top = r.w * W * 0.5, bottom = r.w * W * 1.6;
      const x1 = x0 + r.tilt * H * -1;
      const a = r.a * (0.6 + 0.4 * Math.sin(t * r.sp * 1.7 + r.ph * 2));
      const lg = ctx.createLinearGradient(0, 0, 0, H * 0.95);
      lg.addColorStop(0, `rgba(150,235,255,${a})`); lg.addColorStop(1, "rgba(150,235,255,0)");
      ctx.fillStyle = lg;
      // 幅を変えて薄く 4 回重ね、縁をぼかす (canvas の filter: blur より軽い)
      for (let k = 0; k < 4; k++) {
        const f = 0.45 + k * 0.35;
        ctx.globalAlpha = 0.32;
        ctx.beginPath();
        ctx.moveTo(x0 - top * f, 0); ctx.lineTo(x0 + top * f, 0);
        ctx.lineTo(x1 + bottom * f, H * 0.95); ctx.lineTo(x1 - bottom * f, H * 0.95);
        ctx.closePath(); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // マリンスノー: 奥 (z 小) ほど小さく暗く遅い
    for (const p of SNOW) {
      const y = ((p.y + t * (0.004 + p.z * 0.010)) % 1) * (H + 20) - 10;
      const x = (p.x + Math.sin(t * 0.3 + p.ph) * 0.006 * (1 + p.z)) * W;
      const rad = 0.5 + p.z * 1.6;
      const a = (0.15 + p.z * 0.5) * (0.7 + 0.3 * Math.sin(t * 1.3 + p.ph)) * (1 - 0.5 * (y / H));
      ctx.fillStyle = `rgba(200,245,255,${a})`;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.283); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  };

  // 記事ページ: 読み進めるほど暗くする
  const depthEl = document.body.dataset.depth !== undefined;
  const shade = () => {
    if (!depthEl) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    document.documentElement.style.setProperty("--dark", (0.25 + p * 0.45).toFixed(3));
  };

  resize(); shade();
  addEventListener("resize", () => { resize(); if (still) draw(+fixed || 2.5); });
  addEventListener("scroll", shade, { passive: true });
  if (still) { draw(fixed !== null ? +fixed : 2.5); return; }

  let raf = 0, last = 0;
  const t0 = performance.now();
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 33) return; // 30fps で十分
    last = now;
    draw((now - t0) / 1000);
  };
  const start = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  start();
})();

// コードブロックのコピーボタン。差分の行の +/- は ::before なのでコピーに入らない。消した行 (.del) は除く
(() => {
  for (const pre of document.querySelectorAll(".prose pre")) {
    const host = pre.closest(".code") || pre;
    const btn = Object.assign(document.createElement("button"), { type: "button", className: "copy", textContent: "copy" });
    btn.setAttribute("aria-label", "コードをコピー");
    btn.addEventListener("click", async () => {
      const code = pre.querySelector("code");
      const lines = code.querySelectorAll(".line");
      const text = lines.length ? [...lines].filter((l) => !l.classList.contains("del")).map((l) => l.textContent).join("\n") : code.textContent;
      try { await navigator.clipboard.writeText(text); btn.textContent = "copied"; } catch { btn.textContent = "failed"; }
      btn.classList.add("done");
      setTimeout(() => { btn.textContent = "copy"; btn.classList.remove("done"); }, 1600);
    });
    host.appendChild(btn);
  }
})();

// 目次: .prose の h2 / h3 から作る。読んでいる見出しに .active、その h2 の項目に .open を付ける
(() => {
  const prose = document.querySelector(".prose");
  if (!prose) return;
  const heads = [...prose.querySelectorAll("h2, h3")];
  if (heads.filter((h) => h.tagName === "H2").length < 2) return;
  heads.forEach((h, i) => { if (!h.id) h.id = `s-${i + 1}`; });

  const nav = document.createElement("nav");
  nav.className = "toc";
  nav.setAttribute("aria-label", "目次");
  nav.innerHTML = '<div class="toc-title">Contents</div>';
  const root = document.createElement("ol");
  const links = new Map(); // 見出し -> { a, li (h2 の li) }
  let h2li = null;
  for (const h of heads) {
    const a = Object.assign(document.createElement("a"), { href: `#${h.id}`, textContent: h.textContent });
    const li = document.createElement("li");
    li.appendChild(a);
    if (h.tagName === "H2" || !h2li) {
      root.appendChild(li);
      h2li = li;
    } else {
      let sub = h2li.querySelector(".toc-sub ol");
      if (!sub) {
        const wrap = Object.assign(document.createElement("div"), { className: "toc-sub" });
        sub = document.createElement("ol");
        wrap.appendChild(sub);
        h2li.appendChild(wrap);
      }
      sub.appendChild(li);
    }
    links.set(h, { a, top: h2li });
  }
  nav.appendChild(root);
  document.body.appendChild(nav);

  let current = null, queued = false;
  const update = () => {
    queued = false;
    // 画面の上から 30% の線より上にある最後の見出しを「読んでいるところ」にする
    const line = innerHeight * 0.3;
    let active = null;
    for (const h of heads) { if (h.getBoundingClientRect().top <= line) active = h; else break; }
    nav.classList.toggle("shown", prose.getBoundingClientRect().top < innerHeight * 0.8);
    const r = prose.getBoundingClientRect();
    const read = Math.min(1, Math.max(0, (line - r.top) / r.height));
    root.style.setProperty("--read", `${(read * 100).toFixed(1)}%`);
    if (active === current) return;
    current = active;
    for (const [h, { a, top }] of links) {
      a.classList.toggle("active", h === active);
      if (h.tagName === "H2") top.classList.toggle("open", !!active && links.get(active).top === top);
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  update();
})();
