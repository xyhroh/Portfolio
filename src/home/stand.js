// The books over the stands. Each drops in as you reach it and is caught by the
// stand. Pointing at one spins it once and leaves it facing you; letting go lets
// it drift back to an angle. (The light itself is CSS.)
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const REST = 28, FACE = 0; // degrees: at rest you see the spine, lit you see the cover

// The stand, seen from a little above: a dark foot, six bevelled facets, the
// top, and a ring of light let into it. Classes are coloured in stand.css.
const RING = "M66 38 112 19h96l46 19-46 19h-96z";
const stand = (id) => `
  <svg class="stand-base" viewBox="0 0 320 132">
    <defs>
      <linearGradient id="top-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#41444b"/><stop offset="1" stop-color="#2a2c31"/></linearGradient>
      <radialGradient id="pool-${id}"><stop offset="0" class="glow" stop-opacity=".9"/><stop offset=".55" class="glow" stop-opacity=".32"/><stop offset="1" class="glow" stop-opacity="0"/></radialGradient>
      <filter id="near-${id}" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="3.4"/></filter>
      <filter id="far-${id}" x="-30%" y="-120%" width="160%" height="340%"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <ellipse class="ground" cx="160" cy="110" rx="136" ry="11" filter="url(#far-${id})"/>
    <ellipse class="glow spill" cx="160" cy="112" rx="138" ry="11" filter="url(#far-${id})"/>
    <path fill="#131417" d="M72 101h176l-13 13H85z"/>
    <path fill="#292b30" d="M42 38 10 72l75 34z"/><path fill="#202226" d="M42 38 101 64 85 106z"/>
    <path fill="#383a40" d="M101 64H219L85 106z"/><path fill="#2d2f34" d="M219 64l16 42H85z"/>
    <path fill="#3e4047" d="M219 64l59-26-43 68z"/><path fill="#303238" d="M278 38l32 34-75 34z"/>
    <path fill="url(#top-${id})" d="M42 38 101 12H219l59 26-59 26H101z"/>
    <path class="bevel" d="M42 38 101 64H219l59-26"/>
    <ellipse class="cast" cx="160" cy="38" rx="60" ry="12" filter="url(#near-${id})"/>
    <ellipse class="pool" cx="160" cy="38" rx="100" ry="23" fill="url(#pool-${id})"/>
    <path class="groove" d="${RING}"/>
    <path class="ring halo" filter="url(#near-${id})" d="${RING}"/>
    <path class="ring hot" d="${RING}"/>
    <path class="ring edge" d="M42 38 101 64H219l59-26M101 64 85 106M219 64l16 42"/>
  </svg>`;

document.querySelectorAll(".book-card").forEach((card, i) => {
  card.querySelector(".stand").insertAdjacentHTML("afterbegin", stand(i));
  const tome = card.querySelector(".tome");
  let angle = REST, speed = 0, goal = REST, frame = 0, last = 0;
  // the drop: px above (-) or below (+) where the book floats
  const TOP = -230, GRAVITY = 3600, CUSHION = { k: 620, c: 17 };
  let y = 0, fall = 0, state = "floating", flash; // waiting, falling, caught, floating
  const show = () => {
    const air = Math.min(0, y) / TOP; // 1 at the top, 0 once it reaches the stand
    tome.style.setProperty("--turn", `${angle.toFixed(2)}deg`);
    tome.style.setProperty("--fall", `${y.toFixed(2)}px`);
    tome.style.setProperty("--tilt", `${(air * -9 + fall * (state === "caught" ? 0.0035 : 0)).toFixed(2)}deg`);
    card.style.setProperty("--seen", state === "waiting" ? 0 : Math.min(1, (1 - air) * 4).toFixed(3));
  };
  show();

  function step(now) {
    let time = Math.min(0.04, (now - last) / 1000);
    last = now;
    for (; time > 0; time -= 0.005) {
      speed += ((goal - angle) * 38 - speed * 10.5) * 0.005;
      angle += speed * 0.005;
      if (state === "falling") {
        fall += GRAVITY * 0.005;
        y += fall * 0.005;
        if (y >= 0) catchIt();
      } else if (state === "caught") {
        fall += (-CUSHION.k * y - CUSHION.c * fall) * 0.005;
        y += fall * 0.005;
        if (Math.abs(y) < 0.1 && Math.abs(fall) < 2) { y = fall = 0; state = "floating"; }
      }
    }
    if (state === "floating" && Math.abs(goal - angle) < 0.05 && Math.abs(speed) < 0.3) {
      angle = goal = ((goal + 180) % 360 + 360) % 360 - 180; // drop whole turns
      speed = frame = 0;
      return show();
    }
    show();
    frame = requestAnimationFrame(step);
  }
  const turnTo = (to) => {
    goal = to;
    if (calm) { angle = to; return show(); }
    wake();
  };
  const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } };

  // the stand takes the weight: it dips, springs back, and the light jumps on
  function catchIt() {
    state = "caught";
    card.classList.add("caught");
    clearTimeout(flash);
    flash = setTimeout(() => card.classList.remove("caught"), 620);
  }
  function drop() {
    if (state !== "waiting") return;
    state = "falling";
    y = TOP;
    fall = 0;
    angle = goal - 150; // still turning as it comes down
    speed = 0;
    wake();
  }
  if (!calm) {
    const base = card.querySelector(".stand");
    state = "waiting";
    show();
    let wait;
    new IntersectionObserver(([e]) => {
      if (e.intersectionRatio < 0.6) return clearTimeout(wait);
      // side by side, the second follows the first; stacked, each has its own moment
      wait = setTimeout(drop, matchMedia("(max-width: 960px)").matches ? 0 : i * 170);
    }, { rootMargin: "0px 0px -20% 0px", threshold: 0.6 }).observe(base);
    // well below the window again: ready for another go
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0 || state === "waiting") return;
      cancelAnimationFrame(frame);
      frame = 0;
      state = "waiting";
      y = fall = 0;
      show();
    }).observe(base);
  }
  const nearest = (to) => to + 360 * Math.round((angle - to) / 360);

  let on = false;
  const light = (yes, spin) => {
    if (on === yes) return;
    on = yes;
    turnTo(yes ? nearest(FACE) - (spin && !frame && !calm ? 360 : 0) : nearest(REST));
  };
  card.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && light(true, true));
  card.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && light(false));
  card.addEventListener("focusin", (e) => e.target.matches(":focus-visible") && light(true, true));
  card.addEventListener("focusout", () => light(false));

  // no pointer to hover with: the stand lights as its book reaches mid-screen
  if (matchMedia("(hover: none)").matches) {
    new IntersectionObserver(([e]) => {
      card.classList.toggle("is-lit", e.isIntersecting);
      light(e.isIntersecting, false);
    }, { rootMargin: "-38% 0px -38% 0px" }).observe(card.querySelector(".stand"));
  }
});
