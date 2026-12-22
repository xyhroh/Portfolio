// Three touches CSS can't do alone.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const solid = matchMedia("(prefers-reduced-transparency: reduce)").matches;

// 1. A soft light that follows the mouse across the large panels.
if (!calm && matchMedia("(hover: hover)").matches) {
  let lit;
  addEventListener("pointermove", (e) => {
    const panel = e.target.closest?.(".project, .how-card, .about .glass") ?? (e.target.closest?.(".hero-wrap") && document.querySelector(".hero-glass"));
    if (lit && lit !== panel) lit.classList.remove("lit");
    lit = panel;
    if (!panel) return;
    const box = panel.getBoundingClientRect();
    panel.style.setProperty("--x", `${e.clientX - box.left}px`);
    panel.style.setProperty("--y", `${e.clientY - box.top}px`);
    panel.classList.add("lit");
  }, { passive: true });
}

// 2. Refraction: the rim bends what is behind it, like the edge of a thick
// pane. That needs an SVG displacement filter inside backdrop-filter, which
// only Chromium renders; others keep the plain blur from glass.css.
// (Safari and Firefox accept the CSS and then draw nothing, so test the
// engine, not CSS.supports.)
const chromium = navigator.userAgentData?.brands.some((b) => b.brand === "Chromium");

// Red and green say how far to push each pixel sideways and down: 128 is
// "leave it", and only the `rim` px nearest the edge are pushed, outwards.
function lensMap(w, h, radius, rim) {
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - w / 2 + radius, qy = Math.abs(py) - h / 2 + radius;
      const cx = Math.max(qx, 0), cy = Math.max(qy, 0), len = Math.hypot(cx, cy);
      const depth = radius - (len || Math.max(qx, qy)); // px in from the edge
      const push = depth < rim ? (1 - Math.max(depth, 0) / rim) ** 2 : 0;
      const nx = len ? cx / len : qx > qy ? 1 : 0, ny = len ? cy / len : qx > qy ? 0 : 1;
      const i = (y * w + x) * 4;
      img.data[i] = 128 - Math.sign(px) * nx * push * 127;
      img.data[i + 1] = 128 - Math.sign(py) * ny * push * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

function refract(el, { rim, scale, blur }) {
  const id = `lens-${el.classList[0]}`;
  const holder = document.createElement("div");
  holder.setAttribute("aria-hidden", "true");
  holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  document.body.append(holder);
  let last = "", timer;
  const draw = () => {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (!w || !h || last === `${w}x${h}`) return;
    last = `${w}x${h}`;
    const radius = Math.min(parseFloat(getComputedStyle(el).borderRadius) || 0, h / 2, w / 2);
    holder.innerHTML = `<svg width="0" height="0"><filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feImage href="${lensMap(w, h, radius, rim)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/>
      <feDisplacementMap in="SourceGraphic" in2="map" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
    el.style.backdropFilter = `blur(${blur}px) url(#${id}) saturate(130%)`;
  };
  // wait for a resize to finish: the map is redrawn pixel by pixel
  new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(draw, last ? 150 : 0); }).observe(el);
}

if (chromium && !solid) {
  refract(document.querySelector(".nav-pill"), { rim: 16, scale: 44, blur: 5 });

  // the slime is a lens too, and moves: one map, stretched over it each frame
  const nav = document.querySelector(".nav-pill"), slime = nav?.querySelector(".nav-slime");
  if (slime) {
    const holder = document.createElement("div");
    holder.setAttribute("aria-hidden", "true");
    holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    holder.innerHTML = `<svg width="0" height="0"><filter id="lens-slime" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feFlood flood-color="rgb(128,128,128)" result="flat"/>
      <feImage href="${lensMap(264, 88, 44, 40)}" preserveAspectRatio="none" result="drop"/>
      <feMerge result="map"><feMergeNode in="flat"/><feMergeNode in="drop"/></feMerge>
      <feDisplacementMap in="SourceGraphic" in2="map" scale="18" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
    document.body.append(holder);
    const image = holder.querySelector("feImage");
    nav.lens = (x, y, width, height) => Object.entries({ x, y, width, height }).forEach(([k, v]) => image.setAttribute(k, v.toFixed(1)));
    slime.style.backdropFilter = "url(#lens-slime) saturate(150%) brightness(1.04)";
    nav.redraw();
  }
}

// 3. Blurring is work for the graphics chip, and the swinging badge makes it
// happen again on every frame. If the page can't hold 40 frames a second,
// drop the blur and keep the badge smooth.
if (!solid) {
  const check = () => {
    if (document.hidden) return document.addEventListener("visibilitychange", () => setTimeout(check, 500), { once: true });
    let frames = 0;
    const start = performance.now();
    const count = (now) => {
      frames++;
      if (now - start < 2000) return requestAnimationFrame(count);
      if (!document.hidden && frames < 80) document.documentElement.classList.add("lite-glass");
    };
    requestAnimationFrame(count);
  };
  addEventListener("load", () => setTimeout(check, 4000)); // once the badge is in
}
