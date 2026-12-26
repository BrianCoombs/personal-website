// The house, painted pixel by pixel on a small canvas and scaled up.
export const ROOM_W = 92
export const ROOM_H = 60
export type RoomId = "work" | "poker" | "blackjack" | "dice" | "sushi" | "pickflick"

export class Paint {
  constructor(public c: CanvasRenderingContext2D, public ox = 0, public oy = 0) {}
  at(x: number, y: number) { return new Paint(this.c, this.ox + x, this.oy + y) }
  r(x: number, y: number, w: number, h: number, color: string) {
    this.c.fillStyle = color
    this.c.fillRect(Math.round(this.ox + x), Math.round(this.oy + y), w, h)
  }
  // filled ellipse, row by row so edges stay on the pixel grid
  e(cx: number, cy: number, rx: number, ry: number, color: string) {
    for (let y = -ry; y <= ry; y++) {
      const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.3) * (ry + 0.3)))))
      this.r(cx - w, cy + y, w * 2 + 1, 1, color)
    }
  }
  // sprite from strings
  s(x: number, y: number, grid: readonly string[], palette: Record<string, string>, flip = false) {
    grid.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const color = palette[row[flip ? row.length - 1 - i : i]]
        if (color) this.r(x + i, y + j, 1, 1, color)
      }
    })
  }
  // cone of light, fading down
  cone(cx: number, y0: number, y1: number, w0: number, w1: number, rgb: string, a = 0.2) {
    for (let y = y0; y < y1; y++) {
      const k = (y - y0) / (y1 - y0)
      const w = Math.round(w0 + (w1 - w0) * k)
      this.r(cx - w, y, w * 2 + 1, 1, `rgba(${rgb},${(a * (1 - k * 0.75)).toFixed(3)})`)
    }
  }
  glow(cx: number, cy: number, r: number, rgb: string, a = 0.1) {
    for (const k of [1, 0.72, 0.45]) this.e(cx, cy, Math.round(r * k), Math.round(r * k), `rgba(${rgb},${a})`)
  }
}

// Pixel Brian, from the Sushi Ledger sprites
const HAIR_FACE = [
  "................", "...hHHHHHHHh....", "..hHHHHHHHHHHh..", "..HHHHHHHHHHHH..", "...HHhSSSSHHHH..", "...HSSSSSSSSHh..",
  "....SSESSESS....", "....SBSSSSBS....", "....xSSMMSSx....", ".....xxxxxx.....", "......SSSS......",
  "....TcTTTTcT....", "...TTTTttTTTT...", "..ATTTTttTTTTA..", "..ATTTTttTTTTA..", "..A.TTTttTTT.A..", "....TTTttTTT....", "....PPPPPPPP....",
]
const LEGS = [["....PPP..PPP....", "....KKK..KKK...."], ["...PPP...PPP....", "...KKK....KK...."], [".....PPPPPP.....", ".....KKKKK......"]]
const BRIAN = { H: "#7a5533", h: "#553922", S: "#f0c4a4", B: "#e8a990", x: "#cfa58a", T: "#2f6a42", t: "#1f4c2f", c: "#4b9163", E: "#2b2b2b", M: "#a8505a", P: "#343a5e", K: "#17151f", A: "#f0c4a4" }
export function brian(p: Paint, x: number, y: number, step: number, flip: boolean, blink = false) {
  const top = blink ? HAIR_FACE.map((row, i) => (i === 6 ? row.replace(/E/g, "B") : row)) : HAIR_FACE
  p.s(x, y, [...top, ...LEGS[step]], BRIAN, flip)
}

const NIGIRI = ["..OOOOOOOO..", ".OOWOOWOOWO.", ".OOOWOOWOOO.", "..RRRRRRRR..", ".RRRRRRRRRR.", "..rRRRRRRr.."]
const MAKI = ["...NNNN...", ".NNRRRRNN.", ".NRRFFRRN.", ".NRRFFRRN.", ".NNRRRRNN.", "...NNNN..."]
const nig = (O: string, W: string) => ({ O, W, R: "#fff8ea", r: "#d9cdb8" })

function shell(p: Paint, wall: string, dark: string, floor: string, floorDark: string) {
  p.r(0, 0, ROOM_W, ROOM_H, wall)
  p.r(0, 0, ROOM_W, 2, dark)
  p.r(0, ROOM_H - 7, ROOM_W, 1, dark)
  p.r(0, ROOM_H - 6, ROOM_W, 6, floor)
  p.r(0, ROOM_H - 6, ROOM_W, 1, "rgba(255,255,255,.18)")
  for (let x = 6; x < ROOM_W; x += 15) p.r(x, ROOM_H - 5, 1, 5, floorDark)
  for (let x = 0; x < ROOM_W; x += 15) p.r(x, ROOM_H - 3, 15, 1, floorDark)
}

const SUIT = {
  spade: ["...x...", "..xxx..", ".xxxxx.", "xxxxxxx", "xx.x.xx", "..xxx.."],
  heart: [".xx.xx.", "xxxxxxx", "xxxxxxx", ".xxxxx.", "..xxx..", "...x..."],
}

function work(p: Paint, t: number) {
  shell(p, "#2c5a78", "#1b3a52", "#b87d4b", "#8d5a31")
  // window with the night outside
  p.r(6, 8, 21, 21, "#f0dfc0"); p.r(8, 10, 17, 17, "#16183a"); p.r(16, 10, 1, 17, "#f0dfc0"); p.r(8, 18, 17, 1, "#f0dfc0")
  p.r(10, 13, 1, 1, "#fff"); p.r(20, 12, 1, 1, "#fff"); p.r(13, 21, 3, 6, "#34386b"); p.r(18, 22, 5, 5, "#34386b"); p.r(19, 23, 1, 1, "#ffd166"); p.r(21, 25, 1, 1, "#ffd166"); p.r(14, 23, 1, 1, "#ffd166")
  p.r(5, 29, 23, 2, "#c9b189")
  // whiteboard: a little flow chart
  p.r(33, 7, 31, 17, "#d8e2e6"); p.r(34, 8, 29, 15, "#fbfeff"); p.r(36, 10, 7, 4, "#e4572e"); p.r(46, 10, 7, 4, "#2a9d8f"); p.r(55, 17, 6, 4, "#3a86ff"); p.r(43, 12, 3, 1, "#445"); p.r(53, 12, 5, 1, "#445"); p.r(57, 12, 1, 5, "#445"); p.r(37, 17, 13, 1, "#aab8c0"); p.r(37, 19, 9, 1, "#aab8c0")
  // bookshelf
  p.r(70, 6, 19, 47, "#7a4a26"); p.r(71, 7, 17, 45, "#4c2b14")
  const cols = ["#e4572e", "#ffd166", "#2a9d8f", "#f7ead2", "#3a86ff", "#b5179e", "#9bc53d"]
  for (let s = 0; s < 4; s++) {
    let x = 72
    const y = 17 + s * 11
    for (let i = 0; x < 86; i++) {
      const h = 6 + ((i * 7 + s * 3) % 3), w = 1 + ((i + s) % 2)
      if ((i + s * 2) % 7 !== 5) { p.r(x, y - h, w + 1, h, cols[(i * 3 + s) % 7]); p.r(x, y - h + 1, w + 1, 1, "rgba(0,0,0,.25)") }
      x += w + 2
    }
    p.r(71, y, 17, 2, "#7a4a26")
  }
  // desk, two screens, lamp
  p.r(10, 40, 52, 3, "#d79a5e"); p.r(10, 43, 52, 1, "#99612f"); p.r(13, 44, 3, 10, "#99612f"); p.r(56, 44, 3, 10, "#99612f"); p.r(43, 44, 13, 8, "#b87d4b"); p.r(48, 47, 3, 1, "#5e3a1b")
  for (const [x, w] of [[17, 19], [38, 14]]) {
    p.r(x, 27, w, 11, "#14121d"); p.r(x + 1, 28, w - 2, 9, "#0e2a3f"); p.r(x + w / 2 - 1, 38, 3, 2, "#14121d")
    for (let i = 0; i < 4; i++) {
      const n = 3 + ((i * 5 + Math.floor(t / 420) + x) % (w - 7))
      p.r(x + 2 + (i % 2), 29 + i * 2, n, 1, ["#4be3b0", "#ffd166", "#7cc7ff", "#ff8fa3"][(i + x) % 4])
    }
    p.glow(x + w / 2, 33, 13, "124,199,255", 0.05)
  }
  p.r(55, 33, 1, 7, "#222"); p.r(52, 31, 6, 2, "#e4572e"); p.r(53, 33, 4, 1, "#fff2b8")
  p.r(20, 39, 11, 1, "#e9e9ee")
  // plant
  p.r(63, 46, 5, 7, "#e4572e"); p.r(62, 45, 7, 2, "#ff7d55"); p.r(65, 36, 1, 9, "#2f7d4a"); p.e(63, 38, 2, 2, "#3fa362"); p.e(67, 36, 2, 3, "#57c07a"); p.e(64, 42, 2, 1, "#3fa362")
}

function poker(p: Paint, t: number) {
  shell(p, "#7a2740", "#4f1528", "#8a5230", "#643819")
  for (let x = 4; x < ROOM_W; x += 8) p.r(x, 2, 2, 34, "#873049")
  p.r(0, 36, ROOM_W, 1, "#c98a4b"); p.r(0, 37, ROOM_W, 16, "#4c2417"); for (let x = 3; x < ROOM_W; x += 12) p.r(x, 40, 8, 11, "#5e3020")
  // framed spade and clock
  p.r(8, 9, 15, 17, "#e9b07a"); p.r(10, 11, 11, 13, "#fbf1dc"); p.s(12, 14, SUIT.spade, { x: "#221b2e" })
  p.e(78, 16, 7, 7, "#e9b07a"); p.e(78, 16, 5, 5, "#fbf1dc"); p.r(78, 12, 1, 5, "#221b2e"); p.r(78, 16, 4, 1, "#221b2e")
  // lamp
  p.cone(46, 17, 53, 8, 34, "255,214,120", 0.3)
  p.r(46, 2, 1, 8, "#241018"); p.r(41, 10, 11, 2, "#1f7a54"); p.r(38, 12, 17, 3, "#2a9b6b"); p.r(36, 15, 21, 2, "#1f7a54"); p.r(42, 17, 9, 1, "#fff2b8")
  // stools
  for (const x of [9, 74]) { p.r(x, 40, 10, 3, "#e4572e"); p.r(x, 43, 10, 1, "#a5341a"); p.r(x + 2, 44, 1, 10, "#2c1a16"); p.r(x + 7, 44, 1, 10, "#2c1a16"); p.r(x + 2, 49, 6, 1, "#2c1a16") }
  // table
  p.e(46, 40, 28, 5, "#5b2d16"); p.e(46, 38, 28, 5, "#c07a3f"); p.e(46, 38, 25, 4, "#1c8a5e"); p.e(46, 37, 22, 3, "#25a571")
  p.r(42, 45, 9, 8, "#5b2d16"); p.r(36, 52, 21, 2, "#5b2d16")
  // chips and cards
  const chip = (x: number, y: number, n: number, a: string, b: string) => { for (let i = 0; i < n; i++) { p.r(x, y - i * 2, 6, 2, a); p.r(x + 1, y - i * 2, 1, 1, b); p.r(x + 4, y - i * 2, 1, 1, b); p.r(x, y - i * 2 + 1, 6, 1, "rgba(0,0,0,.25)") } }
  chip(27, 37, 5, "#e63946", "#fff"); chip(34, 39, 3, "#3a56d4", "#fff"); chip(60, 37, 6, "#ffd166", "#8a5a00"); chip(54, 40, 2, "#e63946", "#fff")
  for (let i = 0; i < 3; i++) { p.r(41 + i * 5, 34, 4, 5, "#fffdf4"); p.r(42 + i * 5, 35, 2, 2, i === 1 ? "#221b2e" : "#d62839") }
  if (Math.floor(t / 900) % 3 === 0) p.r(48, 39, 5, 1, "#ffd166")
}

function blackjack(p: Paint, t: number) {
  shell(p, "#175546", "#0c352b", "#7c4a2b", "#573018")
  for (let y = 6; y < 52; y += 8) for (let x = (y % 16 ? 4 : 0); x < ROOM_W; x += 8) p.r(x, y, 1, 1, "#26705d")
  // neon 21
  const on = Math.floor(t / 130) % 61 !== 5
  const neon = on ? "#ff5fa8" : "#7a3458"
  if (on) p.glow(20, 17, 17, "255,95,168", 0.09)
  p.r(6, 7, 28, 20, "rgba(6,24,20,.65)")
  const two = ["xxxxxx", ".....x", ".....x", "xxxxxx", "x.....", "x.....", "xxxxxx"], one = ["..xx", "xxxx", "..xx", "..xx", "..xx", "..xx", "..xx"]
  two.forEach((r, j) => [...r].forEach((c, i) => c === "x" && p.r(10 + i * 2, 10 + j * 2, 2, 2, neon)))
  one.forEach((r, j) => [...r].forEach((c, i) => c === "x" && p.r(24 + i * 2, 10 + j * 2, 2, 2, neon)))
  // two big cards on the wall
  const card = (x: number, y: number, suit: readonly string[], ink: string, letter: readonly string[]) => {
    p.r(x + 1, y + 1, 17, 24, "rgba(0,0,0,.3)"); p.r(x, y, 17, 24, "#fffdf4"); p.r(x, y, 17, 1, "#fff"); p.r(x, y + 23, 17, 1, "#d8cfb8")
    p.s(x + 2, y + 2, letter, { x: ink }); p.s(x + 5, y + 10, suit, { x: ink }); p.s(x + 12, y + 17, letter, { x: ink })
  }
  card(42, 6, SUIT.spade, "#221b2e", [".x.", "x.x", "xxx", "x.x", "x.x"]); card(63, 6, SUIT.heart, "#d62839", ["x.x", "xx.", "x..", "xx.", "x.x"])
  // table: half circle, dealer's side flat
  p.e(46, 40, 35, 6, "#5b2d16"); p.r(11, 34, 71, 5, "#175546"); p.r(11, 36, 71, 3, "#c07a3f"); p.e(46, 39, 32, 4, "#2456a6"); p.r(14, 36, 65, 3, "#3269c2"); p.r(26, 41, 41, 1, "#ffd166")
  p.r(18, 46, 4, 8, "#5b2d16"); p.r(70, 46, 4, 8, "#5b2d16")
  p.r(68, 32, 8, 5, "#14121d"); p.r(66, 35, 4, 2, "#fffdf4")
  for (const [x, c] of [[30, "#d62839"], [36, "#221b2e"], [50, "#221b2e"], [56, "#d62839"]] as const) { p.r(x, 37, 5, 4, "#fffdf4"); p.r(x + 1, 38, 2, 2, c) }
  p.r(43, 39, 5, 2, "#e63946"); p.r(43, 38, 5, 1, "#ff8a8f")
  for (const x of [28, 56]) { p.r(x, 48, 9, 2, "#e9b07a"); p.r(x + 4, 50, 1, 4, "#2c1a16") }
}

function dice(p: Paint, t: number) {
  shell(p, "#4b3a94", "#2f2464", "#c98a4b", "#a06a33")
  for (let x = 0; x < ROOM_W; x += 12) for (let y = 4; y < 50; y += 12) { p.r(x + ((y / 12) % 2 ? 6 : 0) + 2, y + 3, 1, 3, "#5d4bad"); p.r(x + ((y / 12) % 2 ? 6 : 0) + 1, y + 4, 3, 1, "#5d4bad") }
  // shelf of game boxes
  p.r(6, 21, 34, 2, "#e9b07a"); p.r(6, 23, 34, 1, "#9c622f")
  const boxes: [number, number, string][] = [[8, 9, "#e4572e"], [18, 8, "#2a9d8f"], [27, 11, "#ffd166"]]
  boxes.forEach(([x, w, c], i) => { p.r(x, 21 - 4 - i, w, 4 + i, c); p.r(x, 21 - 2, w, 1, "rgba(0,0,0,.25)") }); p.r(9, 13, 8, 4, "#f7ead2"); p.r(11, 14, 4, 1, "#4b3a94")
  // trophy
  p.r(60, 8, 24, 16, "rgba(20,12,60,.4)"); p.r(60, 24, 24, 2, "#e9b07a")
  p.s(66, 10, ["gggggggggggg", "g.gGgggggg.g", "g.gGgggggg.g", ".ggGggggggg.", "...ggggggg..", "....ggggg...", "......g.....", "......g.....", "....ggggg...", "...kkkkkkk..", "...kkkkkkk..", "...kkkkkkk.."], { g: "#ffd166", G: "#fff2b8", k: "#3a2417" })
  // rug
  p.r(6, 54, 80, 5, "#b5179e"); p.r(9, 55, 74, 3, "#ff7ac6"); for (let x = 12; x < 82; x += 6) p.r(x, 56, 3, 1, "#ffd166")
  // big dice; the red one hops
  const hop = Math.max(0, Math.sin(t / 260)) * 5 * (Math.floor(t / 1640) % 3 === 0 ? 1 : 0)
  // d6
  p.r(9, 35, 18, 18, "#fff8ea"); p.r(27, 33, 4, 18, "#cfc3b0"); p.r(28, 32, 3, 1, "#cfc3b0"); p.r(11, 33, 18, 2, "#ffffff"); p.r(27, 52, 2, 1, "#cfc3b0")
  for (const [x, y] of [[12, 38], [21, 38], [16, 43], [12, 47], [21, 47]]) p.r(x, y, 3, 3, "#2b2452")
  // d20
  const y0 = 28 - Math.round(hop)
  const hexw = [3, 6, 9, 11, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 11, 9, 6, 3, 1]
  hexw.forEach((w, j) => p.r(49 - w, y0 + j, w * 2 + 1, 1, "#d62839"))
  for (let j = 0; j < 14; j++) { const w = Math.round(j * 0.66); p.r(49 - w, y0 + 4 + j, w * 2 + 1, 1, "#f0525c") }
  for (let j = 0; j < 7; j++) p.r(41 + j, y0 + 18 + j, 17 - j * 2, 1, "#a81c2c")
  p.r(37, y0 + 5, 3, 13, "#b92334"); p.r(59, y0 + 5, 3, 13, "#b92334")
  p.s(43, y0 + 10, ["xxx.xxx", "..x.x.x", "xxx.x.x", "x...x.x", "xxx.xxx"], { x: "#fff" })
  // d8 and a small d6
  for (let j = 0; j < 9; j++) p.r(77 - j, 35 + j, j * 2 + 1, 1, "#3ccf8e")
  for (let j = 0; j < 9; j++) p.r(69 + j, 44 + j, 17 - j * 2, 1, "#1f9d68")
  p.r(77, 35, 1, 9, "#7be8b6"); p.s(75, 38, ["xxxx", "x..x", "xxxx", "x..x", "xxxx"], { x: "#fff" })
}

function sushi(p: Paint, t: number) {
  shell(p, "#a7683a", "#6d3c1c", "#5a3017", "#3d1f0e")
  for (let x = 9; x < ROOM_W; x += 11) p.r(x, 2, 1, 51, "#935729")
  // noren
  p.r(4, 5, 84, 1, "#3d1f0e")
  const sway = Math.round(Math.sin(t / 900))
  for (let i = 0; i < 4; i++) { p.r(6 + i * 20, 6, 19, 11, "#c1121f"); p.r(6 + i * 20 + (sway > 0 ? 1 : 0), 17, 18, 1, "#8f0c17"); p.r(6 + i * 20, 6, 19, 1, "#e63946") }
  p.s(33, 8, ["..xxx..", ".x...x.", "x..x..x", "x.xxx.x", "x..x..x", ".x...x.", "..xxx.."], { x: "#fff2d6" }); p.s(53, 8, ["xxxxxxx", "...x...", ".xxxxx.", ".x.x.x.", ".xxxxx.", "...x...", "xxxxxxx"], { x: "#fff2d6" })
  // lanterns
  for (const x of [12, 79]) { p.glow(x, 26, 13, "255,140,80", 0.09); p.r(x, 18, 1, 3, "#2a1509"); p.e(x, 26, 5, 5, "#ff6b4a"); p.r(x - 5, 24, 11, 1, "#d9432a"); p.r(x - 5, 28, 11, 1, "#d9432a"); p.r(x - 2, 20, 5, 1, "#2a1509"); p.r(x - 2, 32, 5, 1, "#2a1509"); p.r(x, 23, 1, 6, "#ffe0b0") }
  // menu strips
  for (let i = 0; i < 6; i++) { p.r(26 + i * 7, 21, 5, 11, "#f7ead2"); p.r(28 + i * 7, 23, 1, 7, "#5a3017"); p.r(27 + i * 7, 24 + (i % 3), 3, 1, "#5a3017") }
  // counter
  p.r(2, 44, 88, 3, "#f0c08a"); p.r(2, 47, 88, 1, "#8a4f25"); p.r(4, 48, 84, 6, "#7a4320"); for (let x = 10; x < 86; x += 9) p.r(x, 48, 1, 6, "#5f3115")
  // plates of sushi
  const stack = (x: number, n: number, food: readonly string[], pal: Record<string, string>) => {
    for (let i = 0; i < n; i++) { p.r(x, 42 - i * 2, 14, 1, "#fdfdff"); p.r(x + 1, 43 - i * 2, 12, 1, "#8fa3cc") }
    p.s(x + (food === MAKI ? 2 : 1), 44 - n * 2 - 6, food, pal)
  }
  stack(8, 3, NIGIRI, nig("#ff8f5e", "#ffd2b8")); stack(26, 1, MAKI, { N: "#1c2b23", R: "#fff8ea", F: "#e0475a" }); stack(43, 2, NIGIRI, nig("#e0344a", "#ff9aa6")); stack(74, 2, NIGIRI, nig("#ffd34d", "#fff0b0"))
  // soy and tea
  p.r(62, 37, 5, 7, "#3a1a12"); p.r(63, 35, 3, 2, "#c1121f"); p.r(63, 39, 3, 3, "#f7ead2")
  const s = Math.floor(t / 400) % 2; p.r(36 + s, 27, 1, 0, "#fff")
}

function pickflick(p: Paint, t: number) {
  shell(p, "#1c2c78", "#111b4e", "#6b3f5f", "#4c2a45")
  // screen
  p.r(20, 5, 52, 30, "#0a0f2b"); p.r(22, 7, 48, 26, "#f4f1ea")
  const beat = Math.floor(t / 900) % 8
  if (beat < 3) {
    p.r(22, 7, 48, 26, "#d9d3c4"); p.r(22, 20, 48, 1, "#8f8a7c"); p.r(46, 7, 1, 26, "#8f8a7c"); p.e(46, 20, 11, 11, "#8f8a7c"); p.e(46, 20, 10, 10, "#efeadd")
    const nums = [["xxxx", "...x", ".xxx", "...x", "xxxx"], ["xxxx", "...x", "xxxx", "x...", "xxxx"], [".xx.", "..x.", "..x.", "..x.", ".xxx"]]
    nums[beat].forEach((r, j) => [...r].forEach((c, i) => c === "x" && p.r(42 + i * 2, 15 + j * 2, 2, 2, "#1a1a1a")))
  } else {
    // a rocket passing a ringed planet
    p.r(22, 7, 48, 26, "#1b1140"); for (const [x, y] of [[26, 11], [35, 27], [50, 10], [65, 13], [58, 29], [30, 20], [67, 25]]) p.r(x, y, 1, 1, "#fff")
    p.e(58, 18, 6, 6, "#ff9f5a"); p.r(53, 15, 9, 1, "#ffc08a"); p.r(53, 20, 11, 1, "#d9743a"); p.r(48, 18, 21, 1, "#ffe08a")
    const x = 25 + (beat - 3) * 5 + Math.floor((t % 900) / 180); p.s(x, 21 - (beat - 3), ["....rr....", "wwwwwwwr..", "wwbwwwwwr.", "wwwwwwwr..", "....rr...."], { w: "#f4f4ff", b: "#3a86ff", r: "#e63946" }); p.r(x - 3, 23 - (beat - 3), 3, 1, Math.floor(t / 120) % 2 ? "#ffd166" : "#ff7d3a")
  }
  p.cone(46, 33, 53, 24, 40, "200,215,255", 0.16)
  // shelf of tapes
  p.r(76, 5, 13, 48, "#4c2a45"); for (let s = 0; s < 4; s++) { p.r(77, 6 + s * 12, 11, 10, "#1d1027"); for (let i = 0; i < 4; i++) { p.r(78 + i * 3 - (i > 2 ? 1 : 0), 8 + s * 12, 2, 8, "#17151f"); p.r(78 + i * 3 - (i > 2 ? 1 : 0), 10 + s * 12, 2, 4, ["#ffd400", "#ff5fa2", "#f4f1ea", "#e4002b"][(i + s) % 4]) } }
  // floor lamp
  p.glow(9, 21, 13, "255,214,120", 0.08); p.r(5, 17, 9, 7, "#ffd400"); p.r(6, 16, 7, 1, "#ffe766"); p.r(9, 24, 1, 28, "#0d0b18"); p.r(6, 52, 7, 1, "#0d0b18")
  // couch from behind, with a cushion
  p.r(20, 40, 50, 13, "#d62839"); p.r(20, 40, 50, 2, "#f0525c"); p.r(16, 42, 6, 11, "#b01e30"); p.r(68, 42, 6, 11, "#b01e30"); p.r(16, 42, 6, 1, "#f0525c"); p.r(68, 42, 6, 1, "#f0525c"); p.r(45, 42, 1, 11, "#b01e30"); p.r(19, 53, 2, 1, "#17151f"); p.r(69, 53, 2, 1, "#17151f")
  p.r(25, 36, 11, 7, "#ffd400"); p.r(25, 36, 11, 1, "#ffe766"); p.r(27, 38, 7, 1, "#d9a900"); p.r(27, 40, 7, 1, "#d9a900")
  // popcorn
  p.r(57, 35, 8, 6, "#fff"); p.r(58, 35, 1, 6, "#e4002b"); p.r(61, 35, 1, 6, "#e4002b"); p.r(64, 35, 1, 6, "#e4002b"); p.s(57, 32, [".yy.yYy.", "yYyyyyYy", "yyyYyyyy"], { y: "#fff0b0", Y: "#ffd34d" })
}

export const paintRoom: Record<RoomId, (p: Paint, t: number) => void> = { work, poker, blackjack, dice, sushi, pickflick }

export interface Plan { w: number; h: number; houseX: number; houseY: number; cols: number; rows: RoomId[][]; shaft: number }
const WALL = 3, FLOOR = 4, SHAFT = 16
export function plan(phone: boolean, w: number): Plan {
  const rows: RoomId[][] = phone ? [["pickflick", "dice"], ["poker", "blackjack"], ["work", "sushi"]] : [["pickflick", "dice", "poker"], ["work", "sushi", "blackjack"]]
  const cols = rows[0].length
  const houseW = WALL * 2 + cols * ROOM_W + (phone ? 0 : WALL) + SHAFT
  const roof = phone ? 44 : 54
  return { w, h: roof + rows.length * (ROOM_H + FLOOR) + (phone ? 14 : 20), houseX: Math.floor((w - houseW) / 2), houseY: roof, cols, rows, shaft: SHAFT }
}
export function roomSpot(pl: Plan, row: number, col: number) {
  // the ladder shaft sits after the first column
  const x = pl.houseX + WALL + col * ROOM_W + (col > 0 ? pl.shaft : 0) + (col > 1 ? WALL : 0)
  return { x, y: pl.houseY + row * (ROOM_H + FLOOR) + FLOOR }
}

export function paintHouse(c: CanvasRenderingContext2D, pl: Plan, t: number) {
  const p = new Paint(c)
  const phone = pl.cols === 2
  const ground = pl.houseY + pl.rows.length * (ROOM_H + FLOOR) + FLOOR
  const right = pl.w - pl.houseX, width = pl.w - pl.houseX * 2
  c.clearRect(0, 0, pl.w, pl.h)
  // stars, moon, hills
  for (let i = 0; i < pl.w / 7; i++) {
    const x = (i * 71 + 13) % pl.w, y = (i * 37) % (phone ? 60 : 130)
    if (Math.floor(t / 700 + i * 1.7) % 9 !== 0) p.r(x, y, 1, 1, i % 4 ? "#8f8ac9" : "#fff")
  }
  if (!phone) { const mx = pl.w - 46; p.glow(mx, 34, 26, "255,240,200", 0.035); p.e(mx, 34, 13, 13, "#fff0c9"); p.e(mx - 4, 30, 2, 2, "#e8d3a0"); p.e(mx + 4, 37, 3, 2, "#e8d3a0"); p.e(mx + 5, 28, 1, 1, "#e8d3a0") }
  for (let x = 0; x < pl.w; x++) {
    const a = Math.round(34 + 12 * Math.sin(x / 38) + 6 * Math.sin(x / 17)), b = Math.round(18 + 8 * Math.sin(x / 27 + 2) + 4 * Math.sin(x / 11))
    p.r(x, ground - a, 1, a, "#2d2658"); p.r(x, ground - b, 1, b, "#263a55")
  }
  p.r(0, ground, pl.w, pl.h - ground, "#2f7d4a"); p.r(0, ground, pl.w, 1, "#57c07a")
  for (let x = 0; x < pl.w; x += 5) { p.r(x + (x % 3), ground + 3 + ((x * 7) % 8), 2, 1, "#256b3d"); if (x % 4 === 0) p.r(x, ground - 1, 1, 1, "#57c07a") }
  if (!phone && pl.houseX > 34) {
    // tree
    const tx = pl.houseX - 34
    p.r(tx - 2, ground - 34, 5, 34, "#5b3a20"); p.r(tx - 2, ground - 34, 1, 34, "#7a5230"); p.e(tx, ground - 50, 20, 17, "#1f5c3a"); p.e(tx - 5, ground - 55, 14, 12, "#2f7d4a"); p.e(tx - 8, ground - 60, 7, 5, "#3fa362"); p.e(tx + 8, ground - 47, 6, 4, "#2f7d4a")
    // basketball hoop on the other side
    const hx = right + 26
    p.r(hx, ground - 74, 3, 74, "#8b93b8"); p.r(hx, ground - 74, 1, 74, "#c5cbe6"); p.r(hx - 6, ground - 82, 3, 23, "#f4f4ff"); p.r(hx - 3, ground - 72, 4, 2, "#8b93b8"); p.r(hx - 17, ground - 64, 11, 2, "#ff6b35")
    for (let i = 0; i < 4; i++) p.r(hx - 16 + i * 3, ground - 62, 1, 7 - Math.abs(i - 1.5), "#e9e9f5"); p.r(hx - 14, ground - 59, 7, 1, "#e9e9f5")
    const by = Math.abs(Math.sin(t / 380)) * 20; p.e(hx - 12, ground - 4 - by, 3, 3, "#ff8a3a"); p.r(hx - 15, ground - 4 - by, 7, 1, "#7a3410"); p.r(hx - 12, ground - 7 - by, 1, 7, "#7a3410")
  }
  // roof
  const top = 14, rh = pl.houseY - top
  const slope = Math.round(width * 0.3)
  p.r(right - slope + 8, top - 2, 12, rh - 6, "#8d4a3a"); p.r(right - slope + 6, top - 4, 16, 4, "#b56350"); for (let y = 0; y < rh - 10; y += 4) p.r(right - slope + 8 + ((y / 4) % 2) * 4, top + y + 3, 5, 1, "#6d3629")
  for (let i = 0; i < 3; i++) { const k = (t / 1600 + i / 3) % 1; p.e(right - slope + 14 + Math.round(Math.sin(k * 5 + i) * 3) + k * 6, top - 5 - k * 24, 1 + Math.round(k * 3), 1 + Math.round(k * 2), `rgba(220,215,240,${(0.5 * (1 - k)).toFixed(2)})`) }
  for (let y = 0; y < rh; y++) {
    const inset = Math.round((1 - y / rh) * slope), x0 = pl.houseX - 7 + inset, w = width + 14 - inset * 2
    p.r(x0, top + y, w, 1, Math.floor(y / 5) % 2 ? "#e2654a" : "#d1523a")
    if (y % 5 === 4) p.r(x0, top + y, w, 1, "#9c3426")
    else for (let x = (Math.floor(y / 5) % 2) * 5; x < w; x += 10) p.r(x0 + x, top + y, 1, 1, "#9c3426")
  }
  p.r(pl.houseX - 7, pl.houseY, width + 14, 2, "#7d2519")
  // attic window
  const ax = pl.houseX + Math.floor(width / 2), ay = top + Math.floor(rh / 2) + 2
  p.e(ax, ay, 10, 10, "#7d2519"); p.e(ax, ay, 8, 8, "#ffd98a"); p.e(ax - 2, ay - 2, 4, 3, "#fff2c4"); p.r(ax, ay - 8, 1, 17, "#7d2519"); p.r(ax - 8, ay, 17, 1, "#7d2519")
  // walls and floors
  p.r(pl.houseX, pl.houseY + 2, width, ground - pl.houseY - 2, "#f0d9b0")
  p.r(pl.houseX, pl.houseY + 2, 1, ground - pl.houseY - 2, "#fff0d0"); p.r(right - 1, pl.houseY + 2, 1, ground - pl.houseY - 2, "#c7a672")
  pl.rows.forEach((row, j) => row.forEach((id, i) => { const { x, y } = roomSpot(pl, j, i)
    c.save(); c.beginPath(); c.rect(x, y, ROOM_W, ROOM_H); c.clip(); paintRoom[id](p.at(x, y), t); c.restore() }))
  // ladder shaft
  const sx = roomSpot(pl, 0, 0).x + ROOM_W
  p.r(sx, pl.houseY + FLOOR, pl.shaft, ground - pl.houseY - FLOOR * 2, "#33264f")
  p.r(sx, pl.houseY + FLOOR, 1, ground - pl.houseY - FLOOR * 2, "#f0d9b0"); p.r(sx + pl.shaft - 1, pl.houseY + FLOOR, 1, ground - pl.houseY - FLOOR * 2, "#f0d9b0")
  for (let y = pl.houseY + 8; y < ground - FLOOR; y += 5) p.r(sx + 4, y, 8, 1, "#c98a4b")
  p.r(sx + 3, pl.houseY + 6, 1, ground - pl.houseY - FLOOR - 6, "#e9b07a"); p.r(sx + 12, pl.houseY + 6, 1, ground - pl.houseY - FLOOR - 6, "#e9b07a")
  pl.rows.forEach((_, j) => { const y = roomSpot(pl, j, 0).y + ROOM_H - 24; p.r(sx, y, 1, 18, "#33264f"); p.r(sx + pl.shaft - 1, y, 1, 18, "#33264f") })
  // flowers in front
  for (let i = 0; i < 9; i++) { const x = pl.houseX + 4 + i * 6; if (phone && i > 6) break; p.r(x, ground - 1, 1, 3, "#57c07a"); p.r(x - 1, ground - 3, 3, 2, ["#ff7ac6", "#ffd166", "#fff"][i % 3]) }
}
