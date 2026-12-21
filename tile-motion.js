/* Watts Analysis — tile motion.

   Gives the page's tiles (cards, panels, asides) their own movement, on top of the backdrop:
   - Scroll: tiles drift at slightly different speeds by column, slide in from the sides and
     grow to full size as they reach the middle of the screen, and trail the scroll a little
     when you move fast, then settle.
   - Pointer: on a mouse, a hovered tile leans toward the cursor in 3D and catches a soft glare.

   Only the individual `translate` and `scale` properties are used while scrolling, so this never
   fights the existing fade-in (which owns `transform`). With reduced motion on, or if anything
   throws, the tiles stay exactly where the stylesheet puts them. */
(function () {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var main = document.querySelector("main");
  if (!main) return;

  var tiles = [];
  var css = document.createElement("style");
  css.textContent =
    ".tm-rel{position:relative}" +
    ".tm-tile::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;" +
    "opacity:var(--tm-g,0);transition:opacity 260ms ease;" +
    "background:radial-gradient(circle 340px at var(--tm-x,50%) var(--tm-y,50%),rgba(255,255,255,.10),transparent 70%)}";

  function find() {
    var out = [];
    var all = main.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.closest(".filter-bar, .site-header, header")) continue;
      var isCard = el.classList.contains("project-card");
      if (!isCard) {
        if (el.tagName === "SECTION" && !el.classList.contains("content-panel")) continue;
        if (el.classList.contains("project-cta") || el.querySelector("iframe")) continue;
        var r = el.getBoundingClientRect();
        if (r.width < 200 || r.height < 110) continue;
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

  try {
    tiles = find();
  } catch (e) {
    return;
  }
  if (!tiles.length) return;

  document.head.appendChild(css);
  var state = tiles.map(function (el) {
    el.classList.add("tm-tile");
    if (getComputedStyle(el).position === "static") el.classList.add("tm-rel");
    return { el: el, lag: 0, hov: false, px: 0, py: 0, tx: 0, ty: 0 };
  });

  var vh = window.innerHeight, vw = window.innerWidth;
  var lastY = window.pageYOffset, vel = 0, lastT = performance.now(), activeUntil = 0, raf = 0;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  function frame(now) {
    raf = 0;
    var dt = Math.min(0.05, (now - lastT) / 1000 || 0.016);
    lastT = now;
    var y = window.pageYOffset;
    var inst = (y - lastY) / Math.max(dt, 0.001); // px/s
    lastY = y;
    vel += (inst - vel) * (1 - Math.exp(-dt * 10));

    // read everything first, then write, so the browser lays out once
    var rects = state.map(function (s) { return s.el.getBoundingClientRect(); });
    var busy = Math.abs(vel) > 8;

    state.forEach(function (s, i) {
      var r = rects[i];
      if (r.width === 0) return;
      var c = r.top + r.height / 2;
      if (c < -vh * 0.6 || c > vh * 1.6) return;                       // far off screen: leave it be
      var e = clamp((c - vh / 2) / (vh * 0.6), -1, 1);                  // -1 above, +1 below the middle
      var mid = r.left + r.width / 2;
      var side = mid < vw * 0.4 ? -1 : mid > vw * 0.6 ? 1 : 0;          // left, centre, right column
      var depth = side < 0 ? 0.035 : side > 0 ? 0.06 : 0.045;
      var target = clamp(-vel * 0.012 * (side === 0 ? 0.6 : side < 0 ? 1 : 1.5), -16, 16);
      s.lag += (target - s.lag) * (1 - Math.exp(-dt * 9));
      var ty = clamp(-(c - vh / 2) * depth, -10, 10) + s.lag;
      var tx = side * 14 * Math.abs(e);                                 // columns close in as they arrive
      var sc = 1 - 0.035 * Math.pow(Math.abs(e), 1.5) + (s.hov ? 0.012 : 0);
      s.el.style.translate = tx.toFixed(2) + "px " + ty.toFixed(2) + "px";
      s.el.style.scale = sc.toFixed(4);
      if (Math.abs(s.lag) > 0.05) busy = true;
    });

    // pointer tilt eases toward its target on its own
    state.forEach(function (s) {
      if (!s.tilting) return;
      s.px += (s.tx - s.px) * (1 - Math.exp(-dt * 14));
      s.py += (s.ty - s.py) * (1 - Math.exp(-dt * 14));
      if (!s.hov && Math.abs(s.px) < 0.01 && Math.abs(s.py) < 0.01) {
        s.tilting = false;
        s.el.style.transform = "";
        s.el.style.transition = "";
        return;
      }
      s.el.style.transform =
        "perspective(1000px) rotateX(" + (-s.py * 5).toFixed(2) + "deg) rotateY(" + (s.px * 6).toFixed(2) + "deg)";
      busy = true;
    });

    if (busy || now < activeUntil) wake();
  }

  function wake() {
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function poke(ms) {
    activeUntil = performance.now() + ms;
    wake();
  }

  window.addEventListener("scroll", function () { poke(400); }, { passive: true });
  window.addEventListener("resize", function () {
    vh = window.innerHeight;
    vw = window.innerWidth;
    poke(200);
  });

  /* ---- pointer: lean toward the cursor, with a glare (mouse only) ---- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    state.forEach(function (s) {
      var el = s.el;
      el.addEventListener("pointermove", function (ev) {
        if (ev.pointerType !== "mouse") return;
        var r = el.getBoundingClientRect();
        var nx = (ev.clientX - r.left) / r.width, ny = (ev.clientY - r.top) / r.height;
        s.tx = (nx - 0.5) * 2;
        s.ty = (ny - 0.5) * 2;
        el.style.setProperty("--tm-x", (nx * 100).toFixed(1) + "%");
        el.style.setProperty("--tm-y", (ny * 100).toFixed(1) + "%");
        el.style.setProperty("--tm-g", "1");
        if (!s.tilting) {
          s.tilting = true;
          el.style.transition = "none"; // take over from the fade-in's slow transform transition
        }
        s.hov = true;
        poke(300);
      });
      el.addEventListener("pointerleave", function () {
        s.hov = false;
        s.tx = 0;
        s.ty = 0;
        el.style.setProperty("--tm-g", "0");
        poke(700);
      });
    });
  }

  poke(300);
})();
