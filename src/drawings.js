/* ===== Blueprints, materials schedule, blueprint 3D (same model data) ===== */
const T2 = {
  en: {
    modes: ["3D model", "Blueprints", "Materials"],
    sheets: [["A-001", "Site", "Site plan"], ["A-101", "Ground", "Ground floor plan"], ["A-102", "Upper", "Upper floor plan"],
             ["A-103", "Roof", "Roof plan"], ["A-201", "Elevation", "South elevation (ocean side)"], ["A-301", "Section", "Section A–A (looking north)"]],
    project: "GULF COAST VILLA", drawn: "Drawn by Heidi Wang · 2026-12-15",
    scale: "Scale: fit to screen · dimensions in metres and feet-inches",
    concept: "CONCEPT DESIGN — NOT FOR CONSTRUCTION",
    lv: ["Ground floor", "Upper floor", "Roof", "Pergola top"],
    area: (a, b) => `Floor area ≈ ${a} m² (${b} ft²)`, totalArea: (a, b) => `Total enclosed floor area ≈ ${a} m² (${b} ft²)`,
    north: "N", gulf: "Gulf of Mexico", beach: "Beach", prop: "Property line (assumed)", drive: "Driveway",
    zoom: ["−", "+", "Fit", "Print"], bp3d: "Blueprint 3D",
    matTitle: "Materials schedule · A-601",
    matIntro: "Tap a material to see where it is used in 3D. Quantities are rough take-offs measured from the model.",
    cols: ["Tag", "Material", "Where it is used", "Rough quantity", "Florida note"],
    disc: "Concept only. A real build needs a licensed Florida architect and structural engineer, permits under the Florida Building Code, and wind and flood checks for the exact site.",
    u: { yd3: "yd³", ft2: "ft²", ft: "ft", pcs: "pieces", gal: "gal" },
  },
  zh: {
    modes: ["3D 模型", "藍圖", "材料"],
    sheets: [["A-001", "配置", "配置圖"], ["A-101", "一樓", "一樓平面圖"], ["A-102", "二樓", "二樓平面圖"],
             ["A-103", "屋頂", "屋頂平面圖"], ["A-201", "立面", "南向立面圖（海景面）"], ["A-301", "剖面", "A–A 剖面圖（向北看）"]],
    project: "墨西哥灣海景別墅", drawn: "繪製：Heidi Wang · 2026-12-15",
    scale: "比例：依螢幕縮放 · 尺寸以公尺及英尺英寸標示",
    concept: "概念設計 — 不可用於施工",
    lv: ["一樓地坪", "二樓地坪", "屋頂", "棚架頂"],
    area: (a, b) => `樓地板面積 約 ${a} m²（${b} 平方英尺）`, totalArea: (a, b) => `室內總樓地板面積 約 ${a} m²（${b} 平方英尺）`,
    north: "北", gulf: "墨西哥灣", beach: "沙灘", prop: "地界線（假設）", drive: "車道",
    zoom: ["−", "+", "符合", "列印"], bp3d: "藍圖透視",
    matTitle: "材料表 · A-601",
    matIntro: "點一下材料，就會在 3D 模型中亮起來。數量是從模型粗估量出來的。",
    cols: ["編號", "材料", "用在哪裡", "粗估數量", "佛州注意事項"],
    disc: "僅為概念設計。實際興建需要佛州執照建築師與結構技師、依佛州建築法規申請許可，並針對實際基地做風力與淹水檢核。",
    u: { yd3: "立方碼", ft2: "平方英尺", ft: "英尺", pcs: "件", gal: "加侖" },
  }
}[LANG];

// material schedule rows: key, tag, quantity type, [en name, en where, en note], [zh name, zh where, zh note]
const MATS = [
  ["slab", "M-01", "vol", ["Reinforced concrete slabs & cantilevered canopy", "Floors, roof, the big overhang", "Long overhangs usually need post-tensioning; an engineer sizes it"],
    ["鋼筋混凝土樓板與懸挑雨遮", "樓板、屋頂、大懸挑", "長懸挑通常需要預力設計，由結構技師計算"]],
  ["stucco", "M-02", "area", ["Concrete block walls, smooth white stucco", "All solid walls", "Grouted, reinforced block is a common Florida answer to wind loads"],
    ["混凝土空心磚牆，白色平滑灰泥", "所有實牆", "灌漿加筋磚牆是佛州抗風常見做法"]],
  ["glass", "M-03", "area", ["Hurricane-impact laminated glass", "Ocean walls and windows", "Coastal Florida needs impact-rated glazing or shutters"],
    ["抗颶風夾層玻璃", "面海玻璃牆與窗戶", "佛州沿海需要抗衝擊玻璃或防風板"]],
  ["frame", "M-04", "len", ["Black marine-grade aluminum frames & steel posts", "Window frames, mullions, pergola, columns", "Salt air: marine-grade finishes and stainless fixings"],
    ["黑色海洋級鋁框與鋼柱", "窗框、豎框、棚架、柱", "海風含鹽：用海洋級塗裝與不鏽鋼五金"]],
  ["trav", "M-05", "area", ["Travertine floor & plinth", "Ground floor, entry plinth", "Stays cool underfoot; seal it against salt and pool water"],
    ["洞石地板與基座", "一樓地板、入口基座", "赤腳踩也涼爽；需做防鹽、防池水封護"]],
  ["wood", "M-06", "area", ["Hardwood decking & soffits (ipe-style)", "Pool deck, terraces, canopy underside", "Dense tropical hardwood or composite resists rot and termites"],
    ["硬木甲板與天花（類似 ipe）", "泳池平台、露台、雨遮底面", "高密度熱帶硬木或複合材，抗腐、防白蟻"]],
  ["teak", "M-07", "pcs", ["Teak slats, stairs, pivot door, joinery", "West screen, floating stairs, entry door, furniture", "The slat screen shades the hot west sun"],
    ["柚木格柵、樓梯、旋轉門、木作", "西側格柵、懸浮樓梯、大門、家具", "格柵可遮擋炎熱的西曬"]],
  ["stone", "M-08", "area", ["Coral / limestone feature stone", "TV wall, kitchen top, planters", "Local coral stone is a classic Florida look"],
    ["珊瑚石／石灰岩特色石材", "電視牆、廚房檯面、花台", "在地珊瑚石是經典佛州風格"]],
  ["tile", "M-09", "area", ["Glass mosaic pool tile", "Pool shell and infinity edge", "An infinity edge needs a catch basin and pump"],
    ["玻璃馬賽克泳池磚", "泳池池體與無邊際溢流邊", "無邊際池需要集水槽與幫浦"]],
  ["water", "M-10", "water", ["Pool water", "Infinity pool and spill trough", "Plan the pool safety barrier local rules require"],
    ["泳池水量", "無邊際泳池與溢流槽", "依當地規定設置泳池安全圍籬"]],
  ["rail", "M-11", "area", ["Frameless glass railings", "Terraces, roof edge, stair", "Guards must meet code height; this model uses 1.1 m"],
    ["無框玻璃欄杆", "露台、屋頂邊、樓梯", "欄杆高度需符合法規；本模型為 1.1 公尺"]],
  ["pave", "M-12", "area", ["Permeable driveway pavers", "Driveway and front walk", "Lets heavy summer rain soak into the ground"],
    ["透水車道磚", "車道與前步道", "讓夏季大雨能滲入地面"]],
];

/* --- read the built model into plain boxes (before anything moves) --- */
const LV = new Map([[site, "site"], [ground, "ground"], [upper, "upper"], [roof, "roof"]]);
const MK = new Map(Object.entries(mat).map(([k, m]) => [m, k]));
const ITEMS = [], CYLS = [];
LV.forEach((name, g) => {
  g.updateMatrixWorld(true);
  g.traverse(o => {
    if (!o.isMesh) return;
    const k = MK.get(o.material); if (!k) return;
    const b = new THREE.Box3().setFromObject(o), t = o.geometry.type;
    if (t === "BoxGeometry") ITEMS.push({ level: name, k, x1: b.min.x, x2: b.max.x, y1: b.min.y, y2: b.max.y, z1: b.min.z, z2: b.max.z });
    else if (t === "CylinderGeometry" && name !== "site") CYLS.push({ level: name, k, x: (b.min.x + b.max.x) / 2, z: (b.min.z + b.max.z) / 2, r: (b.max.x - b.min.x) / 2, y1: b.min.y, y2: b.max.y });
  });
});
const LBL = labels.map(l => ({ level: LV.get(l.group), x: l.pos.x, z: l.pos.z, t: T.rooms[l.key] }));

/* --- quantities (take-off) --- */
const Q = {};
ITEMS.forEach(i => {
  const w = i.x2 - i.x1, h = i.y2 - i.y1, d = i.z2 - i.z1;
  const q = Q[i.k] || (Q[i.k] = { vol: 0, area: 0, len: 0, n: 0 });
  q.vol += w * h * d; q.area += Math.max(w * h, w * d, h * d); q.len += Math.max(w, h, d); q.n++;
});
const nf = (n, f = 0) => n.toLocaleString("en-US", { maximumFractionDigits: f, minimumFractionDigits: f });
function qty(k, type) {
  const q = Q[k]; if (!q) return "—"; const u = T2.u;
  if (type === "vol") return `≈ ${nf(q.vol)} m³ (${nf(q.vol * 1.30795)} ${u.yd3})`;
  if (type === "water") return `≈ ${nf(q.vol)} m³ (${nf(q.vol * 264.172)} ${u.gal})`;
  if (type === "len") return `≈ ${nf(q.len)} m (${nf(q.len * 3.28084)} ${u.ft})`;
  if (type === "pcs") return `${nf(q.n)} ${u.pcs}`;
  return `≈ ${nf(q.area)} m² (${nf(q.area * 10.7639)} ${u.ft2})`;
}
function ftin(m) { let i = Math.round(m * 39.3701), f = Math.floor(i / 12); i -= f * 12; return `${f}′-${i}″`; }
const fmtM = m => `${m.toFixed(2)} m (${ftin(m)})`;
function bounds(levels, keys) {
  const its = ITEMS.filter(i => levels.includes(i.level) && keys.includes(i.k));
  return [Math.min(...its.map(i => i.x1)), Math.min(...its.map(i => i.z1)), Math.max(...its.map(i => i.x2)), Math.max(...its.map(i => i.z2))];
}
const GB = bounds(["ground"], ["stucco", "glass"]), UB = bounds(["upper"], ["stucco", "glass"]);
const areaG = (GB[2] - GB[0]) * (GB[3] - GB[1]), areaU = (UB[2] - UB[0]) * (UB[3] - UB[1]);

/* --- SVG helpers (user units = metres) --- */
const r2 = v => Math.round(v * 1000) / 1000;
const rect = (x1, y1, x2, y2, c) => `<rect x="${r2(x1)}" y="${r2(y1)}" width="${r2(x2 - x1)}" height="${r2(y2 - y1)}" class="${c}"/>`;
const line = (x1, y1, x2, y2, c = "ol") => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" class="${c}"/>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const text = (x, y, s, fs, a = "middle", c = "", rot = 0) =>
  `<text x="${r2(x)}" y="${r2(y)}" font-size="${r2(fs)}" text-anchor="${a}" class="${c}"${rot ? ` transform="rotate(${rot} ${r2(x)} ${r2(y)})"` : ""}>${esc(s)}</text>`;
function dimH(x1, x2, y, fs) { fs = fs.fs || fs;
  const t = fs * 0.45;
  return `<g class="dim">${line(x1, y, x2, y, "thin")}${line(x1 - t, y + t, x1 + t, y - t, "thin")}${line(x2 - t, y + t, x2 + t, y - t, "thin")}${line(x1, y - t * 1.4, x1, y + t * 2.5, "thin")}${line(x2, y - t * 1.4, x2, y + t * 2.5, "thin")}${text((x1 + x2) / 2, y - fs * 0.35, fmtM(x2 - x1), fs * 0.7)}</g>`;
}
function dimV(y1, y2, x, fs) { fs = fs.fs || fs;
  const t = fs * 0.45;
  return `<g class="dim">${line(x, y1, x, y2, "thin")}${line(x - t, y1 + t, x + t, y1 - t, "thin")}${line(x - t, y2 + t, x + t, y2 - t, "thin")}${line(x - t * 1.4, y1, x + t * 2.5, y1, "thin")}${line(x - t * 1.4, y2, x + t * 2.5, y2, "thin")}${text(x - fs * 0.35, (y1 + y2) / 2, fmtM(Math.abs(y2 - y1)), fs * 0.7, "middle", "", -90)}</g>`;
}
function gridLines(xs, zs, b, fs) {
  let s = ""; const R = fs * 0.75;
  xs.forEach((x, i) => { s += line(x, b[1] - fs * 5.6, x, b[3] + fs * 0.8, "grid"); s += `<circle cx="${r2(x)}" cy="${r2(b[1] - fs * 5.6 - R)}" r="${r2(R)}" class="ol"/>` + text(x, b[1] - fs * 5.6 - R + fs * 0.32, "ABCDEFG"[i], fs * 0.9); });
  zs.forEach((z, i) => { s += line(b[0] - fs * 5, z, b[2] + fs * 0.8, z, "grid"); s += `<circle cx="${r2(b[0] - fs * 5 - R)}" cy="${r2(z)}" r="${r2(R)}" class="ol"/>` + text(b[0] - fs * 5 - R, z + fs * 0.32, String(i + 1), fs * 0.9); });
  return s;
}
const northArrow = (x, y, fs) => `<g><circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(fs * 1.3)}" class="ol"/><path d="M${r2(x)} ${r2(y - fs * 1.2)} L${r2(x + fs * 0.6)} ${r2(y + fs * 0.9)} L${r2(x)} ${r2(y + fs * 0.4)} Z" class="cut"/>${text(x, y - fs * 1.6, T2.north, fs * 0.9)}</g>`;
const fillCls = k => k === "glass" || k === "rail" ? "gl" : k === "water" ? "wt" : "solid";

function planBody(levels, cutY, overhead, P) {
  let below = "", over = "", glz = "", cut = "";
  ITEMS.filter(i => levels.includes(i.level) && i.k !== "hedge").sort((a, b) => a.y2 - b.y2).forEach(i => {
    if (i.y1 <= cutY && i.y2 >= cutY) {
      if (i.k === "glass") glz += rect(i.x1, i.z1, i.x2, i.z2, "gl") + (i.x2 - i.x1 > i.z2 - i.z1 ? line(i.x1, (i.z1 + i.z2) / 2, i.x2, (i.z1 + i.z2) / 2, "thin") : line((i.x1 + i.x2) / 2, i.z1, (i.x1 + i.x2) / 2, i.z2, "thin"));
      else if (i.k === "rail") glz += rect(i.x1, i.z1, i.x2, i.z2, "gl");
      else cut += rect(i.x1, i.z1, i.x2, i.z2, "cut");
    } else if (i.y2 < cutY) {
      below += rect(i.x1, i.z1, i.x2, i.z2, i.k === "water" ? "wt" : ["slab", "trav", "wood", "pave", "tile"].includes(i.k) ? "ol fl" : "ol");
    }
  });
  ITEMS.filter(i => overhead.includes(i.level) && i.k === "slab" && (i.x2 - i.x1) * (i.z2 - i.z1) > 20).forEach(i => over += rect(i.x1, i.z1, i.x2, i.z2, "ol dash"));
  CYLS.filter(c => levels.includes(c.level)).forEach(c => below += `<circle cx="${r2(c.x)}" cy="${r2(c.z)}" r="${r2(c.r)}" class="${c.k === "water" ? "wt" : "ol"}"/>`);
  let lab = "";
  LBL.filter(l => levels.includes(l.level)).forEach(l => lab += text(l.x, l.z, l.t, P.fs * 0.68, "middle", "rm"));
  return below + over + glz + cut + lab;
}
function topBody(levels) {
  let s = "";
  const all = ITEMS.filter(i => levels.includes(i.level)).map(i => ({ ...i, top: i.y2 }))
    .concat(CYLS.filter(c => levels.includes(c.level)).map(c => ({ ...c, cyl: 1, top: c.y2 })));
  all.sort((a, b) => a.top - b.top).forEach(i => {
    s += i.cyl ? `<circle cx="${r2(i.x)}" cy="${r2(i.z)}" r="${r2(i.r)}" class="${fillCls(i.k)}"/>` : rect(i.x1, i.z1, i.x2, i.z2, fillCls(i.k));
  });
  return s;
}
const LEVELS = [0.2, 4.25, 8.0, 11.05];
function levelMarks(x1, x2, P) {
  return LEVELS.map((y, i) => line(x1, -y, x2, -y, "grid") +
    `<path d="M${r2(x2)} ${r2(-y)} l${r2(-P.fs * 0.45)} ${r2(-P.fs * 0.6)} h${r2(P.fs * 0.9)} Z" class="cut"/>` +
    text(x2 - P.fs * 0.7, -y - P.fs * 0.8, `${T2.lv[i]} +${y.toFixed(2)} m`, P.fs * 0.62, "end")).join("");
}
function palmsElev(P, zMin) {
  return PALMS.filter(p => p.z > zMin && p.z < 25).map(p => {
    const dx = Math.cos(p.rot) * p.lean * p.h, top = -(p.h - 0.42), bx = p.x;
    let s = `<path d="M${r2(bx)} 0.42 Q${r2(bx)} ${r2(top * 0.5)} ${r2(bx + dx)} ${r2(top)}" class="ol tr"/>`;
    for (let a = 0; a < 7; a++) { const an = Math.PI * (0.05 + a * 0.15); s += `<path d="M${r2(bx + dx)} ${r2(top)} q${r2(Math.cos(an) * 1.6)} ${r2(-0.6)} ${r2(Math.cos(an) * 3.2)} ${r2(0.9 - Math.sin(an) * 0.3)}" class="ol"/>`; }
    return s;
  }).join("");
}

const SHEETS = [
  { frame: [-40, -34, 42, 74], draw(P) {          // A-001 site
      let s = rect(-40, 16.5, 42, 66, "sand") + text(-30, 40, T2.beach, P.fs * 0.9, "start", "rm");
      s += rect(-40, 66, 42, 74, "wt");
      for (let z = 67.5; z < 74; z += 2) s += `<path d="M-40 ${z} q2.5 -0.8 5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0 t5 0" class="thin"/>`;
      s += text(1, 71.4, T2.gulf, P.fs * 1.1, "middle", "rm");
      s += topBody(["site", "ground", "upper", "roof"]);
      PALMS.forEach(p => { const d = p.lean * p.h, x = p.x + Math.cos(p.rot) * d, z = p.z - Math.sin(p.rot) * d;
        s += `<circle cx="${r2(x)}" cy="${r2(z)}" r="2.3" class="ol"/>`; for (let a = 0; a < 8; a++) s += line(x, z, x + Math.cos(a * 0.785) * 2.3, z + Math.sin(a * 0.785) * 2.3, "thin"); });
      s += rect(-20, -30, 22, 20, "ol dash") + text(-19.4, -30.8, T2.prop, P.fs * 0.6, "start");
      s += text(0, -26, T2.drive, P.fs * 0.6, "middle", "rm", -90);
      s += northArrow(36, -27, P.fs);
      return s; } },
  { frame: [-16.5, -11.5, 17, 19.5], extra: () => T2.area(nf(areaG), nf(areaG * 10.7639)), draw(P) {   // A-101 ground
      let s = gridLines([-10, -6, 3, 10, 12], [-6, 6], GB, P.fs);
      s += planBody(["ground", "site"], 1.4, ["upper"], P);
      s += dimH(GB[0], GB[2], GB[1] - P.fs * 3.2, P) + dimV(GB[1], GB[3], GB[0] - P.fs * 2.6, P);
      // section mark A–A at z = 1.5
      s += line(-12.8, 1.5, 13.5, 1.5, "sec");
      [-12.8, 13.5].forEach(x => s += `<circle cx="${x}" cy="1.5" r="${r2(P.fs * 0.7)}" class="cut"/>` + text(x, 1.5 + P.fs * 0.3, "A", P.fs * 0.8, "middle", "inv") + `<path d="M${x - 0.5} ${r2(1.5 - P.fs * 0.75)} l0.5 -0.8 l0.5 0.8 Z" class="cut"/>`);
      s += northArrow(15.3, -9.5, P.fs);
      return s; } },
  { frame: [-16.5, -11.5, 15, 11], extra: () => T2.area(nf(areaU), nf(areaU * 10.7639)), draw(P) {     // A-102 upper
      const SB = bounds(["upper"], ["slab"]);
      let s = gridLines([-10, -6, 3, 10, 12], [-6, 6], [SB[0], UB[1], UB[2], UB[3]], P.fs);
      s += planBody(["upper"], 5.45, ["roof"], P);
      s += dimH(UB[0], UB[2], UB[1] - P.fs * 2, P) + dimV(UB[1], UB[3], UB[0] - P.fs * 2, P);
      s += dimH(SB[0], SB[2], SB[3] + P.fs * 1.6, P);
      s += northArrow(13.5, -9.5, P.fs);
      return s; } },
  { frame: [-15.5, -11.5, 16, 11], extra: () => T2.totalArea(nf(areaG + areaU), nf((areaG + areaU) * 10.7639)), draw(P) { // A-103 roof
      let s = gridLines([-10, -6, 3, 10, 12], [-6, 6], [-12.5, -7.2, 13.6, 9.2], P.fs) + topBody(["ground", "upper", "roof"]);
      const RB = bounds(["roof"], ["slab"]);
      s += dimH(RB[0], RB[2], RB[1] - P.fs * 2, P) + dimV(RB[1], RB[3], RB[0] - P.fs * 2.2, P);
      s += northArrow(14.5, -9.5, P.fs);
      return s; } },
  { frame: [-24, -13.5, 26, 2.5], draw(P) {       // A-201 south elevation (y = -height)
      let s = rect(-24, 0.42, 26, 2.5, "earth") + line(-24, 0.42, 26, 0.42, "gl2");
      s += palmsElev(P, -25);
      ITEMS.filter(i => i.z1 > -12 && i.y2 > -0.5 && !["pave", "hedge"].includes(i.k)).sort((a, b) => a.z2 - b.z2)
        .forEach(i => s += rect(i.x1, -i.y2, i.x2, -i.y1, fillCls(i.k)));
      s += levelMarks(-20, 23.5, P);
      return s; } },
  { frame: [-17, -13.5, 18.5, 2.5], draw(P) {     // A-301 section at z = 1.5, looking north
      const zc = 1.5;
      let s = rect(-17, 0.42, 18.5, 2.5, "earth") + line(-17, 0.42, 18.5, 0.42, "gl2");
      ITEMS.filter(i => i.z2 < zc && i.z1 > -9 && i.y2 > -0.5 && !["pave", "hedge"].includes(i.k)).sort((a, b) => a.z2 - b.z2)
        .forEach(i => s += rect(i.x1, -i.y2, i.x2, -i.y1, i.k === "glass" || i.k === "rail" ? "gl" : "solid bey"));
      ITEMS.filter(i => i.z1 <= zc && i.z2 >= zc && i.k !== "hedge").forEach(i => s += rect(i.x1, -i.y2, i.x2, -i.y1, i.k === "glass" || i.k === "rail" ? "gl" : "cut hat"));
      s += dimV(-0.2, -4.25, -14.2, P) + dimV(-4.25, -8.0, -14.2, P);
      s += levelMarks(-12.5, 17.5, P);
      return s; } },
];

/* --- sheet renderer --- */
const svgEl = document.getElementById("sheet");
let sheetNo = 1, zoom = 1;
function renderSheet(n) {
  sheetNo = n;
  const S = SHEETS[n], [fx1, fy1, fx2, fy2] = S.frame, W = fx2 - fx1, H = fy2 - fy1;
  const fs = Math.max(W, H * 1.3) / 62, m = fs * 2.2, tb = fs * 6;
  const P = { fs };
  const vb = [fx1 - m, fy1 - m, W + 2 * m, H + 2 * m + tb];
  const [, , title] = T2.sheets[n];
  const defs = `<defs>
    <pattern id="g1" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" class="g1"/></pattern>
    <pattern id="g5" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M5 0H0V5" class="g5"/></pattern>
    <pattern id="ht" width="0.35" height="0.35" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="0.35" class="htl"/></pattern>
    <pattern id="dots" width="1.2" height="1.2" patternUnits="userSpaceOnUse"><circle cx="0.6" cy="0.6" r="0.07" class="dt"/></pattern>
    <clipPath id="cf"><rect x="${fx1}" y="${fy1}" width="${W}" height="${H}"/></clipPath></defs>`;
  const ty = fy2 + m * 0.7, tx1 = fx1, tx2 = fx2, tw = tx2 - tx1;
  const tblock = rect(tx1, ty, tx2, ty + tb, "tb") + line(tx1 + tw * 0.42, ty, tx1 + tw * 0.42, ty + tb) + line(tx1 + tw * 0.78, ty, tx1 + tw * 0.78, ty + tb) +
    text(tx1 + fs * 0.8, ty + fs * 2.2, T2.project, fs * 1.45, "start", "b") + text(tx1 + fs * 0.8, ty + fs * 3.9, T2.drawn, fs * 0.72, "start") +
    text(tx1 + fs * 0.8, ty + fs * 5.2, "© 2026 Heidi Wang · CC BY-NC 4.0", fs * 0.6, "start", "dim2") +
    text(tx1 + tw * 0.42 + fs * 0.8, ty + fs * 2, title, fs * 1.0, "start", "b") + text(tx1 + tw * 0.42 + fs * 0.8, ty + fs * 3.5, T2.scale, fs * 0.58, "start") +
    (S.extra ? text(tx1 + tw * 0.42 + fs * 0.8, ty + fs * 4.9, S.extra(), fs * 0.62, "start", "acc") : "") +
    text(tx1 + tw * 0.89, ty + fs * 3, T2.sheets[n][0], fs * 2.1, "middle", "b") + text(tx1 + tw * 0.89, ty + fs * 4.8, T2.concept, fs * 0.5, "middle", "acc");
  svgEl.setAttribute("viewBox", vb.map(r2).join(" "));
  svgEl.innerHTML = `<style>
    .bg{fill:#0e3966}.g1{fill:none;stroke:rgba(200,225,255,.07);stroke-width:1;vector-effect:non-scaling-stroke}.g5{fill:none;stroke:rgba(200,225,255,.13);stroke-width:1;vector-effect:non-scaling-stroke}
    .ol,.thin,.grid,.sec,.dash,.tb,.gl2{fill:none;stroke:#eaf4ff;vector-effect:non-scaling-stroke}
    .ol{stroke-width:1.1}.thin{stroke-width:.7;opacity:.85}.fl{opacity:.45}.dash{stroke-dasharray:7 5;opacity:.7}
    .grid{stroke-width:.6;stroke-dasharray:14 4 2 4;opacity:.45}.sec{stroke-width:2;stroke-dasharray:16 5 3 5}
    .cut{fill:#eaf4ff;stroke:none}.hat{fill:#eaf4ff}.solid{fill:#123f70;stroke:#eaf4ff;stroke-width:.8;vector-effect:non-scaling-stroke}.bey{opacity:.75}
    .gl{fill:rgba(160,215,255,.16);stroke:#bfe2ff;stroke-width:.8;vector-effect:non-scaling-stroke}.wt{fill:rgba(70,190,235,.32);stroke:#9fdcf5;stroke-width:.8;vector-effect:non-scaling-stroke}
    .sand{fill:url(#dots);stroke:none}.dt{fill:rgba(234,244,255,.35)}.earth{fill:url(#ht)}.htl{stroke:rgba(234,244,255,.35);stroke-width:.06}
    .gl2{stroke-width:2.2}.tb{stroke-width:1.4}.tr{stroke-width:2.4}
    text{fill:#eaf4ff;font-family:-apple-system,"Segoe UI","Noto Sans TC","PingFang TC",sans-serif}
    .b{font-weight:700;letter-spacing:.02em}.acc{fill:#ffd27a;font-weight:600}.dim2{opacity:.6}.inv{fill:#0e3966;font-weight:700}
    .rm{font-weight:600;paint-order:stroke;stroke:#0e3966;stroke-width:0.16;stroke-linejoin:round}
  </style>${defs}
  <rect x="${r2(vb[0])}" y="${r2(vb[1])}" width="${r2(vb[2])}" height="${r2(vb[3])}" class="bg"/>
  <rect x="${fx1}" y="${fy1}" width="${W}" height="${H}" fill="url(#g1)"/><rect x="${fx1}" y="${fy1}" width="${W}" height="${H}" fill="url(#g5)"/>
  <g clip-path="url(#cf)">${S.draw(P)}</g>
  ${rect(fx1, fy1, fx2, fy2, "tb")}${tblock}`;
  [...document.getElementById("sheets").children].forEach((b, i) => b.classList.toggle("on", i === n));
}

/* --- materials table --- */
function renderMats() {
  const L = LANG === "zh" ? 4 : 3;
  document.getElementById("matTitle").textContent = T2.matTitle;
  document.getElementById("matIntro").textContent = T2.matIntro;
  document.getElementById("matDisc").textContent = T2.disc;
  document.getElementById("matHead").innerHTML = T2.cols.map(c => `<th>${esc(c)}</th>`).join("");
  document.getElementById("matBody").innerHTML = MATS.map(r => {
    const [k, tag, type] = r, [name, where, note] = r[L];
    const sw = "#" + mat[k].color.getHexString();
    return `<tr data-k="${k}"><td><span class="sw" style="background:${sw}"></span>${tag}</td><td><b>${esc(name)}</b></td><td>${esc(where)}</td><td class="q">${esc(qty(k, type))}</td><td>${esc(note)}</td></tr>`;
  }).join("");
}

/* --- highlight a material in 3D --- */
const E0 = {}; Object.keys(mat).forEach(k => E0[k] = mat[k].emissive.getHex());
let hl = null;
function highlight(k) {
  if (bp3d) setBp3d(false);
  setMode("3d");
  if (["trav", "teak", "stone"].includes(k)) viewsEl.children[2].click();
  else if (k === "slab" || k === "rail") viewsEl.children[3].click();
  else viewsEl.children[0].click();
  hl = { k, t: 0 };
}

/* --- blueprint 3D look --- */
let bp3d = false;
const bpFill = new THREE.MeshBasicMaterial({ color: 0x123f70, transparent: true, opacity: 0.5, depthWrite: true, side: THREE.DoubleSide });
const edgeMat = new THREE.LineBasicMaterial({ color: 0xdff0ff, transparent: true, opacity: 0.85 });
const bpGrid = new THREE.GridHelper(240, 120, 0x7fb2e6, 0x2b5d91); bpGrid.position.y = -0.4; bpGrid.visible = false; scene.add(bpGrid);
const savedFog = scene.fog;
function setBp3d(on) {
  bp3d = on;
  document.getElementById("bp3d").classList.toggle("on", on);
  scene.background = on ? new THREE.Color(0x0b2f57) : null;
  scene.fog = on ? null : savedFog;
  skyMesh.visible = ocean.visible = stars.visible = !on; bpGrid.visible = on;
  [site, ground, upper, roof].forEach(g => g.traverse(o => {
    if (!o.isMesh) return;
    if (!o.userData.m) o.userData.m = o.material;
    if (on) {
      if (o.geometry.type === "PlaneGeometry" && o.geometry.parameters.width > 100) { o.visible = false; return; }
      if (!o.userData.edges) { o.userData.edges = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 25), edgeMat); o.add(o.userData.edges); }
      o.material = bpFill; o.userData.edges.visible = true;
    } else {
      o.visible = true; o.material = o.userData.m; if (o.userData.edges) o.userData.edges.visible = false;
    }
  }));
  renderer.toneMappingExposure = on ? 1 : renderer.toneMappingExposure;
  if (!on) applyTime(hour);
}

/* --- modes & wiring --- */
let mode = "3d";
const modesEl = document.getElementById("modes");
T2.modes.forEach((name, i) => {
  const b = document.createElement("button"); b.textContent = name; if (i === 0) b.classList.add("on");
  b.onclick = () => setMode(["3d", "bp", "mat"][i]); modesEl.appendChild(b);
});
function setMode(m) {
  mode = m;
  ["3d", "bp", "mat"].forEach((x, i) => modesEl.children[i].classList.toggle("on", x === m));
  document.getElementById("bp").hidden = m !== "bp";
  document.getElementById("matp").hidden = m !== "mat";
  document.body.classList.toggle("ov", m !== "3d");
  if (m === "bp") renderSheet(sheetNo);
  if (m === "mat") renderMats();
  if (m !== "3d") stopCine();
}
const sheetsEl = document.getElementById("sheets");
T2.sheets.forEach(([no, short], i) => { const b = document.createElement("button"); b.textContent = `${no} ${short}`; b.onclick = () => renderSheet(i); sheetsEl.appendChild(b); });
const [zo, zi, zf, pr] = ["zo", "zi", "zf", "pr"].map(id => document.getElementById(id));
[zo, zi, zf, pr].forEach((b, i) => b.textContent = T2.zoom[i]);
const applyZoom = () => { svgEl.style.width = svgEl.style.height = (zoom * 100) + "%"; };
zo.onclick = () => { zoom = Math.max(1, zoom / 1.4); applyZoom(); };
zi.onclick = () => { zoom = Math.min(6, zoom * 1.4); applyZoom(); };
zf.onclick = () => { zoom = 1; applyZoom(); };
pr.onclick = () => { try { window.print(); } catch (e) {} };
document.getElementById("matBody").addEventListener("click", e => { const tr = e.target.closest("tr"); if (tr) highlight(tr.dataset.k); });
const bpBtn = document.getElementById("bp3d"); bpBtn.textContent = T2.bp3d; bpBtn.onclick = () => setBp3d(!bp3d);

function extraTick(dt) {
  if (!hl) return;
  hl.t += dt; const m = mat[hl.k];
  m.emissive.set(0xff9a3c); m.emissiveIntensity = 0.45 + 0.4 * Math.sin(hl.t * 7);
  if (hl.t > 6) { m.emissive.setHex(E0[hl.k]); m.emissiveIntensity = 0; applyTime(hour); hl = null; }
}
