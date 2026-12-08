// mozumasu.com へのリンク (data-surface) を押したとき: 深海から水面へ浮上してからページを移る (CSS は blog.css の .surface)。
// mozumasu.com のトップページで潜るアニメーションの逆。幕の最後の色は向こうの水面の色 (#2f9aa6) にそろえ、向こうは同じ色から明けていく。
// 新しいタブで開くときと、動きを減らす設定のときは、そのまま移る
const DURATION = 1200;

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let surface: HTMLDivElement | undefined;
  const reset = () => {
    surface?.remove();
    surface = undefined;
    document.body.classList.remove("surfacing");
  };
  // 戻るボタンで bfcache から戻ったとき、浮上したままの画面を消す
  addEventListener("pageshow", (e) => { if (e.persisted) reset(); });

  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[data-surface]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (surface) return;
    surface = Object.assign(document.createElement("div"), { className: "surface" });
    surface.setAttribute("aria-hidden", "true");
    // 浮上していくので、水中の粒は上から下へ流れて見える
    for (let n = 0; n < 36; n++) {
      const size = 2 + Math.random() * 5;
      const s = document.createElement("i");
      s.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;--t:${600 + Math.random() * 600}ms;--d:${Math.random() * 500}ms`;
      surface.appendChild(s);
    }
    // 深さの表示: 200 m から 1.5 m まで数える
    const depth = surface.appendChild(document.createElement("b"));
    document.body.appendChild(surface);
    document.body.classList.add("surfacing");
    requestAnimationFrame(() => surface?.classList.add("on"));
    const t0 = performance.now();
    const tick = (now: number) => {
      if (!surface) return;
      const p = Math.min(1, (now - t0) / DURATION);
      depth.textContent = `DEPTH ${(200 - 198.5 * (1 - (1 - p) * (1 - p))).toFixed(1)} m`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setTimeout(() => { location.href = a.href; }, DURATION);
  });
}
