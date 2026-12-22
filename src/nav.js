// The slime pill in the nav. Each link is a real page, so on a click the pill
// moves first and the browser follows as it lands; the next page opens with the
// pill already there, finishing its wobble. Without this file the links just work.
//
// How it moves: the pill's two edges are separate springs. The leading one is
// stiff and jumps; the trailing one is looser and gets dragged after it, so the
// body stretches, thins to keep its volume, and wobbles when it catches up.
const nav = document.querySelector(".nav-pill");
const current = nav?.querySelector('[aria-current="page"]');

if (current) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  // .nav-slime is the glass itself, cut to the shape; the svg draws its light
  const slime = document.createElement("span");
  slime.className = "nav-slime";
  slime.setAttribute("aria-hidden", "true");
  const light = document.createElement("span");
  light.className = "nav-light";
  light.setAttribute("aria-hidden", "true");
  light.innerHTML = `<svg width="100%" height="100%">
    <defs>
      <linearGradient id="slime-fill" x2="0" y2="1"><stop offset="0" class="f0"/><stop offset=".45" class="f1"/><stop offset="1" class="f2"/></linearGradient>
      <linearGradient id="slime-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="r0"/><stop offset=".35" class="r1"/><stop offset=".65" class="r1"/><stop offset="1" class="r2"/></linearGradient>
      <filter id="slime-shadow" x="-20%" y="-60%" width="140%" height="260%"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dy="4" result="below"/><feFlood class="shade"/><feComposite in2="below" operator="in"/><feComposite in2="SourceAlpha" operator="out"/></filter>
      <filter id="slime-soft"><feGaussianBlur stdDeviation="2.2"/></filter>
      <clipPath id="slime-cut"><path/></clipPath>
    </defs>
    <path filter="url(#slime-shadow)"/>
    <path class="fill" fill="url(#slime-fill)"/>
    <g clip-path="url(#slime-cut)"><path class="depth" filter="url(#slime-soft)"/></g>
    <path class="rim" stroke="url(#slime-rim)"/>
  </svg>`;
  nav.append(slime, light);
  nav.classList.add("has-slime");
  const paths = light.querySelectorAll("path");

  // Chromium can also bend what is under the pill (see refract() in glass.js,
  // which sets nav.lens); others show the plain clear glass.
  const inset = 5;
  const box = (link) => ({ l: link.offsetLeft, r: link.offsetLeft + link.offsetWidth });
  let home = box(current);
  const s = { l: home.l, r: home.r, vl: 0, vr: 0, h: 1, vh: 0 };
  let goal = home, dir = 0, landed = null, frame = 0, last = 0;

  function draw() {
    const H = nav.clientHeight, mid = H / 2, rest = H - 2 * inset;
    const w = Math.max(8, s.r - s.l), pull = clamp(w / (goal.r - goal.l) - 1, 0, 1.4);
    const h = rest * s.h;
    // the tail end is thinner than the head while it is being dragged
    const drag = clamp(pull, 0, 1);
    const thin = h * (1 - 0.36 * drag), full = Math.min(rest * 1.06, h * (1 + 0.2 * drag));
    const a = dir > 0 ? thin : full, b = dir > 0 ? full : thin; // heights at the left and right ends
    const ra = Math.min(a / 2, w / 2), rb = Math.min(b / 2, w / 2);
    const x1 = s.l + ra, x2 = s.r - rb, k = 0.5523;
    const neck = h * 0.15 * drag, third = (x2 - x1) / 3;
    const n = (v) => v.toFixed(2);
    const d =
      `M${n(x1)} ${n(mid - a / 2)}C${n(x1 + third)} ${n(mid - a / 2 + neck)} ${n(x2 - third)} ${n(mid - b / 2 + neck)} ${n(x2)} ${n(mid - b / 2)}` +
      `C${n(x2 + rb * k)} ${n(mid - b / 2)} ${n(s.r)} ${n(mid - (b / 2) * k)} ${n(s.r)} ${n(mid)}S${n(x2 + rb * k)} ${n(mid + b / 2)} ${n(x2)} ${n(mid + b / 2)}` +
      `C${n(x2 - third)} ${n(mid + b / 2 - neck)} ${n(x1 + third)} ${n(mid + a / 2 - neck)} ${n(x1)} ${n(mid + a / 2)}` +
      `C${n(x1 - ra * k)} ${n(mid + a / 2)} ${n(s.l)} ${n(mid + (a / 2) * k)} ${n(s.l)} ${n(mid)}S${n(x1 - ra * k)} ${n(mid - a / 2)} ${n(x1)} ${n(mid - a / 2)}Z`;
    paths.forEach((p) => p.setAttribute("d", d));
    slime.style.clipPath = `path("${d}")`;
    nav.lens?.(s.l, mid - h / 2, w, h);
  }

  const spring = (x, v, to, k, c, dt) => { v += (k * (to - x) - c * v) * dt; return [x + v * dt, v]; };
  function step(now) {
    let time = Math.min(0.034, (now - last) / 1000 || 0.016);
    last = now;
    while (time > 0) {
      const dt = Math.min(0.004, time);
      time -= dt;
      const head = [1500, 58], tail = [560, 41]; // stiffness, damping
      [s.l, s.vl] = spring(s.l, s.vl, goal.l, ...(dir > 0 ? tail : head), dt);
      [s.r, s.vr] = spring(s.r, s.vr, goal.r, ...(dir > 0 ? head : tail), dt);
      const wide = (s.r - s.l) / (goal.r - goal.l);
      [s.h, s.vh] = spring(s.h, s.vh, clamp(wide ** -0.42, 0.68, 1.1), 900, 17, dt);
    }
    draw();
    const off = Math.abs(s.l - goal.l) + Math.abs(s.r - goal.r);
    if (landed && off < 5) { landed(); landed = null; }
    if (off < 0.1 && Math.abs(s.h - 1) < 0.004 && Math.abs(s.vl) + Math.abs(s.vr) + Math.abs(s.vh) < 0.6) {
      Object.assign(s, goal, { vl: 0, vr: 0, h: 1, vh: 0 });
      dir = 0;
      frame = 0;
      return draw();
    }
    frame = requestAnimationFrame(step);
  }
  const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } };
  const rest = () => {
    home = goal = box(current);
    Object.assign(s, home, { vl: 0, vr: 0, h: 1, vh: 0 });
    draw();
  };
  nav.redraw = draw;
  rest();
  // also catches the web font arriving; never interrupts a move
  new ResizeObserver(() => { if (!frame) rest(); }).observe(nav);

  // arriving from another page: the tail end of the wobble
  try {
    if (Date.now() - sessionStorage.navSlime < 2500 && !calm.matches) { s.vh = 5.5; wake(); }
    sessionStorage.removeItem("navSlime");
  } catch {} // storage can be blocked; it only costs the wobble

  let leaving = false;
  nav.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    // new tabs, modified clicks and the page you are on behave as usual
    if (!link || link === current || link.target || e.defaultPrevented || calm.matches) return;
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (leaving) return;
    leaving = true;
    goal = box(link);
    dir = goal.l > s.l ? 1 : -1;
    const go = () => {
      if (!leaving) return;
      try { sessionStorage.navSlime = Date.now(); } catch {}
      location.href = link.href;
    };
    landed = go;
    setTimeout(() => landed && (landed = null, go()), 420); // a stalled tab must still navigate
    wake();
  });

  // fetch a page as soon as someone points at its link, so the slide is the only wait
  nav.addEventListener("pointerover", (e) => {
    const link = e.target.closest("a");
    if (!link || link === current || link.target || link.dataset.fetched) return;
    link.dataset.fetched = "1";
    document.head.append(Object.assign(document.createElement("link"), { rel: "prefetch", href: link.href }));
  });

  // Back can restore this page exactly as it was left: put the pill home again
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    leaving = false;
    landed = null;
    cancelAnimationFrame(frame);
    frame = 0;
    dir = 0;
    rest();
  });
}
