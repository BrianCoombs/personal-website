"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import { doors, Intro } from "./shared"
import { card, chip, clapper, d20, d6, makeRenderer, maki, matte, glossy, nigiri, shade, tex } from "./toys"

export function SushiBelt() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const tags = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    const host = wrap.current!
    const phone = innerWidth < 760
    const scene = new THREE.Scene()
    const renderer = makeRenderer(canvas.current!, scene, 0.4)
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -60, 120)
    camera.position.set(9, 14.5, 15); camera.lookAt(0, 0, 0)
    const sun = new THREE.DirectionalLight("#ffe9cf", 2.4); sun.position.set(-8, 16, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03; sun.shadow.radius = 4
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 }); scene.add(sun)
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ color: "#4a0d08", opacity: 0.4 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -2.2; ground.receiveShadow = true; scene.add(ground)

    // racetrack: straights along x (desktop) or z (phone)
    const L = phone ? 1.5 : 4.4, R = 2.75, W = 2.15
    const track = new THREE.Group(); if (phone) track.rotation.y = Math.PI / 2; scene.add(track)
    const oval = (r: number) => { const s = new THREE.Shape(); s.moveTo(-L, -r); s.lineTo(L, -r); s.absarc(L, 0, r, -Math.PI / 2, Math.PI / 2, false); s.lineTo(-L, r); s.absarc(-L, 0, r, Math.PI / 2, (3 * Math.PI) / 2, false); return s }
    const ring = (outer: number, inner: number, h: number, y: number, m: THREE.Material, bevel = 0.05) => { const s = oval(outer); if (inner > 0) s.holes.push(new THREE.Path(oval(inner).getPoints(48))); const g = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: h, curveSegments: 48, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3 }), m); g.rotation.x = -Math.PI / 2; g.position.y = y; track.add(shade(g)); return g }
    const wood = (a: string, b: string) => tex(512, 512, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h); c.strokeStyle = b; for (let i = 0; i < 46; i++) { c.globalAlpha = 0.25 + (i % 5) * 0.1; c.lineWidth = 1 + (i % 4); c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, i * 11.5 + Math.sin(x / 70 + i) * 4); c.stroke() } c.globalAlpha = 1 })
    const mapped = (t: THREE.Texture, k: number) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(k, k); return t }
    const oak = matte({ map: mapped(wood("#e8b173", "#c98b4b"), 0.14), roughness: 0.55 }), dark = matte({ map: mapped(wood("#6b3a22", "#4a2413"), 0.2), roughness: 0.6 })
    ring(R + W / 2 + 0.55, 0, 1.9, -2.2, dark)
    ring(R + W / 2 + 0.75, R + W / 2 + 0.02, 0.36, -0.28, oak)
    ring(R - W / 2 - 0.02, 0, 0.36, -0.28, oak)
    ring(R + W / 2 + 0.02, R - W / 2 - 0.02, 0.08, -0.26, matte({ color: "#2b2b33", roughness: 0.6 }), 0)
    // slats, so the belt reads as moving
    const N = Math.round((4 * L + 2 * Math.PI * R) / 0.62), len = 4 * L + 2 * Math.PI * R
    const at = (s: number, o: THREE.Object3D, y: number) => {
      s = ((s % len) + len) % len; const arc = Math.PI * R
      if (s < 2 * L) { o.position.set(-L + s, y, R); o.rotation.y = 0 }
      else if (s < 2 * L + arc) { const a = (s - 2 * L) / R; o.position.set(L + Math.sin(a) * R, y, Math.cos(a) * R); o.rotation.y = a }
      else if (s < 4 * L + arc) { o.position.set(L - (s - 2 * L - arc), y, -R); o.rotation.y = Math.PI }
      else { const a = (s - 4 * L - arc) / R; o.position.set(-L - Math.sin(a) * R, y, -Math.cos(a) * R); o.rotation.y = Math.PI + a }
    }
    const slats = new THREE.InstancedMesh(new RoundedBoxGeometry(0.52, 0.07, W - 0.12, 2, 0.03), glossy({ color: "#4a4b57", roughness: 0.5, clearcoat: 0.2 }), N); slats.receiveShadow = true; track.add(slats)

    // plates
    const pts = [[0, 0], [0.46, 0], [0.5, 0.07], [0.86, 0.16], [0.95, 0.22], [0.93, 0.26], [0.8, 0.21], [0.45, 0.13], [0, 0.12]].map(([x, y]) => new THREE.Vector2(x, y))
    const plateGeo = new THREE.LatheGeometry(pts, 56)
    const plate = (color: string) => { const g = new THREE.Group(); g.add(new THREE.Mesh(plateGeo, glossy({ color: "#fdfaf2", side: THREE.DoubleSide }))); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.035, 10, 56), glossy({ color })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.245; g.add(rim); return shade(g) }
    const riders: { g: THREE.Group; s: number; id?: string; hid?: boolean }[] = []
    const ride = (s: number, color: string, id: string | undefined, fill: (g: THREE.Group) => void) => { const g = new THREE.Group(); const k = new THREE.Group(); g.add(k); k.add(plate(color)); fill(k); if (phone) k.rotation.y = 0; k.scale.setScalar(phone ? 1.06 : 1.08); track.add(g); riders.push({ g, s: s * len, id }) }
    const put = (g: THREE.Group, o: THREE.Object3D, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); g.add(o) }
    ride(0.0, "#d8283b", "sushi", g => { put(g, nigiri(1.12), -0.03, 0.3, -0.27, 0.25); put(g, nigiri(1.12, "#d9304a", "#f58a97"), 0.05, 0.3, 0.33, 0.25) })
    ride(0.2, "#7a3ff2", "dice", g => { put(g, d20(0.46, "#7a3ff2", "#fff"), -0.24, 0.52, -0.1, 0.5, 0.36, 0.2); put(g, d6(0.46, "#ffc72e", "#1c1a26"), 0.42, 0.37, 0.15, 0.5); put(g, d6(0.38, "#fffaf0", "#d8283b"), -0.02, 0.33, 0.5, 1.1) })
    ride(0.4, "#1c1a26", "blackjack", g => { put(g, card(0.82, "A", "spade"), -0.24, 0.56, 0.02, 0.2, 0.75); put(g, card(0.82, "K", "heart"), 0.32, 0.62, 0.0, -0.22, 0.75) })
    ride(0.6, "#1f7a4d", "poker", g => { for (let i = 0; i < 5; i++) put(g, chip(0.36, 0.115, i % 2 ? "#d8283b" : "#a81c2c"), -0.3 + (i % 2) * 0.02, 0.2 + i * 0.117, -0.12, i); for (let i = 0; i < 3; i++) put(g, chip(0.36, 0.115, "#1f7a4d"), 0.42, 0.2 + i * 0.117, 0.05, i * 2); put(g, chip(0.36, 0.115, "#1c1a26"), 0.0, 0.22, 0.52, 1) })
    ride(0.8, "#ffd400", "pickflick", g => put(g, clapper(1.36), 0, 0.68, -0.05, 0, 0.95))
    ride(0.1, "#2a9d8f", undefined, g => { put(g, maki(0.3), -0.36, 0.33, 0.05); put(g, maki(0.3, "#ff8a4a"), 0.32, 0.33, -0.22); put(g, maki(0.3), 0.2, 0.33, 0.42) })
    ride(0.3, "#ff8a4a", undefined, g => { put(g, nigiri(1.12, "#ffcf3f", "#ffe48f"), 0, 0.3, -0.25, 0.3); put(g, nigiri(1.12, "#ffcf3f", "#ffe48f"), 0.05, 0.3, 0.34, 0.3) })
    ride(0.5, "#d8283b", undefined, g => { put(g, maki(0.36, "#ff8a4a"), -0.34, 0.36, 0); put(g, maki(0.36), 0.4, 0.36, 0.08) })
    ride(0.7, "#2456c9", undefined, g => { put(g, nigiri(1.12), 0, 0.3, -0.26, 0.2); put(g, nigiri(1.12), 0.05, 0.3, 0.33, 0.2) })
    ride(0.9, "#7a3ff2", undefined, g => { put(g, nigiri(1.12, "#f4a6b0", "#fff0f0"), 0, 0.3, 0, 0.4) })

    // stall in the middle
    const stall = new THREE.Group(); if (phone) stall.scale.setScalar(0.64); else stall.scale.set(0.84, 0.8, 0.8); scene.add(stall)
    const red = matte({ color: "#c4171f", roughness: 0.7, side: THREE.DoubleSide })
    const post = (x: number, z: number) => { const m = new THREE.Mesh(new RoundedBoxGeometry(0.22, 4.1, 0.22, 3, 0.04), dark); m.position.set(x, 2, z); stall.add(m) }
    const hw = phone ? 1.5 : 3.1, hd = 0.95
    for (const x of [-hw, hw]) for (const z of [-hd, hd]) post(x, z)
    const roofShape = new THREE.Shape(); roofShape.moveTo(-1.55, 0); roofShape.quadraticCurveTo(-0.9, 0.35, 0, 1.25); roofShape.quadraticCurveTo(0.9, 0.35, 2, 0); roofShape.lineTo(1.86, -0.16); roofShape.quadraticCurveTo(0.85, 0.14, 0, 0.98); roofShape.quadraticCurveTo(-0.85, 0.14, -1.45, -0.16); roofShape.closePath()
    const roofLen = hw * 2 + 1.3
    const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofShape, { depth: roofLen, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, curveSegments: 20 }), matte({ color: "#22423f", roughness: 0.5 })); roof.rotation.y = Math.PI / 2; roof.position.set(-roofLen / 2, 4, 0); stall.add(roof)
    for (let i = 0; i <= Math.round(roofLen / 0.36); i++) for (const s of [1, -1]) { const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 1.27, 0), new THREE.Vector3(0, 0.38, s * 0.9), new THREE.Vector3(0, 0.02, s * 1.55)); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 12, 0.07, 8), matte({ color: "#2f5a55", roughness: 0.45 })); m.position.set(-roofLen / 2 + i * 0.36, 4, 0); stall.add(m) }
    const ridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, roofLen, 6, 16), matte({ color: "#e8b173" })); ridge.rotation.z = Math.PI / 2; ridge.position.y = 5.3; stall.add(ridge)
    // cloth over the front
    const word = "SUSHI", n = phone ? 3 : 5, cw = (hw * 2 - 0.3) / n
    for (let i = 0; i < n; i++) {
      const t = tex(256, 256, (c, w) => { c.fillStyle = "#d9252c"; c.fillRect(0, 0, w, w); c.fillStyle = "#fff4dc"; if (phone) { c.beginPath(); c.arc(128, 128, 74, 0, 7); c.fill(); c.fillStyle = ["#ff7a45", "#1d2b22", "#ffcf3f"][i]; c.beginPath(); c.arc(128, 128, 44, 0, 7); c.fill() } else { c.font = "900 176px system-ui, sans-serif"; c.textAlign = "center"; c.fillText(word[i], 128, 190) } })
      const g = new THREE.PlaneGeometry(cw - 0.07, 1.25, 10, 10), p = g.attributes.position
      for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getX(k) * 5 + i) * 0.07 * (0.6 - p.getY(k)) + (0.6 - p.getY(k)) * 0.12)
      g.computeVertexNormals()
      const m = new THREE.Mesh(g, matte({ map: t, side: THREE.DoubleSide, roughness: 0.8 })); m.position.set(-hw + 0.15 + cw * (i + 0.5), 2.72, hd + 0.3); stall.add(m)
    }
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, hw * 2 + 0.5, 12), oak); rail.rotation.z = Math.PI / 2; rail.position.set(0, 3.38, hd + 0.3); stall.add(rail)
    const back = new THREE.Mesh(new RoundedBoxGeometry(hw * 2, 3.7, 0.12, 2, 0.03), oak); back.scale.y = 0.3; back.position.set(0, 0.6, -hd); stall.add(back)
    const bar = new THREE.Mesh(new RoundedBoxGeometry(hw * 2 - 0.3, 1, 1.2, 3, 0.08), red); bar.position.set(0, 0.55, 0.15); stall.add(bar)
    const top = new THREE.Mesh(new RoundedBoxGeometry(hw * 2, 0.14, 1.5, 3, 0.05), oak); top.position.set(0, 1.1, 0.15); stall.add(top)
    // things on the counter
    const pot = new THREE.Group(); pot.add(new THREE.Mesh(new THREE.SphereGeometry(0.34, 32, 20).scale(1, 0.8, 1), glossy({ color: "#22423f" }))); const lid = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), glossy({ color: "#e8b173" })); lid.position.y = 0.32; const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.34, 12), glossy({ color: "#22423f" })); sp.position.set(0.36, 0.08, 0); sp.rotation.z = -0.9; const hd2 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 8, 24, Math.PI), glossy({ color: "#e8b173" })); hd2.position.y = 0.2; pot.add(lid, sp, hd2); pot.position.set(-hw * 0.55, 1.43, 0.4); stall.add(pot)
    for (const [x, c] of [[-hw * 0.2, "#fdfaf2"], [hw * 0.02, "#2a9d8f"]] as const) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.24, 24), glossy({ color: c })); m.position.set(x, 1.29, 0.5); stall.add(m) }
    const stack = new THREE.Group(); ["#d8283b", "#ffd400", "#2456c9", "#2a9d8f", "#d8283b", "#ff8a4a"].forEach((c, i) => { const p = plate(c); p.scale.setScalar(0.42); p.position.y = i * 0.085; stack.add(p) }); stack.position.set(hw * 0.55, 1.18, 0.35); stall.add(stack)
    // lanterns
    const paper = tex(256, 256, (c, w) => { c.fillStyle = "#ffdf9e"; c.fillRect(0, 0, w, w); c.fillStyle = "rgba(190,90,20,.35)"; for (let y = 0; y < w; y += 26) c.fillRect(0, y, w, 4) })
    for (const x of phone ? [-hw - 0.45, hw + 0.45] : [-hw - 0.45, hw + 0.45]) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.46, 32, 24).scale(1, 1.2, 1), new THREE.MeshStandardMaterial({ map: paper, emissive: "#ff9a3c", emissiveMap: paper, emissiveIntensity: 0.75 })); g.add(b); for (const y of [0.52, -0.52]) { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 20), dark); k.position.y = y; g.add(k) } const w = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.6), dark); w.position.y = 0.85; g.add(w); g.position.set(x, 2.75, 1.25); stall.add(g) }
    shade(stall)

    const fit = () => {
      const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false)
      const span = phone ? 11.9 : Math.max(24, (15.2 * w) / h), half = span / 2, v = (half * h) / w
      camera.left = -half; camera.right = half; camera.top = v; camera.bottom = -v
      const off = phone ? [0, 0.4] : [-span * 0.135, 0.9]
      camera.setViewOffset(w, h, (off[0] / span) * w, (-off[1] / span) * w, w, h); camera.updateProjectionMatrix()
    }
    fit(); window.addEventListener("resize", fit)
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const o = new THREE.Object3D(), v = new THREE.Vector3(), ray = new THREE.Raycaster()
    let speed = 1, goal = 1, run = 0, raf = 0, last = performance.now()
    const start = len * (phone ? 0.02 : 0.06)
    const lay = () => {
      for (let i = 0; i < N; i++) { at((i / N) * len + run, o, -0.12); o.updateMatrix(); slats.setMatrixAt(i, o.matrix) } slats.instanceMatrix.needsUpdate = true
      for (const r of riders) {
        at(start + r.s + run, r.g, -0.06)
        // plates turn with the belt; what's on them always faces you
        r.g.rotation.y = phone ? -Math.PI / 2 + 0.55 : 0.55
        const el = r.id && tags.current[r.id]
        if (el) { r.g.getWorldPosition(v); v.y += 0.02; v.x += 0.62; v.z += 0.92; v.project(camera); el.style.transform = `translate(${((v.x + 1) / 2) * host.clientWidth}px, ${((1 - v.y) / 2) * host.clientHeight}px) translate(-50%, 0)`; el.style.opacity = r.hid ? "0" : "1"; el.style.pointerEvents = r.hid ? "none" : "" }
      }
      renderer.render(scene, camera)
    }
    // drop a label while its plate is behind the stall
    const dir = new THREE.Vector3(); camera.getWorldDirection(dir)
    let count = 0
    const look = () => { for (const r of riders) if (r.id) { r.g.getWorldPosition(v); v.y += 0.45; ray.set(v.clone().addScaledVector(dir, -40), dir); const h = ray.intersectObject(stall, true)[0]; r.hid = !!h && h.distance < 39 } }
    const tick = (now: number) => { raf = requestAnimationFrame(tick); const dt = Math.min(0.1, (now - last) / 1000); last = now; speed += (goal - speed) * Math.min(1, dt * 7); run += dt * 0.85 * speed; lay(); if (count++ % 12 === 0) look() }
    const pick = (e: MouseEvent) => { const r = host.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera); const h = ray.intersectObjects(riders.map(r => r.g), true)[0]; if (!h) return; return riders.find(q => { let x: THREE.Object3D | null = h.object; while (x && x !== q.g) x = x.parent; return !!x })?.id }
    const over = (e: PointerEvent) => { const t = (e.target as HTMLElement).closest(".tag"); const id = pick(e); goal = t || id ? 0 : 1; host.style.cursor = id ? "pointer" : "" }
    const click = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("a")) return; const id = pick(e); if (id) location.href = doors.find(d => d.id === id)!.href }
    const focus = (e: FocusEvent) => { goal = e.type === "focusin" ? 0 : 1 }
    host.addEventListener("pointermove", over); host.addEventListener("click", click); host.addEventListener("focusin", focus); host.addEventListener("focusout", focus)
    if (still) { lay(); look(); lay() } else raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); renderer.dispose(); window.removeEventListener("resize", fit); host.removeEventListener("pointermove", over); host.removeEventListener("click", click); host.removeEventListener("focusin", focus); host.removeEventListener("focusout", focus) }
  }, [])

  return (
    <div className="belt">
      <Intro />
      <div ref={wrap} className="belt-stage">
        <canvas ref={canvas} aria-hidden="true" />
        {doors.map(d => <a key={d.id} className="tag" ref={el => { tags.current[d.id] = el }} href={d.href}>{d.title}</a>)}
      </div>
    </div>
  )
}
