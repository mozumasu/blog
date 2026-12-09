// 水族館の背景: 暗い水槽を下から見上げる。上から差す光の筋と、漂うマリンスノーを描く。
// 画面に固定したキャンバスに描く (要素と位置を合わせる物がないので、ページ座標にする必要がない)。
// 動きは読む邪魔にならない程度に遅く小さく。prefers-reduced-motion と ?t=<秒> では 1 フレームだけ描く。
// body[data-depth] があれば、スクロールした割合で全体を暗くする (記事ページで「潜っていく」)。
const canvas = document.getElementById("tank") as HTMLCanvasElement | null;
const ctx = canvas?.getContext("2d");

if (canvas && ctx) {
  const fixed = new URLSearchParams(location.search).get("t");
  const still = fixed !== null || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = matchMedia("(max-width: 640px)").matches;
  const dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);
  let W = 0, H = 0;

  // 疑似乱数 (毎回同じ配置にしてスクリーンショットを安定させる)
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const RAYS = Array.from({ length: mobile ? 5 : 8 }, () => ({
    x: rnd(), w: 0.04 + rnd() * 0.1, a: 0.05 + rnd() * 0.07, sp: 0.04 + rnd() * 0.06, ph: rnd() * 6.28, tilt: -0.12 + rnd() * 0.08,
  }));
  const SNOW = Array.from({ length: mobile ? 70 : 150 }, () => ({ x: rnd(), y: rnd(), z: rnd(), ph: rnd() * 6.28 }));

  // 高さは 100lvh (アドレスバーを隠したときの高さ) で決める。スマホはスクロールのたびにアドレスバーが出入りして
  // innerHeight が変わる。そのたびにキャンバスを作り直すと、中身が消えて次に描くまで背景の黒が見える
  const probe = document.body.appendChild(document.createElement("div"));
  probe.style.cssText = "position:fixed;top:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none";
  /** 大きさが変わって作り直したら true */
  const resize = () => {
    const w = innerWidth, h = Math.max(probe.offsetHeight, innerHeight);
    if (w === W && h === H) return false;
    W = w; H = h;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return true;
  };

  const draw = (t: number) => {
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
      const x1 = x0 - r.tilt * H;
      const a = r.a * (0.6 + 0.4 * Math.sin(t * r.sp * 1.7 + r.ph * 2));
      const lg = ctx.createLinearGradient(0, 0, 0, H * 0.95);
      lg.addColorStop(0, `rgba(150,235,255,${a})`); lg.addColorStop(1, "rgba(150,235,255,0)");
      ctx.fillStyle = lg;
      // 幅を変えて薄く 4 回重ね、縁をぼかす (canvas の filter: blur より軽い)
      ctx.globalAlpha = 0.32;
      for (let k = 0; k < 4; k++) {
        const f = 0.45 + k * 0.35;
        ctx.beginPath();
        ctx.moveTo(x0 - top * f, 0); ctx.lineTo(x0 + top * f, 0);
        ctx.lineTo(x1 + bottom * f, H * 0.95); ctx.lineTo(x1 - bottom * f, H * 0.95);
        ctx.closePath(); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // マリンスノー: 奥 (z 小) ほど小さく暗く遅い
    for (const p of SNOW) {
      const y = ((p.y + t * (0.004 + p.z * 0.01)) % 1) * (H + 20) - 10;
      const x = (p.x + Math.sin(t * 0.3 + p.ph) * 0.006 * (1 + p.z)) * W;
      const a = (0.15 + p.z * 0.5) * (0.7 + 0.3 * Math.sin(t * 1.3 + p.ph)) * (1 - 0.5 * (y / H));
      ctx.fillStyle = `rgba(200,245,255,${a})`;
      ctx.beginPath(); ctx.arc(x, y, 0.5 + p.z * 1.6, 0, 6.283); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
  };

  // 記事ページ: 読み進めるほど暗くする
  const depth = document.body.dataset.depth !== undefined;
  const shade = () => {
    if (!depth) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    document.documentElement.style.setProperty("--dark", (0.25 + p * 0.45).toFixed(3));
  };

  const stillT = fixed !== null ? Number(fixed) || 0 : 2.5;
  resize(); shade();
  // 作り直したキャンバスは空なので、次のフレームを待たずにすぐ描く
  let lastT = stillT;
  addEventListener("resize", () => { if (resize()) draw(lastT); });
  addEventListener("scroll", shade, { passive: true });

  if (still) {
    draw(stillT);
  } else {
    let raf = 0, last = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // 30fps で十分
      last = now;
      lastT = (now - t0) / 1000;
      draw(lastT);
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    start();
  }
}
