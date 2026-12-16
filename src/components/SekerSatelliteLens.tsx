/* eslint-disable */
// SekerSatelliteLens: turns the cursor into a "satellite" over the existing hero globe.
// It reads the globe's own spin and tilt, so the zoomed view lines up with the globe underneath.
// Vessel data is generated, illustrative sample data.
import { useEffect, useRef } from "react";
import { geoEquirectangular, geoPath, geoGraticule, geoBounds, geoDistance, geoInterpolate } from "d3-geo";
import { feature } from "topojson-client";
import earthUrl from "@/assets/earth-hires.jpg";

const D2R = Math.PI / 180;
const MONO = '"Space Mono", ui-monospace, monospace';
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const fmt = (v: number, p: string, n: string) => Math.abs(v).toFixed(2) + "°" + (v >= 0 ? p : n);

/* ---------- illustrative data: shipping lanes and dark fleet hot spots (lon, lat) ---------- */
const LANES: [number, number][][] = [
  [[-5.6,35.95],[-2,36.3],[2,37.3],[8,37.8],[11.5,37.6],[13,36.8],[16,35.8],[20,34.6],[25,33.8],[29,32.5],[32.3,31.5]],
  [[32.6,29.6],[33.6,27.6],[35.2,25.4],[37.2,22],[39,19],[40.9,16],[42.3,13.9],[43.3,12.7]],
  [[43.4,12.6],[46,12.3],[51,12.6],[56,12],[62,10.5],[70,8],[78,6],[80.5,5.7]],
  [[48.5,28.8],[50.3,27.6],[52,26.7],[54.5,26.3],[56.3,26.55],[57,25.6],[58.3,24.4],[60,22.6],[62,20.5],[64,18],[67,14],[71,10],[76,7.2],[80.5,5.7]],
  [[80.5,5.7],[85,5.8],[90,6],[95,6.2],[97.5,5.2],[99.5,3.6],[101.5,2.4],[103.2,1.3],[104.4,1.3]],
  [[104.4,1.3],[105.5,3],[107.5,6],[110,10],[112.5,14.5],[114.5,19.5],[117,22.5],[119.5,25],[121.5,28.5],[122.8,31]],
  [[122.8,31],[124.5,32.5],[127,33.6],[129.5,34],[132,33.4],[135.5,33.3],[139.8,34.8]],
  [[3.6,51.9],[2,51.2],[0.5,50.6],[-2,50.1],[-5.2,49.6],[-12,48.8],[-25,46],[-40,43.5],[-55,42],[-66,41],[-73.5,40.3]],
  [[-5.2,49.6],[-8,47],[-9.6,44],[-9.8,41],[-9.6,38],[-8.5,36.6],[-6.5,36]],
  [[3.6,51.9],[4.5,53.5],[6,55],[7.5,57.3],[9,57.9]],
  [[14.2,55.2],[16.5,55.4],[18.5,56.2],[19.8,57.8],[21.5,59.2],[24,59.7],[26.5,59.95],[28.3,60]],
  [[29.1,41.3],[30,42.2],[31.5,43.2],[33.5,44],[35.5,44.4],[37.6,44.5]],
  [[-6.5,35.8],[-11,31],[-17.5,22],[-18.5,15],[-17,9],[-12,4],[-5,2.5],[3,-2],[8,-12],[12,-22],[15,-30],[18.2,-35.2],[22,-36.3],[28,-34.5],[33,-30],[38,-24],[42,-16],[46,-8],[52,0],[55,8],[57,15],[58.5,22]],
  [[-79.6,9.6],[-77.5,12],[-73.5,14.5],[-69,16.5],[-64,18.6],[-58,21],[-48,28],[-35,34],[-20,36.2],[-9,36]],
  [[-94.8,29.2],[-90,27.5],[-86.5,25],[-84.5,23.6],[-81.5,23.6],[-79.8,25.5],[-79.5,28],[-78,32],[-74.5,36.5],[-73.8,40]],
  [[-79.6,8.6],[-84,8.5],[-90,11],[-98,15],[-106,19.5],[-112,24.5],[-117.5,32.3],[-121,34],[-122.8,37.6]],
  [[139.8,34.8],[146,36.5],[160,41],[175,44.5],[-170,45.5],[-155,45],[-140,43.5],[-128,40.5],[-123.2,37.7]],
  [[-46.2,-24.3],[-42,-23.6],[-39,-20],[-36,-12],[-34.5,-7.5],[-33,-2],[-28,4],[-22,12],[-18.5,18]],
  [[3.5,6.2],[1.4,6],[-1,4.6],[-4,5],[-7.5,4.2],[-11,6.2],[-14,9.5],[-17.4,14.6]],
  [[114.8,-32.5],[112,-27],[108,-18],[105.8,-8],[105.9,-6.2]],
  [[151.5,-34],[154,-28],[155,-20],[150,-12],[145,-10.5],[142,-10]],
  [[-58,-34.9],[-52,-34.5],[-47.5,-28],[-46.2,-24.3]],
  [[-150,61],[-148,59],[-140,55],[-133,50],[-125,48.4]],
];
// [lon, lat, vessels, spread in degrees]
const HOT: [number, number, number, number][] = [
  [56.75,26.15,5,0.5],[56.55,25.2,6,0.35],[58.2,24.6,3,0.6],[51.6,26.9,4,0.6],[42.4,14.6,4,0.6],[44.8,12.3,4,0.6],
  [22.95,36.4,5,0.25],[22.6,36.65,2,0.2],[104.7,1.75,4,0.35],[105.3,2.4,5,0.45],[5.8,3.6,4,0.8],[1.6,5.6,3,0.4],
  [33.5,44.3,3,0.7],[37.0,44.2,3,0.5],[26.3,59.85,3,0.25],[28.0,59.95,3,0.15],[-68.3,12.3,4,0.6],[-5.15,35.95,2,0.15],
  [-4.2,36.15,3,0.25],[123.5,35.2,4,0.8],[121.6,22.0,3,0.8],[-18.5,13.8,3,0.8],[11.5,-6.5,3,0.8],[-78.4,24.4,2,0.5],
  [33.2,29.3,2,0.35],[48.7,28.9,2,0.3],[71.5,18.5,2,0.6],[89.5,21.2,2,0.4],[113.6,21.4,3,0.5],[-80.6,25.3,2,0.3],
];

/* ---------- data builders ---------- */
type LandPoly = { b: number[][]; f: any };
function rng(seed: number) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

function buildData(landGeo: any) {
  // land mask raster (equirectangular, 0.1 degree per pixel) for keeping vessels at sea
  const mw = 3600, mh = 1800, mc = document.createElement("canvas"); mc.width = mw; mc.height = mh;
  const mx = mc.getContext("2d", { willReadFrequently: true })!;
  const eq = geoEquirectangular().scale(mw / (2 * Math.PI)).translate([mw / 2, mh / 2]);
  mx.fillStyle = "#fff"; mx.beginPath(); geoPath(eq, mx)(landGeo); mx.fill();
  const px = mx.getImageData(0, 0, mw, mh).data;
  const onLand = (lon: number, lat: number) => { const x = Math.floor((lon + 180) / 360 * mw), y = Math.floor((90 - lat) / 180 * mh); if (x < 0 || y < 0 || x >= mw || y >= mh) return true; return px[(y * mw + x) * 4] > 40; };
  const rnd = rng(20261216);
  const gauss = () => { let u = 0; while (!u) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); };
  const bearing = (a: number[], b: number[]) => { const [l1, p1] = [a[0] * D2R, a[1] * D2R], [l2, p2] = [b[0] * D2R, b[1] * D2R]; const y = Math.sin(l2 - l1) * Math.cos(p2), x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(l2 - l1); return (Math.atan2(y, x) / D2R + 360) % 360; };
  const laneSamples = LANES.map(lane => { const pts: { p: number[]; h: number }[] = []; for (let i = 0; i < lane.length - 1; i++) { const a = lane[i], b = lane[i + 1], it = geoInterpolate(a, b), k = Math.max(1, Math.round(geoDistance(a, b) / D2R * 1.1)), h = bearing(a, b); for (let j = 0; j < k; j++) pts.push({ p: it(j / k), h }); } return pts; });
  const ais: number[][] = [];
  for (const sm of laneSamples) for (const s of sm) { const k = 1 + Math.floor(rnd() * 3.2); for (let i = 0; i < k; i++) { const lon = s.p[0] + gauss() * 0.45, lat = s.p[1] + gauss() * 0.35; if (onLand(lon, lat)) continue; ais.push([lon, lat, (s.h + (rnd() < 0.5 ? 0 : 180) + gauss() * 8 + 360) % 360]); } }
  const dark: number[][] = []; // lon, lat, heading, hours silent, meeting at sea (0/1)
  for (const [lo, la, c, sp] of HOT) { let made = 0, tries = 0; while (made < c && tries < 400) { tries++; const lon = lo + gauss() * sp, lat = la + gauss() * sp * 0.8; if (onLand(lon, lat)) continue; const h = Math.round(rnd() * 360); dark.push([lon, lat, h, Math.round(4 + rnd() * 60), 0]); made++;
    if (rnd() < 0.22 && made < c) { const a = rnd() * Math.PI * 2, lon2 = lon + Math.cos(a) * 0.018, lat2 = lat + Math.sin(a) * 0.014; if (!onLand(lon2, lat2)) { dark[dark.length - 1][4] = 1; dark.push([lon2, lat2, (h + 180) % 360, Math.round(4 + rnd() * 40), 1]); made++; } } } }
  for (let i = 0; i < 70; i++) { const sm = laneSamples[Math.floor(rnd() * laneSamples.length)], q = sm[Math.floor(rnd() * sm.length)].p, lon = q[0] + gauss() * 1.1, lat = q[1] + gauss() * 0.9; if (onLand(lon, lat)) continue; dark.push([lon, lat, Math.round(rnd() * 360), Math.round(4 + rnd() * 60), 0]); }
  const land: LandPoly[] = [];
  for (const f of landGeo.features || [landGeo]) { const g = f.geometry; const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
    for (const p of polys) { const ft = { type: "Feature", geometry: { type: "Polygon", coordinates: p } }; land.push({ b: geoBounds(ft as any), f: ft }); } }
  return { ais, dark, land };
}

/* ---------- component ---------- */
export default function SekerSatelliteLens({ globeSelector = '[aria-label="Earth rotating, seen from orbit"]', zoom = 5 }: { globeSelector?: string; zoom?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!;
    const host = (cv.closest("section") || cv.parentElement) as HTMLElement;
    let data: ReturnType<typeof buildData> | null = null, img: HTMLImageElement | null = null;
    let W = 0, H = 0, dpr = 1, raf = 0, visible = true, disposed = false, last = 0;
    const lens = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0, until: 0 };
    let globe: HTMLElement | null = null, spinEl: HTMLElement | null = null;

    // lazy load: imagery and coastlines only after the page has painted
    const load = () => {
      const im = new Image(); im.decoding = "async"; im.onload = () => { if (!disposed) img = im; }; im.src = earthUrl;
      // @ts-ignore: JSON from the world-atlas package
      import("world-atlas/land-50m.json").then((m: any) => { if (disposed) return; const t = m.default || m; data = buildData(feature(t, t.objects.land)); });
    };
    const idle = (window as any).requestIdleCallback ? (window as any).requestIdleCallback(load, { timeout: 2500 }) : setTimeout(load, 1200);

    const noise = document.createElement("canvas"); noise.width = noise.height = 160;
    { const n = noise.getContext("2d")!, d = n.createImageData(160, 160); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 26; } n.putImageData(d, 0, 0); }
    let noisePat: CanvasPattern | null = null;

    const size = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); };
    const ro = new ResizeObserver(size); ro.observe(cv); size();
    const io = new IntersectionObserver(e => { visible = e[0].isIntersecting; }); io.observe(cv);

    // geometry of the live globe: centre, size, tilt matrix and spin offset, read from the page each frame
    function globeGeo() {
      if (!globe || !globe.isConnected) { globe = host.querySelector(globeSelector) as HTMLElement | null; spinEl = null; if (globe) spinEl = Array.from(globe.querySelectorAll<HTMLElement>("*")).find(e => getComputedStyle(e).backgroundImage.includes("url(")) || null; }
      if (!globe || !spinEl) return null;
      const cr = cv.getBoundingClientRect(), gr = globe.getBoundingClientRect(), S = spinEl.offsetWidth || gr.width, k = gr.width / (globe.offsetWidth || gr.width);
      const cs = getComputedStyle(spinEl); let a = 1, b = 0, c = 0, d = 1;
      const m = cs.transform.match(/matrix\(([^)]+)\)/); if (m) { const v = m[1].split(",").map(Number); a = v[0]; b = v[1]; c = v[2]; d = v[3]; }
      const bp = cs.backgroundPosition.split(" ")[0], imgW = 2 * S;
      let bx = bp.endsWith("%") ? (S - imgW) * parseFloat(bp) / 100 : parseFloat(bp) || 0;
      return { cx: gr.left - cr.left + gr.width / 2, cy: gr.top - cr.top + gr.height / 2, R: gr.width / 2, S, k, a, b, c, d, bx };
    }
    type G = NonNullable<ReturnType<typeof globeGeo>>;
    // texture pixel (u in 0..2S, v in 0..S) -> screen, and back
    const toScreen = (g: G, u: number, v: number) => { const lx = u + g.bx - g.S / 2, ly = v - g.S / 2; return [g.cx + g.k * (g.a * lx + g.c * ly), g.cy + g.k * (g.b * lx + g.d * ly)]; };
    const toTex = (g: G, x: number, y: number) => { const X = (x - g.cx) / g.k, Y = (y - g.cy) / g.k, det = g.a * g.d - g.b * g.c; const lx = (g.d * X - g.c * Y) / det, ly = (-g.b * X + g.a * Y) / det; return [lx + g.S / 2 - g.bx, ly + g.S / 2]; };

    const inside = (g: G | null, x: number, y: number) => !!g && Math.hypot(x - g.cx, y - g.cy) < g.R * 0.97;
    const local = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const [x, y] = local(e), g = globeGeo(), over = (e.target as Element)?.closest?.("a,button,input,textarea,select,header,nav,[data-lens-ignore]");
      if (inside(g, x, y) && !over) { lens.tx = x; lens.ty = y; if (!lens.ton) { lens.x = x; lens.y = y; } lens.ton = 1; host.style.cursor = "none"; }
      else { lens.ton = 0; host.style.cursor = ""; }
    };
    const leave = () => { lens.ton = 0; host.style.cursor = ""; };
    const down = (e: PointerEvent) => { if (e.pointerType !== "touch") return; const [x, y] = local(e); if (inside(globeGeo(), x, y)) { lens.tx = lens.x = x; lens.ty = lens.y = y; lens.ton = 1; lens.until = performance.now() + 4500; } };
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave); host.addEventListener("pointerdown", down);

    function hull(x: number, y: number, ang: number, L: number, Wd: number, fill: string) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath();
      ctx.moveTo(0, -L * 0.5); ctx.quadraticCurveTo(Wd * 0.55, -L * 0.28, Wd * 0.5, -L * 0.05); ctx.lineTo(Wd * 0.45, L * 0.45); ctx.lineTo(-Wd * 0.45, L * 0.45); ctx.lineTo(-Wd * 0.5, -L * 0.05); ctx.quadraticCurveTo(-Wd * 0.55, -L * 0.28, 0, -L * 0.5);
      ctx.fillStyle = fill; ctx.fill(); ctx.restore();
    }
    function brackets(x: number, y: number, s: number, col: string) {
      const k = s * 0.42; ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.moveTo(x + a * s, y + b * s - b * k); ctx.lineTo(x + a * s, y + b * s); ctx.lineTo(x + a * s - a * k, y + b * s); }
      ctx.stroke();
    }
    function pill(x: number, y: number, t: string, col: string) {
      const w = ctx.measureText(t).width + 16; ctx.fillStyle = "rgba(6,12,21,0.82)"; ctx.fillRect(x - w / 2, y - 9, w, 18);
      ctx.strokeStyle = "rgba(201,168,76,0.35)"; ctx.lineWidth = 1; ctx.strokeRect(x - w / 2 + 0.5, y - 8.5, w - 1, 17);
      ctx.fillStyle = col; ctx.textAlign = "center"; ctx.fillText(t, x, y + 0.5); ctx.textAlign = "left";
    }

    function draw(g: G, T: number) {
      const d = data!, im = img!;
      const rad = clamp(g.R * 0.3, 80, 150) * (0.6 + 0.4 * lens.on), lx = lens.x, ly = lens.y, Z = zoom;
      const S = g.S, sc = g.k;
      // affine: texture px -> screen, magnified around the lens centre
      const A = new DOMMatrix([g.a * sc * Z, g.b * sc * Z, g.c * sc * Z, g.d * sc * Z, 0, 0]);
      const o = toScreen(g, 0, 0); const ox = lx + Z * (o[0] - lx), oy = ly + Z * (o[1] - ly);
      const M = new DOMMatrix([A.a, A.b, A.c, A.d, ox, oy]);
      const [cu, cvv] = toTex(g, lx, ly); const lonc = (((cu / (2 * S)) * 360) % 360 + 360) % 360 - 180, latc = 90 - cvv / S * 180;
      const pxPerDeg = (2 * S / 360) * sc * Z, span = rad / pxPerDeg * 1.6;
      const n0 = Math.floor(cu / (2 * S)), copies = [n0 - 1, n0, n0 + 1];
      const at = (n: number) => new DOMMatrix([dpr, 0, 0, dpr, 0, 0]).multiply(new DOMMatrix([M.a, M.b, M.c, M.d, M.e, M.f]).translate(n * 2 * S, 0));
      ctx.save(); ctx.globalAlpha = Math.min(1, lens.on * 1.4);
      // drop shadow
      const sh = ctx.createRadialGradient(lx, ly, rad, lx, ly, rad + 34); sh.addColorStop(0, "rgba(3,8,15,0.55)"); sh.addColorStop(1, "rgba(3,8,15,0)"); ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(lx, ly, rad + 34, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(lx, ly, rad, 0, 7); ctx.clip();
      ctx.fillStyle = "#071422"; ctx.fillRect(lx - rad, ly - rad, rad * 2, rad * 2);
      const proj = geoEquirectangular().scale(S / Math.PI).translate([S, S / 2]).precision(0.1);
      const path = geoPath(proj, ctx);
      const dl = (x: number) => Math.abs(((x - lonc + 540) % 360) - 180);
      const vis = d.land.filter(p => { const [[w, so], [e, n]] = p.b; if (n < latc - span || so > latc + span) return false; if (e < w || e - w > 180) return true; return dl(w) < span * 2.6 || dl(e) < span * 2.6 || (w <= lonc && e >= lonc); });
      ctx.imageSmoothingQuality = "high";
      for (const n of copies) { ctx.setTransform(at(n)); ctx.drawImage(im, 0, 0, 2 * S, S); }
      // sea drawn as a crisp vector layer: circle minus land
      const seaPath = () => { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.beginPath(); ctx.arc(lx, ly, rad + 2, 0, 7); for (const n of copies) { ctx.setTransform(at(n)); for (const p of vis) path(p.f); } ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
      seaPath(); ctx.fillStyle = "rgba(7,20,34,0.86)"; ctx.fill("evenodd");
      if (!noisePat) noisePat = ctx.createPattern(noise, "repeat"); seaPath(); ctx.fillStyle = noisePat!; ctx.fill("evenodd");
      const vg = ctx.createRadialGradient(lx, ly, rad * 0.7, lx, ly, rad); vg.addColorStop(0, "rgba(6,12,21,0)"); vg.addColorStop(1, "rgba(6,12,21,0.45)"); ctx.fillStyle = vg; ctx.fillRect(lx - rad, ly - rad, rad * 2, rad * 2);
      // graticule and coastline
      ctx.setTransform(at(n0));
      const unit = 1 / (sc * Z * Math.hypot(g.a, g.b));
      ctx.beginPath(); path(geoGraticule().step([1, 1]).extent([[lonc - span * 2.5, Math.max(-89, latc - span)], [lonc + span * 2.5, Math.min(89, latc + span)]])()); ctx.strokeStyle = "rgba(170,205,240,0.12)"; ctx.lineWidth = unit; ctx.stroke();
      ctx.beginPath(); for (const n of [-1, 0, 1]) { ctx.save(); ctx.translate(n * 2 * S, 0); for (const p of vis) path(p.f); ctx.restore(); } ctx.strokeStyle = "rgba(236,214,150,0.85)"; ctx.lineWidth = 1.1 * unit; ctx.stroke();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // vessels
      const tex = (lon: number, lat: number) => { let u = (lon + 180) / 360 * 2 * S; u += Math.round((cu - u) / (2 * S)) * 2 * S; return M.transformPoint(new DOMPoint(u, (90 - lat) / 180 * S)); };
      const nVec = M.transformPoint(new DOMPoint(0, -1)), oVec = M.transformPoint(new DOMPoint(0, 0)), north = Math.atan2(nVec.x - oVec.x, -(nVec.y - oVec.y));
      const glyph = clamp(pxPerDeg / 2.2, 9, 14);
      let nA = 0, nD = 0;
      for (const v of d.ais) { if (Math.abs(v[1] - latc) > span || Math.abs(((v[0] - lonc + 540) % 360) - 180) > span * 2.5) continue; const p = tex(v[0], v[1]); if (Math.hypot(p.x - lx, p.y - ly) > rad + 8) continue; nA++;
        const a = v[2] * D2R + north, L = glyph * (0.75 + (Math.abs(v[0] * 7) % 4) * 0.1);
        ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - Math.sin(a) * L * 2.6, p.y + Math.cos(a) * L * 2.6); ctx.stroke();
        hull(p.x, p.y, a, L, L * 0.3, "rgba(226,236,246,0.95)");
        ctx.strokeStyle = "rgba(111,209,184,0.85)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x + Math.sin(a) * L * 0.7, p.y - Math.cos(a) * L * 0.7); ctx.lineTo(p.x + Math.sin(a) * L * 1.6, p.y - Math.cos(a) * L * 1.6); ctx.stroke(); }
      const labels: number[][] = []; let best = -1, bd = 1e9;
      d.dark.forEach((v, i) => { if (Math.abs(v[1] - latc) > span || Math.abs(((v[0] - lonc + 540) % 360) - 180) > span * 2.5) return; const p = tex(v[0], v[1]); const dd = Math.hypot(p.x - lx, p.y - ly); if (dd > rad + 8) return; nD++;
        const a = v[2] * D2R + north, L = glyph * (1.05 + (i % 3) * 0.15), pulse = 0.5 + 0.5 * Math.sin(T * 3 + i);
        const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, L * 1.6); gr.addColorStop(0, "rgba(255,90,78,0.3)"); gr.addColorStop(1, "rgba(255,90,78,0)"); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y, L * 1.6, 0, 7); ctx.fill();
        hull(p.x, p.y, a, L, L * 0.32, "rgba(255,236,224,0.98)");
        ctx.strokeStyle = "rgba(255,90,78,0.95)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(p.x, p.y, L * 0.8 + pulse * 1.6, 0, 7); ctx.stroke();
        if (dd < bd) { bd = dd; best = i; } labels.push([p.x, p.y, L, i, dd]); });
      labels.sort((a, b) => a[4] - b[4]); ctx.font = `700 10px ${MONO}`; ctx.textBaseline = "middle"; const placed: number[][] = [];
      for (const [x, y, L, i] of labels.slice(0, 4)) { const tx = x + L + 6, ty = y - L - 4; if (placed.some(q => Math.abs(q[0] - tx) < 70 && Math.abs(q[1] - ty) < 16)) continue; placed.push([tx, ty]);
        const txt = d.dark[i][4] ? "MEETING AT SEA" : `DARK · ${d.dark[i][3]} H`, w = ctx.measureText(txt).width + 10;
        ctx.fillStyle = "rgba(6,12,21,0.8)"; ctx.fillRect(tx, ty - 8, w, 16); ctx.fillStyle = "#ff6a5e"; ctx.fillText(txt, tx + 5, ty + 0.5);
        ctx.strokeStyle = "rgba(255,90,78,0.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + L * 0.6, y - L * 0.6); ctx.lineTo(tx, ty + 8); ctx.stroke(); }
      if (best >= 0 && bd < rad * 0.6) { const p = tex(d.dark[best][0], d.dark[best][1]); brackets(p.x, p.y, glyph * 1.7 + 3 * Math.sin(T * 4), "rgba(201,168,76,0.95)"); }
      ctx.restore();
      // rim, ticks, crosshair
      ctx.save(); ctx.globalAlpha = Math.min(1, lens.on * 1.4); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.translate(lx, ly);
      ctx.strokeStyle = "rgba(201,168,76,0.95)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 0, rad, 0, 7); ctx.stroke();
      ctx.strokeStyle = "rgba(238,242,247,0.18)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, rad - 7, 0, 7); ctx.stroke();
      for (let k = 0; k < 72; k++) { const a = k / 72 * Math.PI * 2 + north, big = k % 18 === 0, mid = k % 6 === 0, r1 = rad - (big ? 13 : mid ? 8 : 4);
        ctx.strokeStyle = big ? "rgba(201,168,76,0.95)" : "rgba(238,242,247,0.35)"; ctx.lineWidth = big ? 1.6 : 1; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); ctx.stroke(); }
      if ((ctx as any).createConicGradient) { const cg = (ctx as any).createConicGradient(T * 1.4, 0, 0); cg.addColorStop(0, "rgba(201,168,76,0.09)"); cg.addColorStop(0.12, "rgba(201,168,76,0)"); cg.addColorStop(1, "rgba(201,168,76,0)"); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, rad - 1, 0, 7); ctx.fill(); }
      ctx.strokeStyle = "rgba(238,242,247,0.55)"; ctx.lineWidth = 1; ctx.beginPath(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ctx.moveTo(a * 9, b * 9); ctx.lineTo(a * 20, b * 20); } ctx.stroke();
      ctx.restore();
      ctx.save(); ctx.globalAlpha = Math.min(1, lens.on * 1.4); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.font = `10.5px ${MONO}`; ctx.textBaseline = "middle";
      pill(lx, ly - rad - 16, `SEKER · CLOSE LOOK · ×${Z.toFixed(1)}`, "#c9a84c");
      pill(lx, ly + rad + 16, `${fmt(latc, "N", "S")}  ${fmt(lonc, "E", "W")}`, "#cfd8e3");
      const t1 = `${nD} DARK`, t2 = `  ·  ${nA} BROADCASTING`; ctx.font = `700 10.5px ${MONO}`; const w1 = ctx.measureText(t1).width; ctx.font = `10.5px ${MONO}`; const w2 = ctx.measureText(t2).width;
      const bx = lx - (w1 + w2) / 2, by = ly + rad + 38; ctx.fillStyle = "rgba(6,12,21,0.82)"; ctx.fillRect(bx - 8, by - 9, w1 + w2 + 16, 18);
      ctx.font = `700 10.5px ${MONO}`; ctx.fillStyle = "#ff6a5e"; ctx.fillText(t1, bx, by + 0.5); ctx.font = `10.5px ${MONO}`; ctx.fillStyle = "#6fd1b8"; ctx.fillText(t2, bx + w1, by + 0.5);
      ctx.restore();
    }

    const t0 = performance.now();
    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      if (lens.until && now > lens.until) { lens.ton = 0; lens.until = 0; }
      lens.on += (lens.ton - lens.on) * Math.min(1, dt * 8);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      if (!visible || lens.on < 0.02 || !data || !img) return;
      const e = Math.min(1, dt * 18); lens.x += (lens.tx - lens.x) * e; lens.y += (lens.ty - lens.y) * e;
      const g = globeGeo(); if (g) draw(g, (now - t0) / 1000);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      (window as any).cancelIdleCallback ? (window as any).cancelIdleCallback(idle) : clearTimeout(idle);
      host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); host.removeEventListener("pointerdown", down);
      host.style.cursor = "";
    };
  }, [globeSelector, zoom]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 3 }} />;
}
