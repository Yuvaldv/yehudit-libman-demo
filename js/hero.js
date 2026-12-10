/* Lights on. Yehudit's living room at night, every light off. As you scroll, the lighting she designed comes on layer by
   layer (ceiling cove, downlights, shelf LEDs, marble wall, daylight through the curtains), each a soft-masked crop of
   the lit photo with a brief flicker and a warm bloom, and finally the whole room. A legend counts the layers. */
(() => {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;
  const stage = hero.querySelector(".hero__stage"), scene = hero.querySelector("[data-scene]");
  const zones = [...hero.querySelectorAll("[data-zone]")], all = hero.querySelector("[data-all]");
  const glows = zones.map((z) => (z.nextElementSibling && z.nextElementSibling.matches("[data-glow]") ? z.nextElementSibling : null));
  const layers = [...hero.querySelectorAll("[data-layers] li")], caps = [...hero.querySelectorAll("[data-caps] li")];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ramp = (p, a, z) => clamp((p - a) / (z - a));
  const START = [0.06, 0.2, 0.34, 0.48, 0.62], LEN = 0.1;
  let lastCap = -1, lastLit = -1;
  // a light that "catches": two quick flickers, then up
  const flick = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.12 ? 0.55 : t < 0.2 ? 0.1 : t < 0.28 ? 0.7 : t < 0.34 ? 0.3 : 0.3 + 0.7 * ((t - 0.34) / 0.66));
  function update(p) {
    stage.style.setProperty("--p", p.toFixed(4));
    const fin = ramp(p, 0.76, 0.9);
    let lit = 0;
    zones.forEach((z, i) => {
      const t = ramp(p, START[i], START[i] + LEN), o = flick(t);
      if (t > 0.3) lit = i + 1;
      z.style.opacity = o.toFixed(3);
      if (glows[i]) glows[i].style.opacity = (o * (1 - fin) * (0.75 + 0.25 * Math.sin(t * Math.PI))).toFixed(3);
    });
    all.style.opacity = fin.toFixed(3);
    scene.style.transform = `translate(calc(-1 * var(--fx)), -50%) scale(${(1.1 - 0.1 * ramp(p, 0, 0.92)).toFixed(4)})`;
    if (lit !== lastLit) { lastLit = lit; layers.forEach((l, i) => l.classList.toggle("is-on", i < lit)); }
    const cap = p < 0.08 ? 0 : p < 0.34 ? 1 : p < 0.76 ? 2 : 3;
    if (cap !== lastCap) { lastCap = cap; caps.forEach((c, i) => c.classList.toggle("is-now", i === cap)); }
  }
  window.HERO = { update };
  update(0);
})();
