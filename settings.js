/* Copy: settings, the one list of controls, and the controls panel.
   Panel markup and class names follow spot.pkwr.co (style.css). */
(function () {
  "use strict";
  const ICONS = {
    print: "M640-640v-120H320v120h-80v-200h480v200h-80Zm-480 80h640-640Zm560 100q17 0 28.5-11.5T760-500q0-17-11.5-28.5T720-540q-17 0-28.5 11.5T680-500q0 17 11.5 28.5T720-460Zm-80 260v-160H320v160h320Zm80 80H240v-160H80v-240q0-51 35-85.5t85-34.5h560q51 0 85.5 34.5T880-520v240H720v160Zm80-240v-160q0-17-11.5-28.5T760-560H200q-17 0-28.5 11.5T160-520v160h80v-80h480v80h80Z",
    play_arrow: "M320-200v-560l440 280-440 280Z",
    fast_rewind: "M440-240 80-480l360-240v480Zm440 0L520-480l360-240v480Z",
    fast_forward: "M80-240v-480l360 240L80-240Zm440 0v-480l360 240-360 240Z",
    download: "M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z",
    photo_camera: "M160-160q-33 0-56.5-23.5T80-240v-400q0-33 23.5-56.5T160-720h126l74-80h240l74 80h126q33 0 56.5 23.5T880-640v400q0 33-23.5 56.5T800-160H160Zm0-80h640v-400H648l-74-80H386l-74 80H160v400Zm320-100q75 0 127.5-52.5T660-520q0-75-52.5-127.5T480-700q-75 0-127.5 52.5T300-520q0 75 52.5 127.5T480-340Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29Z",
    photo_library: "M352.31-389.31h367.15L603.23-545.69l-103 132.31L433-496.15l-80.69 106.84Zm-73.85 158.54q-23.53 0-40.61-17.08t-17.08-40.61v-513.85q0-23.53 17.08-40.61T278.46-860h513.85q23.52 0 40.61 17.08Q850-825.84 850-802.31v513.85q0 23.53-17.08 40.61-17.09 17.08-40.61 17.08H278.46Zm0-45.39h513.85q4.61 0 8.46-3.84 3.84-3.85 3.84-8.46v-513.85q0-4.61-3.84-8.46-3.85-3.84-8.46-3.84H278.46q-4.61 0-8.46 3.84-3.85 3.85-3.85 8.46v513.85q0 4.61 3.85 8.46 3.85 3.84 8.46 3.84ZM167.69-120q-23.52 0-40.61-17.08Q110-154.17 110-177.7v-559.22h45.39v559.22q0 4.62 3.84 8.47 3.85 3.84 8.46 3.84h559.23V-120H167.69Zm98.46-694.61v538.45-538.45Z",
    tune: "M440.46-130v-209.23h45.39V-257H830v45.38H485.85V-130h-45.39ZM130-211.62V-257h225.08v45.38H130Zm179.69-164.07v-81.62H130v-45.38h179.69v-82.85h45.39v209.85h-45.39Zm130.77-81.62v-45.38H830v45.38H440.46Zm164.46-163.84V-830h45.39v81.62H830V-703H650.31v81.85h-45.39ZM130-703v-45.38h389.54V-703H130Z",
    spot: "M480-200q-117 0-198.5-81.5T200-480q0-117 81.5-198.5T480-760q117 0 198.5 81.5T760-480q0 117-81.5 198.5T480-200Z",
    keyboard_arrow_down: "M480-357.85 253.85-584l32.61-32.61L480-423.08l193.54-193.53L706.15-584 480-357.85Z",
    close: "m250.92-218.92-32-32L448-480 218.92-709.08l32-32L480-512l229.08-229.08 32 32L512-480l229.08 229.08-32 32L480-448 250.92-218.92Z",
    skip_next: "M680-240v-480h60v480h-60Zm-460 0v-480l380 240-380 240Zm60-109 206-131-206-131v262Z",
    pause: "M533.85-220v-520H740v520H533.85ZM220-220v-520h206.54v520H220Zm359.23-45.39h115.38v-429.22H579.23v429.22Zm-313.84 0h115.76v-429.22H265.39v429.22Zm0-429.22v429.22-429.22Zm313.84 0v429.22-429.22Z",
    play_arrow: "M340-238.39v-487.68l383.07 243.84L340-238.39Zm45.39-243.84Zm0 161 253.99-161-253.99-161v322Z",
    restart_alt: "M447.92-142.77q-113.77-11.15-190.84-96Q180-323.62 180-439.38q0-68.93 31.08-130.2 31.07-61.26 86.23-102.34l32.23 32.61q-49.85 33-77 86.46-27.15 53.47-27.15 113.47 0 96.92 63.49 167.99 63.5 71.08 159.04 83.24v45.38Zm65.39.77v-45.39q96.15-14.3 159.04-84.88 62.88-70.58 62.88-167.11 0-106.7-73.96-180.66T480.62-694h-26.54l65.77 65.77-32.62 32.61-121.07-121.07 121.07-121.08 32.62 32.62-65.77 65.77h26.54q125.53 0 212.76 87.73 87.23 87.73 87.23 212.27 0 115.76-76.76 200.42-76.77 84.65-190.54 96.96Z",
    fullscreen: "M140-140v-183.39h45.39v138h138V-140H140Zm497 0v-45.39h138v-138h45.38V-140H637ZM140-636.61V-820h183.39v45.39h-138v138H140Zm635 0v-138H637V-820h183.38v183.39H775Z",
    layers: "M480-173.08 152.31-427.69l37.31-28.16L480-230.62l290.38-225.23 37.31 28.16L480-173.08Zm0-140.85L152.31-568.54 480-823.15l327.69 254.61L480-313.93Zm0-269.84Zm0 212.31 253.54-197.08L480-765.23 226.46-568.54 480-371.46Z",
    scatter_plot: "M591.04-182.54q-38.19-37.91-38.19-93.07t38.19-93.35q38.19-38.19 93.35-38.19t93.07 38.19q37.92 38.19 37.92 93.35t-37.92 93.07q-37.91 37.92-93.07 37.92t-93.35-37.92Zm154.34-32.08Q770-239.23 770-275.89q0-36.65-24.62-61.26-24.61-24.62-61.27-24.62-36.65 0-61.26 24.62-24.62 24.61-24.62 61.26 0 36.66 24.62 61.27Q647.46-190 684.11-190q36.66 0 61.27-24.62Zm-562.84-95.22q-37.92-37.92-37.92-93.08t37.92-93.35q37.91-38.19 93.07-38.19t93.35 38.19q38.19 38.19 38.19 93.35t-38.19 93.08q-38.19 37.92-93.35 37.92t-93.07-37.92Zm154.31-32.33q24.92-24.86 24.92-60.96t-24.86-61.02q-24.86-24.93-60.96-24.93t-61.03 24.86Q190-439.36 190-403.26q0 36.11 24.86 61.03t60.96 24.92q36.1 0 61.03-24.86Zm7.76-285.79q-37.92-38.19-37.92-93.35t37.92-93.08q37.92-37.92 93.08-37.92t93.35 37.92q38.19 37.92 38.19 93.08t-38.19 93.35q-38.19 38.19-93.35 38.19t-93.08-38.19Zm154.62-31.81q24.62-24.61 24.62-61.27 0-36.65-24.62-61.27-24.61-24.61-61.27-24.61-36.65 0-61.27 24.61-24.61 24.62-24.61 61.27 0 36.66 24.61 61.27 24.62 24.62 61.27 24.62 36.66 0 61.27-24.62Zm185.08 384.08ZM275.69-403Zm162.08-318.23Z",
    palette: "M479.23-100q-77.77 0-146.92-29.96-69.16-29.96-120.77-81.58-51.62-51.61-81.58-120.96T100-480q0-80.38 30.46-149.73t83.27-120.65q52.81-51.31 123.85-80.46Q408.62-860 489.38-860q74.39 0 141.54 24.77 67.16 24.77 117.96 69.08 50.81 44.3 80.96 105.15Q860-600.15 860-527.77q0 98.77-56.65 158.19-56.66 59.42-156.04 59.42h-73.08q-23.77 0-41 17.66Q516-274.85 516-251.69q0 29.69 14.69 47.15 14.69 17.46 14.69 40.54 0 30.69-17.15 47.34-17.15 16.66-49 16.66Zm.77-380Zm-229.54 19.85q16.92 0 29.81-12.89 12.88-12.88 12.88-29.81 0-16.92-12.88-29.8-12.89-12.89-29.81-12.89-16.92 0-29.81 12.89-12.88 12.88-12.88 29.8 0 16.93 12.88 29.81 12.89 12.89 29.81 12.89Zm124.46-167.31q16.93 0 29.81-12.89 12.88-12.88 12.88-29.8 0-16.93-12.88-29.81-12.88-12.89-29.81-12.89-16.92 0-29.8 12.89-12.89 12.88-12.89 29.81 0 16.92 12.89 29.8 12.88 12.89 29.8 12.89Zm210.16 0q16.92 0 29.8-12.89 12.89-12.88 12.89-29.8 0-16.93-12.89-29.81-12.88-12.89-29.8-12.89-16.93 0-29.81 12.89-12.88 12.88-12.88 29.81 0 16.92 12.88 29.8 12.88 12.89 29.81 12.89ZM713-460.15q16.92 0 29.81-12.89 12.88-12.88 12.88-29.81 0-16.92-12.88-29.8-12.89-12.89-29.81-12.89-16.92 0-29.81 12.89-12.88 12.88-12.88 29.8 0 16.93 12.88 29.81 12.89 12.89 29.81 12.89ZM479.23-145.39q11 0 15.89-4.5Q500-154.39 500-164q0-14-14.69-26.39-14.69-12.38-14.69-51.84 0-45.62 29.8-79.46 29.81-33.85 74.66-33.85h72.23q77.92 0 122.61-45.84 44.69-45.85 44.69-126.39 0-129.31-98.46-208.08-98.46-78.76-226.77-78.76-144.46 0-244.23 96.96-99.76 96.96-99.76 237.65 0 138.69 97.76 236.65 97.77 97.96 236.08 97.96Z",
    timer: "M367.69-864.62V-910h224.62v45.38H367.69Zm89.62 447.39h45.38v-217.31h-45.38v217.31ZM348-127.58q-61.85-26.96-108.15-73.07-46.31-46.12-73.08-108.16-26.77-62.04-26.77-132 0-69.96 26.77-131.8 26.77-61.85 73.08-108.16 46.3-46.31 108.15-73.07 61.85-26.77 132-26.77 63.92 0 121 22.11 57.08 22.12 101.92 61.73l46-46.38 32 32-46.38 46.38q36.77 40 61.11 95.66Q820-513.46 820-440.62q0 69.77-26.77 131.81-26.77 62.04-73.08 108.16-46.3 46.11-108.15 73.07-61.85 26.96-132 26.96t-132-26.96Zm340.65-104.38q85.96-85.96 85.96-208.66 0-122.69-85.96-208.65-85.96-85.96-208.65-85.96-122.69 0-208.65 85.96-85.96 85.96-85.96 208.65 0 122.7 85.96 208.66T480-146q122.69 0 208.65-85.96ZM480-440Z",
    slideshow: "M392.77-326.39 630.31-480 392.77-633.61v307.22ZM197.69-140q-23.53 0-40.61-17.08T140-197.69v-564.62q0-23.53 17.08-40.61T197.69-820h564.62q23.53 0 40.61 17.08T820-762.31v564.62q0 23.53-17.08 40.61T762.31-140H197.69Zm0-45.39h564.62q4.61 0 8.46-3.84 3.84-3.85 3.84-8.46v-564.62q0-4.61-3.84-8.46-3.85-3.84-8.46-3.84H197.69q-4.61 0-8.46 3.84-3.84 3.85-3.84 8.46v564.62q0 4.61 3.84 8.46 3.85 3.84 8.46 3.84Zm-12.3-589.22v589.22-589.22Z",
    info: "M459.54-290h45.38v-230h-45.38v230Zm20.44-294q11.52 0 19.39-7.56 7.86-7.57 7.86-19.05 0-11.95-7.85-19.9-7.85-7.95-19.36-7.95-11.9 0-19.58 7.95-7.67 7.95-7.67 19.9 0 11.48 7.85 19.05 7.85 7.56 19.36 7.56Zm.35 484q-78.95 0-147.89-29.92-68.95-29.92-120.76-81.71-51.81-51.79-81.75-120.78Q100-401.39 100-480.43q0-78.66 29.92-147.87 29.92-69.21 81.71-120.52 51.79-51.31 120.78-81.25Q401.39-860 480.43-860q78.66 0 147.87 29.92 69.21 29.92 120.52 81.21 51.31 51.29 81.25 120.63Q860-558.9 860-480.33q0 78.95-29.92 147.89-29.92 68.95-81.21 120.57-51.29 51.63-120.63 81.75Q558.9-100 480.33-100Zm.17-45.39q139.19 0 236.65-97.76 97.46-97.77 97.46-237.35 0-139.19-97.27-236.65-97.27-97.46-237.34-97.46-139.08 0-236.85 97.27-97.76 97.27-97.76 237.34 0 139.08 97.76 236.85 97.77 97.76 237.35 97.76ZM480-480Z"
  };
  const iconSvg = (n, s = 24) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true" focusable="false"><path d="${ICONS[n]}"/></svg>`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* ---------- settings ---------- */
  const DEF = {
    speed: 1, exFmt: "png", exPre: "4k", exOut: "still", exLen: 10, exGs: "0.25", exGl: 6, exFps: 10, stage: "window", cw: 3840, ch: 2160, preview: false, lay: "walldiff",
    demo: false, demoSec: 3, paste: true, cam: false, camMono: true, camBlur: 50, camFocus: 40, camCon: 60, camBulb: 50, camGrain: 30, stock: "#000000", aceP: 0, aceD: 60, aceTint: false, pcp: false, pcT: 50, pcS: 40, pcD: 30, pcL: 30, pcG: 1, hold: 50, build: 50, shuffle: true, seed: 1,
    dir: "h", strips: 26, wob: true, wobAmt: 1.2, randN: true, vari: 100, keep: 35,
    ht: false, htSize: 10, htBoost: 1.6, hp: 30, hpSize: 40, hv: 100,
    duo: true, duoR: 0, neg: 0, duoSh: false, duoD: 0,
    fit: "cover", bright: 1, contrast: 1, sat: 1, grey: true,
  };
  const DISPLAY = ["stage", "cw", "ch", "preview", "demo", "demoSec", "exFmt", "exPre", "exOut", "exLen", "exGs", "exGl", "exFps", "speed"];
  const S = { ...DEF };
  try { Object.assign(S, JSON.parse(localStorage.getItem("copy_s") || "{}")); } catch (e) {}
  S.demo = false;
  const P = new URLSearchParams(location.search);
  if (P.has("build")) { S.demo = true; const n = +P.get("build"); S.demoSec = n >= 1 && n <= 60 ? n : 3; }
  if (P.has("demo")) { S.demo = !["0", "false", "off"].includes(P.get("demo")); const n = +P.get("demo"); if (n >= 1 && n <= 60) S.demoSec = n; }
  let urlStage = false;
  if (P.get("stage")) {
    const v = P.get("stage").toLowerCase(), m = /^(\d+)x(\d+)$/.exec(v);
    urlStage = true;
    if (m) { S.stage = "custom"; S.cw = +m[1]; S.ch = +m[2]; }
    else if (v === "desktop") S.stage = "window";
    else if (["window", "phone", "igloo"].includes(v)) S.stage = v;
  }
  if (P.has("preview")) S.preview = !["0", "false"].includes(P.get("preview"));
  const b64e = (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const b64d = (s) => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/")))));
  try { const h = /look=([^&]+)/.exec(location.hash); if (h) { const o = b64d(h[1]); for (const k in o) if (k in DEF && !DISPLAY.includes(k)) S[k] = o[k]; } } catch (e) {}
  const save = () => { if (!urlStage && !S.demo) try { localStorage.setItem("copy_s", JSON.stringify(S)); } catch (e) {} };
  const lookOf = () => { const o = {}; for (const k in DEF) if (!DISPLAY.includes(k)) o[k] = S[k]; return o; };

  /* ---------- value formats ---------- */
  const F = {
    sec: (v) => (v / 1000).toFixed(1) + "s",
    ms: (v) => Math.round(v) + "ms",
    s: (v) => v + "s",
    pct: (v) => v + "%",
    x: (v) => (+v).toFixed(2).replace(/\.?0+$/, "") + "×",
    deg: (v) => "± " + (+v).toFixed(1) + "°",
    gen: (v) => (v ? v + (v === 1 ? " copy" : " copies") : "off"),
    off: (v) => (v ? v + "%" : "off"),
    pm: (v) => (v ? "± " + v + "%" : "off"),
    x: (v) => (+v).toFixed(1) + "×",
    f2: (v) => (+v).toFixed(2),
    px: (v) => v + "px",
    int: (v) => String(v),
  };

  /* ---------- the one list of controls ---------- */
  const R = (k, label, min, max, step, f) => ({ t: "range", k, label, min, max, step, f: f || "int" });
  const W = (k, label) => ({ t: "switch", k, label });
  const SEL = (k, label, opts, when) => ({ t: "select", k, label, opts, when });
  const LAYOUT = [
    { tab: "strips", label: "Paste-up", icon: "layers", cards: [
      { card: "Paste-up", sw: "paste", open: true, items: [
        SEL("dir", "Direction", [["v", "Vertical"], ["h", "Horizontal"]]),
        R("strips", "Strips (per wall on the Igloo)", 2, 40, 1),
        W("randN", "Random strip count each step"),
        R("vari", "Width variation", 0, 100, 5, "pct"),
        R("keep", "Strips changed per step", 5, 100, 5, "pct"),
        W("wob", "Hand-cut angles"),
        R("wobAmt", "Angle range", 0.2, 4, 0.1, "deg"),
      ] },
      { card: "Igloo layout", open: true, when: "stage:igloo", items: [
        SEL("lay", "Images across the walls", [["walldiff", "A different image on each wall"], ["wallsame", "The same image on every wall"], ["single", "One image across all six walls"]]),
        { t: "note", text: "Strips are built wall by wall, so none crosses a join." },
      ] },
    ] },
    { tab: "dots", label: "Screen", icon: "scatter_plot", cards: [
      { card: "Halftone", sw: "ht", open: true, items: [
        R("htSize", "Dot size", 3, 40, 1),
        R("htBoost", "Dot boost", 0.8, 2.5, 0.1, "x"),
        { t: "note", text: "A 45° dot grid on every strip." },
      ] },
      { card: "Random strips", open: true, items: [
        R("hp", "Strips with halftone", 0, 100, 5, "off"),
        R("hpSize", "Dot size for those strips", 3, 40, 1),
        R("hv", "Random dot size per strip", 0, 100, 5, "pm"),
        { t: "note", text: "Used when Halftone above is off. Random dot size also applies to the halftone on every strip." },
      ] },
    ] },
    { tab: "colour", label: "Stock", icon: "palette", cards: [
      { card: "Paper stock", open: true, items: [
        SEL("stock", "Surface", [["#000000", "Black"], ["#f4f2ee", "Cream"], ["#d8d2c4", "Newsprint"], ["#ffffff", "White"], ["#ffe100", "Yellow"], ["#d7261e", "Red"], ["#1f4fd8", "Blue"], ["#f2a7c3", "Pink"]]),
        { t: "note", text: "The paper everything is pasted onto. It shows behind strips when Fit is letterbox, and when there are no pictures." },
      ] },
      { card: "Acetate", open: true, items: [
        R("aceP", "Strips under acetate", 0, 100, 5, "off"),
        R("aceD", "Density", 10, 100, 5, "pct"),
        W("aceTint", "Coloured sheet"),
        { t: "note", text: "A second picture printed on clear acetate and laid over the strip, so the picture underneath shows through the light parts. Coloured sheet adds a palette colour, like gel." },
      ] },
      { card: "Duotone", sw: "duo", open: true, items: [
        W("duoSh", "Shadow colour too"),
        R("duoD", "Softer contrast", 0, 100, 5, "pct"),
        { t: "note", text: "A palette colour on every strip. Shadow colour and softer contrast apply to any duotone strip." },
      ] },
      { card: "Random strips", open: true, items: [
        R("duoR", "Strips in duotone", 0, 100, 5, "off"),
        R("neg", "Negative strips", 0, 100, 5, "off"),
        { t: "note", text: "Strips in duotone is used when Duotone above is off. Negative strips are inverted, with or without colour." },
      ] },
      { card: "Image", open: true, items: [
        SEL("fit", "Fit", [["cover", "Fill (crop)"], ["contain", "Fit (letterbox)"]]),
        R("bright", "Brightness", 0.3, 3, 0.05, "f2"),
        R("contrast", "Contrast", 0.3, 2.5, 0.05, "f2"),
        R("sat", "Saturation", 0, 2.5, 0.05, "f2"),
        W("grey", "Greyscale"),
      ] },
    ] },
    { tab: "camera", label: "Photostat", icon: "photo_camera", group: "copy", cards: [
      { card: "Photostat camera", sw: "cam", open: true, items: [
        W("camMono", "Black and white paper"),
        R("camCon", "Copy contrast", 0, 100, 5, "pct"),
        R("camGrain", "Paper grain", 0, 100, 5, "off"),
        { t: "note", text: "A copy camera photographs the page onto sensitised paper: hard black and white, grain from the paper and developer." },
      ] },
      { card: "Depth of field", open: true, items: [
        R("camBlur", "Blur away from focus", 0, 100, 5, "off"),
        R("camFocus", "Focus plane", 0, 100, 5, "pct"),
        { t: "note", text: "Every strip sits at a random depth. Strips near the focus plane stay sharp, the rest blur. Turn Camera on above." },
      ] },
      { card: "Bright bulbs", open: true, items: [
        R("camBulb", "Bulb light", 0, 100, 5, "off"),
        { t: "note", text: "Lamps over the copy board. Near strips blow out to white, far strips fall into the dark, and each strip gets a hot spot of glare." },
      ] },
    ] },
    { tab: "copier", label: "Photocopier", icon: "print", group: "copy", cards: [
      { card: "Photocopier", sw: "pcp", open: true, items: [
        R("pcT", "Toner darkness", 0, 100, 5, "pct"),
        R("pcG", "Copies of copies", 0, 6, 1, "gen"),
        R("pcS", "Speckle and dropout", 0, 100, 5, "off"),
        { t: "note", text: "Dry xerographic copy: toner fused onto plain paper. Black toner on white, very contrasty. Each copy of a copy adds contrast and softens detail." },
      ] },
      { card: "Machine faults", open: true, items: [
        R("pcD", "Drum streaks", 0, 100, 5, "off"),
        R("pcL", "Lid shadow", 0, 100, 5, "off"),
        { t: "note", text: "Streaks run the same way across every strip, like a dirty drum. Lid shadow is the dark edge when the lid is not closed. Turn Photocopier on above." },
      ] },
    ] },
    { tab: "motion", label: "Motion", icon: "timer", cards: [
      { card: "Timing", open: true, items: [
        R("speed", "Speed", 0.25, 4, 0.05, "x"),
        R("hold", "Hold", 50, 10000, 50, "ms"),
        R("build", "Build", 50, 10000, 50, "ms"),
        W("shuffle", "Shuffle image order"),
        { t: "html", html: `<div class="cp-btns"><button type="button" class="cp-btn" id="fsReroll">Re-roll strips</button></div>` },
      ] },
    ] },
    { tab: "source", label: "Source", icon: "photo_library", group: true, cards: [
      { card: "Your images", open: true, items: [
        { t: "html", html: `<div class="cp-btns"><button type="button" class="cp-btn" id="fsAdd">Add images</button><button type="button" class="cp-btn" id="fsFolder">Add folder</button><button type="button" class="cp-btn" id="fsClear">Clear all</button></div><div class="fs-thumbs" id="fsList"></div><p class="cp-note" id="fsCount"></p>` },
        { t: "note", text: "Drop images or a folder anywhere on the page. They stay in this browser; nothing is uploaded. With none added, Spot's demo images are shown instead." },
      ] },
    ] },
    { tab: "export", label: "Export", icon: "download", group: true, cards: [
      { card: "Export", open: true, items: [
        SEL("exOut", "Output", [["still", "Still image (PNG or JPG)"], ["video", "Video (MP4)"], ["gif", "GIF"]]),
        SEL("exPre", "Format", [["4k", "4K portrait display · 2160×3840"], ["insta", "Instagram post · 1080×1350 (4:5)"], ["story", "Instagram story / reel · 1080×1920"], ["square", "Instagram square · 1080×1080"], ["hd", "HD landscape 16:9 · 1920×1080"], ["screen", "This screen · current size"]]),
        { t: "note", text: "The sizes match the Post Flat tool." },
      ] },
      { card: "Still image", open: true, when: "exOut:still", items: [
        SEL("exFmt", "File", [["png", "PNG"], ["jpg", "JPG (smaller)"]]),
        { t: "html", html: `<div class="cp-btns"><button type="button" class="cp-btn" id="fsExp">Save still</button></div>` },
        { t: "note", text: "Saves the picture as it is on screen now, redrawn at the chosen size. Pause first (Space) to keep a frame you like." },
      ] },
      { card: "Video", open: true, when: "exOut:video", items: [
        R("exLen", "Clip length (s)", 2, 120, 1, "s"),
        { t: "html", html: `<div class="cp-btns"><button type="button" class="cp-btn" id="fsExpV">Record video</button></div>` },
        { t: "note", text: "Records what is playing, in real time, at the chosen size. Start the demo first (D) to capture it. Click the button again to stop early. Saves an MP4 where the browser can, otherwise a WebM." },
      ] },
      { card: "GIF", open: true, when: "exOut:gif", items: [
        SEL("exGs", "GIF size", [["0.25", "25%"], ["0.5", "50%"]]),
        R("exGl", "Clip length (s)", 2, 30, 1, "s"),
        R("exFps", "GIF frame rate", 4, 25, 1),
        { t: "html", html: `<div class="cp-btns"><button type="button" class="cp-btn" id="fsExpG">Record GIF</button></div>` },
        { t: "note", text: "Records in real time, then builds the file. GIFs are large with grainy images; use video for the display and for Instagram." },
      ] },
    ] },
    { tab: "show", label: "Show", icon: "slideshow", group: true, cards: [
      { card: "Screen", open: true, items: [
        SEL("stage", "Screen", [["window", "Fit this window"], ["phone", "Phone 1080 × 1920"], ["igloo", "Igloo 11520 × 1038 (six walls)"], ["custom", "Custom size"]]),
        { t: "html", html: `<div class="fs-two" data-when="stage:custom"><input type="number" class="cp-text" id="fsCw" min="64" aria-label="Width"><input type="number" class="cp-text" id="fsCh" min="64" aria-label="Height"></div>` },
        W("preview", "Pan across wide screens (laptop preview)"),
        { t: "html", html: `<div class="cp-btns"><button type="button" class="cp-btn" id="fsFull">Fullscreen (F)</button><button type="button" class="cp-btn" id="fsLink">Copy display link</button></div>` },
        { t: "note", text: "The link carries the look and the screen, not the images. Add images once on each machine. Add bar=off for a clean screen." },
      ] },
      { card: "Demo", sw: "demo", open: true, items: [
        R("demoSec", "Seconds per step", 1, 30, 1, "s"),
        { t: "html", html: `<div class="cp-btns"><button type="button" class="cp-btn" id="fsDemoLink">Copy demo link</button><button type="button" class="cp-btn" id="fsBuildLink">Copy build link</button></div>` },
        { t: "note", text: "Shows each effect on its own, one at a time, then combines them, then settles on the default look and stops. Stopping it early puts your own settings back. Key: D. The build link skips the one-at-a-time part and builds straight up to the default." },
      ] },
      { card: "Saved looks", open: true, items: [
        { t: "html", html: `<input type="text" class="cp-text" id="fsName" placeholder="name this look" maxlength="40" autocomplete="off" spellcheck="false"><div class="cp-btns"><button type="button" class="cp-btn" id="fsSave">Save look</button><button type="button" class="cp-btn" id="fsExport">Export</button><button type="button" class="cp-btn" id="fsImport">Import</button><button type="button" class="cp-btn" id="fsReset">Reset</button></div><div class="cp-chips" id="fsLooks"></div>` },
      ] },
    ] },
  ];

  /* ---------- panel markup ---------- */
  const when = (w) => (w ? ` data-when="${w}"` : "");
  function itemHtml(it) {
    const id = "ctrl_" + (it.k || "");
    switch (it.t) {
      case "range":
        return `<div class="cp-range-head"><label for="${id}">${esc(it.label)}</label><span class="val" data-for="${id}"></span></div><input type="range" class="cp-range" id="${id}" data-k="${it.k}" data-f="${it.f}" min="${it.min}" max="${it.max}" step="${it.step}" aria-label="${esc(it.label)}">`;
      case "switch":
        return `<label class="cp-row"><span>${esc(it.label)}</span><input type="checkbox" class="cp-switch" id="${id}" data-k="${it.k}"></label>`;
      case "select":
        return `<label class="cp-field" for="${id}">${esc(it.label)}</label><div class="cp-select"><select id="${id}" data-k="${it.k}">${it.opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("")}</select><span data-icon="keyboard_arrow_down"></span></div>`;
      case "note":
        return `<p class="cp-note">${esc(it.text)}</p>`;
      default:
        return it.html;
    }
  }
  function cardHtml(c) {
    const sw = c.sw ? `<input type="checkbox" class="cp-switch" id="ctrl_${c.sw}" data-k="${c.sw}" aria-label="${esc(c.card)} on">` : "";
    return `<section class="cp-card${c.open ? " is-open" : ""}"${when(c.when)}><div class="cp-card-head"><button type="button" class="cp-card-toggle" aria-expanded="${c.open ? "true" : "false"}"><span data-icon="keyboard_arrow_down"></span><b>${esc(c.card)}</b><small></small></button>${sw}</div><div class="cp-card-body">${c.items.map(itemHtml).join("")}</div></section>`;
  }
  const TAB_KEY = "copyTab";
  function buildPanel(root, hooks) {
    const tabBtn = (t) => `<button type="button" data-tab="${t.tab}"><span data-icon="${t.icon}"></span>${esc(t.label)}</button>`;
    root.innerHTML =
      `<button type="button" class="cp-grab" id="cpGrab" aria-label="Close controls"><span></span></button>` +
      `<div class="cp-head"><div class="cp-title"><h2>Controls</h2><div class="cp-now" id="cpNow"></div></div>` +
      `<button type="button" class="cp-icon" id="cpNext" aria-label="Next" title="Next (N)" data-icon="skip_next"></button>` +
      `<button type="button" class="cp-icon" id="cpPause" aria-label="Pause (P)" title="Pause (P)" data-icon="pause"></button>` +
      `<button type="button" class="cp-icon cp-close" id="cpClose" aria-label="Close controls (C)" title="Close (C)" data-icon="close"></button></div>` +
      `<nav class="cp-tabs" aria-label="Control groups"><div class="cp-tabrow">${LAYOUT.filter((t) => !t.group).map(tabBtn).join("")}</div>` +
      `<div class="cp-tabrow cp-tabrow-setup">${LAYOUT.filter((t) => t.group === "copy").map(tabBtn).join("")}</div>` +
      `<div class="cp-tabrow cp-tabrow-setup">${LAYOUT.filter((t) => t.group === true).map(tabBtn).join("")}</div></nav>` +
      `<div class="cp-body">${LAYOUT.map((t) => `<div class="cp-tab" data-tab="${t.tab}">${t.cards.map(cardHtml).join("")}</div>`).join("")}</div>`;
    root.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = iconSvg(el.dataset.icon, el.closest(".cp-tabs") ? 22 : 20); });
    const setTab = (tab) => {
      if (!root.querySelector(`.cp-tab[data-tab="${tab}"]`)) tab = "strips";
      root.querySelectorAll(".cp-tabs [data-tab]").forEach((b) => b.setAttribute("aria-current", b.dataset.tab === tab ? "page" : "false"));
      root.querySelectorAll(".cp-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.tab === tab));
      try { localStorage.setItem(TAB_KEY, tab); } catch (e) {}
    };
    root.querySelectorAll(".cp-tabs [data-tab]").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
    let tab = "strips"; try { tab = localStorage.getItem(TAB_KEY) || tab; } catch (e) {}
    setTab(tab);
    root.querySelectorAll(".cp-card").forEach((card) => {
      const tg = card.querySelector(".cp-card-toggle");
      tg.addEventListener("click", () => { const o = !card.classList.contains("is-open"); card.classList.toggle("is-open", o); tg.setAttribute("aria-expanded", String(o)); });
    });
    root.querySelectorAll("[data-k]").forEach((el) => {
      const k = el.dataset.k;
      const ev = el.type === "range" ? "input" : "change";
      el.addEventListener(ev, () => {
        S[k] = el.type === "checkbox" ? el.checked : el.type === "range" ? +el.value : el.value;
        save(); sync(); hooks.changed(k);
      });
    });
    function sync() {
      root.querySelectorAll("[data-k]").forEach((el) => {
        const v = S[el.dataset.k];
        if (el.type === "checkbox") el.checked = !!v; else el.value = v;
        if (el.type === "range") {
          const p = ((v - el.min) / (el.max - el.min)) * 100;
          el.style.setProperty("--from", "0%"); el.style.setProperty("--to", p + "%");
          const out = root.querySelector(`.val[data-for="${el.id}"]`);
          if (out) out.textContent = F[el.dataset.f](v);
        }
      });
      root.querySelectorAll("[data-when]").forEach((el) => { const [k, v] = el.dataset.when.split(":"); el.hidden = String(S[k]) !== v; });
      const cw = root.querySelector("#fsCw"), ch = root.querySelector("#fsCh");
      if (cw && document.activeElement !== cw) cw.value = S.cw;
      if (ch && document.activeElement !== ch) ch.value = S.ch;
      const sm = (id, t) => { const c = root.querySelector(`#${id}`); const s = c && c.closest(".cp-card").querySelector(".cp-card-toggle small"); if (s) s.textContent = t; };
      sm("ctrl_ht", S.ht ? "every strip · " + S.htSize : "off");
      sm("ctrl_hp", S.hp ? S.hp + "% of strips" : "off");
      sm("ctrl_duo", S.duo ? "every strip" : S.duoR ? S.duoR + "% of strips" : "off");
      sm("ctrl_demo", S.demo ? (window.FS && window.FS.demoLabel) || "on" : "off");
      sm("ctrl_cam", S.cam ? "on" : "off");
      sm("ctrl_pcp", S.pcp ? "on" : "off");
      sm("ctrl_hold", S.hold + "ms hold · " + S.build + "ms build");
      sm("ctrl_paste", !S.paste || S.dir === "off" ? "off" : (S.dir === "v" ? "vertical" : "horizontal") + " · " + S.strips);
      const now = root.querySelector("#cpNow");
      if (now) now.textContent = S.demo ? "demo · " + ((window.FS && window.FS.demoLabel) || "") : [!S.paste || S.dir === "off" ? "whole image" : (S.dir === "v" ? "vertical " : "horizontal ") + S.strips + " strips", S.ht ? "halftone" : S.hp ? "random halftone" : "no dots", S.duo || S.duoR ? "duotone" : "colour"].join(" · ");
    }
    root.querySelectorAll(".cp-body input[type=number]").forEach((el) => {
      el.addEventListener("input", () => { const v = +el.value; if (v >= 64) { S[el.id === "fsCw" ? "cw" : "ch"] = v; save(); hooks.changed("stage"); } });
    });
    sync();
    return { sync, setTab };
  }

  window.FS = { S, DEF, DISPLAY, ICONS, iconSvg, esc, save, lookOf, b64e, b64d, buildPanel, urlStage, params: P };
})();
