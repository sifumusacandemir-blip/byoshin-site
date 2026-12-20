(function () {
  function polar(cx, cy, r, angleDeg) {
    const a = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  }

  function arcPath(cx, cy, r, startDeg, endDeg) {
    const s = polar(cx, cy, r, startDeg);
    const e = polar(cx, cy, r, endDeg);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
  }

  /** Minutes since midnight → degrees on 12h face (0 at 12). */
  function minutesToDeg(mins) {
    const onFace = ((mins % (12 * 60)) + 12 * 60) % (12 * 60);
    return (onFace / (12 * 60)) * 360;
  }

  function mount(root) {
    if (!root || root.dataset.ready) return;
    root.dataset.ready = "1";

    const size = 320;
    const cx = size / 2;
    const cy = size / 2;
    const rOuter = 138;
    const rArc = 118;

    // Sample day bands (local demo only — not live user data)
    const bands = [
      { start: 9 * 60, end: 10 * 60, color: "rgba(201,166,107,0.85)" },
      { start: 11 * 60 + 30, end: 12 * 60 + 30, color: "rgba(180,140,90,0.7)" },
      { start: 15 * 60, end: 16 * 60, color: "rgba(224,197,148,0.75)" },
      { start: 18 * 60, end: 19 * 60, color: "rgba(154,130,90,0.65)" },
    ];

    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("dial-svg");

    const face = document.createElementNS(ns, "circle");
    face.setAttribute("cx", cx);
    face.setAttribute("cy", cy);
    face.setAttribute("r", rOuter);
    face.setAttribute("class", "dial-face");
    svg.appendChild(face);

    const ring = document.createElementNS(ns, "circle");
    ring.setAttribute("cx", cx);
    ring.setAttribute("cy", cy);
    ring.setAttribute("r", rOuter - 8);
    ring.setAttribute("class", "dial-ring");
    svg.appendChild(ring);

    for (let h = 0; h < 12; h++) {
      const deg = h * 30;
      const outer = polar(cx, cy, rOuter - 18, deg);
      const inner = polar(cx, cy, rOuter - (h % 3 === 0 ? 32 : 26), deg);
      const tick = document.createElementNS(ns, "line");
      tick.setAttribute("x1", outer.x);
      tick.setAttribute("y1", outer.y);
      tick.setAttribute("x2", inner.x);
      tick.setAttribute("y2", inner.y);
      tick.setAttribute("class", h % 3 === 0 ? "dial-tick major" : "dial-tick");
      svg.appendChild(tick);
    }

    bands.forEach((b) => {
      const path = document.createElementNS(ns, "path");
      path.setAttribute(
        "d",
        arcPath(cx, cy, rArc, minutesToDeg(b.start), minutesToDeg(b.end)),
      );
      path.setAttribute("stroke", b.color);
      path.setAttribute("class", "dial-band");
      svg.appendChild(path);
    });

    const hourHand = document.createElementNS(ns, "line");
    hourHand.setAttribute("class", "dial-hand hour");
    hourHand.setAttribute("x1", cx);
    hourHand.setAttribute("y1", cy);
    svg.appendChild(hourHand);

    const minuteHand = document.createElementNS(ns, "line");
    minuteHand.setAttribute("class", "dial-hand minute");
    minuteHand.setAttribute("x1", cx);
    minuteHand.setAttribute("y1", cy);
    svg.appendChild(minuteHand);

    const hub = document.createElementNS(ns, "circle");
    hub.setAttribute("cx", cx);
    hub.setAttribute("cy", cy);
    hub.setAttribute("r", 5);
    hub.setAttribute("class", "dial-hub");
    svg.appendChild(hub);

    root.appendChild(svg);

    function tick() {
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
      const hourDeg = minutesToDeg(mins);
      const minuteDeg = (mins % 60) * 6;
      const hTip = polar(cx, cy, 62, hourDeg);
      const mTip = polar(cx, cy, 92, minuteDeg);
      hourHand.setAttribute("x2", hTip.x);
      hourHand.setAttribute("y2", hTip.y);
      minuteHand.setAttribute("x2", mTip.x);
      minuteHand.setAttribute("y2", mTip.y);
      requestAnimationFrame(tick);
    }
    tick();

    root.addEventListener("pointermove", (e) => {
      const rect = root.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      root.style.setProperty("--tilt-x", `${(-y * 6).toFixed(2)}deg`);
      root.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`);
    });
    root.addEventListener("pointerleave", () => {
      root.style.setProperty("--tilt-x", "0deg");
      root.style.setProperty("--tilt-y", "0deg");
    });
  }

  function init() {
    document.querySelectorAll("[data-dial-preview]").forEach(mount);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
