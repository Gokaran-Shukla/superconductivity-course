/* Topic widgets: one function per ":::widget name args" block. Each receives (element, argString).
 * All numbers come from the formulas of the module that shows the widget. */
(function () {
  "use strict";
  const W = (window.SCWidgets = window.SCWidgets || {});
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const PI = Math.PI, PHI0 = 2.067833848e-15, KB = 1.380649e-23, QE = 1.602176634e-19, HP = 6.62607015e-34;
  const redraws = [];
  new MutationObserver(() => redraws.forEach((f) => { try { f(); } catch (e) { /* gone */ } })).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const linspace = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));
  const fx = (v, d = 2) => Number(v).toFixed(d);
  const sig = (v) => (v === 0 ? "0" : Math.abs(v) >= 1e4 || Math.abs(v) < 1e-3 ? Number(v).toExponential(1) : String(+Number(v).toPrecision(3)));

  /* frame with sliders and canvases.  ctl: [key, label, min, max, step, value, format]; plots: [[w, h], ...] */
  function frame(el, title, sub, ctl, plots, draw, extra) {
    el.innerHTML = `<div class="w-head"><span class="w-tag">Interactive</span><b>${title}</b></div><div class="muted small">${sub}</div>` +
      `<div class="w-body">${extra || ""}<div class="w-ctl"></div><div class="${plots.length > 1 ? "w-grid2" : ""} w-plots"></div><p class="w-say"></p></div>`;
    const v = {}, box = el.querySelector(".w-ctl"), outs = [];
    ctl.forEach(([k, label, lo, hi, st, val, f]) => {
      v[k] = val;
      const id = "w" + Math.random().toString(36).slice(2);
      box.insertAdjacentHTML("beforeend", `<label for="${id}">${label}</label><input id="${id}" type="range" min="${lo}" max="${hi}" step="${st}" value="${val}"><b></b>`);
      const inp = box.querySelector("#" + id), out = inp.nextElementSibling, show = () => { out.textContent = f ? f(v[k]) : fx(v[k]); };
      outs.push(show);
      inp.addEventListener("input", () => { v[k] = +inp.value; show(); go(); });
    });
    const cs = plots.map(([w, h, fix]) => {
      const c = document.createElement("canvas"); c.className = "w-canvas"; c.style.maxWidth = w + "px"; c.style.aspectRatio = `${w} / ${h}`;
      el.querySelector(".w-plots").appendChild(c); return { c, w, h, w0: w, h0: h, fix: fix || w < 560 };
    });
    const say = el.querySelector(".w-say");
    function go() {
      cs.forEach((p) => {
        if (!p.fix) { const a = p.c.parentElement.clientWidth || p.w0; p.w = Math.min(p.w0, Math.max(330, a)); p.h = p.h0 * Math.max(0.85, p.w / p.w0); p.c.style.aspectRatio = `${p.w} / ${p.h}`; }   // on a phone: fewer logical pixels, so labels stay readable
        const dpr = window.devicePixelRatio || 1, cw = p.c.clientWidth || p.w; p.c.width = cw * dpr; p.c.height = cw * p.h / p.w * dpr;
        p.ctx = p.c.getContext("2d"); p.ctx.setTransform(dpr * cw / p.w, 0, 0, dpr * cw / p.w, 0, 0);
      });
      say.innerHTML = draw(v, cs, go) || "";
    }
    outs.forEach((f) => f()); redraws.push(go); window.addEventListener("resize", go); go();
    return { v, go, el };
  }

  /* line plot: o = {x:[a,b], y:[a,b], xl, yl, s:[{p:[[x,y]...], c, w, dash, t}], v:[{x,t,c}], h:[...], dots:[{x,y,c,t}]} */
  function plot(p, o) {
    const { ctx: g, w, h } = p, L = 52, R = 12, T = 14, B = 38, col = (c) => css("--" + (c || "accent"));
    const X = (x) => L + (x - o.x[0]) / (o.x[1] - o.x[0]) * (w - L - R), Y = (y) => h - B - (y - o.y[0]) / (o.y[1] - o.y[0]) * (h - T - B);
    g.clearRect(0, 0, w, h); g.font = "12px system-ui"; g.lineWidth = 1; g.strokeStyle = css("--line"); g.fillStyle = css("--muted");
    const ticks = (a, b) => { const r = (b - a) / 4, m = Math.pow(10, Math.floor(Math.log10(r))), s = [1, 2, 2.5, 5, 10].map((k) => k * m).find((k) => k >= r * 0.8); const t = []; for (let k = Math.ceil(a / s - 1e-9); k * s <= b + 1e-9 * s; k++) t.push(k * s); return t; };
    ticks(...o.x).forEach((t) => { g.beginPath(); g.moveTo(X(t), T); g.lineTo(X(t), h - B); g.stroke(); g.textAlign = "center"; g.fillText(sig(+t.toPrecision(6)), X(t), h - B + 15); });
    ticks(...o.y).forEach((t) => { g.beginPath(); g.moveTo(L, Y(t)); g.lineTo(w - R, Y(t)); g.stroke(); g.textAlign = "right"; g.fillText(sig(+t.toPrecision(6)), L - 5, Y(t) + 4); });
    g.fillStyle = css("--ink"); g.textAlign = "center"; g.fillText(o.xl || "", (L + w - R) / 2, h - 6);
    g.save(); g.translate(12, (T + h - B) / 2); g.rotate(-PI / 2); g.fillText(o.yl || "", 0, 0); g.restore();
    g.save(); g.beginPath(); g.rect(L, T, w - L - R, h - T - B); g.clip();
    (o.area || []).forEach((a) => { g.fillStyle = col(a.c); g.globalAlpha = 0.14; g.beginPath(); a.p.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.closePath(); g.fill(); g.globalAlpha = 1; });
    (o.v || []).forEach((q) => { g.strokeStyle = col(q.c || "muted"); g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(q.x), T); g.lineTo(X(q.x), h - B); g.stroke(); g.setLineDash([]); });
    (o.h || []).forEach((q) => { g.strokeStyle = col(q.c || "muted"); g.setLineDash([4, 4]); g.beginPath(); g.moveTo(L, Y(q.y)); g.lineTo(w - R, Y(q.y)); g.stroke(); g.setLineDash([]); });
    (o.s || []).forEach((s) => {
      g.strokeStyle = col(s.c); g.lineWidth = s.w || 2.4; g.setLineDash(s.dash ? [6, 5] : []); g.beginPath(); let pen = false;
      s.p.forEach(([x, y]) => { if (!isFinite(y)) { pen = false; return; } const yy = Math.max(-2000, Math.min(2000, Y(y))); pen ? g.lineTo(X(x), yy) : g.moveTo(X(x), yy); pen = true; }); g.stroke(); g.setLineDash([]); g.lineWidth = 1;
    });
    (o.dots || []).forEach((d) => { g.fillStyle = col(d.c || "bad"); g.beginPath(); g.arc(X(d.x), Y(d.y), d.r || 5, 0, 2 * PI); g.fill(); });
    g.restore();
    g.textAlign = "left"; g.font = "600 12px system-ui";
    (o.v || []).forEach((q) => { if (q.t) { const right = X(q.x) > w - 80; g.textAlign = right ? "right" : "left"; g.fillStyle = col(q.c || "muted"); g.fillText(q.t, X(q.x) + (right ? -4 : 4), T + 12 + (q.dy || 0)); } });
    let ky = T + 14; const keys = (o.s || []).filter((s) => s.t); const kx = o.key === "left" ? L + 8 : w - R - 8;
    if (o.key !== "none") keys.forEach((s) => { g.fillStyle = col(s.c); g.textAlign = o.key === "left" ? "left" : "right"; g.fillText(s.t, kx, ky + (o.ky || 0)); ky += 15; });
    (o.dots || []).forEach((d) => { if (d.t) { g.fillStyle = col(d.c || "bad"); const rt = d.left || X(d.x) > w - 90; g.textAlign = rt ? "right" : "left"; g.fillText(d.t, X(d.x) + (rt ? -8 : 8), Y(d.y) - 7); } });
    return { X, Y };
  }
  const fn = (f, a, b, n = 200) => linspace(a, b, n).map((x) => [x, f(x)]);

  /* ---- shared physics ---- */
  function gap(t) {                                  // BCS weak coupling, Delta/kBTc, by bisection on Matsubara sums
    if (t >= 1) return 0; if (t < 0.03) return 1.7639;
    const rhs = (d) => { let s = 0; for (let n = 0; n < 400; n++) { const w = PI * t * (2 * n + 1); s += 1 / Math.hypot(w, d) - 1 / w; } const wm = PI * t * 800; s -= d * d / 2 / (2 * PI * t) / (2 * wm * wm); return 2 * PI * t * s - Math.log(t); };
    let a = 0, b = 2; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; rhs(m) > 0 ? (a = m) : (b = m); } return (a + b) / 2;
  }
  function dos(e, d, G) { // |Re z/sqrt(z^2-d^2)|, z = e - iG
    const re = e * e - G * G - d * d, im = -2 * e * G, r = Math.hypot(re, im), sr = Math.sqrt((r + re) / 2), si = (im < 0 ? -1 : 1) * Math.sqrt((r - re) / 2);
    const m = sr * sr + si * si; return m < 1e-14 ? 0 : Math.abs((e * sr - G * si) / m);
  }
  const fermi = (e, T) => 1 / (Math.exp(Math.max(-500, Math.min(500, e / T))) + 1);

  /* ---- R(T) and decay ---- */
  W.resistance = (el) => frame(el, "Cooling a wire", "A normal metal levels off at its residual resistance. A superconductor drops to zero at its critical temperature.",
    [["Tc", "critical temperature", 1, 20, 0.1, 9.2, (v) => fx(v, 1) + " K"], ["r0", "impurity resistance", 0.02, 0.6, 0.01, 0.15], ["T", "temperature now", 0.5, 40, 0.1, 25, (v) => fx(v, 1) + " K"]], [[560, 280]], (v, [p]) => {
      const n = (T) => v.r0 + Math.pow(T / 40, 3) * 0.6, s = (T) => (T < v.Tc ? 0 : n(T));
      plot(p, { x: [0, 40], y: [0, 1.25], xl: "temperature (K)", yl: "resistance (arbitrary)", s: [{ p: fn(n, 0, 40), c: "muted", dash: 1, t: "normal metal" }, { p: fn(s, 0, 40, 800), t: "superconductor" }], v: [{ x: v.Tc, t: "Tc", c: "warn" }], dots: [{ x: v.T, y: s(v.T) }] });
      return v.T < v.Tc ? "<b class='w-ok'>Superconducting.</b> The resistance is zero, not merely small: a current in a closed ring keeps flowing." : "<b>Normal state.</b> Electrons lose energy to impurities and lattice vibrations.";
    });

  /* ---- field around a sphere/cylinder; perfect conductor vs superconductor ---- */
  W.meissner = (el) => {
    let kind = "sc", order = "fc";
    const f = frame(el, "Superconductor or just a perfect conductor?", "Choose the material and the order of the two steps: cooling below Tc and switching on the field.", [], [[560, 330, 1]], (v, [p]) => {
      const out = kind === "sc" || order === "zfc", g = p.ctx, cx = 280, cy = 165, a = 62;
      g.clearRect(0, 0, 560, 330);
      g.fillStyle = css("--accent"); g.globalAlpha = 0.18; g.beginPath(); g.arc(cx, cy, a, 0, 2 * PI); g.fill(); g.globalAlpha = 1; g.strokeStyle = css("--accent"); g.lineWidth = 2; g.stroke();
      g.strokeStyle = css("--warn"); g.lineWidth = 1.6;
      // cylinder in a transverse field: flux function A = y (1 - a^2/r^2) outside
      for (let k = -9; k <= 9; k++) {
        const y0 = k * 17 + 8.5 * 0; g.beginPath(); let first = true;
        for (let x = -280; x <= 280; x += 4) {
          let y = y0;
          if (out) { // solve y (1 - a²/(x²+y²)) = y0
            if (k === 0) { if (Math.abs(x) < a) { first = true; continue; } y = 0; } else { let lo = Math.abs(y0), hi = Math.abs(y0) + a + 40; const F = (q) => q * (1 - a * a / (x * x + q * q)) - Math.abs(y0); if (Math.abs(x) < a) lo = Math.max(lo, Math.sqrt(a * a - x * x)); for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; F(m) < 0 ? (lo = m) : (hi = m); } y = Math.sign(k) * (lo + hi) / 2; }
          }
          first ? g.moveTo(cx + x, cy + y) : g.lineTo(cx + x, cy + y); first = false;
        }
        g.stroke();
      }
      g.fillStyle = css("--ink"); g.font = "600 13px system-ui"; g.textAlign = "center"; g.fillText(out ? "B = 0" : "B trapped", cx, cy + 4);
      return (kind === "sc" ? "<b>Superconductor.</b> The field is expelled in <b>both</b> orders. The final state doesn't depend on the history, so it is a true thermodynamic state (the Meissner effect)."
        : order === "zfc" ? "<b>Perfect conductor, cooled first.</b> The field can't enter, because induced currents never decay. It looks like a superconductor."
          : "<b>Perfect conductor, cooled in the field.</b> The flux that was inside stays inside. Zero resistance alone can't expel a field.");
    }, `<div class="w-row"><select class="k"><option value="sc">superconductor</option><option value="pc">ideal perfect conductor</option></select>
      <select class="o"><option value="fc">field first, then cool</option><option value="zfc">cool first, then field</option></select></div>`);
    el.querySelector(".k").onchange = (e) => { kind = e.target.value; f.go(); }; el.querySelector(".o").onchange = (e) => { order = e.target.value; f.go(); };
  };

  /* ---- field in a slab ---- */
  W.london = (el) => frame(el, "How deep does the field go?", "A slab in a parallel field. Change its thickness, the penetration depth at zero temperature and the temperature.",
    [["d", "slab thickness", 20, 1000, 5, 400, (v) => fx(v, 0) + " nm"], ["l", "λ at T = 0", 20, 300, 5, 50, (v) => fx(v, 0) + " nm"], ["t", "T / Tc", 0, 0.98, 0.01, 0.2]], [[380, 270], [380, 270]], (v, [p, q]) => {
      const lam = v.l / Math.sqrt(1 - Math.pow(v.t, 4)), c = Math.cosh(v.d / 2 / lam);
      plot(p, { x: [-v.d / 2, v.d / 2], y: [0, 1.1], xl: "position (nm)", yl: "B / applied field", s: [{ p: fn((x) => Math.cosh(x / lam) / c, -v.d / 2, v.d / 2) }] });
      plot(q, { x: [0, 1], y: [0, 6], xl: "T / Tc", yl: "λ(T) / λ(0)", s: [{ p: fn((t) => 1 / Math.sqrt(1 - t ** 4), 0, 0.999, 400), c: "warn" }], dots: [{ x: v.t, y: lam / v.l }] });
      return `λ(T) = <b>${fx(lam, 0)} nm</b>. The field in the middle is <b>${fx(100 / c, 1)}%</b> of the applied field. ${v.d < 2 * lam ? "This slab is thin: most of the field goes through, and it is only a weak diamagnet." : "The slab is thick enough to screen its inside."}`;
    });

  /* ---- coherence length vs mean free path ---- */
  W.dirty = (el) => frame(el, "Adding impurities", "A shorter mean free path makes the coherence length shorter and the penetration depth longer.",
    [["x0", "clean coherence length ξ₀", 5, 1600, 5, 230, (v) => fx(v, 0) + " nm"], ["l0", "London depth λ_L", 15, 200, 1, 34, (v) => fx(v, 0) + " nm"], ["ll", "mean free path (log scale)", 0, 4, 0.01, 3, (v) => sig(10 ** v) + " nm"]], [[560, 280]], (v, [p]) => {
      const xi = (l) => 1 / (1 / v.x0 + 1 / l), la = (l) => v.l0 * Math.sqrt(1 + v.x0 / l), l = 10 ** v.ll, r = [0, 4], top = Math.max(v.x0, v.l0) * 1.2;
      plot(p, { x: r, y: [0, Math.min(top, 700)], xl: "log₁₀ (mean free path / nm)", yl: "length (nm)", s: [{ p: fn((q) => xi(10 ** q), 0, 4), t: "ξ" }, { p: fn((q) => la(10 ** q), 0, 4), c: "warn", t: "λ" }], v: [{ x: v.ll }], key: "left" });
      const k = 0.96 * v.l0 / v.x0 + 0.715 * v.l0 / l;
      return `ξ ≈ ${fx(xi(l), 0)} nm, λ ≈ ${fx(la(l), 0)} nm, κ ≈ <b>${fx(k, 2)}</b>: ${k > Math.SQRT1_2 ? "<b class='w-bad'>type II</b>. Alloying has changed the type." : "<b class='w-ok'>type I</b>."}`;
    });

  /* ---- thermodynamics ---- */
  W.thermo = (el) => frame(el, "Energy, entropy and the phase line", "The parabolic law Bc(T) fixes the free-energy difference, the entropy difference and the specific-heat jump.",
    [["t", "T / Tc", 0.02, 0.99, 0.01, 0.5], ["b", "applied field / Bc(0)", 0, 1.1, 0.01, 0.3]], [[380, 270], [380, 270]], (v, [p, q]) => {
      const bc = 1 - v.t ** 2;
      plot(p, { x: [0, 1.05], y: [0, 1.15], xl: "T / Tc", yl: "B / Bc(0)", s: [{ p: fn((t) => Math.max(0, 1 - t * t), 0, 1) }], area: [{ p: [[0, 0], ...fn((t) => 1 - t * t, 0, 1)] }], dots: [{ x: v.t, y: v.b, t: v.b < bc ? "superconducting" : "normal" }] });
      plot(q, { x: [0, 1], y: [-1.05, 1.05], xl: "T / Tc", yl: "scaled difference (s − n)", key: "left", ky: 0, s: [{ p: fn((t) => -((1 - t * t) ** 2), 0, 1), t: "free energy" }, { p: fn((t) => -t * (1 - t * t) * 2.598, 0, 1), c: "warn", t: "entropy" }, { p: fn((t) => (3 * t ** 3 - t) / 2, 0, 1), c: "good", t: "specific heat" }], v: [{ x: v.t }] });
      return v.b < bc ? `Superconducting: Bc at this temperature is ${fx(bc)} Bc(0). Crossing the line here releases or takes up latent heat, because the entropies differ.` : "Normal: the magnetic energy of keeping the field out would exceed the condensation energy.";
    });

  /* ---- demagnetisation ---- */
  W.demag = (el) => frame(el, "Shape decides when flux enters", "Type I sample with demagnetising factor N (0: long needle along the field, 1/3: sphere, 1: wide plate across the field).",
    [["N", "demagnetising factor N", 0, 0.98, 0.01, 0.33], ["b", "applied field / Bc", 0, 1.2, 0.01, 0.5]], [[380, 270], [380, 270]], (v, [p, q]) => {
      const M = (b) => (b < 1 - v.N ? b / (1 - v.N) : b < 1 ? (1 - b) / v.N : 0), g = q.ctx;
      plot(p, { x: [0, 1.2], y: [0, 1.1], xl: "applied field / Bc", yl: "−μ₀M / Bc", s: [{ p: fn(M, 0, 1.2, 400) }], v: [{ x: 1 - v.N, t: "(1−N)Bc", c: "warn" }, { x: 1, t: "", c: "bad" }], dots: [{ x: v.b, y: M(v.b) }] });
      const fr = v.b < 1 - v.N ? 0 : v.b < 1 ? 1 - (1 - v.b) / v.N : 1;
      g.clearRect(0, 0, 380, 270); const n = 9, wd = 340 / n;
      for (let i = 0; i < n; i++) { g.fillStyle = css("--accent"); g.globalAlpha = 0.75; g.fillRect(20 + i * wd, 50, wd * (1 - fr), 160); g.globalAlpha = 0.25; g.fillStyle = css("--warn"); g.fillRect(20 + i * wd + wd * (1 - fr), 50, wd * fr, 160); } g.globalAlpha = 1;
      g.fillStyle = css("--ink"); g.font = "600 13px system-ui"; g.textAlign = "center"; g.fillText("cross-section: superconducting (dark) and normal (light)", 190, 34); g.fillText(`normal fraction ${fx(100 * fr, 0)}%`, 190, 240);
      return fr === 0 ? "Meissner state. The field at the edge of the sample is the applied field divided by (1 − N)." : fr < 1 ? "<b>Intermediate state.</b> Normal and superconducting layers share the sample, and the field inside the normal layers is exactly Bc." : "Fully normal.";
    });

  /* ---- Silsbee ---- */
  W.silsbee = (el) => frame(el, "The largest current in a type I wire", "The wire turns resistive when the field of its own current reaches Bc at the surface.",
    [["a", "wire radius", 0.05, 3, 0.05, 1, (v) => fx(v) + " mm"], ["b", "Bc at this temperature", 1, 80, 0.5, 30, (v) => fx(v, 1) + " mT"], ["i", "current", 0, 400, 1, 60, (v) => fx(v, 0) + " A"]], [[380, 270], [380, 270]], (v, [p, q]) => {
      const Ic = 2 * PI * v.a * 1e-3 * v.b * 1e-3 / (4e-7 * PI), x = v.i / Ic, bs = 4e-7 * PI * v.i / (2 * PI * v.a * 1e-3) * 1e3;
      plot(p, { x: [0, 4 * v.a], y: [0, Math.max(100, bs * 1.1)], xl: "distance from the axis (mm)", yl: "B (mT)", s: [{ p: fn((r) => (r < v.a ? (r > v.a - 0.03 * v.a ? bs * (1 - (v.a - r) / (0.03 * v.a)) : 0) : bs * v.a / r), 0, 4 * v.a, 500) }], h: [{ y: v.b, c: "bad" }], v: [{ x: v.a, t: "surface" }] });
      plot(q, { x: [0, 3], y: [0, 1.1], xl: "I / Ic", yl: "R / R normal", s: [{ p: fn((y) => (y < 1 ? 0 : 0.5 * (1 + Math.sqrt(1 - 1 / (y * y)))), 0, 3, 500), c: "warn" }], dots: [{ x: Math.min(3, x), y: x < 1 ? 0 : 0.5 * (1 + Math.sqrt(1 - 1 / (x * x))) }] });
      return `Silsbee current <b>${fx(Ic, 0)} A</b>. ${x < 1 ? "No resistance: the current runs in a skin of thickness λ." : "Above Ic the core breaks up into the current-driven intermediate state, and half of the resistance appears at once (London's model)."}`;
    });

  /* ---- GL free energy ---- */
  W.gl = (el) => frame(el, "The Ginzburg–Landau energy", "The free energy against the size of the order parameter, above and below Tc.",
    [["t", "T / Tc", 0, 1.4, 0.01, 0.6], ["b", "applied field / Bc2(T = 0)", 0, 1, 0.01, 0]], [[560, 290]], (v, [p]) => {
      const a = v.t - 1 + v.b, f = (x) => a * x * x + x ** 4 / 2, m = a < 0 ? Math.sqrt(-a) : 0;
      plot(p, { x: [-1.4, 1.4], y: [-0.6, 0.9], xl: "order parameter ψ", yl: "free energy − normal", s: [{ p: fn(f, -1.4, 1.4) }], dots: a < 0 ? [{ x: m, y: f(m) }, { x: -m, y: f(m) }] : [{ x: 0, y: 0 }] });
      return a < 0 ? `The normal state ψ = 0 is a maximum. The minimum sits at |ψ| = <b>${fx(m)}</b>: the metal is superconducting, with density |ψ|² = ${fx(m * m)}.` : "The only minimum is ψ = 0: normal metal. The field term shows how a magnetic field, too, makes the coefficient of ψ² positive.";
    });

  /* ---- domain wall (relaxation of the 1D GL equations) ---- */
  function wall(k) {
    const n = 161, Lx = 6 * Math.max(1, 1 / k), x = linspace(-Lx, Lx, n), h = x[1] - x[0]; // units: lambda; f(-)=0, B=1 ; f(+)=1, B=0
    let f = x.map((q) => (q < 0 ? 0.02 : Math.tanh(q * k / Math.SQRT2))), a = x.map((q) => (q < 0 ? q * Math.SQRT1_2 : 0)); // B = a'*sqrt2 (Bc=1)
    f[0] = 0; f[n - 1] = 1; a[n - 1] = 0;
    for (let it = 0; it < 4000; it++) for (let i = 1; i < n - 1; i++) {
      const fi = f[i], A = 1 / (k * k * h * h);
      f[i] = Math.max(0, fi + 1.5 * ((A * (f[i + 1] + f[i - 1]) - (2 * A + a[i] * a[i] + fi * fi - 1) * fi) / (2 * A + a[i] * a[i] + 3 * fi * fi + 0.3)));
      a[i] += 1.5 * ((a[i + 1] + a[i - 1] - 2 * a[i]) / (h * h) - fi * fi * a[i]) / (2 / (h * h) + fi * fi);
      if (i === 1) a[0] = a[1] - h * Math.SQRT1_2;
    }
    const b = x.map((_, i) => (i === 0 || i === n - 1 ? (i ? 0 : 1) : (a[i + 1] - a[i - 1]) / (2 * h) * Math.SQRT2));
    let s = 0; for (let i = 0; i < n; i++) s += ((1 - b[i]) ** 2 - f[i] ** 4) * h; // sigma mu0/(Bc²/2 · lambda)·... delta/lambda
    return { x, f, b, d: s };
  }
  W.wall = (el) => frame(el, "The wall that decides the type", "Normal metal on the left, superconductor on the right, at B = Bc. The GL equations are solved for every κ you choose.",
    [["k", "κ (log scale)", -0.8, 0.8, 0.02, -0.4, (v) => fx(10 ** v)]], [[560, 290]], (v, [p]) => {
      const k = 10 ** v.k, r = wall(k), L = r.x[r.x.length - 1];
      plot(p, { x: [-L, L], y: [0, 1.1], xl: "position / λ", yl: "scaled value", s: [{ p: r.x.map((q, i) => [q, r.f[i]]), t: "order parameter |ψ|" }, { p: r.x.map((q, i) => [q, r.b[i]]), c: "warn", t: "field B / Bc" }], ky: 90 });
      return `Wall energy ≈ <b>${fx(r.d)}</b> × λBc²/2μ₀. ${Math.abs(k - Math.SQRT1_2) < 0.03 ? "At κ = 1/√2 the gain and the cost cancel." : k < Math.SQRT1_2 ? "Positive: walls cost energy, so there are few of them. <b class='w-ok'>Type I</b>." : "Negative: walls lower the energy, so flux divides as finely as it can, into vortices. <b class='w-bad'>Type II</b>."}`;
    });

  /* ---- Little-Parks ---- */
  W.littleparks = (el) => frame(el, "Flux through a ring", "The ring picks the whole number n that makes its current smallest.",
    [["f", "flux / Φ₀", -2, 2, 0.01, 0.3], ["r", "radius / ξ(0)", 2, 12, 0.1, 5]], [[380, 270], [380, 270]], (v, [p, q]) => {
      const n = Math.round(v.f), E = (f) => (f - Math.round(f)) ** 2;
      plot(p, { x: [-2, 2], y: [0, 1.05], xl: "flux / Φ₀", yl: "current energy (n − Φ/Φ₀)²", s: [-2, -1, 0, 1, 2].map((m) => ({ p: fn((f) => (f - m) ** 2, -2, 2), c: "muted", w: 1 })).concat([{ p: fn(E, -2, 2, 801) }]), dots: [{ x: v.f, y: E(v.f), t: "n = " + n }] });
      plot(q, { x: [-2, 2], y: [1 - 0.3 / v.r ** 2 * 1.4, 1 + 0.02 / v.r ** 2], xl: "flux / Φ₀", yl: "Tc(Φ) / Tc", s: [{ p: fn((f) => 1 - E(f) / v.r ** 2, -2, 2, 801), c: "warn" }], dots: [{ x: v.f, y: 1 - E(v.f) / v.r ** 2 }] });
      return `Fluxoid number n = <b>${n}</b>. At half-integer flux two states tie, the current is largest and Tc is lowest: a dip of ${sig(0.25 / v.r ** 2 * 100)}% of Tc.`;
    });

  /* ---- the main widget: type I / type II phase diagram and magnetisation ---- */
  W.types = (el) => frame(el, "Type I or type II? Turn κ and see", "Same condensation energy (same Bc), different κ = λ/ξ.",
    [["k", "κ (log scale)", -0.7, 1, 0.01, 0.3, (v) => fx(10 ** v)], ["t", "T / Tc", 0, 0.98, 0.01, 0.2], ["b", "applied field / Bc(0)", 0, 4, 0.01, 0.5]], [[380, 280], [380, 280]], (v, [p, q]) => {
      const k = 10 ** v.k, two = k > Math.SQRT1_2, c2 = two ? Math.SQRT2 * k : 1, c1 = two ? Math.min(1, (Math.log(k + 1.8 * 0 + 0) + 0.5 + 0.76 * Math.exp(-(k - Math.SQRT1_2) * 1.6)) / (Math.SQRT2 * k)) : 1; // smooth interpolation, exact at both ends
      const bt = 1 - v.t ** 2, B1 = c1 * bt, B2 = c2 * bt, slope = 1 / (1.16 * (2 * k * k - 1) + 1e-9);
      const M = (b) => { if (!two) return b < bt ? b : 0; if (b < B1) return b; if (b >= B2) return 0; const lin = (B2 - b) * slope, x = (B2 - b) / (B2 - B1); return Math.min(b, lin + (B1 - Math.min(B1, (B2 - B1) * slope)) * Math.pow(x, 6)); };
      const ym = Math.max(1.2, Math.min(4, c2 * 1.1));
      const ph = [{ p: fn((t) => c2 * (1 - t * t), 0, 1), c: two ? "bad" : "accent", t: two ? "Bc2" : "Bc" }]; if (two) ph.push({ p: fn((t) => c1 * (1 - t * t), 0, 1), t: "Bc1" }, { p: fn((t) => 1 - t * t, 0, 1), c: "muted", dash: 1, w: 1.4, t: "Bc" });
      const st = v.b < B1 ? "Meissner state: no field inside" : v.b < B2 && two ? "<b>mixed state</b>: vortices, zero resistance only if they are pinned" : "normal metal";
      plot(p, { x: [0, 1.05], y: [0, ym], xl: "T / Tc", yl: "B / Bc(0)", s: ph, dots: [{ x: v.t, y: Math.min(v.b, ym) }], area: [{ p: [[0, 0], ...fn((t) => c1 * (1 - t * t), 0, 1)] }] });
      plot(q, { x: [0, ym], y: [0, 1.1], xl: "applied field / Bc(0)", yl: "−μ₀M / Bc(0)", s: [{ p: fn(M, 0, ym, 600), c: two ? "bad" : "accent" }], dots: [{ x: v.b, y: M(v.b) }] });
      return `κ = ${fx(k)}: ${two ? "<b class='w-bad'>type II</b>" : "<b class='w-ok'>type I</b>"}. Here: ${st}. <span class="muted small">Long needle along the field, no pinning. Bc1 and the bend of the mixed-state curve are smooth interpolations.</span>`;
    });

  /* ---- one vortex ---- */
  function K0(x) { if (x < 2) { const t = x * x / 4, i = x / 3.75, y = i * i, I0 = 1 + y * (3.5156229 + y * (3.0899424 + y * (1.2067492 + y * (0.2659732 + y * (0.0360768 + y * 0.0045813))))); return -Math.log(x / 2) * I0 - 0.57721566 + t * (0.4227842 + t * (0.23069756 + t * (0.0348859 + t * (0.00262698 + t * (0.0001075 + t * 0.0000074))))); } const u = 2 / x; return Math.exp(-x) / Math.sqrt(x) * (1.25331414 + u * (-0.07832358 + u * (0.02189568 + u * (-0.01062446 + u * (0.00587872 + u * (-0.0025154 + u * 0.00053208)))))); }
  W.vortex = (el) => frame(el, "Inside one vortex", "The core has size ξ, the field spreads over λ. One flux quantum passes through, whatever you choose.",
    [["l", "λ", 40, 300, 5, 150, (v) => v + " nm"], ["x", "ξ", 2, 100, 1, 15, (v) => v + " nm"]], [[560, 290]], (v, [p]) => {
      const B0 = PHI0 / (2 * PI * (v.l * 1e-9) ** 2), R = 3 * v.l, b = (r) => B0 * K0(Math.sqrt(r * r + 2 * v.x * v.x) / v.l) * 1e3, m = b(0), k = v.l / v.x;
      plot(p, { x: [0, R], y: [0, 1.1], xl: "distance from the vortex axis (nm)", yl: "scaled value", s: [{ p: fn((r) => r / Math.sqrt(r * r + 2 * v.x * v.x), 0, R), t: "order parameter" }, { p: fn((r) => b(r) / m, 0, R), c: "warn", t: "field / field at centre" }], v: [{ x: v.x, t: "ξ", c: "accent" }, { x: v.l, t: "λ", c: "warn", dy: 14 }], ky: 95 });
      const c1 = PHI0 / (4 * PI * (v.l * 1e-9) ** 2) * (Math.log(k) + 0.5) * 1e3, c2 = PHI0 / (2 * PI * (v.x * 1e-9) ** 2);
      return `κ = ${fx(k, 1)}. Field at the centre ≈ <b>${fx(m, 1)} mT</b>. ${k > 2 ? `Bc1 ≈ ${fx(c1, 1)} mT, Bc2 ≈ ${fx(c2, 2)} T.` : "This is close to or below κ = 0.71, where the simple vortex picture stops working."} <span class="muted small">(Clem's variational core.)</span>`;
    });

  /* ---- lattice ---- */
  W.lattice = (el) => {
    let tri = true;
    const f = frame(el, "The Abrikosov lattice", "Brightness shows |ψ|² in the lowest Landau level near Bc2. Zeros are vortex centres.", [["b", "average field B", 0.05, 10, 0.05, 1, (v) => fx(v) + " T"]], [[420, 300]], (v, [p]) => {
      const g = p.ctx, w = 420, h = 300, st = 4, a = Math.sqrt((tri ? 2 / Math.sqrt(3) : 1) * PHI0 / v.b) * 1e9, scale = 150; // nm across
      // psi = sum_n C_n exp(i k n y) exp(-(x - n k l²)²/2l²), l² = PHI0/2πB
      const l = Math.sqrt(PHI0 / (2 * PI * v.b)) * 1e9, kk = tri ? Math.sqrt(PI * Math.sqrt(3)) / l : Math.sqrt(2 * PI) / l, nm = scale / w;
      g.clearRect(0, 0, w, h);
      const ac = css("--accent"), rgb = ac.startsWith("#") ? [1, 3, 5].map((i) => parseInt(ac.slice(i, i + 2), 16)) : [13, 110, 140];
      if (l * 3 < 0.5) return "";
      for (let X = 0; X < w; X += st) for (let Y = 0; Y < h; Y += st) {
        const x = X * nm, y = Y * nm, n0 = Math.round(x / (kk * l * l)); let re = 0, im = 0;
        for (let n = n0 - 4; n <= n0 + 4; n++) { const e = Math.exp(-((x - n * kk * l * l) ** 2) / (2 * l * l)); let ph = kk * n * y; if (tri) ph += PI * n * n / 2; re += e * Math.cos(ph); im += e * Math.sin(ph); }
        const d = Math.min(1, (re * re + im * im) / 1.5); g.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${d})`; g.fillRect(X, Y, st, st);
      }
      g.fillStyle = css("--ink"); g.font = "600 13px system-ui"; g.textAlign = "right"; g.fillText("150 nm across", w - 8, h - 8);
      return `Vortex spacing <b>${fx(a, 1)} nm</b>, density ${sig(v.b / PHI0 * 1e-12)} per µm². β = ${tri ? "1.1596 (triangular, lowest energy)" : "1.1803 (square)"}.`;
    }, `<div class="w-row"><select><option value="t">triangular</option><option value="s">square</option></select></div>`);
    el.querySelector("select").onchange = (e) => { tri = e.target.value === "t"; f.go(); };
  };

  /* ---- limits on Bc2 ---- */
  W.limits = (el) => frame(el, "What stops Bc2?", "Orbits set one limit and spins another. The smaller one wins, roughly as 1/B² = 1/B_orb² + 1/(√2 B_P)².",
    [["Tc", "Tc", 1, 100, 1, 18, (v) => v + " K"], ["x", "coherence length ξ(0)", 1, 40, 0.5, 3.5, (v) => fx(v, 1) + " nm"]], [[560, 270]], (v, [p]) => {
      const o = PHI0 / (2 * PI * (v.x * 1e-9) ** 2), P = 1.86 * v.Tc, al = Math.SQRT2 * o / P, c = o / Math.sqrt(1 + al * al);
      const top = Math.min(400, Math.max(o, P) * 1.4);
      plot(p, { x: [1, 40], y: [0, top], xl: "ξ(0) (nm)", yl: "field (T)", s: [{ p: fn((x) => PHI0 / (2 * PI * (x * 1e-9) ** 2), 1, 40, 400), t: "orbital limit" }, { p: [[1, P], [40, P]], c: "warn", t: "Pauli limit" }, { p: fn((x) => { const q = PHI0 / (2 * PI * (x * 1e-9) ** 2); return q / Math.sqrt(1 + 2 * (q / P) ** 2); }, 1, 40, 400), c: "bad", t: "both together" }], dots: [{ x: v.x, y: Math.min(top, c) }] });
      return `Orbital limit ${fx(o, 1)} T, Pauli limit ${fx(P, 1)} T, Maki parameter α = ${fx(al)}. Expected Bc2 ≈ <b>${fx(c, 1)} T</b>. Spin–orbit scattering, strong coupling or triplet pairs can raise the spin limit.`;
    });

  /* ---- Bean ---- */
  W.bean = (el) => frame(el, "The critical state", "A slab with constant Jc. Sweep the field up and down and watch the profile remember.",
    [["s", "step through one cycle", 0, 5, 0.01, 0.8, (v) => fx(v)], ["m", "maximum field / full-penetration field", 0.3, 3, 0.05, 1.6]], [[380, 270], [380, 270]], (v, [p, q]) => {
      const m = v.m, H = (s) => (s < 1 ? s * m : s < 3 ? m - (s - 1) * m : -m + (s - 3) * m), n = 121, xs = linspace(-1, 1, n);
      const prof = (s) => { let b = xs.map(() => 0); const ap = (h) => { b = b.map((z, i) => { const d = 1 - Math.abs(xs[i]); return Math.min(h + d, Math.max(h - d, z)); }); }; if (s <= 1) ap(H(s)); else { ap(m); if (s <= 3) ap(H(s)); else { ap(-m); ap(H(s)); } } return b; };
      const mean = (b) => b.reduce((a, z) => a + z, 0) / n, now = prof(v.s), h = H(v.s);
      plot(p, { x: [-1, 1], y: [-m * 1.15, m * 1.15], xl: "position / half thickness", yl: "B / full-penetration field", s: [{ p: now.map((z, i) => [xs[i], z]) }], h: [{ y: h, c: "warn" }] });
      plot(q, { x: [-m * 1.1, m * 1.1], y: [-0.6, 0.6], xl: "applied field / Bp", yl: "μ₀M / Bp", s: [{ p: linspace(0, 5, 251).map((s) => [H(s), mean(prof(s)) - H(s)]), c: "muted" }], dots: [{ x: h, y: mean(now) - h }] });
      return `Applied field ${fx(h)} Bp. The slope inside is always 0 or ±μ₀Jc. The area of the loop is the heat lost per cycle${m < 1 ? ", and it grows as the cube of the field while penetration is partial" : ""}.`;
    });

  /* ---- creep / washboard ---- */
  W.creep = (el) => frame(el, "Vortices on a tilted washboard", "Pins hold vortices in wells. Current tilts the landscape, heat lets them hop.",
    [["j", "current / critical current", 0, 1.6, 0.01, 0.4], ["u", "barrier U₀ / kT", 1, 60, 1, 20, (v) => fx(v, 0)]], [[380, 260], [380, 260]], (v, [p, q]) => {
      plot(p, { x: [0, 4], y: [-7.5, 1.6], xl: "vortex position / pin spacing", yl: "energy / U₀", s: [{ p: fn((x) => -Math.cos(2 * PI * x) / 2 - v.j * PI * x / 2 * 0.75, 0, 4, 400) }] });
      const E = (j) => (j < 1 ? 2 * Math.exp(-v.u) * Math.sinh(Math.min(700, v.u * j)) : 1 + (j - 1) * 3), lg = (j) => Math.log10(Math.max(1e-30, E(j)));
      plot(q, { x: [0, 1.6], y: [-20, 2], xl: "J / Jc", yl: "log₁₀ electric field (scaled)", s: [{ p: fn(lg, 0.005, 1.6, 300), c: "warn" }], dots: [{ x: v.j, y: Math.max(-20, lg(v.j)) }] });
      return v.j < 1 ? `Flux creep: the hop rate is lower by a factor of about 10<sup>${fx(-v.u * (1 - v.j) / Math.LN10, 1)}</sup> than the attempt rate. ${v.u < 12 ? "With barriers this low the solid behaves almost like a resistor." : ""}` : "<b class='w-bad'>Flux flow</b>: no wells are left, and vortices slide with friction. The metal is resistive though still superconducting between the vortices.";
    });

  /* ---- Cooper binding ---- */
  W.cooper = (el) => frame(el, "Cooper's surprise", "Two electrons above a filled Fermi sea bind for any attraction. Without the sea they wouldn't.",
    [["l", "coupling N(0)V", 0.1, 0.8, 0.01, 0.3], ["w", "Debye energy", 5, 60, 1, 30, (v) => v + " meV"]], [[560, 270]], (v, [p]) => {
      const b = (l) => 2 * v.w / (Math.exp(2 / l) - 1);
      plot(p, { x: [0.1, 0.8], y: [0, Math.max(0.1, b(0.8) * 1.1)], xl: "coupling N(0)V", yl: "binding energy (meV)", s: [{ p: fn(b, 0.1, 0.8) }], dots: [{ x: v.l, y: b(v.l) }] });
      return `Binding energy <b>${sig(b(v.l))} meV</b> = ${sig(b(v.l) / 8.617e-2)} K. It is never zero, but the factor exp(−2/N(0)V) makes it tiny for weak coupling, and no power series in V can give it.`;
    });

  /* ---- occupation and quasiparticles ---- */
  W.bcs = (el) => frame(el, "The BCS ground state", "Occupation v² and u² of the pair states, and the energy of an excitation.",
    [["d", "gap Δ", 0.05, 2, 0.05, 0.6]], [[380, 270], [380, 270]], (v, [p, q]) => {
      const E = (x) => Math.hypot(x, v.d);
      plot(p, { x: [-5, 5], y: [0, 1.1], xl: "energy from the Fermi level ξ", yl: "probability", s: [{ p: fn((x) => (1 - x / E(x)) / 2, -5, 5), t: "v² (pair occupied)" }, { p: fn((x) => (1 + x / E(x)) / 2, -5, 5), c: "warn", dash: 1, t: "u² (pair empty)" }], ky: 85 });
      plot(q, { x: [-5, 5], y: [0, 5.2], xl: "ξ", yl: "excitation energy E", s: [{ p: fn(E, -5, 5) }, { p: fn(Math.abs, -5, 5), c: "muted", dash: 1, w: 1.4 }], h: [{ y: v.d, c: "bad" }] });
      return `The smearing has width ≈ 2Δ, and the cheapest excitation costs Δ = ${fx(v.d)}. Breaking a pair makes two of them: 2Δ.`;
    });

  /* ---- gap and DOS vs T ---- */
  W.gap = (el) => frame(el, "The energy gap", "The BCS gap against temperature, and the density of states it leaves. Γ is the lifetime broadening seen in real tunnelling data.",
    [["t", "T / Tc", 0, 1.05, 0.01, 0.4], ["G", "broadening Γ / Δ(0)", 0.002, 0.4, 0.002, 0.02]], [[380, 270], [380, 270]], (v, [p, q]) => {
      const d = gap(v.t) / 1.7639;
      if (!W._gc) W._gc = linspace(0, 1, 60).map((t) => [t, gap(t) / 1.7639]);
      plot(p, { x: [0, 1.05], y: [0, 1.1], xl: "T / Tc", yl: "Δ(T) / Δ(0)", s: [{ p: W._gc }], dots: [{ x: v.t, y: d }] });
      plot(q, { x: [-3, 3], y: [0, 4], xl: "energy / Δ(0)", yl: "density of states / normal", s: [{ p: fn((e) => dos(Math.abs(e), d, v.G), -3, 3, 1201), c: "warn" }], v: d ? [{ x: d, t: "Δ" }, { x: -d }] : [] });
      return `Δ(T) = <b>${fx(d, 3)}</b> Δ(0). ${v.t < 0.45 ? "Below about 0.4 Tc the gap hardly changes, so excitations freeze out exponentially." : v.t < 1 ? "Near Tc the gap closes as 1.74 √(1 − T/Tc)." : "The gap is gone."}`;
    });

  /* ---- tunnelling ---- */
  W.tunnel = (el) => {
    let sis = false;
    const f = frame(el, "Tunnel junction", "Current and conductance of a metal–insulator–superconductor junction, or of two equal superconductors.",
      [["T", "T / Tc", 0.05, 1, 0.01, 0.2], ["G", "broadening Γ / Δ(0)", 0.005, 0.2, 0.005, 0.02]], [[380, 270], [380, 270]], (v, [p, q]) => {
        const d = gap(v.T) / 1.7639, kT = v.T / 1.7639, es = linspace(-7, 7, 1401), de = es[1] - es[0], ns = es.map((e) => dos(Math.abs(e), d, v.G));
        const I = (V) => { let s = 0; for (let i = 0; i < es.length; i++) { const e = es[i], a = sis ? dos(Math.abs(e + V), d, v.G) : 1; s += ns[i] * a * (fermi(e, kT) - fermi(e + V, kT)); } return s * de; };
        const iv = linspace(0, 3, 121).map((V) => [V, I(V)]), di = iv.slice(1, -1).map((a, i) => [a[0], (iv[i + 2][1] - iv[i][1]) / (iv[i + 2][0] - iv[i][0])]);
        plot(p, { x: [0, 3], y: [0, 3.4], xl: "voltage (Δ(0)/e)", yl: "current (scaled)", s: [{ p: iv }, { p: [[0, 0], [3, 3]], c: "muted", dash: 1, w: 1.3 }] });
        plot(q, { x: [0, 3], y: [0, 5], xl: "voltage (Δ(0)/e)", yl: "dI/dV over normal", s: [{ p: di, c: "warn" }], v: [{ x: (sis ? 2 : 1) * d, t: sis ? "2Δ" : "Δ" }] });
        return sis ? "Two superconductors: the current jumps at eV = 2Δ, much more sharply than thermal smearing would allow with a normal metal." : "Normal metal and superconductor: at low temperature dI/dV copies the density of states, with a smearing of about 3.5 kT.";
      }, `<div class="w-row"><select><option value="n">normal metal | superconductor</option><option value="s">superconductor | superconductor</option></select></div>`);
    el.querySelector("select").onchange = (e) => { sis = e.target.value === "s"; f.go(); };
  };

  /* ---- Allen–Dynes ---- */
  W.mcmillan = (el) => frame(el, "Estimate Tc", "The Allen–Dynes form of McMillan's formula.",
    [["l", "coupling λ", 0.2, 3, 0.01, 1.1], ["m", "Coulomb μ*", 0.05, 0.25, 0.005, 0.1, (v) => fx(v, 3)], ["w", "ω_log", 20, 1500, 5, 60, (v) => v + " K"]], [[560, 270]], (v, [p]) => {
      const f = (l) => { const d = l - v.m * (1 + 0.62 * l); return d <= 0 ? 0 : v.w / 1.2 * Math.exp(-1.04 * (1 + l) / d); };
      plot(p, { x: [0.2, 3], y: [0, Math.max(1, f(3) * 1.1)], xl: "electron–phonon coupling λ", yl: "Tc (K)", s: [{ p: fn(f, 0.2, 3) }], dots: [{ x: v.l, y: f(v.l) }] });
      const t = f(v.l); return `Tc ≈ <b>${sig(t)} K</b>. ${v.l > 1.5 ? "Above λ ≈ 1.5 this formula is too low, and correction factors or the full Eliashberg equations are needed." : ""} Isotope exponent ≈ ${t ? fx(0.5 * (1 - 1.04 * (1 + v.l) * (1 + 0.62 * v.l) * v.m * v.m / (v.l - v.m * (1 + 0.62 * v.l)) ** 2)) : "–"}.`;
    });

  /* ---- BTK ---- */
  W.btk = (el) => frame(el, "Andreev reflection", "Conductance of a normal metal–superconductor contact with barrier strength Z (Blonder–Tinkham–Klapwijk, T = 0).",
    [["Z", "barrier Z", 0, 3, 0.02, 0.2]], [[560, 270]], (v, [p]) => {
      const Z2 = v.Z * v.Z, G = (E) => { E = Math.abs(E); let A, B; if (E < 1) { A = 1 / (E * E + (1 - E * E) * (1 + 2 * Z2) ** 2); B = 1 - A; } else { const s = Math.sqrt(E * E - 1), u = (1 + s / E) / 2, w = 1 - u, g = (u + Z2 * (u - w)) ** 2; A = u * w / g; B = (u - w) ** 2 * Z2 * (1 + Z2) / g; } return (1 + A - B) * (1 + Z2); };
      plot(p, { x: [-3, 3], y: [0, 4], xl: "eV / Δ", yl: "conductance / normal value", s: [{ p: fn(G, -3, 3, 1201) }], h: [{ y: 1 }], v: [{ x: 1, t: "Δ" }, { x: -1 }] });
      return v.Z < 0.1 ? "Clean contact: every electron below the gap returns as a hole and a pair goes in, so the conductance <b>doubles</b>." : v.Z > 1.5 ? "Strong barrier: Andreev reflection is suppressed and the curve becomes a tunnelling density of states." : "In between: a dip at zero voltage with shoulders near Δ. Fits to such curves give both Z and the gap.";
    });

  /* ---- RCSJ ---- */
  W.rcsj = (el) => frame(el, "A Josephson junction with a current source", "Resistively and capacitively shunted junction, integrated in time. Sweep the current up, then down.",
    [["b", "Stewart–McCumber parameter β", 0, 20, 0.1, 0.1, (v) => fx(v, 1)], ["a", "microwave current / Ic", 0, 2, 0.05, 0]], [[560, 290]], (v, [p]) => {
      const run = (is) => { let ph = 0, u = 0, tm = 0; const out = [], dt = 0.05, b = Math.max(v.b, 0.02), w = 0.5; for (const i of is) { let s = 0, N = 0; for (let k = 0; k < 5000; k++) { const F = i + v.a * Math.sin(w * tm) - Math.sin(ph); if (b < 0.3) { u = F; } else { u += dt * (F - u) / b; } ph += dt * u; tm += dt; if (k > 1000) { s += u; N++; } } out.push([i, s / N]); } return out; };
      const up = linspace(0, 2, 61), dn = up.slice().reverse();
      plot(p, { x: [0, 2], y: [0, 2.1], xl: "I / Ic", yl: "V / Ic R", key: "left", s: [{ p: run(up), t: "current up" }, { p: run(dn), c: "warn", dash: 1, t: "current down" }, { p: [[0, 0], [2, 2]], c: "muted", w: 1 }], h: v.a > 0 ? [{ y: 0.5 }, { y: 1 }, { y: 1.5 }] : [] });
      return v.a > 0 ? "Shapiro steps: flat voltages at whole multiples of the microwave frequency (dashed lines). This is how the volt is realised." : v.b < 1 ? "Overdamped: one curve, V = R√(I² − Ic²)." : "Underdamped: the junction switches at Ic but returns to zero voltage only at a lower current. That is hysteresis.";
    });

  /* ---- Fraunhofer and SQUID ---- */
  W.squid = (el) => frame(el, "Superconducting interference", "One junction gives a diffraction pattern. Two junctions in a loop give fine interference inside it.",
    [["r", "loop area / junction area", 1, 30, 1, 12, (v) => fx(v, 0)], ["bL", "screening β_L", 0, 3, 0.05, 0]], [[380, 270], [380, 270]], (v, [p, q]) => {
      const sc = (x) => (Math.abs(x) < 1e-9 ? 1 : Math.abs(Math.sin(PI * x) / (PI * x)));
      plot(p, { x: [-3, 3], y: [0, 1.1], xl: "flux in one junction / Φ₀", yl: "critical current (scaled)", s: [{ p: fn((x) => sc(x) * Math.abs(Math.cos(PI * x * v.r)), -3, 3, 2400), w: 1 }, { p: fn(sc, -3, 3, 600), c: "warn", dash: 1 }] });
      const Ic = (f) => { let best = 0; for (let i = 0; i <= 120; i++) { let d1 = -PI + 2 * PI * i / 120; let lo = -8, hi = 8; const d2of = (x) => x - d1 - 2 * PI * f - PI * v.bL * (Math.sin(d1) - Math.sin(x)) / 2; for (let k = 0; k < 60; k++) { const x = -20 + 40 * k / 59, y = x + 40 / 59; if (d2of(x) * d2of(y) <= 0) { lo = x; hi = y; for (let m = 0; m < 20; m++) { const c = (lo + hi) / 2; d2of(lo) * d2of(c) <= 0 ? (hi = c) : (lo = c); } best = Math.max(best, Math.sin(d1) + Math.sin((lo + hi) / 2)); } } } return best / 2; };
      plot(q, { x: [-1, 1], y: [0, 1.1], xl: "flux in the loop / Φ₀", yl: "SQUID critical current / 2Ic", s: [{ p: fn((f) => (v.bL === 0 ? Math.abs(Math.cos(PI * f)) : Ic(f)), -1, 1, 81) }] });
      return v.bL > 0.8 ? "The loop's own inductance screens the flux, so the modulation gets shallower. Good dc SQUIDs keep β_L near 1." : "Without screening the critical current falls to zero at half a flux quantum. A change of a millionth of Φ₀ is measurable.";
    });

  /* ---- transmon levels ---- */
  function eigTri(d, e, m) { const n = d.length, lo0 = Math.min(...d) - 2 * Math.abs(e), hi0 = Math.max(...d) + 2 * Math.abs(e), cnt = (x) => { let c = 0, q = 1; for (let i = 0; i < n; i++) { q = d[i] - x - (i ? e * e / q : 0); if (Math.abs(q) < 1e-12) q = -1e-12; if (q < 0) c++; } return c; }; return Array.from({ length: m }, (_, k) => { let a = lo0, b = hi0; for (let i = 0; i < 50; i++) { const c = (a + b) / 2; cnt(c) > k ? (b = c) : (a = c); } return (a + b) / 2; }); }
  W.transmon = (el) => frame(el, "From charge qubit to transmon", "Energy levels of a small junction against gate charge. Raise EJ/EC and the bands go flat.",
    [["r", "E_J / E_C", 0.2, 60, 0.2, 1, (v) => fx(v, 1)]], [[560, 290]], (v, [p]) => {
      const lev = (ng) => { const d = []; for (let n = -10; n <= 10; n++) d.push(4 * (n - ng) ** 2); return eigTri(d, -v.r / 2, 4); }, xs = linspace(-1, 1, 81), L = xs.map(lev), all = L.flat(), y0 = Math.min(...all), y1 = Math.max(...all), a = lev(0), h = lev(0.5);
      plot(p, { x: [-1, 1], y: [y0 - 0.05 * (y1 - y0), y1 + 0.05 * (y1 - y0)], xl: "gate charge n_g (pairs)", yl: "energy / E_C", s: [0, 1, 2, 3].map((k) => ({ p: xs.map((x, i) => [x, L[i][k]]), c: ["accent", "warn", "good", "bad"][k] })) });
      return `Charge dispersion of the first transition: <b>${sig(Math.abs((h[1] - h[0]) - (a[1] - a[0])))}</b> E_C. Anharmonicity: <b>${fx((a[2] - a[1]) - (a[1] - a[0]))}</b> E_C. Charge noise dies exponentially, the anharmonicity only slowly.`;
    });

  /* ---- fluctuations ---- */
  W.fluct = (el) => frame(el, "Superconductivity above Tc", "Pairs flicker into existence above Tc and lower the resistance of a thin film (Aslamazov–Larkin, 2D).",
    [["R", "sheet resistance", 10, 3000, 10, 500, (v) => v + " Ω"]], [[560, 270]], (v, [p]) => {
      const r = (t) => { if (t <= 0) return 0; const g = 1 / v.R + 1.521e-5 / t; return 1 / g / v.R; };
      plot(p, { x: [-0.05, 0.3], y: [0, 1.1], xl: "(T − Tc)/Tc", yl: "R / R normal", s: [{ p: fn(r, -0.05, 0.3, 700) }, { p: [[-0.05, 0], [0, 0], [0, 1], [0.3, 1]], c: "muted", dash: 1, w: 1.4 }] });
      return `The resistance is halved at (T − Tc)/Tc = ${sig(1.521e-5 * v.R)}. The extra conductance e²/16ħ per reduced temperature is the same for every film: only the normal resistance matters.`;
    });

  /* ---- helium dispersion ---- */
  W.helium = (el) => frame(el, "How fast can a superfluid flow?", "Excitation spectrum of superfluid helium-4 (smooth model curve). The flow is safe while no excitation has E < pv.",
    [["v", "flow speed", 0, 260, 1, 40, (v) => v + " m/s"]], [[560, 280]], (v, [p]) => {
      const pts = [[0, 0], [0.3, 5.4], [0.6, 10], [0.9, 13.3], [1.1, 13.9], [1.4, 12], [1.7, 9.3], [1.92, 8.65], [2.1, 9.2], [2.4, 13], [2.6, 16]], E = (k) => { let i = pts.findIndex((q) => q[0] >= k); if (i <= 0) return k * 18.2; const [a, b] = [pts[i - 1], pts[i]], t = (k - a[0]) / (b[0] - a[0]), m0 = i > 1 ? (b[1] - pts[i - 2][1]) / (b[0] - pts[i - 2][0]) : 18.2, m1 = i + 1 < pts.length ? (pts[i + 1][1] - a[1]) / (pts[i + 1][0] - a[0]) : 14, h = b[0] - a[0]; return (2 * t ** 3 - 3 * t * t + 1) * a[1] + (t ** 3 - 2 * t * t + t) * h * m0 + (-2 * t ** 3 + 3 * t * t) * b[1] + (t ** 3 - t * t) * h * m1; };
      const s = 1.054571817e-34 * 1e10 / KB; // K per (Å^-1 · m/s)
      plot(p, { x: [0, 2.6], y: [0, 18], xl: "momentum ħk, k in Å⁻¹", yl: "energy (K)", key: "left", s: [{ p: fn(E, 0, 2.55, 300), t: "excitations" }, { p: fn((k) => s * v.v * k, 0, 2.6), c: "bad", t: "ħk·v" }] });
      let m = 1e9; for (let k = 0.05; k < 2.5; k += 0.01) m = Math.min(m, E(k) / (s * k));
      return v.v < m ? `Safe: Landau's critical speed for this curve is about <b>${fx(m, 0)} m/s</b>, set by the roton minimum. (Vortices usually spoil the flow much earlier.)` : "<b class='w-bad'>Above the critical speed:</b> the liquid can lower its energy by making rotons, so it feels friction.";
    });

  /* ---- pairing symmetry ---- */
  W.sym = (el) => {
    let k = "d";
    const f = frame(el, "The shape of the gap", "The gap around a round Fermi line (colour: sign) and the density of states that a tunnelling tip would see.", [["G", "broadening Γ / Δ", 0.002, 0.2, 0.002, 0.01, (v) => fx(v, 3)]], [[330, 280], [380, 280]], (v, [p, q]) => {
      const D = { s: () => 1, a: (t) => 0.6 + 0.4 * Math.cos(4 * t), d: (t) => Math.cos(2 * t), g: () => 1 }[k], g = p.ctx, R = 70;
      g.clearRect(0, 0, 330, 280); g.strokeStyle = css("--muted"); g.beginPath(); g.arc(165, 140, R, 0, 2 * PI); g.stroke(); g.lineWidth = 3;
      for (let i = 0; i < 180; i++) { const t0 = 2 * PI * i / 180, t1 = 2 * PI * (i + 1) / 180, a = R + 45 * Math.abs(D(t0)), b = R + 45 * Math.abs(D(t1)); g.strokeStyle = k === "g" ? `hsl(${t0 * 180 / PI},70%,50%)` : css(D(t0) > 0 ? "--accent" : "--bad"); g.beginPath(); g.moveTo(165 + a * Math.cos(t0), 140 - a * Math.sin(t0)); g.lineTo(165 + b * Math.cos(t1), 140 - b * Math.sin(t1)); g.stroke(); } g.lineWidth = 1;
      const th = linspace(0, PI / 2, 121), N = (e) => th.reduce((s, t) => s + dos(Math.abs(e), Math.abs(D(t)), v.G), 0) / 121;
      plot(q, { x: [-2, 2], y: [0, 3.5], xl: "energy / Δ", yl: "density of states / normal", s: [{ p: fn(N, -2, 2, 401), c: "warn" }] });
      return { s: "Conventional s-wave: the same gap everywhere, no states inside it.", a: "Anisotropic s-wave: a smaller gap in some directions, but still no states at the lowest energies.", d: "d-wave, as in the cuprates: the gap changes sign and vanishes at four nodes, so states exist down to zero energy and the curve is V-shaped.", g: "Chiral p + ip: the size of the gap is constant, but its phase winds (colour). The bulk curve looks like s-wave. Edges and phase-sensitive tests tell them apart." }[k];
    }, `<div class="w-row"><select><option value="d">d-wave (x² − y²)</option><option value="s">s-wave</option><option value="a">anisotropic s-wave</option><option value="g">chiral p + ip</option></select></div>`);
    el.querySelector("select").onchange = (e) => { k = e.target.value; f.go(); };
  };

  /* ---- magnet load line ---- */
  W.magnet = (el) => {
    const M = { NbTi: { Tc: 9.5, B2: 14.5, C: 27, a: 0.6, b: 1, g: 2.0, n: 1.7 }, Nb3Sn: { Tc: 18, B2: 28.5, C: 150, a: 0.5, b: 2, g: 0, n: 1.52 } }; let mat = "NbTi";
    // simplified pinning-force scaling J = C/B · b^a (1-b)^b · (1-t^1.7)^2.3 (NbTi) ; units 1e9 A/m²
    const Jc = (m, B, T) => { const t = T / m.Tc; if (t >= 1) return 0; const b2 = m.B2 * (1 - Math.pow(t, m.n)), x = B / b2; if (x >= 1 || B <= 0) return 0; const th = mat === "NbTi" ? Math.pow(1 - Math.pow(t, 1.7), 2.3) : (1 - Math.pow(t, m.n)) * (1 - t * t); return m.C * 1.55 / B * Math.pow(x, m.a) * Math.pow(1 - x, m.b) * th; };
    const f = frame(el, "The magnet designer's load line", "The coil works where its load line meets the critical curve. Real magnets stay well below. (Rounded wire parameters.)",
      [["T", "temperature", 1.8, 12, 0.1, 4.2, (v) => fx(v, 1) + " K"], ["s", "field per current density", 1, 12, 0.1, 5, (v) => fx(v, 1) + " T per 10⁹ A/m²"], ["o", "operating fraction", 0.4, 1, 0.01, 0.8, (v) => fx(100 * v, 0) + "%"]], [[560, 290]], (v, [p]) => {
        const m = M[mat], c = (B) => Jc(m, B, v.T); let B = 0.02; while (B < 40 && c(B) > B / v.s) B += 0.01; const top = Math.min(20, Math.max(4, 1.8 * B / v.s));
        plot(p, { x: [0, 26], y: [0, top], xl: "field at the wire (T)", yl: "current density (10⁹ A/m²)", s: [{ p: fn(c, 0.2, 26, 500), t: mat + " critical curve" }, { p: [[0, 0], [26, 26 / v.s]], c: "warn", t: "load line" }], dots: [{ x: B, y: B / v.s, t: "limit" }, { x: B * v.o, y: B * v.o / v.s, c: "good", t: "working point" }] });
        return B < 0.05 ? "Above Tc: no superconducting current at all." : `Short-sample limit <b>${fx(B, 1)} T</b>. Working point ${fx(B * v.o, 1)} T. The distance between the two is the safety margin against a quench.`;
      }, `<div class="w-row"><select><option>NbTi</option><option>Nb3Sn</option></select></div>`);
    el.querySelector("select").onchange = (e) => { mat = e.target.value; f.go(); };
  };

  /* ---- Tc through time ---- */
  W.history = (el) => frame(el, "A century of rising Tc", "Verified transition temperatures. Hydrides need more than 1.5 million atmospheres.", [["y", "year", 1911, 2026, 1, 2026, (v) => fx(v, 0)]], [[600, 320]], (v, [p]) => {
    const small = p.w < 480; const D = [[1911, 4.2, "Hg", "accent"], [1913, 7.2, "Pb", "accent"], [1930, 9.25, "Nb", "accent"], [1941, 16, "NbN", "accent"], [1954, 18, "Nb₃Sn", "accent"], [1973, 23.2, "Nb₃Ge", "accent"], [1986, 35, "La–Ba–Cu–O", "bad"], [1987, 92, "YBCO", "bad"], [1993, 134, "Hg-1223", "bad"], [2001, 39, "MgB₂", "accent"], [2008, 55, "Fe-based", "warn"], [2015, 203, "H₃S (155 GPa)", "good"], [2019, 250, "LaH₁₀ (170 GPa)", "good"], [2023, 80, "La₃Ni₂O₇ (>14 GPa)", "deep"], [2026, 151, "Hg-1223, quenched", "bad"]].filter((d) => d[0] <= v.y);
    plot(p, { x: [1905, small ? 2090 : 2060], y: [0, 300], xl: "year", yl: "Tc (K)", dots: D.map((d) => ({ x: d[0], y: d[1], t: d[1] > 30 ? d[2] : "", left: d[0] === 1986, c: d[3], r: 4 })), h: [{ y: 77, c: "muted" }, { y: 293, c: "warn" }] });
    return "Dashed lines: liquid nitrogen (77 K) and room temperature (293 K). Best at normal pressure: the mercury cuprate, 134 K since 1993, and 151 K in 2026 after a pressure quench.";
  });
})();
