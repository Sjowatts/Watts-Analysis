/* Watts Analysis — scroll transition backdrop (home page).

   A fixed, dimmed WebGL layer behind the page. As each section arrives, the backdrop rolls
   to the next image: the screen is cut into vertical slats, and each slat rolls over like a
   departure board, on its own staggered delay. A thin blue seam travels with each roll,
   and the slats split the colour channels sideways while they move. The images are the site's own.

   The effect is original to this site. Everything here is written for it.

   Progressive enhancement, like site.js: with JS or WebGL2 off, with reduced motion on,
   or if anything below throws, the page renders exactly as before and no canvas is left behind. */
(function () {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var sections = Array.prototype.slice.call(document.querySelectorAll("main > section"));
  if (sections.length < 2) return;

  var IMAGES = ["assets/background.jpg", "assets/thumbnails/braintree-opposition-footage.jpg"];
  // How far each image is pulled down so text stays readable: the data visual is already dark, the pitch photo is not.
  var DIMS = [0.62, 0.42];

  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:0;transition:opacity 700ms ease";

  // The sections paint solid black over anything behind them; let the backdrop show through while it runs.
  // (Cards and tiles keep their own fills, so text still sits on opaque surfaces where the design wants them.)
  var seeThrough = document.createElement("style");
  seeThrough.textContent = "main > section:not(.project-cta):not(.content-panel){background:transparent}";

  var gl;
  var disabled = false;
  function bail() {
    disabled = true;
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    if (seeThrough.parentNode) seeThrough.parentNode.removeChild(seeThrough);
  }

  try {
    gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    start();
  } catch (e) {
    bail();
  }

  function start() {
    /* ---------- shaders ---------- */
    var VERT =
      "#version 300 es\nout vec2 vUv;\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vUv=p;gl_Position=vec4(p*2.0-1.0,0.0,1.0);}";

    var FRAG = [
      "#version 300 es",
      "precision highp float; in vec2 vUv; out vec4 o;",
      "uniform sampler2D tScene1, tScene2;",
      "uniform vec2 uDim; uniform float uProgress, uAspect, uA1, uA2;",
      "float hash(float n){return fract(sin(n*91.345)*43758.5453);}",
      // cover-fit an image of aspect ia into the viewport, like background-size: cover
      "vec2 cover(vec2 uv,float ia){vec2 c=uv-.5; if(uAspect>ia) c.y*=ia/uAspect; else c.x*=uAspect/ia; return c+.5;}",
      // read one scene, at a position on a two-image 'strip' that has been rolled by the slat
      "vec3 strip(float x,float ys){",
      "  if(ys>=0.) return textureLod(tScene1,cover(vec2(x,ys),uA1),0.).rgb;",
      "  return textureLod(tScene2,cover(vec2(x,ys+1.),uA2),0.).rgb;}",
      "void main(){",
      // slats: about one per 9% of the aspect ratio, clamped so phones still get a handful
      "  float N=clamp(floor(uAspect*9.),5.,18.);",
      "  float k=floor(vUv.x*N);",
      // each slat starts at its own time: mostly random, with a gentle left-to-right lean
      "  float d=.65*hash(k)+.35*(k/(N-1.));",
      "  float lp=clamp((uProgress*1.6-d)/.6,0.,1.);",          // p=0 -> every slat at 0, p=1 -> every slat at 1
      "  float e=lp*lp*(3.-2.*lp);",
      "  float act=sin(3.14159265*lp);",                         // 0 at rest, 1 mid-roll
      "  float ys=vUv.y-e;",                                     // seam sits where ys==0
      // channel split: alternate slats push red and blue in opposite directions
      "  float sh=(mod(k,2.)*2.-1.)*.014*act;",
      "  vec3 col=vec3(strip(vUv.x+sh,ys).r, strip(vUv.x,ys).g, strip(vUv.x-sh,ys).b);",
      // dim whichever image is showing, blended across the seam
      "  float dim=mix(uDim.x,uDim.y,smoothstep(.02,-.02,ys));",
      "  col*=dim; col=col/(1.+.9*col);",                         // compress highlights so bright sky never reads as a white bar
      // blue seam glow, and darkened gaps between slats, both only while a slat is moving
      "  col+=vec3(.16,.59,1.)*exp(-abs(ys)*70.)*act*.75;",
      "  float gx=fract(vUv.x*N); float gap=smoothstep(0.,.02,gx)*smoothstep(1.,.98,gx);",
      "  col*=mix(1.,gap,act*.85);",
      // soft vignette, plus extra weight on the left on wide screens where the copy sits
      "  vec2 v=(vUv-.5)*vec2(uAspect*.55,1.); col*=1.-.55*dot(v,v)*1.6;",
      "  col*=mix(1.,mix(.6,1.,smoothstep(.0,.9,vUv.x)),clamp(uAspect-1.,0.,1.));",
      "  o=vec4(clamp(col,0.,1.),1.);",
      "}",
    ].join("\n");

    function compile(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }
    var prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    var U = {};
    ["tScene1", "tScene2", "uProgress", "uAspect", "uA1", "uA2", "uDim"].forEach(function (n) {
      U[n] = gl.getUniformLocation(prog, n);
    });
    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    /* ---------- images ---------- */
    var imgTex = [];
    var imgAsp = [];
    var loaded = 0;
    IMAGES.forEach(function (src, i) {
      var img = new Image();
      img.onload = function () {
        if (disabled) return;
        var t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        imgTex[i] = t;
        imgAsp[i] = img.naturalWidth / img.naturalHeight;
        if (++loaded === IMAGES.length) ready();
      };
      img.onerror = bail; // a missing image means the effect has nothing to show: leave the page as it was
      img.src = src;
    });

    /* ---------- scroll -> position ---------- */
    // pos counts how many section boundaries have scrolled through the viewport (0 .. sections-1).
    // Boundary i starts moving when section i's top is 95% down the viewport and finishes 80% of a viewport later.
    function scrollPos() {
      var vh = window.innerHeight, pos = 0;
      for (var i = 1; i < sections.length; i++) {
        var top = sections[i].getBoundingClientRect().top;
        pos += Math.min(1, Math.max(0, (vh * 0.95 - top) / (vh * 0.8)));
      }
      return pos;
    }

    var W = 0, H = 0, cur = 0, target = 0, last = 0, raf = 0, started = false;
    function resize() {
      W = canvas.width = Math.max(2, Math.floor(window.innerWidth));
      H = canvas.height = Math.max(2, Math.floor(window.innerHeight));
      gl.viewport(0, 0, W, H);
    }

    function draw(now) {
      raf = 0;
      if (disabled) return;
      var dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      target = scrollPos();
      cur += (target - cur) * (1 - Math.exp(-dt * 7)); // ease toward the scroll position
      if (Math.abs(target - cur) < 0.0008) cur = target;

      var idx = Math.min(sections.length - 2, Math.floor(cur));
      var p = Math.min(1, Math.max(0, cur - idx));
      var a = idx % IMAGES.length, b = (idx + 1) % IMAGES.length;

      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, imgTex[a]); gl.uniform1i(U.tScene1, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, imgTex[b]); gl.uniform1i(U.tScene2, 1);
      gl.uniform1f(U.uProgress, p);
      gl.uniform1f(U.uAspect, W / H);
      gl.uniform1f(U.uA1, imgAsp[a]);
      gl.uniform1f(U.uA2, imgAsp[b]);
      gl.uniform2f(U.uDim, DIMS[a], DIMS[b]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (cur !== target) wake(); // keep going until the eased position catches up, then go idle
    }
    function wake() {
      if (!raf && started && !disabled) raf = requestAnimationFrame(draw);
    }

    function ready() {
      if (disabled) return;
      document.head.appendChild(seeThrough);
      document.body.appendChild(canvas);
      resize();
      started = true;
      cur = target = scrollPos();
      last = performance.now();
      draw(last);
      requestAnimationFrame(function () {
        canvas.style.opacity = "1";
      });
      window.addEventListener("scroll", wake, { passive: true });
      window.addEventListener("resize", function () {
        resize();
        wake();
      });
      canvas.addEventListener("webglcontextlost", function (e) {
        e.preventDefault();
        bail();
      });
    }
  }
})();
