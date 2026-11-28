/*
  Parity check, step 2: element positions and type.
  Paste into the console on the same page of https://shocktalk.io and the local
  dev server, at the same viewport size, and diff the two outputs.

  It first settles scroll-in animations on both sites (Squarespace's
  .preSlide/.preFade and ours), then lists every visible heading,
  paragraph, link, button and image as:
    text | x,y width×height | font-size/weight/letter-spacing
  Page heights can match while things are wrong horizontally (e.g. a squeezed
  nav), so always run this as well as page-heights.js.
*/
(async () => {
  // Squarespace: force animated elements to their resting state
  document.querySelectorAll('[class*="pre"]').forEach((e) => {
    e.style.transition = "none";
    e.style.transform = "none";
    e.style.opacity = "1";
  });
  // Local: force reveal targets to their resting state (beats running animations)
  const rest = document.createElement("style");
  rest.textContent = `:is([data-reveal], main h1, main h2, main h3, main h4, main p, footer h3, footer p) {
    opacity: 1 !important; transform: none !important; }`;
  document.head.append(rest);
  for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
    window.scrollTo({ top: y, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 50));
  }
  window.scrollTo({ top: 0, behavior: "instant" });
  await new Promise((r) => setTimeout(r, 1000));

  const seen = new Set();
  const rows = [];
  for (const e of document.querySelectorAll("header a, main h1, main h2, main h3, main h4, main p, main a, main button, main img, footer h3, footer a")) {
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.x < -20 || r.x > innerWidth) continue;
    const label = e.tagName === "IMG" ? "IMG" : (e.textContent || "").replace(/\s+/g, " ").trim().slice(0, 16);
    if (!label) continue;
    const c = getComputedStyle(e);
    const row = `${label} | ${Math.round(r.x)},${Math.round(r.y + scrollY)} ${Math.round(r.width)}×${Math.round(r.height)} | ${parseFloat(c.fontSize).toFixed(1)}/${c.fontWeight}/${c.letterSpacing}`;
    if (!seen.has(row)) {
      seen.add(row);
      rows.push(row);
    }
  }
  return `${innerWidth}x${innerHeight} H=${document.documentElement.scrollHeight}\n${rows.join("\n")}`;
})();
