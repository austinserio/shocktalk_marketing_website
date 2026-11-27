/*
  Parity check, step 1: page heights.
  Paste into the browser console (or a browser tool's JS runner) on BOTH
  https://shocktalk.io and the local dev server, at the same viewport size.
  Each page is loaded in a same-origin iframe of the current viewport size, so
  the numbers are comparable between the two sites. They should match within 1px.

  Sizes to check: 375×812, 768×1024, 1024×768, 1440×900, 1920×1080.
  Keep each run short (one viewport per call) — 9 pages take ~15s.
*/
(async () => {
  const paths = [
    "/",
    "/team",
    "/product-vision",
    "/how-it-works",
    "/pricing",
    "/support",
    "/informed-consent",
    "/terms-of-service",
    "/account-deletion",
  ];
  const out = [];
  for (const p of paths) {
    const f = document.createElement("iframe");
    f.style.cssText = `position:fixed;left:0;top:0;width:${innerWidth}px;height:${innerHeight}px;opacity:0;pointer-events:none;border:0`;
    f.src = p;
    document.body.appendChild(f);
    await new Promise((r) => (f.onload = r));
    await new Promise((r) => setTimeout(r, 1500));
    out.push(`${p}=${f.contentDocument.documentElement.scrollHeight}`);
    f.remove();
  }
  return `${innerWidth}x${innerHeight} ${out.join(" ")}`;
})();
