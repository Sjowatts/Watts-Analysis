/* Watts Analysis — scroll backdrop.

   A fixed, dimmed WebGL layer behind the page. Scrolling rolls it forward through a loop of
   scenes: the data visual, then pitch and court drawings for each sport the site covers.
   Every roll is a set of vertical slats flipping over on staggered delays, with a thin blue
   seam and a sideways colour split while they move. Between rolls the scene keeps drifting
   slowly, so the backdrop is never still. Scrolling down always brings a new scene;
   scrolling back up runs the same loop in reverse.

   The effect is original to this site; the scenes are the site's own artwork.

   Progressive enhancement, like site.js: with WebGL2 missing, reduced motion on,
   or if anything below throws, the page renders exactly as before and no canvas is left behind. */
(function () {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var sections = document.querySelectorAll("main > section");
  if (sections.length < 2) return;

  // Scene order is the order of the loop. dim pulls each one down so text stays readable.
  var SCENES = [
    { src: "assets/background.jpg", dim: 0.62 },
    { src: "assets/covers/football.svg", dim: 1.15 },
    { src: "assets/covers/basketball.svg", dim: 1.15 },
    { src: "assets/covers/rugby.svg", dim: 1.15 },
    { src: "assets/covers/cricket.svg", dim: 1.15 },
    { src: "assets/covers/netball.svg", dim: 1.15 },
    { src: "assets/covers/taekwondo.svg", dim: 1.15 },
  ];
  var PX_PER_ROLL = 1.15; // viewport heights of scrolling for one roll to the next scene
  var FRAME_MS = 1000 / 30; // the drift is slow; 30 fps is plenty and kind to laptops and phones

  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:0;transition:opacity 700ms ease";

  // The sections paint solid black over anything behind them; let the backdrop show through while it runs.
  // Tiles (cards, content panels, the closing call to action) keep their own fills.
  var seeThrough = document.createElement("style");
  seeThrough.textContent =
    "main > section:not(.project-cta):not(.content-panel){background:transparent}";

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
      "uniform vec2 uDim; uniform float uProgress, uAspect, uA1, uA2, uT, uS, uSeed1, uSeed2;",
      "float hash(float n){return fract(sin(n*91.345)*43758.5453);}",
      // cover-fit like background-size: cover, slightly zoomed, drifting with time and with scroll
      "vec2 cover(vec2 uv,float ia,float seed){",
      "  vec2 c=uv-.5; if(uAspect>ia) c.y*=ia/uAspect; else c.x*=uAspect/ia;",
      "  c/=1.09;",
      "  c+=vec2(sin(uT*.06+seed*2.1), cos(uT*.045+seed*1.3))*.02;",
      "  c.y+=sin(uS*.8+seed)*.012;",
      "  return c+.5;}",
      // read the two scenes as one strip that has been rolled by the slat
      "vec3 sceneA(float x,float y){return textureLod(tScene1,cover(vec2(x,y),uA1,uSeed1),0.).rgb;}",
      "vec3 sceneB(float x,float y){return textureLod(tScene2,cover(vec2(x,y),uA2,uSeed2),0.).rgb;}",
      "vec3 strip(float x,float ys,float soft){",
      // a short cross-fade across the seam so the edge never looks cut
      "  float w=smoothstep(-soft,soft,ys);",             // 0 = scene B side, 1 = scene A side
      "  vec3 a=sceneA(x,clamp(ys,0.,1.)); vec3 b=sceneB(x,clamp(ys+1.,0.,1.));",
      "  return mix(b,a,w);}",
      "void main(){",
      "  float N=clamp(floor(uAspect*9.),5.,18.);",
      "  float k=floor(vUv.x*N);",
      "  float d=.65*hash(k)+.35*(k/(N-1.));",
      "  float lp=clamp((uProgress*1.6-d)/.6,0.,1.);",
      "  float e=lp*lp*(3.-2.*lp);",
      "  float act=sin(3.14159265*lp);",
      "  float ys=vUv.y-e;",
      "  float sh=(mod(k,2.)*2.-1.)*.014*act;",
      "  float soft=.012+.02*act;",
      "  vec3 col=vec3(strip(vUv.x+sh,ys,soft).r, strip(vUv.x,ys,soft).g, strip(vUv.x-sh,ys,soft).b);",
      "  float dim=mix(uDim.y,uDim.x,smoothstep(-.02,.02,ys));",
      "  col*=dim; col=col/(1.+.9*col);",
      "  col+=vec3(.16,.59,1.)*exp(-abs(ys)*70.)*act*.75;",
      "  float gx=fract(vUv.x*N); float gap=smoothstep(0.,.02,gx)*smoothstep(1.,.98,gx);",
      "  col*=mix(1.,gap,act*.85);",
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
    ["tScene1", "tScene2", "uProgress", "uAspect", "uA1", "uA2", "uDim", "uT", "uS", "uSeed1", "uSeed2"].forEach(
      function (n) {
        U[n] = gl.getUniformLocation(prog, n);
      }
    );
    gl.bindVertexArray(gl.createVertexArray());

    /* ---------- scenes ---------- */
    var scenes = []; // loaded scenes only, in loop order
    var pending = SCENES.length;

    function upload(img, vector) {
      var source = img;
      if (vector) {
        // rasterise the drawing at 2x so its lines stay crisp when stretched across a big screen
        var c = document.createElement("canvas");
        c.width = 2048;
        c.height = 1152;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        source = c;
      }
      var t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return { tex: t, aspect: source.width / source.height };
    }

    SCENES.forEach(function (def, i) {
      var img = new Image();
      img.onload = function () {
        if (disabled) return;
        try {
          var s = upload(img, /\.svg$/.test(def.src));
          s.dim = def.dim;
          s.order = i;
          scenes.push(s);
        } catch (e) {
          // a scene that cannot be uploaded is skipped; the rest still play
        }
        done();
      };
      img.onerror = done; // a missing scene is skipped, not fatal
      img.src = def.src;
    });

    function done() {
      if (--pending) return;
      if (disabled) return;
      scenes.sort(function (a, b) {
        return a.order - b.order;
      });
      if (scenes.length < 2) return bail();
      ready();
    }

    /* ---------- scroll -> position ---------- */
    // s counts rolls: scrolling down always moves on to a new scene, whatever the page length.
    function scrollPos() {
      return (
        Math.max(0, window.pageYOffset || document.documentElement.scrollTop || 0) /
        (window.innerHeight * PX_PER_ROLL)
      );
    }

    var W = 0, H = 0, cur = 0, last = 0, tick = 0, t0 = 0;
    function resize() {
      W = canvas.width = Math.max(2, Math.floor(window.innerWidth));
      H = canvas.height = Math.max(2, Math.floor(window.innerHeight));
      gl.viewport(0, 0, W, H);
    }

    function draw(now) {
      if (disabled) return;
      requestAnimationFrame(draw);
      if (now - tick < FRAME_MS) return;
      tick = now;
      var dt = Math.min(0.1, (now - last) / 1000 || 0.016);
      last = now;
      var target = scrollPos();
      cur += (target - cur) * (1 - Math.exp(-dt * 5)); // glide toward the scroll position

      var n = scenes.length;
      var idx = Math.floor(cur);
      var p = cur - idx;
      // hold each scene for a beat at both ends of a roll, then flip in between
      var q = Math.min(1, Math.max(0, (p - 0.14) / 0.72));
      var a = scenes[idx % n], b = scenes[(idx + 1) % n];

      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.tex); gl.uniform1i(U.tScene1, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b.tex); gl.uniform1i(U.tScene2, 1);
      gl.uniform1f(U.uProgress, q);
      gl.uniform1f(U.uAspect, W / H);
      gl.uniform1f(U.uA1, a.aspect);
      gl.uniform1f(U.uA2, b.aspect);
      gl.uniform2f(U.uDim, a.dim, b.dim);
      gl.uniform1f(U.uT, (now - t0) / 1000);
      gl.uniform1f(U.uS, cur);
      gl.uniform1f(U.uSeed1, a.order);
      gl.uniform1f(U.uSeed2, b.order);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function ready() {
      document.head.appendChild(seeThrough);
      document.body.appendChild(canvas);
      resize();
      cur = scrollPos();
      t0 = last = performance.now();
      requestAnimationFrame(draw);
      requestAnimationFrame(function () {
        canvas.style.opacity = "1";
      });
      window.addEventListener("resize", resize);
      canvas.addEventListener("webglcontextlost", function (e) {
        e.preventDefault();
        bail();
      });
    }
  }
})();
