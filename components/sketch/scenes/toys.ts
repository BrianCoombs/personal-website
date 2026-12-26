import * as THREE from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

export function makeRenderer(canvas: HTMLCanvasElement, scene: THREE.Scene, envStrength = 0.42) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = 0.92
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = envStrength
  return renderer
}

type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void
export function tex(w: number, h: number, draw: Draw) {
  const el = document.createElement("canvas")
  el.width = w
  el.height = h
  draw(el.getContext("2d")!, w, h)
  const t = new THREE.CanvasTexture(el)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}
export const glossy = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({ roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.25, ...o })
export const matte = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ roughness: 0.75, ...o })

export function shade<T extends THREE.Object3D>(o: T) {
  o.traverse(m => { if ((m as THREE.Mesh).isMesh) { m.castShadow = true; m.receiveShadow = true } })
  return o
}

// rounded lump with enough vertices to bend
export function lump(w: number, h: number, d: number, e = 0.45, bend?: (p: THREE.Vector3) => void) {
  const g = new THREE.SphereGeometry(1, 64, 40)
  const p = g.attributes.position
  const v = new THREE.Vector3()
  const f = (x: number, k: number) => Math.sign(x) * Math.abs(x) ** k
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    v.set((f(v.x, e) * w) / 2, (f(v.y, e) * h) / 2, (f(v.z, e) * d) / 2)
    bend?.(v)
    p.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  return g
}

const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]],
  5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]],
}
export function d6(size: number, color: string, ink: string) {
  const mats = [3, 4, 1, 6, 2, 5].map(n => glossy({ map: tex(256, 256, (c, w) => {
    c.fillStyle = color; c.fillRect(0, 0, w, w)
    for (const [x, y] of PIPS[n]) {
      const px = w / 2 + x * 62, py = w / 2 + y * 62
      c.fillStyle = "rgba(0,0,0,.25)"; c.beginPath(); c.arc(px, py - 2, 27, 0, 7); c.fill()
      c.fillStyle = ink; c.beginPath(); c.arc(px, py, 25, 0, 7); c.fill()
    }
  }) }))
  return shade(new THREE.Mesh(new RoundedBoxGeometry(size, size, size, 6, size * 0.15), mats))
}

export function d20(r: number, color: string, ink: string) {
  const g = new THREE.IcosahedronGeometry(r, 0)
  const uv: number[] = []
  const nums = [20, 8, 14, 2, 10, 17, 5, 13, 11, 4, 1, 19, 7, 15, 3, 12, 18, 6, 9, 16]
  for (let f = 0; f < 20; f++) {
    const x = f % 5, y = Math.floor(f / 5)
    for (const a of [90, 210, 330]) uv.push((x + 0.5 + 0.49 * Math.cos((a * Math.PI) / 180)) / 5, 1 - (y + 0.5 - 0.49 * Math.sin((a * Math.PI) / 180)) / 4)
  }
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  const map = tex(1280, 1024, (c, w, h) => {
    c.fillStyle = color; c.fillRect(0, 0, w, h)
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = ink; c.font = "800 84px system-ui, sans-serif"
    nums.forEach((n, i) => {
      const x = (i % 5) * 256 + 128, y = Math.floor(i / 5) * 256 + 128
      c.fillText(String(n), x, y + 8)
      if (n === 6 || n === 9) c.fillRect(x - 24, y + 46, 48, 8)
      c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 7; c.beginPath()
      ;[90, 210, 330].forEach((a, k) => { const q = (a * Math.PI) / 180; c[k ? "lineTo" : "moveTo"](x + 125 * Math.cos(q), y - 125 * Math.sin(q)) }); c.closePath(); c.stroke()
    })
  })
  return shade(new THREE.Mesh(g, glossy({ map, flatShading: true })))
}

export function chip(r: number, h: number, color: string, stripe = "#fff8ea") {
  const face = tex(512, 512, (c, w) => {
    c.fillStyle = color; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2)
    c.fillStyle = stripe
    for (let i = 0; i < 6; i++) { c.save(); c.rotate((i * Math.PI) / 3); c.beginPath(); c.arc(0, 0, 260, -0.2, 0.2); c.arc(0, 0, 186, 0.2, -0.2, true); c.fill(); c.restore() }
    c.lineWidth = 7; c.strokeStyle = stripe; c.beginPath(); c.arc(0, 0, 176, 0, 7); c.stroke()
    c.setLineDash([16, 14]); c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 158, 0, 7); c.stroke(); c.setLineDash([])
    // spade
    c.scale(1.05, 1.05); c.beginPath(); c.moveTo(0, -92); c.bezierCurveTo(24, -48, 88, -18, 84, 28); c.bezierCurveTo(80, 70, 28, 68, 12, 36); c.bezierCurveTo(12, 60, 20, 76, 32, 86); c.lineTo(-32, 86); c.bezierCurveTo(-20, 76, -12, 60, -12, 36); c.bezierCurveTo(-28, 68, -80, 70, -84, 28); c.bezierCurveTo(-88, -18, -24, -48, 0, -92); c.fill()
  })
  const edge = tex(1024, 64, (c, w, hh) => { c.fillStyle = color; c.fillRect(0, 0, w, hh); c.fillStyle = stripe; for (let i = 0; i < 6; i++) c.fillRect((i + 0.5) * (w / 6) - 33 + w / 12 - w / 12, 0, 66, hh) })
  const g = new THREE.Group()
  const b = h * 0.22
  const pts = [[r - b, -h / 2], [r - b * 0.3, -h / 2 + b * 0.3], [r, -h / 2 + b], [r, h / 2 - b], [r - b * 0.3, h / 2 - b * 0.3], [r - b, h / 2]].map(([x, y]) => new THREE.Vector2(x, y))
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 72), glossy({ map: edge, roughness: 0.45, clearcoat: 0.3 })))
  for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r - b, 72), glossy({ map: face, roughness: 0.45, clearcoat: 0.3 })); m.rotation.x = (-s * Math.PI) / 2; m.position.y = (s * h) / 2; g.add(m) }
  return shade(g)
}

const SUITS: Record<string, (c: CanvasRenderingContext2D) => void> = {
  spade: c => { c.beginPath(); c.moveTo(0, -92); c.bezierCurveTo(24, -48, 88, -18, 84, 28); c.bezierCurveTo(80, 70, 28, 68, 12, 36); c.bezierCurveTo(12, 60, 20, 76, 32, 86); c.lineTo(-32, 86); c.bezierCurveTo(-20, 76, -12, 60, -12, 36); c.bezierCurveTo(-28, 68, -80, 70, -84, 28); c.bezierCurveTo(-88, -18, -24, -48, 0, -92); c.fill() },
  heart: c => { c.beginPath(); c.moveTo(0, 88); c.bezierCurveTo(-20, 50, -90, 14, -86, -36); c.bezierCurveTo(-82, -82, -20, -88, 0, -38); c.bezierCurveTo(20, -88, 82, -82, 86, -36); c.bezierCurveTo(90, 14, 20, 50, 0, 88); c.fill() },
}
function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
  return s
}
export function card(w: number, rank: string, suit: "spade" | "heart", back = "#2456c9") {
  const h = w * 1.4, t = 0.035 * w
  const ink = suit === "heart" ? "#d8283b" : "#1c1a26"
  const front = tex(560, 784, (c, W, H) => {
    c.fillStyle = "#fffdf6"; c.fillRect(0, 0, W, H); c.fillStyle = ink
    c.save(); c.translate(W / 2, H / 2); c.scale(1.75, 1.75); SUITS[suit](c); c.restore()
    for (const k of [0, 1]) { c.save(); if (k) { c.translate(W, H); c.rotate(Math.PI) } c.font = "800 124px system-ui, sans-serif"; c.textAlign = "center"; c.fillText(rank, 82, 136); c.translate(82, 196); c.scale(0.44, 0.44); SUITS[suit](c); c.restore() }
  })
  const rear = tex(560, 784, (c, W, H) => {
    c.fillStyle = "#fffdf6"; c.fillRect(0, 0, W, H); c.fillStyle = back; c.fillRect(34, 34, W - 68, H - 68)
    c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 6; c.beginPath(); for (let i = -H; i < W + H; i += 42) { c.moveTo(i, 34); c.lineTo(i + H, H + 34); c.moveTo(i + H, 34); c.lineTo(i, H + 34) } c.save(); const clip = new Path2D(); clip.rect(52, 52, W - 104, H - 104); c.clip(clip); c.stroke(); c.restore()
  })
  const shape = roundedRect(w, h, w * 0.08)
  const face = new THREE.ShapeGeometry(shape, 8)
  const p = face.attributes.position, uv = face.attributes.uv
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5)
  const g = new THREE.Group()
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false }), matte({ color: "#f2ecdc" })); body.position.z = -t / 2
  const a = new THREE.Mesh(face, matte({ map: front, roughness: 0.4 })); a.position.z = t / 2 + 0.004
  const b = new THREE.Mesh(face, matte({ map: rear, roughness: 0.4 })); b.position.z = -t / 2 - 0.004; b.rotation.y = Math.PI
  g.add(body, a, b)
  g.rotation.x = -Math.PI / 2 // lie flat, face up
  const flat = new THREE.Group(); flat.add(g)
  return shade(flat)
}

export function nigiri(len: number, fish = "#ff7a45", line = "#ffd9c2") {
  const g = new THREE.Group()
  const w = len, d = len * 0.46, h = len * 0.27
  const rice = new THREE.Mesh(lump(w * 0.95, h, d * 1.02, 0.55), matte({ color: "#f4efe2", roughness: 0.6 }))
  // grains
  const grains = new THREE.InstancedMesh(new THREE.CapsuleGeometry(len * 0.0155, len * 0.035, 3, 8), matte({ color: "#ffffff", roughness: 0.4 }), 620)
  const pos = rice.geometry.attributes.position, nor = rice.geometry.attributes.normal
  const o = new THREE.Object3D(), n = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), tan = new THREE.Vector3()
  for (let i = 0; i < 620; i++) {
    const k = Math.floor(((i * 0.61803) % 1) * pos.count)
    n.fromBufferAttribute(nor, k); o.position.fromBufferAttribute(pos, k).addScaledVector(n, len * 0.002)
    tan.set(Math.sin(i * 7.1), Math.cos(i * 3.3), Math.sin(i * 1.7)).cross(n).normalize(); o.quaternion.setFromUnitVectors(up, tan); o.updateMatrix(); grains.setMatrixAt(i, o.matrix)
  }
  const top = h / 2 + len * 0.035
  const fg = lump(w * 1.1, len * 0.12, d * 0.86, 0.5, p => { p.y -= (p.x / (w * 0.55)) ** 2 * h * 0.36 + (p.z / (d * 0.43)) ** 2 * h * 0.34 })
  // stripes follow the length of the fish
  const fp = fg.attributes.position, fu = fg.attributes.uv
  for (let i = 0; i < fp.count; i++) fu.setXY(i, fp.getX(i) / (w * 1.08) + 0.5, fp.getZ(i) / (d * 0.86) + 0.5)
  const map = tex(1024, 512, (c, W, H) => {
    const grad = c.createLinearGradient(0, 0, 0, H); grad.addColorStop(0, fish); grad.addColorStop(0.5, line); grad.addColorStop(0.5, fish); grad.addColorStop(1, fish)
    c.fillStyle = fish; c.fillRect(0, 0, W, H); c.strokeStyle = line; c.lineCap = "round"
    for (let i = -2; i < 11; i++) { c.lineWidth = 9 + (i % 3) * 4; c.beginPath(); c.moveTo(i * 105 - 30, -10); c.quadraticCurveTo(i * 105 + 120, H * 0.45, i * 105 + 50, H + 10); c.stroke() }
  })
  const f = new THREE.Mesh(fg, glossy({ map, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.18 })); f.position.y = top
  g.add(rice, grains, f)
  return shade(g)
}

export function maki(r: number, fill = "#e8485c") {
  const g = new THREE.Group(), h = r * 1.15
  const top = tex(512, 512, (c, w) => {
    c.fillStyle = "#f6f1e4"; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2)
    for (let i = 0; i < 420; i++) { const a = i * 2.4, q = Math.sqrt(i / 420) * 236; c.save(); c.translate(Math.cos(a) * q, Math.sin(a) * q); c.rotate(i * 1.9); c.fillStyle = i % 3 ? "#ffffff" : "#e6dec9"; c.beginPath(); c.ellipse(0, 0, 15, 7, 0, 0, 7); c.fill(); c.restore() }
    c.fillStyle = fill; c.beginPath(); c.roundRect(-78, -84, 96, 116, 22); c.fill(); c.fillStyle = "#7fbf4d"; c.beginPath(); c.roundRect(4, -48, 76, 92, 26); c.fill(); c.fillStyle = "#cfe8a0"; c.beginPath(); c.roundRect(18, -34, 34, 62, 14); c.fill(); c.fillStyle = "#ffd25a"; c.beginPath(); c.roundRect(-66, 18, 84, 56, 18); c.fill()
  })
  const nori = matte({ color: "#1d2b22", roughness: 0.55 })
  const side = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 56, 1, true), nori)
  const rim = new THREE.TorusGeometry(r - r * 0.03, r * 0.05, 10, 56)
  g.add(side)
  for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 56), matte({ map: top, roughness: 0.55 })); m.rotation.x = (-s * Math.PI) / 2; m.position.y = (s * h) / 2; const t = new THREE.Mesh(rim, nori); t.rotation.x = Math.PI / 2; t.position.y = (s * h) / 2; g.add(m, t) }
  return shade(g)
}

export function clapper(w: number) {
  const h = w * 0.72, t = w * 0.085, g = new THREE.Group()
  const stripes = tex(1024, 128, (c, W, H) => { c.fillStyle = "#fdfaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#1b1a22"; for (let i = -1; i < 8; i++) { c.beginPath(); c.moveTo(i * 150, 0); c.lineTo(i * 150 + 75, 0); c.lineTo(i * 150 + 145, H); c.lineTo(i * 150 + 70, H); c.fill() } })
  const face = tex(1024, 640, (c, W, H) => {
    c.fillStyle = "#23222c"; c.fillRect(0, 0, W, H); c.strokeStyle = "#f7f2e4"; c.lineWidth = 7
    c.beginPath(); c.moveTo(40, 250); c.lineTo(W - 40, 250); c.moveTo(40, 425); c.lineTo(W - 40, 425); c.moveTo(365, 250); c.lineTo(365, 425); c.moveTo(690, 250); c.lineTo(690, 425); c.stroke()
    c.fillStyle = "#ffd400"; c.font = "900 160px system-ui, sans-serif"; c.textAlign = "center"; c.fillText("PickFlick", W / 2, 188)
    c.fillStyle = "#f7f2e4"; c.font = "700 40px system-ui, sans-serif"; c.textAlign = "left"; c.fillText("ROLL", 52, 300); c.fillText("SCENE", 385, 300); c.fillText("TAKE", 710, 300); c.font = "800 92px system-ui, sans-serif"; c.fillText("13", 195, 392); c.fillText("7", 570, 392); c.fillText("2", 870, 392)
    c.font = "700 40px system-ui, sans-serif"; c.fillText("SWIPE UNTIL EVERYONE AGREES", 52, 530)
  })
  const dark = matte({ color: "#23222c", roughness: 0.5 })
  const sm = matte({ map: stripes, roughness: 0.45 })
  const slab = (ww: number, hh: number, m: THREE.Material) => { const x = new THREE.Mesh(new RoundedBoxGeometry(ww, t, hh, 3, t * 0.2), [dark, dark, m, dark, dark, dark]); return x }
  const board = slab(w, h, matte({ map: face, roughness: 0.5 }))
  const bar = slab(w, w * 0.12, sm); bar.position.z = -h / 2 - w * 0.065
  const arm = new THREE.Group(); const am = slab(w, w * 0.12, sm); am.position.set(w / 2 - w * 0.03, 0, 0); arm.add(am); arm.position.set(-w / 2 + w * 0.03, 0, -h / 2 - w * 0.19); arm.rotation.y = 0.3
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.03, w * 0.03, t * 1.3, 24), new THREE.MeshStandardMaterial({ color: "#d9dce3", metalness: 0.9, roughness: 0.25 })); pin.position.set(-w / 2 + w * 0.05, 0, -h / 2 - w * 0.17)
  g.add(board, bar, arm, pin); g.children.forEach(c => (c.position.z += w * 0.1))
  const out = new THREE.Group(); out.add(g)
  return shade(out)
}

export function popcorn(s: number) {
  const g = new THREE.Group()
  const stripe = tex(1024, 256, (c, W, H) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); c.fillStyle = "#e02c3c"; for (let i = 0; i < 12; i++) c.fillRect((i * W) / 12, 0, W / 24, H) })
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.5, s * 0.37, s, 48, 1, false), [matte({ map: stripe, roughness: 0.5 }), matte({ color: "#fff3c9" }), matte({ color: "#fffaf0" })])
  g.add(cup)
  const kern = lump(s * 0.24, s * 0.2, s * 0.24, 0.9, p => { const k = 1 + 0.32 * Math.sin(p.x * (28 / s)) * Math.cos(p.z * (26 / s)) + 0.18 * Math.sin(p.y * (34 / s)); p.multiplyScalar(k) })
  for (let i = 0; i < 34; i++) { const a = i * 2.4, q = Math.sqrt(i / 34) * s * 0.42; const m = new THREE.Mesh(kern, matte({ color: i % 4 === 0 ? "#ffd872" : "#fff4cf", roughness: 0.7 })); m.position.set(Math.cos(a) * q, s * 0.52 + (1 - q / (s * 0.5)) * s * 0.2, Math.sin(a) * q); m.rotation.set(i, i * 2, i * 3); g.add(m) }
  return shade(g)
}
