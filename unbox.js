// The opening scene: a kraft takeaway box sealed with the tape logo.
// As the visitor scrolls, the tape peels back, the flaps open, and notes rise out of the box.
{
  const section = document.getElementById("unbox");
  const box = section.querySelector(".box");
  const rig = section.querySelector(".rig");
  const shadow = section.querySelector(".shadow");
  const seal = section.querySelector(".seal");
  const slips = [...section.querySelectorAll(".slip")];
  const beats = [...section.querySelectorAll(".beat")];
  const pick = (cls) => section.querySelector(cls);
  const walls = { front: pick(".wall-front"), back: pick(".wall-back"), left: pick(".wall-left"), right: pick(".wall-right") };
  const flaps = { front: pick(".flap-front"), back: pick(".flap-back"), left: pick(".flap-left"), right: pick(".flap-right") };
  const tapeShadow = section.querySelector(".tape-shadow");
  const overlap = section.querySelector(".flap-back .overlap");
  // light comes from above, a little from the front and left; faces turned away from it get darker
  const LIGHT = (() => { const v = [-0.28, 0.42, 0.86], n = Math.hypot(...v); return v.map((x) => x / n); })();
  const shadeX = (beta) => { const r = (beta * Math.PI) / 180; return 1 - Math.abs(-Math.sin(r) * LIGHT[1] + Math.cos(r) * LIGHT[2]); };
  const shadeY = (gamma) => { const r = (gamma * Math.PI) / 180; return 1 - Math.abs(Math.sin(r) * LIGHT[0] + Math.cos(r) * LIGHT[2]); };
  const shadeOf = (el) => el.querySelector(".shade");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
  const seg = (p, a, b) => ease(clamp((p - a) / (b - a)));
  const lerp = (a, b, t) => a + (b - a) * t;
  const px = (n) => n.toFixed(1) + "px";
  const set = (el, css) => Object.assign(el.style, css);

  // ---------- Build the box: walls lean out by TILT degrees, like a fold-top takeaway box ----------
  const TILT = 12;
  const SEGS = 14; // tape strips
  let G = {};
  const strips = [];

  function build() {
    const cs = getComputedStyle(box);
    const W = parseFloat(cs.getPropertyValue("--w")), D = parseFloat(cs.getPropertyValue("--d")), L = parseFloat(cs.getPropertyValue("--l"));
    const a = (TILT * Math.PI) / 180, o = L * Math.sin(a), h = L * Math.cos(a);
    const Wr = W + 2 * o, Dr = D + 2 * o;
    G = { h, W, D };
    const wall = (el, css, clip) => { set(el, css); el.querySelector(".face").style.clipPath = clip; };
    wall(walls.front, { left: px(-o), top: px(D), width: px(Wr), height: px(L), transformOrigin: "top", transform: `rotateX(${90 - TILT}deg)` },
      `polygon(${px(o)} 0, ${px(W + o)} 0, 100% 100%, 0 100%)`);
    wall(walls.back, { left: px(-o), top: px(-L), width: px(Wr), height: px(L), transformOrigin: "bottom", transform: `rotateX(${-(90 - TILT)}deg)` },
      `polygon(0 0, 100% 0, ${px(W + o)} 100%, ${px(o)} 100%)`);
    wall(walls.left, { left: px(-L), top: px(-o), width: px(L), height: px(Dr), transformOrigin: "right", transform: `rotateY(${90 - TILT}deg)` },
      `polygon(0 0, 100% ${px(o)}, 100% ${px(D + o)}, 0 100%)`);
    wall(walls.right, { left: px(W), top: px(-o), width: px(L), height: px(Dr), transformOrigin: "left", transform: `rotateY(${-(90 - TILT)}deg)` },
      `polygon(0 ${px(o)}, 100% 0, 100% 100%, 0 ${px(D + o)})`);
    shadeOf(walls.front).style.opacity = (shadeX(90 - TILT) * 0.42).toFixed(3);
    shadeOf(walls.back).style.opacity = (shadeX(-(90 - TILT)) * 0.38).toFixed(3);
    shadeOf(walls.left).style.opacity = (shadeY(90 - TILT) * 0.5).toFixed(3);
    shadeOf(walls.right).style.opacity = (shadeY(-(90 - TILT)) * 0.46).toFixed(3);
    const F = Dr * 0.57, S = Wr * 0.3;
    set(flaps.front, { left: "0", top: px(L), width: px(Wr), height: px(F), transformOrigin: "top" });
    set(flaps.back, { left: "0", top: px(-F), width: px(Wr), height: px(F), transformOrigin: "bottom" });
    set(flaps.left, { top: "0", left: px(-S), width: px(S), height: px(Dr), transformOrigin: "right" });
    set(flaps.right, { top: "0", left: px(L), width: px(S), height: px(Dr), transformOrigin: "left" });

    // tape: a chain of strips, each hinged on the one before, so the free end can curl back
    seal.innerHTML = "";
    strips.length = 0;
    const tw = seal.offsetWidth, th = seal.offsetHeight, sw = tw / SEGS;
    let parent = seal;
    for (let i = 0; i < SEGS; i++) {
      const s = document.createElement("div");
      s.className = "seg";
      set(s, { left: i === 0 ? "0" : px(sw - 0.6), width: px(sw + 0.6), transformOrigin: "left center" });
      s.innerHTML = `<i class="f" style="background-size:${px(tw)} ${px(th)};background-position:${px(-i * sw)} 0"></i><i class="b"></i>`;
      parent.appendChild(s);
      strips.push(s);
      parent = s;
    }
  }

  // ---------- Draw one moment of the scroll (p from 0 to 1) ----------
  function draw(p) {
    const { h } = G;
    const mobile = innerWidth < 860;

    // camera: tilts down to look into the box once it's open
    const c = seg(p, 0.34, 0.62);
    const R = lerp(56, 30, c), Z = lerp(-12, -3, c);
    rig.style.transform = `translateY(${lerp(0, mobile ? 95 : 0, c)}px) rotateX(${R}deg) rotateZ(${Z}deg) scale(${lerp(1, mobile ? 0.8 : 0.86, c)})`;
    shadow.style.opacity = String(lerp(1, 0.75, c));

    // 1. the tape peels back from its right end and curls over itself, then lifts away
    const t = clamp((p - 0.02) / 0.16);            // peel progress
    const front = (1 - t) * SEGS;                   // strips to the right of this are lifted
    // each strip bends by its share of a smooth 150° fold centred on the peel line,
    // so the lifted part curls back over the tape without jumps
    const fold = (x) => ease(clamp(x / 2.2));
    strips.forEach((s, i) => {
      const bend = -150 * (fold(i + 1 - front) - fold(i - front));
      s.style.transform = `rotateY(${bend.toFixed(2)}deg)`;
    });
    const fly = seg(p, 0.17, 0.22);
    seal.style.transform = `translateZ(${h + 14 + fly * 120}px) rotateZ(${-4 - fly * 8}deg) translateX(${-fly * 60}px)`;
    seal.style.opacity = String(1 - seg(p, 0.17, 0.21));

    // 2. flaps: front, then back, then the side wings
    const C = 90 + TILT, O = 50 - TILT, B = 90 - TILT;
    const af = lerp(C - 3, -O, seg(p, 0.15, 0.29));
    const ab = lerp(-(C - 1.5), O, seg(p, 0.21, 0.35));
    const sw = seg(p, 0.28, 0.42);
    const al = lerp(C + 2, -O, sw), ar = lerp(-(C + 2), O, sw);
    flaps.front.style.transform = `rotateX(${af}deg)`;
    flaps.back.style.transform = `rotateX(${ab}deg)`;
    flaps.left.style.transform = `rotateY(${al}deg)`;
    flaps.right.style.transform = `rotateY(${ar}deg)`;
    // each flap darkens as it turns away from the light
    shadeOf(flaps.front).style.opacity = (shadeX(B + af) * 0.55).toFixed(3);
    flaps.back.querySelector(".shade").setAttribute("fill-opacity", (shadeX(-B + ab) * 0.5).toFixed(3));
    shadeOf(flaps.left).style.opacity = (shadeY(B + al) * 0.55).toFixed(3);
    shadeOf(flaps.right).style.opacity = (shadeY(-B + ar) * 0.55).toFixed(3);
    overlap.setAttribute("opacity", String(1 - seg(p, 0.15, 0.2)));
    tapeShadow.style.transform = `translateZ(${px(h + 12)})`;
    tapeShadow.style.opacity = String(1 - clamp(t * 1.6));

    // the note rises out and grows big
    slips.forEach((el) => {
      const up = seg(p, 0.4, 0.66);
      const z = lerp(h * 0.3, h + (mobile ? 70 : 110), up);
      const grow = lerp(0.8, mobile ? 1.25 : 1.42, seg(p, 0.48, 0.74));
      el.style.opacity = String(clamp((p - 0.4) / 0.08));
      el.style.transform = `translateY(${px(G.D * 0.08)}) translateZ(${px(z)}) rotateZ(${-Z - 2}deg) rotateX(${-R}deg) scale(${grow.toFixed(3)})`;
    });

    // captions on the left: the headline, then the call to action at the end
    const windows = mobile ? [[-1, 0, 0.22, 0.3], [0.66, 0.74, 2, 3]] : [[-1, 0, 0.6, 0.66], [0.66, 0.74, 2, 3]];
    beats.forEach((el, i) => {
      const [a, b, c2, d] = windows[i];
      const o = Math.min(clamp((p - a) / (b - a)), 1 - clamp((p - c2) / (d - c2)));
      el.style.opacity = String(o);
      el.style.transform = `translateY(${(1 - o) * 14}px)`;
      el.style.pointerEvents = o > 0.5 ? "auto" : "none";
      el.setAttribute("aria-hidden", o > 0.5 ? "false" : "true");
    });
  }

  let queued = false;
  function update() {
    queued = false;
    const r = section.getBoundingClientRect();
    const total = section.offsetHeight - innerHeight;
    draw(total > 0 ? clamp(-r.top / total) : 1);
  }
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };

  build();
  if (reduce) {
    draw(1); // no animation: show the open box with the last note and the call to action
  } else {
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", () => { build(); request(); });
    update();
  }
}
