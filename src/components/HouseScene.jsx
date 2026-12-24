import { useEffect, useRef } from 'react'

/*
  Duplex with an orange metal roof and a city skyline. The scene loops on its own:
  DAY_MS of daylight, a sunset, NIGHT_MS of night, then a sunrise.
  Change the three numbers below to retime it.

  The markup is built once as an SVG string and injected, so nothing
  else in your app needs CSS or setup. Every id and class is scoped
  under "hs-".
*/
const DAY_MS = 10000
const NIGHT_MS = 10000
const SHIFT_MS = 3000 // sunset and sunrise

/* ---------- helpers ---------- */
const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})` }
const clamp = (v) => Math.max(0, Math.min(1, v))
const darken = (h) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * 0.65).toString(16).padStart(2, '0')).join('')
const lerp = (a, b, t) => a + (b - a) * t
const R = (v) => Math.round(v * 10) / 10

function canopy(cx, cy, Rd, n, seed, dark, light, minS = 13, varS = 20) {
  const r = mulberry(seed), out = []
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * Rd * 0.88
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.82
    const t = clamp(0.5 - ((x - cx) / Rd) * 0.32 - ((y - cy) / Rd) * 0.5 + (r() - 0.5) * 0.28)
    out.push({ x, y, size: minS + r() * varS, fill: mix(dark, light, t) })
  }
  return out.sort((p, q) => p.y - q.y)
}
function leaves(cx, cy, Rd, n, seed, dark, light) {
  const r = mulberry(seed), out = []
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * Rd * 0.95
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.84
    const t = clamp(0.5 - ((x - cx) / Rd) * 0.4 - ((y - cy) / Rd) * 0.55 + (r() - 0.5) * 0.5)
    out.push({ x, y, rx: 4 + r() * 5, ry: 1.8 + r() * 2, rot: Math.round(r() * 180), fill: mix(dark, light, t) })
  }
  return out.sort((p, q) => p.y - q.y)
}
function plant(cx, cy, n, seed, palette, len) {
  const r = mulberry(seed), out = []
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI * (0.08 + r() * 0.84), dist = len * (0.25 + r() * 0.75)
    const x = cx + Math.cos(ang) * dist * 1.15, y = cy + Math.sin(ang) * dist
    const tone = clamp(0.5 - Math.sin(ang) * 0.1 + (r() - 0.5) * 0.6)
    const base = palette[Math.floor(r() * palette.length)]
    out.push({ x, y, rx: len * (0.3 + r() * 0.12), ry: len * 0.11, rot: (ang * 180) / Math.PI, fill: mix(darken(base), base, 0.4 + tone * 0.6) })
  }
  return out.sort((p, q) => p.y - q.y)
}
function frond(angleDeg, len, droop, seed) {
  const a = (angleDeg * Math.PI) / 180, r = mulberry(seed)
  const p1 = [Math.cos(a) * len * 0.55, Math.sin(a) * len * 0.55 - len * 0.22]
  const p2 = [Math.cos(a) * len, Math.sin(a) * len + droop]
  const at = (t) => [2 * (1 - t) * t * p1[0] + t * t * p2[0], 2 * (1 - t) * t * p1[1] + t * t * p2[1]]
  let leaf = ''
  const N = 24
  for (let i = 2; i <= N; i++) {
    const t = i / N, [x, y] = at(t), [x2, y2] = at(Math.min(1, t + 0.02))
    const tx = x2 - x, ty = y2 - y, m = Math.hypot(tx, ty) || 1, nx = -ty / m, ny = tx / m
    const l = (1 - t) ** 0.6 * (len * 0.26) * (0.85 + r() * 0.3)
    for (const s of [1, -1]) leaf += `M${x.toFixed(1)} ${y.toFixed(1)}L${(x + nx * l * s + (tx / m) * l * 0.5).toFixed(1)} ${(y + ny * l * s + (ty / m) * l * 0.5 + l * 0.35).toFixed(1)}`
  }
  return { rib: `M0 0Q${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`, leaf }
}
function trunk(P0, C, P2, w0, w1) {
  const B = (t) => [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P2[1]]
  const L = [], Rr = []
  let rings = ''
  for (let i = 0; i <= 18; i++) {
    const t = i / 18, [x, y] = B(t), [x2, y2] = B(Math.min(1, t + 0.01)), [x1, y1] = B(Math.max(0, t - 0.01))
    const tx = x2 - x1, ty = y2 - y1, m = Math.hypot(tx, ty), nx = -ty / m, ny = tx / m, w = lerp(w0, w1, t) / 2
    L.push([x + nx * w, y + ny * w]); Rr.push([x - nx * w, y - ny * w])
  }
  for (let i = 0; i < 34; i++) {
    const t = (i + 0.5) / 34, [x, y] = B(t), w = lerp(w0, w1, t) / 2
    rings += `M${(x - w).toFixed(1)} ${(y - 1.5).toFixed(1)}Q${x.toFixed(1)} ${(y + 3).toFixed(1)} ${(x + w).toFixed(1)} ${(y - 1.5).toFixed(1)}`
  }
  const d = 'M' + L.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'L' + Rr.reverse().map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'
  return { d, rings }
}
function blades(seed, n) {
  const r = mulberry(seed), g = [[], [], []]
  for (let i = 0; i < n; i++) {
    const y = 436 + Math.pow(r(), 0.8) * 164, x = r() * 900
    const h = 5 + ((y - 436) / 164) * 13 + r() * 5, lean = (r() - 0.5) * 6
    g[Math.floor(r() * 3)].push(`M${x.toFixed(1)} ${y.toFixed(1)}q${(lean / 2).toFixed(1)} ${(-h * 0.6).toFixed(1)} ${lean.toFixed(1)} ${(-h).toFixed(1)}`)
  }
  return g.map((a) => a.join(''))
}
const circ = (a) => a.map((c) => `<circle cx="${R(c.x)}" cy="${R(c.y)}" r="${R(c.size)}" fill="${c.fill}"/>`).join('')
const ell = (a) => a.map((l) => `<ellipse cx="${R(l.x)}" cy="${R(l.y)}" rx="${R(l.rx)}" ry="${R(l.ry)}" fill="${l.fill}" transform="rotate(${R(l.rot)} ${R(l.x)} ${R(l.y)})"/>`).join('')

/* ---------- gradients used by the duplex ---------- */
const PATTERNS = `
  <linearGradient id="roofG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4764b"/><stop offset="1" stop-color="#d8451f"/></linearGradient>
  <linearGradient id="creamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e8cb"/><stop offset="1" stop-color="#ead5ad"/></linearGradient>
  <linearGradient id="colG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbf1da"/><stop offset="1" stop-color="#dfcba3"/></linearGradient>
  <linearGradient id="doorG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9b5b31"/><stop offset="1" stop-color="#6c3c1e"/></linearGradient>
  <linearGradient id="glassBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb6d0"/><stop offset=".55" stop-color="#4f7794"/><stop offset="1" stop-color="#2f4b66"/></linearGradient>
  <linearGradient id="awnG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0603a"/><stop offset="1" stop-color="#c23a1b"/></linearGradient>
  <linearGradient id="pillarG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2d6bd"/><stop offset="1" stop-color="#c3b598"/></linearGradient>
`

/* ---------- sky: stars, rays, clouds, birds ---------- */
const STARS = (() => {
  const r = mulberry(12)
  let s = ''
  for (let i = 0; i < 110; i++) {
    const x = r() * 900, y = Math.pow(r(), 1.4) * 330, rad = 0.5 + r() * 1.1
    s += `<circle class="st" cx="${R(x)}" cy="${R(y)}" r="${R(rad)}" fill="${r() > 0.8 ? '#cfe0ff' : '#ffffff'}" style="animation-duration:${R(3 + r() * 4)}s;animation-delay:-${R(r() * 6)}s"/>`
  }
  return s + `<line class="shoot" x1="590" y1="46" x2="622" y2="30" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`
})()
const RAYS = (() => {
  const rr = mulberry(4)
  let s = ''
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + rr() * 0.2, w = 0.03 + rr() * 0.03
    s += `<polygon points="0,0 ${R(Math.cos(a - w) * 640)},${R(Math.sin(a - w) * 640)} ${R(Math.cos(a + w) * 640)},${R(Math.sin(a + w) * 640)}" fill="url(#rayG)"/>`
  }
  return s
})()
const CLOUDS = (() => {
  const cloud = (x, y, sc, cls) => `<g transform="translate(0 ${y}) scale(${sc})"><g class="cloud ${cls}"><g transform="translate(${x} 0)"><ellipse rx="82" ry="19" fill="url(#cloudG)"/><ellipse cx="-30" cy="-12" rx="38" ry="24" fill="#fff"/><ellipse cx="14" cy="-17" rx="46" ry="28" fill="#fff"/><ellipse cx="48" cy="-6" rx="30" ry="18" fill="#fff"/></g></g></g>`
  return `<g filter="url(#b2)">${cloud(0, 88, 1, 'c1')}${cloud(0, 46, 0.8, 'c2')}${cloud(0, 62, 0.7, 'c3')}</g>`
})()
const BIRDS = (() => {
  const wingP = '<path d="M0 0C5-8 13-10 23-6 15-4 8-2 0 2Z"/>'
  const bird = (x, y, dl) => `<g transform="translate(${x} ${y})"><g class="bob" style="animation-delay:${R(dl)}s"><path d="M-4 1.5l-6.5-1.2.6 3.4z"/><ellipse cx="0" cy="1.5" rx="4.6" ry="2"/><circle cx="4.4" cy=".9" r="1.7"/><path d="M5.6 .5l2.6.8-2.6.6z" fill="#d9822b"/><g class="wing" style="animation-delay:${R(dl)}s">${wingP}</g><g transform="scale(-1 1)"><g class="wing" style="animation-delay:${R(dl)}s">${wingP}</g></g></g></g>`
  const v1 = [[0, 0], [-26, -11], [-26, 12], [-52, -22], [-52, 25], [-78, -34]]
  const v2 = [[0, 0], [-24, -9], [-24, 10], [-48, -18]]
  return `<g class="flock f1"><g transform="scale(1.05)">${v1.map(([x, y], i) => bird(x, y, -(i * 0.23))).join('')}</g></g>` +
    `<g class="flock f2"><g transform="scale(-.62 .62)">${v2.map(([x, y], i) => bird(x, y, -(i * 0.31 + 0.1))).join('')}</g></g>`
})()

/* ---------- city skyline ---------- */
const Y0 = 446
function skyline(seed, o) {
  const r = mulberry(seed)
  let x = -12
  const out = []
  while (x < 912) {
    const w = o.minW + r() * (o.maxW - o.minW), h = o.minH + r() * (o.maxH - o.minH)
    out.push({ x, w, h, fill: o.fills[(r() * o.fills.length) | 0], k: r() })
    x += w + r() * o.gap
  }
  return out
}
function bodies(bs) {
  return bs.map((b) => {
    const top = Y0 - b.h
    let s = `<rect x="${R(b.x)}" y="${R(top)}" width="${R(b.w)}" height="${R(b.h)}" fill="${b.fill}"/>` +
      `<rect x="${R(b.x)}" y="${R(top)}" width="${R(b.w * 0.28)}" height="${R(b.h)}" fill="#fff" opacity=".07"/>` +
      `<rect x="${R(b.x + b.w * 0.72)}" y="${R(top)}" width="${R(b.w * 0.28)}" height="${R(b.h)}" fill="#000" opacity=".08"/>`
    if (b.k > 0.82) s += `<rect x="${R(b.x + b.w / 2 - 1)}" y="${R(top - 22)}" width="2" height="22" fill="${b.fill}"/>`
    else if (b.k > 0.6) s += `<rect x="${R(b.x + b.w * 0.18)}" y="${R(top - 10)}" width="${R(b.w * 0.64)}" height="10" fill="${b.fill}"/>`
    return s
  }).join('')
}
function windows(bs, cw, ch, gx, gy, seed, lit) {
  const r = mulberry(seed)
  let all = ''
  const L = ['', '', '']
  for (const b of bs) {
    const cols = Math.floor((b.w - 6) / gx), rows = Math.floor((b.h - 10) / gy)
    if (cols < 1 || rows < 1) continue
    const ox = b.x + (b.w - (cols * gx - (gx - cw))) / 2
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const d = `M${R(ox + i * gx)} ${R(Y0 - b.h + 6 + j * gy)}h${cw}v${ch}h-${cw}z`
      all += d
      if (r() < lit) L[Math.floor(r() * 3)] += d
    }
  }
  return { all, L }
}
const litPaths = (L, colors) => L.map((d, i) => `<path class="L${i + 1}" d="${d}" fill="${colors[i]}"/>`).join('')

const CITY = (() => {
  const far = skyline(21, { minW: 22, maxW: 46, minH: 70, maxH: 150, fills: ['#b3cadc', '#a8c1d6', '#bdd1e1'], gap: 3 })
  const mid = skyline(33, { minW: 26, maxW: 54, minH: 90, maxH: 190, fills: ['#8ba7c0', '#7e9ab5', '#94afc7', '#87a2bb'], gap: 5 })
  const near = skyline(47, { minW: 30, maxW: 60, minH: 56, maxH: 130, fills: ['#687f98', '#5f7791', '#718aa2'], gap: 6 })
  const fw = windows(far, 2, 3, 6, 8, 5, 0.3), mw = windows(mid, 4, 5, 9, 11, 6, 0.38), nw = windows(near, 4, 6, 10, 12, 7, 0.4)
  const haze = (o) => `<rect y="300" width="900" height="146" fill="url(#hazeG)" opacity="${o}"/>`
  const colors = ['#ffd98a', '#ffe9b0', '#ffc46b']
  const landmarks =
    `<polygon points="764,446 764,240 776,210 796,210 808,240 808,446" fill="#7088a1"/><rect x="785" y="166" width="2" height="44" fill="#7088a1"/><path d="M770 446V240M780 446V214M792 446V214M802 446V240" stroke="#fff" stroke-opacity=".14" stroke-width="1.4"/>` +
    `<path d="M88 446V252Q88 230 112 230Q136 230 136 252V446Z" fill="#7a94ad"/><path d="M96 446V252M112 446V232M128 446V252" stroke="#fff" stroke-opacity=".12" stroke-width="1.4" fill="none"/>`
  return {
    far: bodies(far) + haze(1),
    farL: `<rect class="cityglow" y="330" width="900" height="116" fill="url(#cityGlow)"/>` + litPaths(fw.L, colors),
    mid: bodies(mid) + landmarks + `<path d="${mw.all}" fill="#e3f1fa" opacity=".5"/>` + haze(0.5),
    midL: litPaths(mw.L, colors),
    near: bodies(near) + `<path d="${nw.all}" fill="#e3f1fa" opacity=".45"/>`,
    nearL: litPaths(nw.L, colors),
  }
})()

/* ---------- garden, house, front yard ---------- */
// Stacked stone, drawn as real rectangles so there are no tile seams.
function stoneWall(x0, x1, y0, y1, seed) {
  const r = mulberry(seed), tones = ['#8a6a4f', '#9c7b5c', '#7a5d46', '#a98b6b', '#6f5441', '#b09578']
  const rows = 4, rh = (y1 - y0) / rows
  let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#5e4636"/>`
  for (let j = 0; j < rows; j++) {
    const y = y0 + j * rh
    let x = x0 - (j % 2) * 9
    while (x < x1) {
      const w = 14 + r() * 14, xa = Math.max(x, x0), xb = Math.min(x + w, x1)
      if (xb - xa > 2) s += `<rect x="${R(xa + 0.8)}" y="${R(y + 0.8)}" width="${R(xb - xa - 1.6)}" height="${R(rh - 1.6)}" rx="1.2" fill="${tones[(r() * tones.length) | 0]}"/><rect x="${R(xa + 0.8)}" y="${R(y + 0.8)}" width="${R(xb - xa - 1.6)}" height="1.4" fill="#fff" opacity=".16"/>`
      x += w
    }
  }
  return s
}
// Corrugated metal ribs for the roof.
function corrugation(x0, x1) {
  let a = '', b = ''
  for (let x = x0; x < x1; x += 7) { a += `M${x} 195V308`; b += `M${x + 3.5} 195V308` }
  return `<path d="${a}" stroke="#8f2a10" stroke-width="1.3" fill="none" opacity=".3"/><path d="${b}" stroke="#ffb08a" stroke-width="1" fill="none" opacity=".35"/>`
}

const YARD = (() => {
  const grass = blades(77, 800)
  const palms = [
    { t: trunk([300, 270], [296, 195], [292, 110], 13, 8), top: [292, 110], seed: 50, len: 104 },
    { t: trunk([612, 270], [618, 185], [622, 100], 13, 8), top: [622, 100], seed: 60, len: 106 },
  ].map((p) => ({ ...p, fronds: [-170, -140, -112, -84, -56, -28, 8, 34, 158].map((a, i) => ({ ...frond(a, p.len, a > 0 || a < -150 ? 46 : 22, p.seed + i), i })) }))
  const palmSvg = palms.map((p, k) => `<path d="${p.t.d}" fill="url(#trunkG)"/><path d="${p.t.rings}" stroke="#3e2713" stroke-width="1.4" fill="none" opacity=".4"/><g transform="translate(${p.top[0]} ${p.top[1]})"><g class="crown p${k + 1}">${p.fronds.map((f) => `<path d="${f.leaf}" stroke="${f.i % 2 ? '#3d9b4c' : '#2f8a43'}" stroke-width="2" stroke-linecap="round" fill="none"/><path d="${f.rib}" stroke="#7a9a3a" stroke-width="3" stroke-linecap="round" fill="none"/>`).join('')}<circle cx="-8" cy="11" r="7.5" fill="#6a4524"/><circle cx="8" cy="13" r="7.5" fill="#563519"/><circle cx="0" cy="20" r="7" fill="#6a4524"/></g></g>`).join('')
  const tree = { c: canopy(84, 340, 100, 56, 5, '#17562b', '#3f9a4c'), l: leaves(84, 340, 100, 200, 6, '#14501f', '#8ccb62') }
  const crotonSideL = plant(158, 448, 50, 9, ['#7a1a2b', '#b3262e', '#d1532a', '#4f8f2f', '#e0a23a', '#2f7a3a'], 56)
  const crotonSideR = plant(745, 448, 50, 10, ['#8a1f2f', '#c1302f', '#3f8a32', '#e0a23a', '#2f7a3a'], 56)

  const ground =
    `<path d="M0 438Q225 426 450 434T900 428V600H0Z" fill="url(#lawnG)"/>` +
    `<path d="${grass[0]}" stroke="#3f8a35" stroke-width="1.1" fill="none" opacity=".8"/><path d="${grass[1]}" stroke="#6cb552" stroke-width="1.1" fill="none" opacity=".8"/><path d="${grass[2]}" stroke="#b7e08a" stroke-width="1" fill="none" opacity=".7"/>` +
    `<path d="M76 472Q80 420 84 350L98 350Q100 420 106 472Z" fill="url(#trunkG)"/>` + circ(tree.c) + ell(tree.l) +
    palmSvg +
    `<ellipse cx="450" cy="448" rx="272" ry="8" fill="#1d4a22" opacity=".3" filter="url(#b6)"/>`

  /* ----- a barred window with a metal awning ----- */
  const WIN = (id, x, y, w, h, delay) => {
    const cx = x + w / 2
    let bars = ''
    for (let bx = x + 4; bx < x + w - 1; bx += 6) bars += `M${bx} ${y}V${y + h}`
    const grille = `<path d="${bars}M${x} ${R(y + h * 0.55)}H${x + w}" stroke="#14181f" stroke-width="1.6" fill="none"/>` +
      `<path d="M${cx - 18} ${y + h - 8}q9 -13 18 0q9 13 18 0" stroke="#14181f" stroke-width="1.4" fill="none"/>`
    let awnRibs = ''
    for (let i = 0; i <= 8; i++) { const t = i / 8; awnRibs += `M${R(lerp(x - 14, x + w + 14, t))} ${y - 25}L${R(lerp(x - 20, x + w + 20, t))} ${y - 5}` }
    const b = `<polygon points="${x - 20},${y - 5} ${x - 14},${y - 25} ${x + w + 14},${y - 25} ${x + w + 20},${y - 5}" fill="url(#awnG)"/>` +
      `<path d="${awnRibs}" stroke="#8d2512" stroke-width="1" fill="none" opacity=".5"/>` +
      `<rect x="${x - 20}" y="${y - 7}" width="${w + 40}" height="3" fill="#8d2512"/>` +
      `<path d="M${x - 10} ${y - 4}v11l9 -11zM${x + w + 10} ${y - 4}v11l-9 -11z" fill="#5d3519"/>` +
      `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" fill="#fbf6ea"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#glassBar)"/>` +
      `<polygon points="${x},${y} ${R(x + w * 0.45)},${y} ${R(x + w * 0.15)},${y + h} ${x},${y + h}" fill="url(#refl)" opacity=".6"/>` +
      grille +
      `<rect x="${x - 6}" y="${y + h + 4}" width="${w + 12}" height="4" fill="#fbf6ea"/><rect x="${x - 6}" y="${y + h + 8}" width="${w + 12}" height="2" fill="#000" opacity=".22"/>` +
      `<clipPath id="gc-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#gc-${id})" class="glintg"><polygon class="glint" style="animation-delay:${delay}s" points="${x - 34},${y + h} ${x - 10},${y} ${x + 6},${y} ${x - 18},${y + h}" fill="#fff"/></g>`
    const g = `<rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" fill="url(#haloG)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#warm)"/>` + grille
    return { b, g }
  }
  const w1 = WIN('a', 244, 346, 72, 50, 0), w2 = WIN('b', 582, 346, 72, 50, 4.5)

  /* ----- a wooden door with a lattice panel ----- */
  const DOOR = (x, y, w, h) => {
    const cl = `dc-${x}`, px = x + 6, py = y + 7, pw = w - 12, ph = 24
    let lat = ''
    for (let k = -4; k <= 5; k++) lat += `M${px + k * 7} ${py}l${ph} ${ph}M${px + k * 7 + ph} ${py}l${-ph} ${ph}`
    return `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 5}" fill="#fbf6ea"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#doorG)"/>` +
      `<clipPath id="${cl}"><rect x="${px}" y="${py}" width="${pw}" height="${ph}"/></clipPath>` +
      `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="#3a2314"/><path d="${lat}" clip-path="url(#${cl})" stroke="#c98a4b" stroke-width="1" fill="none" opacity=".8"/>` +
      `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="none" stroke="#e8c79b" stroke-opacity=".5"/>` +
      `<rect x="${px}" y="${y + 36}" width="${pw}" height="${h - 42}" fill="#000" opacity=".14"/><rect x="${px}" y="${y + 36}" width="${pw}" height="${h - 42}" fill="none" stroke="#e8c79b" stroke-opacity=".3"/>` +
      `<circle cx="${x + w - 5}" cy="${y + 34}" r="1.8" fill="#d6a64a"/>`
  }

  const lantern = (x, y) => ({
    b: `<rect x="${x - 1}" y="${y - 6}" width="2" height="6" fill="#17181b"/><path d="M${x - 6} ${y}h12l-2 16h-8z" fill="#17181b"/><rect x="${x - 4}" y="${y + 3}" width="8" height="10" fill="#f6dc9a"/><rect x="${x - 7}" y="${y - 3}" width="14" height="3" fill="#0f1012"/>`,
    g: `<circle cx="${x}" cy="${y + 8}" r="30" fill="url(#lampG)"/><rect x="${x - 4}" y="${y + 3}" width="8" height="10" fill="#ffe7a8"/>`,
  })
  const l1 = lantern(380, 346), l2 = lantern(519, 346)
  const plaque = (x, t) => `<rect x="${x - 9}" y="372" width="18" height="13" rx="1" fill="#f5f1e6" stroke="#bdb7a8" stroke-width=".6"/>` +
    `<text x="${x}" y="377.2" font-size="3.2" text-anchor="middle" fill="#444" font-family="Arial,Helvetica,sans-serif">UNIT</text>` +
    `<text x="${x}" y="383.6" font-size="6.5" font-weight="700" text-anchor="middle" fill="#222" font-family="Arial,Helvetica,sans-serif">${t}</text>`

  // front-facing gable over each unit: white trim, cream wall, round vent
  const gable = (cx) =>
    `<polygon points="${cx - 96},314 ${cx},224 ${cx + 96},314" fill="#fbf6ea"/>` +
    `<polygon points="${cx - 86},312 ${cx},234 ${cx + 86},312" fill="url(#creamG)"/><polygon points="${cx - 86},312 ${cx},234 ${cx + 86},312" fill="url(#wallShade)"/>` +
    `<circle cx="${cx}" cy="289" r="9" fill="#fbf6ea"/><circle cx="${cx}" cy="289" r="6.6" fill="#cfd6dc"/>` +
    `<path d="M${cx - 5} 286h10M${cx - 6} 289h12M${cx - 5} 292h10" stroke="#7c8a97" stroke-width="1"/>`

  const step = (cx) => [0, 1, 2].map((i) => {
    const w = 57 + i * 4, y = 429 + i * 7.5
    return `<rect x="${R(cx - w / 2)}" y="${y}" width="${w}" height="3" fill="#dcd6c9"/><rect x="${R(cx - w / 2)}" y="${y + 3}" width="${w}" height="4.5" fill="#aaa496"/>`
  }).join('')
  const rail = (x0, x1) => {
    let s = `<rect x="${x0}" y="408" width="${x1 - x0}" height="3" fill="#7a4a26"/><rect x="${x0}" y="425" width="${x1 - x0}" height="2.5" fill="#7a4a26"/>`
    for (let x = x0 + 4; x < x1 - 2; x += 4.4) s += `<rect x="${R(x)}" y="411" width="1.6" height="14" fill="#8d5a30"/>`
    for (const px of [x0, x1 - 3.4]) s += `<rect x="${px}" y="404" width="3.4" height="26" fill="#6a3f1f"/>`
    return s
  }

  const HIPL = '160,308 211,195 449,195 449,308', HIPR = '449,308 449,195 691,195 748,308'
  const house =
    /* corrugated metal roof, two halves meeting at the party wall */
    `<clipPath id="roofL"><polygon points="${HIPL}"/></clipPath><clipPath id="roofR"><polygon points="${HIPR}"/></clipPath>` +
    `<polygon points="${HIPL}" fill="url(#roofG)"/><polygon points="${HIPR}" fill="url(#roofG)"/>` +
    `<g clip-path="url(#roofL)">${corrugation(150, 449)}</g><g clip-path="url(#roofR)">${corrugation(449, 760)}</g>` +
    `<polygon points="160,308 211,195 691,195 748,308" fill="url(#wallShade)"/><polygon points="160,308 211,195 691,195 748,308" fill="url(#roofShade)" opacity=".5"/>` +
    `<path d="M160 308L211 195M748 308L691 195" stroke="#b83a1a" stroke-width="3" stroke-linecap="round"/><rect x="211" y="192" width="480" height="5" fill="#c23c1a"/><rect x="211" y="192" width="480" height="1.6" fill="#ffb08a" opacity=".6"/>` +
    `<rect x="156" y="305" width="596" height="8" fill="#fbf6ea"/><rect x="156" y="313" width="596" height="3" fill="#000" opacity=".22"/>` +
    gable(282) + gable(616) +
    /* cream walls, stone base */
    `<rect x="198" y="313" width="504" height="91" fill="url(#creamG)"/><rect x="198" y="313" width="504" height="91" fill="url(#wallShade)"/><rect x="198" y="316" width="504" height="26" fill="url(#eaveSh)"/>` +
    stoneWall(198, 361, 403, 442, 5) + stoneWall(541, 702, 403, 442, 6) +
    `<rect x="198" y="403" width="163" height="2" fill="#000" opacity=".3"/><rect x="541" y="403" width="161" height="2" fill="#000" opacity=".3"/>` +
    `<rect x="198" y="438" width="163" height="6" fill="url(#aoG)"/><rect x="541" y="438" width="161" height="6" fill="url(#aoG)"/>` +
    /* porch */
    `<rect x="361" y="403" width="180" height="27" fill="#c9c2b4"/><rect x="361" y="403" width="180" height="5" fill="#000" opacity=".16"/><rect x="361" y="428" width="180" height="2" fill="#fff" opacity=".35"/>` +
    step(415) + step(483) + rail(362, 386) + rail(514, 538) +
    w1.b + w2.b +
    DOOR(395, 345, 40, 58) + DOOR(463, 345, 40, 58) +
    l1.b + l2.b + plaque(380, 'A') + plaque(519, 'B') +
    /* party wall between the two units */
    `<rect x="443" y="186" width="13" height="267" fill="url(#colG)"/><rect x="440" y="182" width="19" height="6" fill="#fbf6ea"/><rect x="440" y="182" width="19" height="2" fill="#fff" opacity=".6"/>`

  const houseG = `<g class="H">${w1.g}${w2.g}${l1.g}${l2.g}` +
    `<polygon points="361,403 541,403 575,452 327,452" fill="url(#poolG)"/></g>`

  /* ----- front yard: path, low wall, gates, hedges, plants, dog ----- */
  const pathPts = '388,452 510,452 524,494 374,494'
  const pathLines = [462, 472, 483].map((y) => { const t = (y - 452) / 42; return `<path d="M${R(lerp(388, 374, t))} ${y}H${R(lerp(510, 524, t))}" stroke="#a79f8d" stroke-width="1" opacity=".6"/>` }).join('')
  const wallSeg = (x, w) => {
    let s = `<rect x="${x}" y="455" width="${w}" height="35" fill="#d3c6ad"/><rect x="${x}" y="455" width="${w}" height="35" fill="url(#wallShade)"/>` +
      `<rect x="${x}" y="451" width="${w}" height="5" fill="#e4d9c2"/><rect x="${x}" y="451" width="${w}" height="1.6" fill="#fff" opacity=".5"/><rect x="${x}" y="490" width="${w}" height="8" fill="url(#aoG)"/>`
    for (let px = x + 69; px < x + w - 20; px += 69) s += `<rect x="${px}" y="456" width="1.4" height="34" fill="#000" opacity=".12"/>`
    return s
  }
  const pillar = (x) => `<rect x="${x}" y="446" width="22" height="44" fill="url(#pillarG)"/><rect x="${x + 4}" y="455" width="14" height="24" fill="none" stroke="#000" stroke-opacity=".12"/>` +
    `<rect x="${x - 3}" y="441" width="28" height="6" fill="#e6dcc6"/><rect x="${x - 3}" y="441" width="28" height="1.6" fill="#fff" opacity=".6"/><rect x="${x}" y="490" width="22" height="7" fill="url(#aoG)"/>`
  const gate = (x0, x1) => {
    const curve = (t) => 466 - 56 * t * (1 - t)
    let bars = ''
    for (let x = x0 + 3; x < x1 - 1; x += 4.5) bars += `M${R(x)} 488V${R(curve((x - x0) / (x1 - x0)))}`
    return `<path d="M${x0} 488V466Q${(x0 + x1) / 2} 438 ${x1} 466V488" stroke="#15181d" stroke-width="2" fill="none"/>` +
      `<path d="${bars}M${x0} 477H${x1}" stroke="#15181d" stroke-width="1.5" fill="none"/>`
  }
  const hedge = (xa, xb, seed) => {
    const r = mulberry(seed)
    let blobs = [], fl = ''
    for (let i = 0; i < 8; i++) {
      const t = i / 7, y = lerp(484, 590, t), rad = 15 + t * 17, x = lerp(xa, xb, t)
      blobs = blobs.concat(canopy(x, y - rad * 0.5, rad * 1.1, 9, seed + i, '#1d5d2e', '#68ad4a', rad * 0.35, rad * 0.4))
      for (let k = 0; k < 7; k++) fl += `<circle cx="${R(x + (r() - 0.5) * rad * 1.5)}" cy="${R(y - rad * (0.2 + r() * 0.9))}" r="${R(1.6 + t * 2)}" fill="${r() > 0.35 ? '#e8452c' : '#ff7a00'}"/>`
    }
    return circ(blobs) + fl
  }
  const croton = [
    plant(70, 566, 70, 3, ['#7a1a2b', '#b3262e', '#d1532a', '#4f8f2f', '#e0a23a', '#2f7a3a'], 78),
    plant(158, 582, 46, 8, ['#8a1f2f', '#c1302f', '#3f8a32', '#e0a23a', '#2f7a3a'], 52),
    plant(722, 584, 46, 12, ['#7a1a2b', '#b3262e', '#d1532a', '#3f8a32', '#e0a23a'], 54),
  ]
  const bush = { c: canopy(826, 540, 66, 38, 14, '#1d5d2e', '#6cb04c', 14, 16), l: leaves(826, 540, 66, 110, 15, '#1a5a2c', '#9bd070') }
  const bf = Array.from({ length: 26 }, (_, i) => { const r = mulberry(40 + i); return `<circle cx="${R(826 + (r() - 0.5) * 116)}" cy="${R(540 + (r() - 0.65) * 66)}" r="3.2" fill="${r() > 0.4 ? '#e8452c' : '#ff7a00'}"/>` }).join('')
  const dog = `<g transform="translate(214 594) scale(1.12)"><ellipse rx="44" ry="6.5" fill="#143c1a" opacity=".32" filter="url(#b2)"/>` +
    `<path class="dogtail" d="M-30 -22Q-52 -24 -50 -48" fill="none" stroke="#b87a3d" stroke-width="8.5" stroke-linecap="round"/><ellipse cx="-18" cy="-20" rx="25" ry="21" fill="#c88b4a"/><ellipse cx="-30" cy="-3" rx="15" ry="5" fill="#a56a32"/>` +
    `<path d="M-12 -34Q6 -66 26 -58Q34 -30 22 -4L4 -4Q-4 -20 -12 -34Z" fill="url(#dogG)"/><ellipse cx="18" cy="-26" rx="9" ry="15" fill="#f4e7d2"/>` +
    `<rect x="12" y="-34" width="9" height="34" rx="4.5" fill="#d99e5a"/><ellipse cx="17" cy="-1" rx="9.5" ry="4" fill="#f4e7d2"/><rect x="2" y="-30" width="8" height="30" rx="4" fill="#b87a3d"/><ellipse cx="6.5" cy="-1" rx="8.5" ry="3.6" fill="#e8d8bf"/>` +
    `<circle cx="22" cy="-70" r="16" fill="url(#dogG)"/><ellipse cx="36" cy="-64" rx="12" ry="9" fill="#efd3a8"/><ellipse cx="46" cy="-67" rx="4.6" ry="3.6" fill="#1a1a1a"/><ellipse cx="45" cy="-68.5" rx="1.4" ry=".9" fill="#fff" opacity=".7"/>` +
    `<path d="M40 -60Q44 -57 48 -60" stroke="#6b4423" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="29" cy="-74" r="2.8" fill="#1a1a1a"/><circle cx="28.2" cy="-75" r=".9" fill="#fff"/><path d="M10 -84Q0 -70 8 -56Q22 -60 24 -78Z" fill="#7d4c26"/></g>`

  const front =
    `<polygon points="${pathPts}" fill="url(#walkG)"/>${pathLines}` +
    `<g>${ell(crotonSideL)}${ell(crotonSideR)}</g>` +
    wallSeg(0, 275) + wallSeg(625, 275) +
    pillar(275) + pillar(352) + pillar(524) + pillar(603) +
    gate(297, 352) + gate(546, 603) +
    hedge(352, 262, 200) + hedge(547, 643, 300) +
    croton.map((set) => `<g>${ell(set)}</g>`).join('') +
    `<g>${circ(bush.c)}${ell(bush.l)}${bf}</g>` +
    `<ellipse cx="170" cy="598" rx="90" ry="10" fill="#1d4a22" opacity=".28" filter="url(#b6)"/>` + dog

  const frontG = `<g class="H"><ellipse cx="449" cy="472" rx="120" ry="22" fill="url(#poolG)"/><ellipse cx="449" cy="540" rx="190" ry="26" fill="url(#poolG)" opacity=".5"/></g>`

  const fr = mulberry(90)
  let flies = ''
  for (let i = 0; i < 16; i++) {
    const x = 40 + fr() * 820, y = 496 + fr() * 92
    flies += `<g transform="translate(${R(x)} ${R(y)})"><g class="ff" style="--dx:${R((fr() - 0.5) * 60)}px;--dy:${R((fr() - 0.5) * 34)}px;animation-duration:${R(7 + fr() * 6)}s;animation-delay:-${R(fr() * 8)}s"><circle r="6" fill="url(#ffG)"/><circle r="1.6" fill="#f6ffb0" style="animation-delay:-${R(fr() * 3)}s"/></g></g>`
  }
  return { ground, house, houseG, front, frontG, flies }
})()

/* ---------- the full SVG ---------- */
const DEFS = `<defs>
  <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a9fe8"/><stop offset=".45" stop-color="#8ec9f3"/><stop offset=".74" stop-color="#d9effb"/><stop offset="1" stop-color="#f3fbff"/></linearGradient>
  <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03061a"/><stop offset=".5" stop-color="#0b1738"/><stop offset=".74" stop-color="#1d2d5c"/><stop offset="1" stop-color="#2a2f5c"/></linearGradient>
  <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3a7c"/><stop offset=".35" stop-color="#8a4f8e"/><stop offset=".58" stop-color="#e8745a"/><stop offset=".74" stop-color="#ffb36a"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient>
  <radialGradient id="sunGlow"><stop offset="0" stop-color="#fff5d2" stop-opacity=".85"/><stop offset=".25" stop-color="#ffe9a8" stop-opacity=".38"/><stop offset=".6" stop-color="#ffd98a" stop-opacity=".1"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  <radialGradient id="sunCorona"><stop offset="0" stop-color="#fffbe8" stop-opacity=".95"/><stop offset=".5" stop-color="#ffeeb0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient>
  <radialGradient id="sunDisc"><stop offset="0" stop-color="#fffef6"/><stop offset=".6" stop-color="#fff6cf"/><stop offset=".88" stop-color="#ffe59a"/><stop offset="1" stop-color="#ffcf66"/></radialGradient>
  <radialGradient id="rayG" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="640"><stop offset="0" stop-color="#fff6d2" stop-opacity=".5"/><stop offset=".5" stop-color="#fff6d2" stop-opacity=".14"/><stop offset="1" stop-color="#fff6d2" stop-opacity="0"/></radialGradient>
  <radialGradient id="moonGlow"><stop offset="0" stop-color="#cfe0ff" stop-opacity=".5"/><stop offset=".35" stop-color="#9db8ff" stop-opacity=".18"/><stop offset="1" stop-color="#9db8ff" stop-opacity="0"/></radialGradient>
  <radialGradient id="moonDisc" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fffdf3"/><stop offset=".7" stop-color="#e6e2d0"/><stop offset="1" stop-color="#bdb9a6"/></radialGradient>
  <linearGradient id="cloudG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6e6f3"/></linearGradient>
  <linearGradient id="hazeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf5fc" stop-opacity="0"/><stop offset="1" stop-color="#eaf5fc" stop-opacity=".75"/></linearGradient>
  <linearGradient id="cityGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a50" stop-opacity="0"/><stop offset="1" stop-color="#ff9a50" stop-opacity=".6"/></linearGradient>
  <linearGradient id="duskGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a3c" stop-opacity="0"/><stop offset=".6" stop-color="#ff8c46" stop-opacity=".5"/><stop offset="1" stop-color="#ff8c46" stop-opacity="0"/></linearGradient>
  <linearGradient id="sunlightG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe6b0" stop-opacity=".2"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#0d2640" stop-opacity=".12"/></linearGradient>
  <radialGradient id="vigG" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
  <linearGradient id="lawnG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc673"/><stop offset=".45" stop-color="#6fb258"/><stop offset="1" stop-color="#4b8f3f"/></linearGradient>
  <linearGradient id="roofShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient>
  <linearGradient id="wallShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0500" stop-opacity=".22"/></linearGradient>
  <linearGradient id="eaveSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
  <linearGradient id="refl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3a1"/><stop offset="1" stop-color="#ffb85a"/></linearGradient>
  <radialGradient id="haloG"><stop offset="0" stop-color="#ffc86e" stop-opacity=".5"/><stop offset="1" stop-color="#ffc86e" stop-opacity="0"/></radialGradient>
  <radialGradient id="lampG"><stop offset="0" stop-color="#ffe0a0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffc86e" stop-opacity=".3"/><stop offset="1" stop-color="#ffc86e" stop-opacity="0"/></radialGradient>
  <radialGradient id="poolG"><stop offset="0" stop-color="#ffd68a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd68a" stop-opacity="0"/></radialGradient>
  <radialGradient id="ffG"><stop offset="0" stop-color="#e8ff8a" stop-opacity=".9"/><stop offset="1" stop-color="#e8ff8a" stop-opacity="0"/></radialGradient>
  <linearGradient id="trunkG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a98258"/><stop offset="1" stop-color="#5e3d22"/></linearGradient>
  <linearGradient id="walkG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d3c6"/><stop offset="1" stop-color="#ece7dc"/></linearGradient>
  <linearGradient id="dogG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2a763"/><stop offset="1" stop-color="#b87a3d"/></linearGradient>
  <linearGradient id="aoG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
  <filter id="dimF" x="0" y="0" width="900" height="600" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feColorMatrix id="dimM" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter>
  <filter id="b2"><feGaussianBlur stdDeviation="2"/></filter>
  <filter id="b3" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="b6" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  ${PATTERNS}
</defs>`

const SCENE = `${DEFS}
<rect width="900" height="600" fill="url(#skyDay)"/>
<g class="sky-night"><rect width="900" height="600" fill="url(#skyNight)"/><g class="stars">${STARS}</g></g>
<rect class="dusk" width="900" height="600" fill="url(#duskSky)"/>
<g class="moon">
  <circle r="170" fill="url(#moonGlow)"/>
  <circle r="26" fill="url(#moonDisc)"/>
  <circle cx="-8" cy="-7" r="5" fill="#a9a592" opacity=".35"/><circle cx="9" cy="5" r="7" fill="#a9a592" opacity=".28"/><circle cx="-4" cy="12" r="3.4" fill="#a9a592" opacity=".3"/><circle cx="11" cy="-11" r="2.6" fill="#a9a592" opacity=".3"/>
</g>
<g class="sun">
  <g class="rays" filter="url(#b3)">${RAYS}</g>
  <circle r="260" fill="url(#sunGlow)"/>
  <circle r="90" fill="url(#sunCorona)"/>
  <circle r="35" fill="url(#sunDisc)"/>
</g>
<g class="dim"><g class="clouds">${CLOUDS}</g></g>
<g class="birds">${BIRDS}</g>
<g class="dim">${CITY.far}</g><g>${CITY.farL}</g>
<g class="dim">${CITY.mid}</g><g>${CITY.midL}</g>
<g class="dim">${CITY.near}</g><g>${CITY.nearL}</g>
<g class="dim">${YARD.ground}</g>
<g class="dim">${YARD.house}</g>
<g>${YARD.houseG}</g>
<g class="dim">${YARD.front}</g>
<g>${YARD.frontG}</g>
<g class="flies">${YARD.flies}</g>
<rect class="nightTint" width="900" height="600" fill="#0a1a46"/>
<rect class="duskTint" y="250" width="900" height="260" fill="url(#duskGlow)"/>
<rect class="sunlight" width="900" height="600" fill="url(#sunlightG)"/>
<g class="flare">
  <circle cx="271" cy="184" r="13" fill="#ffc878" opacity=".16"/>
  <circle cx="420" cy="281" r="9" fill="#ff8cc8" opacity=".13"/>
</g>
<rect width="900" height="600" fill="url(#vigG)"/>`
  // scope every id so several scenes or other SVGs on the page cannot clash
  .replace(/ id="([\w-]+)"/g, ' id="hs-$1"')
  .replace(/url\(#([\w-]+)\)/g, 'url(#hs-$1)')

/* ---------- styles: --n is 0 by day and 1 at night, --d peaks at dusk ---------- */
const CSS = `
.hs-scene{display:block;width:100%;height:auto;--n:0;--d:0}
.hs-scene .sky-night{opacity:var(--n)}
.hs-scene .stars{opacity:clamp(0, calc((var(--n) - .55) * 2.5), 1)}
.hs-scene .st{animation:hs-twinkle 4s ease-in-out infinite}
.hs-scene .shoot{animation:hs-shoot 17s linear infinite 5s;opacity:0}
.hs-scene .dusk{opacity:calc(var(--d) * .92)}
.hs-scene .sun{opacity:clamp(0, calc(1 - var(--n) * 1.5), 1);transform:translate(calc(170px + var(--n) * 80px), calc(118px + var(--n) * 410px))}
.hs-scene .rays{animation:hs-breathe 9s ease-in-out infinite alternate}
.hs-scene .moon{opacity:clamp(0, calc((var(--n) - .3) * 2), 1);transform:translate(170px, calc(560px - var(--n) * 448px))}
.hs-scene .clouds{opacity:calc(1 - var(--n) * .45)}
.hs-scene .cloud{animation:hs-drift 100s linear infinite}
.hs-scene .c1{animation-delay:-25s}
.hs-scene .c2{animation-duration:140s;animation-delay:-60s}
.hs-scene .c3{animation-duration:120s;animation-delay:-95s}
.hs-scene .birds{fill:#26303c;opacity:clamp(0, calc(1 - var(--n) * 2.2), 1)}
.hs-scene .f1{animation:hs-fly1 46s linear infinite;animation-delay:-9s}
.hs-scene .f2{animation:hs-fly2 62s linear infinite;animation-delay:-20s}
.hs-scene .bob{animation:hs-bob 2.4s ease-in-out infinite alternate}
.hs-scene .wing{animation:hs-flap .95s ease-in-out infinite}
.hs-scene.dimmed .dim{filter:url(#hs-dimF)}
.hs-scene .L1{opacity:clamp(0, calc((var(--n) - .45) * 3), 1)}
.hs-scene .L2{opacity:clamp(0, calc((var(--n) - .55) * 3), 1)}
.hs-scene .L3{opacity:clamp(0, calc((var(--n) - .65) * 3), 1)}
.hs-scene .H{opacity:clamp(0, calc((var(--n) - .5) * 3), 1)}
.hs-scene .cityglow{opacity:clamp(0, calc((var(--n) - .3) * 1.6), 1)}
.hs-scene .flies{opacity:clamp(0, calc((var(--n) - .65) * 3), 1)}
.hs-scene .ff{animation:hs-wander 9s ease-in-out infinite}
.hs-scene .ff circle:last-child{animation:hs-blink 3s ease-in-out infinite}
.hs-scene .nightTint{opacity:calc(var(--n) * .2)}
.hs-scene .duskTint{opacity:calc(var(--d) * .9)}
.hs-scene .sunlight{opacity:clamp(0, calc(1 - var(--n) * 1.8), 1)}
.hs-scene .flare{opacity:clamp(0, calc(.9 - var(--n) * 3), 1)}
.hs-scene .glintg{opacity:clamp(0, calc(1 - var(--n) * 3), 1)}
.hs-scene .glint{animation:hs-glint 9s ease-in-out infinite;opacity:0}
.hs-scene .crown{animation:hs-sway 7s ease-in-out infinite alternate}
.hs-scene .p2{animation-duration:8.5s;animation-delay:-2s}
.hs-scene .p3{animation-duration:6.5s;animation-delay:-4s}
.hs-scene .dogtail{transform-origin:-30px -22px;animation:hs-wag 1.1s ease-in-out infinite alternate}
@keyframes hs-twinkle{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes hs-shoot{0%,92%{opacity:0;transform:translate(0,0)}93%{opacity:.9}100%{opacity:0;transform:translate(-170px,92px)}}
@keyframes hs-breathe{from{opacity:.55}to{opacity:1}}
@keyframes hs-drift{from{transform:translateX(-320px)}to{transform:translateX(1220px)}}
@keyframes hs-fly1{0%{transform:translate(-170px,92px)}30%{transform:translate(260px,70px)}62%{transform:translate(640px,104px)}100%{transform:translate(1060px,66px)}}
@keyframes hs-fly2{0%{transform:translate(1040px,176px)}50%{transform:translate(520px,150px)}100%{transform:translate(-180px,186px)}}
@keyframes hs-bob{from{transform:translateY(-2.5px)}to{transform:translateY(2.5px)}}
@keyframes hs-flap{0%,100%{transform:rotate(22deg)}50%{transform:rotate(-30deg)}}
@keyframes hs-sway{from{transform:rotate(-1.6deg)}to{transform:rotate(1.8deg)}}
@keyframes hs-wag{from{transform:rotate(-9deg)}to{transform:rotate(11deg)}}
@keyframes hs-glint{0%,68%{transform:translateX(0);opacity:0}76%{opacity:.55}100%{transform:translateX(130px);opacity:0}}
@keyframes hs-wander{0%,100%{transform:translate(0,0)}50%{transform:translate(var(--dx),var(--dy))}}
@keyframes hs-blink{0%,100%{opacity:.15}50%{opacity:1}}
@media (prefers-reduced-motion: reduce){
  .hs-scene *{animation:none !important}
  .hs-scene .f1{transform:translate(430px,78px)}
  .hs-scene .f2{transform:translate(620px,170px)}
  .hs-scene .c1{transform:translateX(120px)}
  .hs-scene .c2{transform:translateX(520px)}
  .hs-scene .c3{transform:translateX(820px)}
  .hs-scene .st{opacity:.8}
}
`

const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2)

export default function HouseScene() {
  const ref = useRef(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return undefined
    const mat = svg.querySelector('#hs-dimM')
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let last = -1
    let raf = 0

    // v = 0 is full day, v = 1 is full night
    const apply = (v) => {
      if (Math.abs(v - last) < 0.0005) return
      last = v
      const d = Math.pow(Math.sin(Math.PI * v), 1.3)
      svg.style.setProperty('--n', v.toFixed(4))
      svg.style.setProperty('--d', d.toFixed(4))
      const r = 1 - 0.6 * v, g = 1 - 0.55 * v, b = 1 - 0.36 * v
      if (mat) mat.setAttribute('values', `${r.toFixed(3)} 0 0 0 0 0 ${g.toFixed(3)} 0 0 0 0 0 ${b.toFixed(3)} 0 ${(0.02 * v).toFixed(3)} 0 0 0 1 0`)
      svg.classList.toggle('dimmed', v > 0.003)
    }

    // day -> sunset -> night -> sunrise -> day ...
    const CYCLE = DAY_MS + SHIFT_MS + NIGHT_MS + SHIFT_MS
    const t0 = performance.now()
    const tick = (now) => {
      const t = (now - t0) % CYCLE
      let v
      if (t < DAY_MS) v = 0
      else if (t < DAY_MS + SHIFT_MS) v = ease((t - DAY_MS) / SHIFT_MS)
      else if (t < DAY_MS + SHIFT_MS + NIGHT_MS) v = 1
      else v = 1 - ease((t - DAY_MS - SHIFT_MS - NIGHT_MS) / SHIFT_MS)
      apply(v)
      raf = requestAnimationFrame(tick)
    }

    apply(0)
    if (!reduce) raf = requestAnimationFrame(tick) // reduced motion stays in daylight
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <>
      <style>{CSS}</style>
      <svg
        ref={ref}
        className="hs-scene"
        viewBox="0 0 900 600"
        role="img"
        aria-label="Illustration of a two-unit cream house with an orange metal roof, barred windows, two doors labelled Unit A and Unit B, a low front wall with gates, palms, tropical plants and a dog, with a city skyline behind it. It loops between a sunny day with flying birds and a moonlit night with lit windows."
        dangerouslySetInnerHTML={{ __html: SCENE }}
      />
    </>
  )
}
