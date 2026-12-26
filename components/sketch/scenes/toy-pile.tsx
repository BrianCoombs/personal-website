"use client"

import * as CANNON from "cannon-es"
import { useEffect, useRef } from "react"
import * as THREE from "three"
import { doors } from "./shared"
import { card, chip, clapper, d20, d6, makeRenderer, maki, nigiri, popcorn } from "./toys"

type Id = (typeof doors)[number]["id"]
interface Toy { id: Id; mesh: THREE.Object3D; body: CANNON.Body; main: boolean }
const box = (x: number, y: number, z: number) => new CANNON.Box(new CANNON.Vec3(x / 2, y / 2, z / 2))

export function ToyPile() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const labels = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    const host = wrap.current!
    const scene = new THREE.Scene()
    const renderer = makeRenderer(canvas.current!, scene)
    const camera = new THREE.PerspectiveCamera(26, 1, 1, 200)
    const sun = new THREE.DirectionalLight("#fff3df", 2.3)
    sun.position.set(-9, 20, -7)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.radius = 5
    Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 })
    sun.shadow.normalBias = 0.03
    scene.add(sun)
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ color: "#0b2a5c", opacity: 0.42 }))
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    scene.add(floor)

    const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -38, 0) })
    world.allowSleep = true
    world.defaultContactMaterial.friction = 0.35
    world.defaultContactMaterial.restitution = 0.32
    const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() })
    ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0)
    world.addBody(ground)
    const walls = [0, 1, 2, 3].map(i => { const b = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() }); b.quaternion.setFromEuler(0, (i * Math.PI) / 2, 0); world.addBody(b); return b })

    const phone = host.clientWidth < 700
    const toys: Toy[] = []
    const add = (id: Id, mesh: THREE.Object3D, shape: CANNON.Shape | CANNON.Shape[], at: [number, number], turn: number, main = false, mass = 1, tilt = 0.25) => {
      const body = new CANNON.Body({ mass, angularDamping: 0.35, linearDamping: 0.12, sleepSpeedLimit: 0.25, sleepTimeLimit: 0.4 })
      for (const s of [shape].flat()) body.addShape(s)
      body.position.set(at[0], 3 + toys.length * 0.9, at[1])
      body.quaternion.setFromEuler(tilt, turn, tilt * 0.6)
      world.addBody(body); scene.add(mesh); toys.push({ id, mesh, body, main })
    }
    const ico = () => {
      const g = new THREE.IcosahedronGeometry(1.45, 0).attributes.position
      const verts: CANNON.Vec3[] = [], faces: number[][] = []
      for (let i = 0; i < g.count; i++) {
        let k = verts.findIndex(v => Math.hypot(v.x - g.getX(i), v.y - g.getY(i), v.z - g.getZ(i)) < 1e-3)
        if (k < 0) k = verts.push(new CANNON.Vec3(g.getX(i), g.getY(i), g.getZ(i))) - 1
        if (i % 3 === 0) faces.push([])
        faces[faces.length - 1].push(k)
      }
      return new CANNON.ConvexPolyhedron({ vertices: verts, faces })
    }
    // spots, as fractions of the play area
    const P = phone
      ? { die: [-0.52, -0.62], cards: [0.45, -0.55], chip: [0.42, 0.1], fish: [-0.42, 0.06], film: [0.05, 0.68] }
      : { die: [-0.3, -0.25], cards: [0.36, -0.45], chip: [0.08, 0.3], fish: [-0.72, -0.2], film: [0.7, 0.42] }
    let half = [10, 6]
    const at = (p: number[]): [number, number] => [p[0] * half[0], p[1] * half[1]]

    let area = { x0: -10, x1: 10, z0: -6, z1: 6 }
    const mid = new THREE.Vector3()
    const fit = () => {
      const w = host.clientWidth, h = host.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      const across = phone ? 11.5 : 23
      const dist = across / 2 / Math.tan((camera.fov * Math.PI) / 360) / camera.aspect
      camera.position.set(0, dist * 0.88, dist * 0.47)
      camera.lookAt(0, 0, 0)
      camera.updateProjectionMatrix(); camera.updateMatrixWorld()
      const hit = (x: number, y: number) => { const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(x, y), camera); return r.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3())! }
      const top = 1 - (2 * Number(host.dataset.top ?? 0)) / h
      const a = hit(-1, -1), b = hit(1, -1), c = hit(0, Math.min(1, top))
      area = { x0: a.x, x1: b.x, z0: c.z, z1: a.z }
      half = [(area.x1 - area.x0) / 2, (area.z1 - area.z0) / 2]; mid.set(0, 0, (area.z0 + area.z1) / 2)
      walls[0].position.set(0, 0, area.z0); walls[1].position.set(area.x0, 0, 0); walls[2].position.set(0, 0, area.z1 - 0.2); walls[3].position.set(area.x1, 0, 0)
    }
    const intro = host.querySelector<HTMLElement>(".sc-intro")
    host.dataset.top = String((intro?.offsetHeight ?? 0) + (phone ? 40 : 62))
    fit()
    const S = phone ? 0.84 : 1
    const put = (p: number[]) => { const [x, z] = at(p); return [x, z + mid.z] as [number, number] }
    add("sushi", nigiri(3.7 * S), box(3.6 * S, 1.45 * S, 1.75 * S), put(P.fish), 0.5, true, 2)
    add("pickflick", clapper(3.9 * S), box(3.9 * S, 0.36 * S, 3.7 * S), put(P.film), -0.28, true, 2)
    const pair = new THREE.Group()
    const ace = card(2.2 * S, "A", "spade"), king = card(2.2 * S, "K", "heart")
    ace.position.set(-0.62 * S, 0, 0.1); ace.rotation.y = 0.2; king.position.set(0.66 * S, 0.1, 0.05); king.rotation.y = -0.22; pair.add(ace, king)
    add("blackjack", pair, box(3.9 * S, 0.2, 3.3 * S), put(P.cards), -0.12, true, 1)
    add("poker", chip(1.35 * S, 0.42 * S, "#d8283b"), new CANNON.Cylinder(1.35 * S, 1.35 * S, 0.42 * S, 24), put(P.chip), 0, true, 1)
    const big = d20(1.45, "#7a3ff2", "#ffffff"); add("dice", big, ico(), put(P.die), 0.6, true, 2)
    const near = (p: number[], x: number, z: number) => { const q = put(p); return [q[0] + x * S, q[1] + z * S] as [number, number] }
    add("poker", chip(1.35 * S, 0.42 * S, "#1f7a4d"), new CANNON.Cylinder(1.35 * S, 1.35 * S, 0.42 * S, 24), near(P.chip, 1.7, 0.5), 1, false, 1)
    add("poker", chip(1.35 * S, 0.42 * S, "#1c1a26"), new CANNON.Cylinder(1.35 * S, 1.35 * S, 0.42 * S, 24), near(P.chip, 0.5, -0.9), 2, false, 1)
    add("dice", d6(1.55 * S, "#ffc72e", "#1c1a26"), box(1.55 * S, 1.55 * S, 1.55 * S), near(P.die, phone ? -0.9 : 2.4, phone ? 2.75 : 0.6), 0.5, false)
    add("dice", d6(1.55 * S, "#fffaf0", "#d8283b"), box(1.55 * S, 1.55 * S, 1.55 * S), near(P.die, phone ? 1.2 : -0.6, phone ? -1.5 : 3.6), 1.1, false)
    add("sushi", maki(0.92 * S), new CANNON.Cylinder(0.92 * S, 0.92 * S, 1.05 * S, 20), near(P.fish, -0.8, phone ? 3.9 : 3.6), 0, false)
    if (!phone) {
      add("sushi", maki(0.92 * S, "#ff8a4a"), new CANNON.Cylinder(0.92 * S, 0.92 * S, 1.05 * S, 20), near(P.fish, 1.6, 3.6), 0, false)
      add("pickflick", popcorn(2.5), new CANNON.Cylinder(1.15, 0.95, 2.9, 20), near(P.film, 0.9, -5.6), 0, false, 2, 0.02)
    }

    // settle before the first paint so nothing flashes past
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    for (let i = 0; i < (still ? 500 : 30); i++) world.step(1 / 90)

    const ray = new THREE.Raycaster()
    const ndc = (e: PointerEvent) => { const r = host.getBoundingClientRect(); return new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2) }
    const pick = (e: PointerEvent) => { ray.setFromCamera(ndc(e), camera); const h = ray.intersectObjects(toys.map(t => t.mesh), true)[0]; if (!h) return null; return { toy: toys.find(t => { let o: THREE.Object3D | null = h.object; while (o && o !== t.mesh) o = o.parent; return !!o })!, point: h.point } }
    const lift = new THREE.Plane(new THREE.Vector3(0, 1, 0), -2.4)
    let held: { toy: Toy; to: THREE.Vector3; moved: number; x: number; y: number } | null = null
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a")) return
      const p = pick(e); if (!p) return
      e.preventDefault(); host.setPointerCapture(e.pointerId)
      held = { toy: p.toy, to: ray.ray.intersectPlane(lift, new THREE.Vector3())!, moved: 0, x: e.clientX, y: e.clientY }
      toys.forEach(t => t.body.wakeUp())
    }
    const move = (e: PointerEvent) => {
      if (!held) { if (!(e.target as HTMLElement).closest("a")) host.style.cursor = pick(e) ? "grab" : ""; return }
      held.moved = Math.max(held.moved, Math.hypot(e.clientX - held.x, e.clientY - held.y))
      ray.setFromCamera(ndc(e), camera); ray.ray.intersectPlane(lift, held.to)
    }
    const up = () => { if (held && held.moved < 6) location.href = doors.find(d => d.id === held!.toy.id)!.href; held = null }
    const stopScroll = (e: TouchEvent) => { if (held) e.preventDefault() }
    host.addEventListener("pointerdown", down); host.addEventListener("pointermove", move); host.addEventListener("pointerup", up); host.addEventListener("pointercancel", up); host.addEventListener("touchmove", stopScroll, { passive: false })
    window.addEventListener("resize", fit)

    let raf = 0, last = performance.now()
    const v = new THREE.Vector3()
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.12, (now - last) / 1000); last = now
      if (held && held.moved >= 6) { const b = held.toy.body; b.velocity.set((held.to.x - b.position.x) * 13, (2.4 - b.position.y) * 13, (held.to.z - b.position.z) * 13); b.angularVelocity.scale(0.94, b.angularVelocity) }
      world.step(1 / 90, dt, 11)
      for (const t of toys) {
        const b = t.body
        if (b.position.y < -1 || b.position.y > 30) { b.position.set(0, 4, mid.z); b.velocity.setZero() }
        t.mesh.position.set(b.position.x, b.position.y, b.position.z); t.mesh.quaternion.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w)
        const el = t.main && labels.current[t.id]
        if (el) { v.set(b.position.x, 0, b.position.z + (t.id === "pickflick" || t.id === "blackjack" ? 2.25 : 1.75) * S).project(camera); el.style.transform = `translate(${((v.x + 1) / 2) * host.clientWidth}px, ${((1 - v.y) / 2) * host.clientHeight}px) translate(-50%, 0)`; el.style.opacity = "1" }
      }
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); renderer.dispose(); window.removeEventListener("resize", fit); host.removeEventListener("pointerdown", down); host.removeEventListener("pointermove", move); host.removeEventListener("pointerup", up); host.removeEventListener("pointercancel", up); host.removeEventListener("touchmove", stopScroll) }
  }, [])

  return (
    <div ref={wrap} className="pile">
      <header className="sc-intro">
        <h1>Brian Coombs</h1>
        <p>
          AI engineer at <a href="https://malleable.ai">Malleable AI</a>, helping companies and non-profits automate
          monotony and create wow moments. <a href="#work">See my work</a>
        </p>
      </header>
      <canvas ref={canvas} aria-hidden="true" />
      {doors.map(d => <a key={d.id} className="tag" ref={el => { labels.current[d.id] = el }} href={d.href}>{d.title}</a>)}
    </div>
  )
}
