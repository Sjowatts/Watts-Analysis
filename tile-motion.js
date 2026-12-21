/* Watts Analysis — tile motion.

   The page's tiles (cards, panels, asides) are physical objects on springs, so they move,
   overshoot a little and settle rather than just sliding:
   - Scroll: tiles sit on a curved wall around the middle of the screen. Left and right columns
     swing inward and fan out as they travel, tiles lie back toward the viewer as they come up from
     the bottom, roll a few degrees, and tip with the speed of your scroll.
   - Idle: every tile bobs gently, so nothing is ever dead still.
   - Pointer (mouse): the hovered tile leans toward the cursor, pops forward, is pulled a few pixels
     toward it, catches a glare, and squishes when pressed.

   With reduced motion on, or if anything throws, tiles stay exactly where the stylesheet puts them. */
(function () {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var main = document.querySelector("main");
  if (!main) return;

  var css = document.createElement("style");
  css.textContent =
    ".tm-rel{position:relative}" +
    ".tm-tile::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;" +
    "opacity:var(--tm-g,0);transition:opacity 260ms ease;" +
    "background:radial-gradient(circle 360px at var(--tm-x,50%) var(--tm-y,50%),rgba(255,255,255,.12),transparent 70%)}";

  function find() {
    var out = [];
    var all = main.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.closest(".filter-bar, .site-header, header")) continue;
      if (!el.classList.contains("project-card")) {
        if (el.tagName === "SECTION" && !el.classList.contains("content-panel")) continue;
        if (el.classList.contains("project-cta") || el.querySelector("iframe")) continue;
        if (el.offsetWidth < 200 || el.offsetHeight < 110) continue;
        var cs = getComputedStyle(el);
        if (parseFloat(cs.borderTopLeftRadius) < 18) continue;
        var solid = cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent";
        if (!solid && cs.backgroundImage === "none") continue;
      }
      var nested = false;
      for (var j = 0; j < out.length; j++) {
        if (out[j].contains(el)) {
          nested = true;
          break;
        }
      }
      if (!nested) out.push(el);
    }
    return out;
  }

  var els;
  try {
    els = find();
  } catch (e) {
    return;
  }
  if (!els.length) return;

  document.head.appendChild(css);

  // one record per tile: p = current pose, v = its velocity, both [x, y, rotX, rotY, rotZ, scale]
  var S = els.map(function (el, i) {
    el.classList.add("tm-tile");
    if (getComputedStyle(el).position === "static") el.classList.add("tm-rel");
    // this script owns the tile's transform; keep the fade-in's opacity transition only
    el.style.transitionProperty = "opacity";
    return {
      el: el, i: i, bx: 0, by: 0, w: 0, h: 0,
      p: [0, 0, 0, 0, 0, 1], v: [0, 0, 0, 0, 0, 0],
      hov: false, hx: 0, hy: 0, press: false, phase: i * 1.7,
    };
  });

  var vh = window.innerHeight, vw = window.innerWidth;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  // layout position without transforms, so our own movement never feeds back into the measurement
  function measure() {
    vh = window.innerHeight;
    vw = window.innerWidth;
    S.forEach(function (s) {
      var x = 0, y = 0, n = s.el;
      while (n) {
        x += n.offsetLeft;
        y += n.offsetTop;
        n = n.offsetParent;
      }
      s.bx = x;
      s.by = y;
      s.w = s.el.offsetWidth;
      s.h = s.el.offsetHeight;
    });
  }
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(document.body);

  var lastY = window.pageYOffset, vel = 0, last = performance.now();
  var K = 170, C = 15; // spring stiffness and damping: lively, with a small overshoot

  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(1 / 30, (now - last) / 1000 || 1 / 60);
    last = now;
    var y = window.pageYOffset;
    vel += ((y - lastY) / Math.max(dt, 0.001) - vel) * (1 - Math.exp(-dt * 8));
    lastY = y;
    var t = now / 1000;

    for (var n = 0; n < S.length; n++) {
      var s = S[n];
      if (!s.w) continue;
      var c = s.by - y + s.h / 2;                                   // tile centre, in viewport pixels
      if (c < -vh * 0.7 || c > vh * 1.7) continue;                  // far off screen: leave it be

      var e = clamp((c - vh / 2) / (vh * 0.6), -1, 1);              // -1 above the middle, +1 below
      var ae = Math.abs(e);
      var mid = s.bx + s.w / 2;
      var side = mid < vw * 0.4 ? -1 : mid > vw * 0.6 ? 1 : 0;      // left, centre or right column
      var alt = side || (s.i % 2 ? 1 : -1);
      var depth = side < 0 ? 0.07 : side > 0 ? 0.11 : 0.09;

      var tx = side * 38 * Math.pow(ae, 1.2);                       // columns swing in as they arrive
      tx = clamp(tx, 6 - s.bx, vw - 6 - s.w - s.bx);                // never push past the screen edge
      var ty = clamp(-(c - vh / 2) * depth, -26, 26) + Math.sin(t * 0.9 + s.phase) * 3;
      var rx = e * 13 + clamp(vel * 0.004, -9, 9);                  // lie back toward the viewer, tip with speed
      var ry = -side * 14 * ae;                                     // curved wall: outer tiles face the middle
      var rz = alt * e * 3.5 + Math.sin(t * 0.6 + s.phase) * 0.3 + clamp(vel * side * 0.0015, -3, 3);
      var sc = 1 - 0.08 * Math.pow(ae, 1.4);

      if (s.hov) {
        rx += -s.hy * 10;
        ry += s.hx * 12;
        tx += s.hx * 6;
        ty += -8 + s.hy * 6;
        sc += 0.05;
      }
      if (s.press) sc -= 0.045;

      var tg = [tx, ty, rx, ry, rz, sc];
      for (var k = 0; k < 6; k++) {                                 // damped spring toward each target
        s.v[k] += (K * (tg[k] - s.p[k]) - C * s.v[k]) * dt;
        s.p[k] += s.v[k] * dt;
      }
      var p = s.p;
      s.el.style.transform =
        "perspective(1100px) translate3d(" + p[0].toFixed(2) + "px," + p[1].toFixed(2) + "px,0) rotateX(" +
        p[2].toFixed(2) + "deg) rotateY(" + p[3].toFixed(2) + "deg) rotateZ(" + p[4].toFixed(2) +
        "deg) scale(" + p[5].toFixed(4) + ")";
    }
  }
  requestAnimationFrame(frame);

  /* ---- pointer: lean, pop, glare, squish (mouse only) ---- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    S.forEach(function (s) {
      var el = s.el;
      el.addEventListener("pointermove", function (ev) {
        if (ev.pointerType !== "mouse") return;
        var r = el.getBoundingClientRect();
        var nx = (ev.clientX - r.left) / r.width, ny = (ev.clientY - r.top) / r.height;
        s.hov = true;
        s.hx = clamp((nx - 0.5) * 2, -1, 1);
        s.hy = clamp((ny - 0.5) * 2, -1, 1);
        el.style.setProperty("--tm-x", (nx * 100).toFixed(1) + "%");
        el.style.setProperty("--tm-y", (ny * 100).toFixed(1) + "%");
        el.style.setProperty("--tm-g", "1");
      });
      el.addEventListener("pointerleave", function () {
        s.hov = false;
        s.press = false;
        s.hx = s.hy = 0;
        el.style.setProperty("--tm-g", "0");
      });
      el.addEventListener("pointerdown", function (ev) {
        if (ev.pointerType === "mouse") s.press = true;
      });
      window.addEventListener("pointerup", function () {
        s.press = false;
      });
    });
  }
})();
