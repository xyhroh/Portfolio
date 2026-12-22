// The road on the About page. The stops are plain HTML; this joins them with a
// winding line and hangs the ID badge from it like a zipline. The badge follows
// the scroll, swings with the bends, and flips to a new job title at each stop.
const road = document.querySelector(".road");
const stops = road ? [...road.querySelectorAll(".stop")] : [];

if (stops.length) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NS = "http://www.w3.org/2000/svg";
  const line = document.createElementNS(NS, "svg");
  line.setAttribute("class", "road-line");
  line.setAttribute("aria-hidden", "true");
  // the mask keeps the line out from under the glass icons
  line.innerHTML = '<mask id="road-gaps" maskUnits="userSpaceOnUse" x="0" y="-50" width="100%" height="120%"></mask><g mask="url(#road-gaps)"><path class="ahead"/><path class="haze"/><path class="done"/></g>';
  const gaps = line.querySelector("mask"), [ahead, haze, done] = line.querySelectorAll("path");

  const rider = document.createElement("div");
  rider.className = "rider";
  rider.setAttribute("aria-hidden", "true");
  rider.innerHTML = `<div class="rider-scale"><div class="rider-strap"></div><div class="rider-card"><b>JAVIER LOW</b><span></span>
    <svg viewBox="15 82 615 608"><path d="M81 166H248L321 262 401 161 624 82 262 583 15 690 234 380ZM432 402 630 676 397 586 348 516Z"/></svg></div>
    <div class="rider-wheel"></div></div>`;
  const card = rider.querySelector(".rider-card"), title = card.querySelector("span");
  road.append(line, rider);
  road.classList.add("is-live");

  let points = [], ys = [], top = 0, bottom = 1, total = 1;

  // the line through the middle of every stop, going straight down as it meets each
  function layout() {
    const box = road.getBoundingClientRect();
    points = stops.map((stop) => {
      const b = stop.querySelector(".stop-node");
      // offsets, not the drawn box, because waiting stops are scaled down
      const shift = parseFloat(getComputedStyle(b).translate) || 0;
      return { x: stop.offsetLeft + b.offsetLeft + b.offsetWidth / 2 + shift, y: stop.offsetTop + b.offsetTop + b.offsetHeight / 2 };
    });
    const d = points.map((p, i) => {
      if (!i) return `M${p.x} ${p.y}`;
      const q = points[i - 1], half = (p.y - q.y) * 0.55;
      return `C${q.x} ${q.y + half} ${p.x} ${p.y - half} ${p.x} ${p.y}`;
    }).join("");
    [ahead, haze, done].forEach((p) => p.setAttribute("d", d));
    const size = stops[0].querySelector(".stop-node").offsetWidth;
    gaps.innerHTML = '<rect x="0" y="-50" width="100%" height="120%" fill="#fff"/>' + points.map((p) => `<rect x="${p.x - size / 2 - 3}" y="${p.y - size / 2 - 3}" width="${size + 6}" height="${size + 6}" rx="16" fill="#000"/>`).join("");
    total = done.getTotalLength();
    // height -> distance along the line, so the badge can be placed by scroll
    ys = Array.from({ length: 241 }, (_, i) => done.getPointAtLength((total * i) / 240));
    top = points[0].y + size / 2 + 8; // it rests hanging just below an icon, not over it
    bottom = points.at(-1).y + size / 2 + 8;
    [haze, done].forEach((p) => (p.style.strokeDasharray = total));
  }
  function at(y) {
    let i = 1;
    while (i < 240 && ys[i].y < y) i++;
    const a = ys[i - 1], b = ys[i], t = Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y || 1)));
    return { x: a.x + (b.x - a.x) * t, length: ((i - 1 + t) / 240) * total };
  }

  let y = 0, vy = 0, swing = 0, spin = 0, lastX = 0, lastVx = 0, stopNow = -1, frame = 0, last = 0;

  function setStop(i, quietly) {
    if (i === stopNow) return;
    stopNow = i;
    stops.forEach((s, n) => s.classList.toggle("reached", n <= i));
    const text = stops[i].dataset.badge;
    if (quietly || calm) return void (title.textContent = text);
    // over it goes: edge-on at the halfway point, where the title changes
    card.getAnimations().forEach((a) => a.cancel());
    card.animate([{ transform: "perspective(500px) rotateY(0)" }, { transform: "perspective(500px) rotateY(90deg)" }], { duration: 130, easing: "ease-in" })
      .finished.then(() => {
        title.textContent = text;
        card.animate([{ transform: "perspective(500px) rotateY(-90deg)" }, { transform: "perspective(500px) rotateY(14deg)", offset: 0.6 }, { transform: "perspective(500px) rotateY(0)" }], { duration: 380, easing: "ease-out" });
      }).catch(() => {}); // cancelled by the next stop
  }

  function draw() {
    const p = at(y);
    rider.style.transform = `translate(${p.x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${swing.toFixed(2)}deg)`;
    [haze, done].forEach((path) => (path.style.strokeDashoffset = (total - p.length).toFixed(1)));
    let i = 0;
    while (i < points.length - 1 && y >= points[i + 1].y - 14) i++;
    return i;
  }

  // the badge sits a little above the middle of the window
  const target = () => Math.min(bottom, Math.max(top, innerHeight * 0.4 - road.getBoundingClientRect().top));

  function step(now) {
    let time = Math.min(0.034, (now - last) / 1000);
    last = now;
    const goal = target();
    for (; time > 0; time -= 0.004) {
      vy += ((goal - y) * 95 - vy * 17) * 0.004;
      y += vy * 0.004;
      const x = at(y).x, vx = (x - lastX) / 0.004, ax = (vx - lastVx) / 0.004;
      lastX = x;
      lastVx = vx;
      // a pendulum: gravity pulls it straight, sideways speed throws it out
      spin += (-62 * swing - 3.4 * spin - Math.max(-9000, Math.min(9000, ax)) * 0.13 - vx * 0.5) * 0.004;
      swing = Math.max(-38, Math.min(38, swing + spin * 0.004));
    }
    setStop(draw());
    if (Math.abs(goal - y) < 0.2 && Math.abs(vy) < 1 && Math.abs(swing) < 0.1 && Math.abs(spin) < 0.6) {
      swing = spin = frame = 0;
      return draw();
    }
    frame = requestAnimationFrame(step);
  }
  const wake = () => { if (!frame && !calm) { last = performance.now(); frame = requestAnimationFrame(step); } };

  function place() {
    layout();
    y = calm ? bottom : target(); // no motion wanted: it simply waits at the last stop
    lastX = at(y).x;
    lastVx = vy = 0;
    setStop(draw(), true);
  }
  place();
  new ResizeObserver(place).observe(road); // widths, and the web font arriving
  addEventListener("scroll", wake, { passive: true });
}
