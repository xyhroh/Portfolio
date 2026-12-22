// How the project screens arrive. Two movements:
//   1. they rise with the scroll, as one closed deck, so your hand moves them
//   2. once the deck is well in view it flicks open, on a spring, by itself
// Scrolling back up closes it again. The resting fan and the hover lift are
// plain CSS (.project-stage img): this only adds an offset on top, through the
// separate translate / rotate / scale properties, and that offset ends at zero.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const OPEN_AT = 0.74, CLOSE_AT = 0.42; // share of the way in; apart, so it never flickers
const RISE = { k: 170, c: 24 }; // follows the scroll closely, a touch behind
const FAN = [{ k: 260, c: 17 }, { k: 260, c: 17 }]; // loose enough to swing past and settle
const LAG = 0.055; // seconds the right-hand screen waits for the left

const clamp = (v) => Math.min(1, Math.max(0, v));
const spring = (s, to, { k, c }, dt) => {
  s.v += (k * (to - s.x) - c * s.v) * dt;
  s.x += s.v * dt;
};
const still = (s, to) => Math.abs(to - s.x) < 0.0008 && Math.abs(s.v) < 0.004;

export function fanIn(stage) {
  const screens = [...stage.querySelectorAll("img")];
  if (calm || !screens.length) return;
  const [left, key, right] = screens.length === 3 ? screens : [null, screens[0], null];

  const rise = { x: 0, v: 0 }, sides = [{ x: 0, v: 0 }, { x: 0, v: 0 }];
  let open = false, openedAt = 0, target = 0, frame = 0, last = 0, near = false;

  // 0 as the stage's top edge enters the window, 1 with its middle a little below centre
  function progress() {
    const box = stage.getBoundingClientRect();
    const from = innerHeight, to = innerHeight * 0.56 - box.height / 2;
    return clamp((from - box.top) / Math.max(1, from - to));
  }

  function draw() {
    const down = 1 - rise.x;
    // the deck comes up from below, a little small and tipped to one side
    key.style.translate = `0 ${(down * 32).toFixed(2)}%`;
    key.style.scale = (1 - down * 0.1).toFixed(4);
    key.style.rotate = `${(down * 5).toFixed(2)}deg`;
    [left, right].forEach((img, i) => {
      if (!img) return;
      const shut = 1 - sides[i].x, dir = i ? -1 : 1;
      // tucked behind the key screen: slid in towards it, and its own tilt undone
      img.style.translate = `${(dir * shut * 86).toFixed(2)}% ${(down * 32 - shut * 7).toFixed(2)}%`;
      img.style.rotate = `${(dir * shut * 6 + down * 5).toFixed(2)}deg`;
      img.style.scale = (1 - down * 0.1 + shut * 0.04).toFixed(4);
    });
  }

  function step(now) {
    let time = Math.min(0.034, (now - last) / 1000);
    last = now;
    for (; time > 0; time -= 0.004) {
      spring(rise, target, RISE, 0.004);
      sides.forEach((s, i) => spring(s, open && (now - openedAt) / 1000 > i * LAG ? 1 : 0, FAN[i], 0.004));
    }
    draw();
    if (still(rise, target) && sides.every((s) => still(s, open ? 1 : 0))) {
      frame = 0;
      // home: hand the screens back to CSS untouched
      if (open && target === 1) screens.forEach((img) => ["translate", "rotate", "scale"].forEach((p) => img.style.removeProperty(p)));
      return;
    }
    frame = requestAnimationFrame(step);
  }

  function follow() {
    if (!near) return;
    target = progress();
    const should = open ? target > CLOSE_AT : target > OPEN_AT;
    if (should !== open) { open = should; openedAt = performance.now(); }
    if (!frame && !(still(rise, target) && sides.every((s) => still(s, open ? 1 : 0)))) {
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
  }

  draw();
  new IntersectionObserver(([e]) => { near = e.isIntersecting; follow(); }, { rootMargin: "20% 0px" }).observe(stage);
  addEventListener("scroll", follow, { passive: true });
  addEventListener("resize", follow, { passive: true });
}
