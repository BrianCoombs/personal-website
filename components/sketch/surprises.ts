// Three small animations that play over the page and never block it. They are
// built on demand, use only transforms, and remove themselves when done.
export type Surprise = "dice" | "card" | "plate"

const running = new Map<Surprise, HTMLElement>()
const random = (min: number, max: number) => min + Math.random() * (max - min)
const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)]

function stage(name: Surprise, row: HTMLElement) {
  if (running.has(name)) return null
  const layer = document.createElement("div")
  layer.className = "sk-stage"
  layer.setAttribute("aria-hidden", "true")
  ;(row.closest(".sketch") ?? document.body).append(layer)
  running.set(name, layer)
  const title = row.querySelector(".sk-title")!.getBoundingClientRect()
  return { layer, title, width: document.documentElement.clientWidth }
}

function finish(name: Surprise, layer: HTMLElement, animations: Animation[]) {
  Promise.allSettled(animations.map(a => a.finished)).then(() => {
    layer.remove()
    if (running.get(name) === layer) running.delete(name)
  })
}

export function clearSurprises() {
  running.forEach(layer => layer.remove())
  running.clear()
}

const add = (parent: Element, className: string, html = "") => {
  const el = document.createElement("div")
  el.className = className
  el.innerHTML = html
  parent.append(el)
  return el
}

// Where the pips sit on a 3x3 grid
const pips: Record<number, number[]> = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] }
const cube = [1, 6, 3, 4, 5, 2].map((n, i) =>
  `<i class="sk-face sk-face-${i}">${pips[n].map(p => `<b style="grid-area:${Math.ceil(p / 3)}/${((p - 1) % 3) + 1}"></b>`).join("")}</i>`
).join("")
// Cube rotation that brings each number to the front
const facing: Record<number, [number, number]> = { 1: [0, 0], 6: [0, 180], 3: [0, -90], 4: [0, 90], 5: [-90, 0], 2: [90, 0] }

function dice(row: HTMLElement) {
  const set = stage("dice", row)
  if (!set) return
  const { layer, title, width } = set
  const count = width < 640 ? 4 : 6
  const size = Math.min(76, Math.max(46, title.height * 0.85))
  const floor = title.bottom - size * 1.02
  const animations: Animation[] = []
  // Settled before a phone opens the page (HOLD in project-list.tsx)
  const time = { duration: width < 640 ? 1500 : 2300, fill: "both" as const }

  for (let i = 0; i < count; i++) {
    const roller = add(layer, "sk-die")
    roller.style.cssText = `--size:${size}px;left:0;top:${floor}px`
    const hop = add(roller, "sk-3d")
    const body = add(hop, "sk-cube", cube)
    const rest = width * (0.95 - (i + 1) * (width < 640 ? 0.21 : 0.115)) + random(-8, 8)
    const start = -size * 2 - i * 34
    const delay = i * (width < 640 ? 25 : 45)
    animations.push(roller.animate([
      { transform: `translateX(${start}px)`, offset: 0, easing: "cubic-bezier(.2,.65,.35,1)" },
      { transform: `translateX(${rest}px)`, offset: 0.42 },
      { transform: `translateX(${rest}px)`, offset: 0.72, easing: "cubic-bezier(.6,0,.9,.6)" },
      { transform: `translateX(${width + size * 2}px)`, offset: 1 },
    ], { ...time, delay }))
    const h = random(90, 170)
    const up = "cubic-bezier(.2,.6,.4,1)", down = "cubic-bezier(.6,0,.8,.4)"
    animations.push(hop.animate([
      { transform: `translateY(${-h}px)`, offset: 0, easing: down },
      { transform: "translateY(0)", offset: 0.13, easing: up },
      { transform: `translateY(${-h * 0.45}px)`, offset: 0.21, easing: down },
      { transform: "translateY(0)", offset: 0.29, easing: up },
      { transform: `translateY(${-h * 0.12}px)`, offset: 0.34, easing: down },
      { transform: "translateY(0)", offset: 0.39 },
      { transform: "translateY(0)", offset: 1 },
    ], { ...time, delay }))
    const [x, y] = facing[1 + Math.floor(Math.random() * 6)]
    const turn = (dx: number, dy: number, z: number) => `rotateX(-16deg) rotateY(18deg) rotateZ(${z}deg) rotateX(${x + dx}deg) rotateY(${y + dy}deg)`
    animations.push(body.animate([
      { transform: turn(-360, -360, -random(300, 520)), offset: 0, easing: "cubic-bezier(.2,.65,.35,1)" },
      { transform: turn(0, 0, 0), offset: 0.42 },
      { transform: turn(0, 0, 0), offset: 0.72, easing: "cubic-bezier(.6,0,.9,.6)" },
      { transform: turn(0, 0, 400), offset: 1 },
    ], { ...time, delay }))
  }
  finish("dice", layer, animations)
}

function card(row: HTMLElement) {
  const set = stage("card", row)
  if (!set) return
  const { layer, title, width } = set
  const w = width < 640 ? 118 : 150
  const h = w * 1.4
  const rank = pick(["A", "A", "K", "Q", "J", "10", "7"])
  const suit = pick(["♠", "♥", "♦", "♣"])
  const holder = add(layer, "sk-card")
  const left = Math.min(title.right + (width < 640 ? 18 : 60), width - w - 20)
  const top = Math.max(12, title.top + title.height / 2 - h / 2)
  holder.style.cssText = `width:${w}px;height:${h}px;left:${left}px;top:${top}px`
  const body = add(holder, "sk-cube",
    `<i class="sk-back"></i><i class="sk-front"><b>${rank}<br>${suit}</b><em>${suit}</em><b>${rank}<br>${suit}</b></i>`)
  const time = { duration: 1900, fill: "both" as const }
  const away = window.innerHeight - top + 40
  finish("card", layer, [
    holder.animate([
      { transform: `translate(${width - left + 40}px, ${-h * 0.5}px) rotate(38deg)`, offset: 0, easing: "cubic-bezier(.15,.75,.3,1)" },
      { transform: "translate(0, 0) rotate(-5deg)", offset: 0.22 },
      { transform: "translate(0, -14px) rotate(2deg)", offset: 0.32 },
      { transform: "translate(0, 0) rotate(6deg)", offset: 0.44 },
      { transform: "translate(0, 0) rotate(6deg)", offset: 0.78, easing: "cubic-bezier(.6,0,.9,.5)" },
      { transform: `translate(30px, ${away}px) rotate(28deg)`, offset: 1 },
    ], time),
    body.animate([
      { transform: "rotateY(0)", offset: 0 },
      { transform: "rotateY(0)", offset: 0.2, easing: "cubic-bezier(.45,0,.3,1)" },
      { transform: "rotateY(180deg)", offset: 0.44 },
      { transform: "rotateY(180deg)", offset: 1 },
    ], time),
  ])
}

const toppings = [
  ["#ff8b5e", "#ffd3bd"], // salmon
  ["#e0475a", "#f59aa3"], // tuna
  ["#ffd65c", "#fff0b5"], // egg
]

function nigiri(x: number, [fish, line]: string[]) {
  return `<g transform="translate(${x} 0)">
    <path d="M6 48q-4-20 12-21h38q15 1 11 21z" fill="#fff" stroke="var(--ink)" stroke-width="3"/>
    <path d="M1 34Q8 8 38 9q30 0 35 24-3 7-11 3-26-9-50 1-9 4-11-3z" fill="${fish}" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M20 17l-6 13M35 13l-5 14M50 14l-3 13M62 19l-1 11" stroke="${line}" stroke-width="4" stroke-linecap="round"/>
  </g>`
}

function plate(row: HTMLElement) {
  const set = stage("plate", row)
  if (!set) return
  const { layer, title, width } = set
  const w = width < 640 ? 190 : 260
  const top = title.bottom - w * 0.43
  const topping = pick(toppings)
  const holder = add(layer, "sk-plate", `<svg viewBox="0 0 200 86" width="${w}">
    ${nigiri(24, topping)}${nigiri(102, topping)}
    <path d="M4 49h192q-10 21-46 23H50Q14 70 4 49z" fill="var(--page)" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M62 72h76l-6 10H68z" fill="var(--ink)"/></svg>`)
  holder.style.cssText = `left:0;top:${top}px`
  finish("plate", layer, [
    holder.animate([
      { transform: `translateX(${width + 20}px)` },
      { transform: `translateX(${-w - 20}px)` },
    ], { duration: width < 640 ? 1200 : 2600, easing: "cubic-bezier(.3,.5,.7,.5)", fill: "both" }),
  ])
}

export const surprises: Record<Surprise, (row: HTMLElement) => void> = { dice, card, plate }
