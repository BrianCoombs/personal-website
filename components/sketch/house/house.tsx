"use client"

import { useEffect, useRef, useState } from "react"
import { doors } from "../scenes/shared"
import { brian, Paint, paintHouse, plan, ROOM_H, ROOM_W, roomSpot, type Plan, type RoomId } from "./art"

const links: { id: RoomId; title: string; href: string }[] = [{ id: "work", title: "Work", href: "#work" }, ...doors]

export function House() {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const goal = useRef<RoomId>("work")
  const [view, setView] = useState<{ plan: Plan; scale: number } | null>(null)

  useEffect(() => {
    const fit = () => {
      const w = box.current!.clientWidth
      const phone = w < 760
      const scale = phone ? w / 212 : Math.max(2, Math.min(4, Math.floor(w / 330)))
      setView({ plan: plan(phone, phone ? 212 : Math.ceil(w / scale)), scale })
    }
    fit()
    window.addEventListener("resize", fit)
    return () => window.removeEventListener("resize", fit)
  }, [])

  useEffect(() => {
    if (!view) return
    const c = canvas.current!.getContext("2d")!
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const pl = view.plan
    const find = (id: RoomId) => { for (let r = 0; r < pl.rows.length; r++) { const i = pl.rows[r].indexOf(id); if (i >= 0) return { row: r, ...roomSpot(pl, r, i) } } throw new Error(id) }
    const shaftX = roomSpot(pl, 0, 0).x + ROOM_W
    const floorY = (row: number) => roomSpot(pl, row, 0).y + ROOM_H - 23
    const home = find(goal.current)
    const me = { x: home.x + 30, row: home.row, y: floorY(home.row), flip: false, walking: false }
    let last = 0, raf = 0
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (now - last < 48) return
      const dt = Math.min(80, now - last); last = now
      const to = find(goal.current)
      const speed = dt * 0.055
      const spot = to.x + 36
      const move = (x: number) => { const d = x - me.x; me.walking = Math.abs(d) > 1; if (me.walking) { me.x += Math.sign(d) * Math.min(speed, Math.abs(d)); me.flip = d < 0 } return !me.walking }
      if (me.row !== to.row) {
        if (move(shaftX)) { const y = floorY(to.row), d = y - me.y; me.walking = true; if (Math.abs(d) <= speed) { me.y = y; me.row = to.row } else me.y += Math.sign(d) * speed }
      } else move(spot)
      paintHouse(c, pl, now)
      brian(new Paint(c), Math.round(me.x), Math.round(me.y), me.walking ? 1 + (Math.floor(now / 130) % 2) : 0, me.flip, !me.walking && Math.floor(now / 180) % 19 === 0)
    }
    if (still) { paintHouse(c, pl, 3600); brian(new Paint(c), Math.round(me.x), me.y, 0, false) }
    else raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [view])

  return (
    <div ref={box} className="house" style={view ? { height: view.plan.h * view.scale } : undefined}>
      <canvas ref={canvas} width={view?.plan.w} height={view?.plan.h} aria-hidden="true" style={view ? { width: view.plan.w * view.scale, height: view.plan.h * view.scale } : undefined} />
      {view && view.plan.rows.flatMap((row, j) => row.map((id, i) => {
        const { x, y } = roomSpot(view.plan, j, i)
        const link = links.find(l => l.id === id)!
        const go = () => { goal.current = id }
        return (
          <a key={id} href={link.href} onPointerEnter={go} onFocus={go} style={{ left: x * view.scale, top: y * view.scale, width: ROOM_W * view.scale, height: ROOM_H * view.scale }}>
            <span>{link.title}</span>
          </a>
        )
      }))}
    </div>
  )
}
