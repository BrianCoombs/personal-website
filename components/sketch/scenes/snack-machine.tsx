"use client"

import { useState } from "react"
import { doors, Intro } from "./shared"

const INK = "#2b1038"
const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const }
const T = { fontFamily: "var(--f-head)", textAnchor: "middle" as const }
const zig = (x0: number, x1: number, y: number, up: number) => { const n = 12, d = (x1 - x0) / n; return Array.from({ length: n * 2 + 1 }, (_, i) => `${x0 + (i * d) / 2},${y + (i % 2 ? up : 0)}`).join(" L") }

function Chips() {
  return (
    <g>
      <path d={`M${zig(18, 142, 8, -7)} L146,34 Q138,88 148,142 L${zig(142, 18, 168, 7)} L12,142 Q22,88 14,34 Z`} fill="#e4283c" {...S} />
      <path d="M18,30 H142 M18,148 H142" stroke={INK} strokeWidth="3" />
      <path d="M26,40 Q34,90 25,140 L44,140 Q50,90 42,40 Z" fill="#ff6b72" />
      <text x="82" y="62" fontSize="27" fill="#fff6df" {...T}>POKER</text>
      <g transform="translate(82 106)">
        <circle r="35" fill="#1d1430" {...S} strokeWidth="4" />
        {[0, 60, 120, 180, 240, 300].map(a => <rect key={a} x="-7" y="-34" width="14" height="12" fill="#fff6df" transform={`rotate(${a})`} />)}
        <circle r="21" fill="#ffd23f" stroke={INK} strokeWidth="3" />
        <path d="M0,-14 C4,-7 14,-3 13,4 C12,11 4,11 2,6 C2,9 4,12 6,13 H-6 C-4,12 -2,9 -2,6 C-4,11 -12,11 -13,4 C-14,-3 -4,-7 0,-14 Z" fill={INK} />
      </g>
    </g>
  )
}
function Bar() {
  return (
    <g>
      <path d="M44,62 V10 H116 V62 Z" fill="#7a3d1e" {...S} />
      <path d="M44,36 H116 M80,10 V62" stroke={INK} strokeWidth="4" />
      <path d="M50,16 H74 V20 H54 V31 H50 Z M86,16 H110 V20 H90 V31 H86 Z" fill="#b0683a" />
      <path d="M36,56 L46,46 L58,58 L70,45 L82,57 L94,45 L106,57 L118,46 L124,56 V74 H36 Z" fill="#dfe5f2" {...S} strokeWidth="4" />
      <path d="M36,70 H124 V166 H36 Z" fill="#1c7a57" {...S} />
      <path d="M42,76 H54 V160 H42 Z" fill="#36a87c" />
      <text x="84" y="116" fontSize="50" fill="#fff6df" {...T}>21</text>
      <rect x="36" y="128" width="88" height="24" fill="#ffd23f" stroke={INK} strokeWidth="4" />
      <text x="80" y="145" fontSize="12" fill={INK} {...T}>BLACKJACK</text>
    </g>
  )
}
function Die({ x, y, r, c, n }: { x: number; y: number; r: number; c: string; n: number }) {
  const p = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, 1], [-1, 1], [1, -1]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]]][n]
  return <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-14" y="-14" width="28" height="28" rx="6" fill={c} stroke={INK} strokeWidth="3.5" />{p.map(([a, b], i) => <circle key={i} cx={a * 7} cy={b * 7} r="2.9" fill={INK} />)}</g>
}
function DiceBox() {
  return (
    <g>
      <path d="M22,30 L40,10 H138 L122,30 Z" fill="#ffe680" {...S} />
      <path d="M122,30 L138,10 V148 L122,168 Z" fill="#d99a00" {...S} />
      <path d="M22,30 H122 V168 H22 Z" fill="#ffc72e" {...S} />
      <text x="72" y="58" fontSize="18.5" fill={INK} {...T}>LOW ROLL</text>
      <rect x="32" y="72" width="80" height="70" rx="12" fill="#5b2fd6" stroke={INK} strokeWidth="4" />
      <clipPath id="dw"><rect x="34" y="74" width="76" height="66" rx="10" /></clipPath>
      <g clipPath="url(#dw)">
        <Die x={48} y={128} r={-14} c="#fff6df" n={5} /><Die x={78} y={130} r={10} c="#ff6b72" n={2} /><Die x={104} y={122} r={32} c="#6fd6ff" n={3} /><Die x={62} y={100} r={24} c="#7be0a5" n={4} /><Die x={92} y={98} r={-8} c="#fff6df" n={1} />
        <path d="M34,74 L62,74 L34,112 Z" fill="#fff" opacity=".25" />
      </g>
    </g>
  )
}
function Nig({ x, y, c, l }: { x: number; y: number; c: string; l: string }) {
  return <g transform={`translate(${x} ${y})`}><rect x="-23" y="0" width="46" height="18" rx="9" fill="#fffdf4" stroke={INK} strokeWidth="3.5" /><path d="M-28,8 Q-26,-13 0,-13 Q26,-13 28,8 Q0,-1 -28,8 Z" fill={c} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" /><path d="M-14,-6 L-9,1 M-2,-9 L2,-1 M11,-7 L15,1" stroke={l} strokeWidth="3.5" strokeLinecap="round" /></g>
}
function Bento() {
  return (
    <g>
      <path d="M10,92 Q12,58 34,52 H126 Q148,58 150,92 Z" fill="#dff6ff" opacity=".9" {...S} />
      <Nig x={46} y={84} c="#ff8246" l="#ffd6bd" /><Nig x={108} y={84} c="#e4283c" l="#ff9ea6" />
      {[78].map(x => <g key={x} transform={`translate(${x} 78)`}><circle r="0" /></g>)}
      <path d="M22,82 Q26,64 40,60" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M4,92 H156 L146,166 H14 Z" fill="#2b1038" {...S} />
      <path d="M22,104 H138 L133,154 H27 Z" fill="#ef4a2f" stroke="#ffd23f" strokeWidth="3" />
      <text x="80" y="127" fontSize="24" fill="#fff6df" {...T}>SUSHI</text>
      <text x="80" y="142" fontSize="13" fill="#ffd23f" {...T}>LEDGER</text>
    </g>
  )
}
function Popcorn() {
  const k = [[42, 44], [62, 32], [84, 26], [104, 34], [120, 46], [52, 56], [74, 48], [96, 50], [112, 58], [34, 58], [128, 60], [84, 40]]
  return (
    <g>
      {k.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47})`}><path d="M-14,2 C-18,-8 -8,-15 -2,-11 C3,-18 15,-12 12,-4 C19,2 12,13 4,10 C-2,17 -14,12 -14,2 Z" fill={i % 3 ? "#fff2c2" : "#ffd96b"} stroke={INK} strokeWidth="3.5" /><path d="M-4,-2 Q0,3 5,0" stroke="#d99a2b" strokeWidth="2.5" fill="none" strokeLinecap="round" /></g>)}
      <path d="M22,62 H138 L124,168 H36 Z" fill="#fff6df" {...S} />
      {[0, 1, 2, 3].map(i => <path key={i} d={`M${22 + i * 33.2},62 h16.6 l${-(i * 33.2 + 8.3 - 58) * 0.12 * 2},106 h-12.6 Z`} fill="#2d7ff0" />)}
      <path d="M22,62 H138 L124,168 H36 Z" fill="none" {...S} />
      <rect x="22" y="92" width="116" height="40" rx="20" fill="#ffd23f" {...S} strokeWidth="4" />
      <text x="80" y="119" fontSize="21" fill={INK} {...T}>PickFlick</text>
    </g>
  )
}
function Can() {
  return (
    <g>
      <path d="M46,22 Q80,12 114,22 L122,38 V150 L114,166 Q80,176 46,166 L38,150 V38 Z" fill="#ff5fa2" {...S} />
      <path d="M46,22 Q80,32 114,22 Q80,12 46,22 Z" fill="#dfe5f2" {...S} strokeWidth="4" />
      <path d="M38,38 Q80,50 122,38 M38,150 Q80,162 122,150" fill="none" stroke={INK} strokeWidth="4" />
      <path d="M47,48 V146 Q52,150 60,151 V52 Q52,51 47,48 Z" fill="#ff9cc6" />
      <path d="M94,50 L70,86 H86 L74,116 L106,78 H89 Z" fill="#ffd23f" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <text x="82" y="140" fontSize="20" fill="#fff6df" {...T}>WORK</text>
    </g>
  )
}

const goods = [
  { id: "poker", art: Chips }, { id: "blackjack", art: Bar }, { id: "dice", art: DiceBox },
  { id: "sushi", art: Bento }, { id: "pickflick", art: Popcorn }, { id: "work", art: Can },
].map((g, i) => ({ ...g, code: "ABC"[Math.floor(i / 2)] + ((i % 2) + 1), x: 62 + (i % 2) * 196, y: 142 + Math.floor(i / 2) * 226, ...(doors.find(d => d.id === g.id) ?? { title: "Work", note: "What I do for a living", href: "#work" }) }))

export function SnackMachine() {
  const [on, setOn] = useState<string | null>(null)
  const [sold, setSold] = useState<string | null>(null)
  const now = goods.find(g => g.id === (sold ?? on))
  const buy = (e: React.MouseEvent, g: (typeof goods)[number]) => {
    if (e.metaKey || e.ctrlKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    e.preventDefault()
    if (sold) return
    setSold(g.id)
    setTimeout(() => { setSold(null); location.href = g.href }, 1250)
  }
  return (
    <div className="snack">
      <Intro />
      <svg className={sold ? "machine busy" : "machine"} viewBox="0 0 700 1010">
        <ellipse cx="352" cy="982" rx="330" ry="20" fill="#d9689a" />
        <path d="M70,940 h70 v36 h-70 Z M560,940 h70 v36 h-70 Z" fill={INK} />
        {/* cabinet */}
        <path d="M642,40 L676,66 V936 L642,956 Z" fill="#0a5a63" {...S} strokeWidth="7" />
        <rect x="24" y="24" width="622" height="930" rx="34" fill="#12939c" {...S} strokeWidth="7" />
        <path d="M42,60 Q42,42 60,42 H600" fill="none" stroke="#6fe0dc" strokeWidth="8" strokeLinecap="round" />
        {/* window */}
        <rect x="44" y="118" width="418" height="700" rx="20" fill={INK} />
        <rect x="54" y="128" width="398" height="680" rx="12" fill="#fff1b8" />
        <path d="M54,140 q0,-12 12,-12 h374 q12,0 12,12 v10 H54 Z" fill="#fffbe6" />
        {/* sign */}
        <g>
          <rect x="60" y="42" width="386" height="62" rx="16" fill="#ff5fa2" {...S} strokeWidth="6" />
          <text x="253" y="87" fontSize="42" fill="#fff6df" {...T}>BRIAN MADE THIS</text>
        </g>
        {goods.map(g => (
          <g key={g.id} transform={`translate(${g.x} ${g.y})`}>
            <path d="M-8,178 H190 V194 H-8 Z" fill="#b9c4d6" stroke={INK} strokeWidth="4" />
            <ellipse cx="92" cy="174" rx="64" ry="7" fill="#e0c56a" />
          </g>
        ))}
        <rect x="60" y="838" width="386" height="92" rx="16" fill={INK} />
        {goods.map(g => (
          <a key={g.id} href={g.href} aria-label={`${g.title}: ${g.note}`} className={`good${sold === g.id ? " sold" : ""}`} onClick={e => buy(e, g)} onPointerEnter={() => setOn(g.id)} onPointerLeave={() => setOn(null)} onFocus={() => setOn(g.id)} onBlur={() => setOn(null)} style={{ ["--drop" as string]: `${726 - g.y}px`, ["--slide" as string]: `${122 - g.x}px` }}>
            <rect x={g.x - 8} y={g.y - 14} width="198" height="222" fill="transparent" />
            <g transform={`translate(${g.x + 12} ${g.y})`}><g className="item"><g.art /></g></g>
          </a>
        ))}
        {goods.map(g => (
          <g key={g.id} transform={`translate(${g.x} ${g.y})`} pointerEvents="none">
            <g className={sold === g.id ? "coil turn" : "coil"}>{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${18 + i * 31},176 q4,-20 16,-20 q12,0 12,20`} fill="none" stroke="#66738c" strokeWidth="5" strokeLinecap="round" />)}</g>
            <rect x="-4" y="178" width="190" height="28" rx="6" fill="#fff6df" stroke={INK} strokeWidth="4" />
            <rect x="-4" y="178" width="40" height="28" rx="6" fill={on === g.id || sold === g.id ? "#ff5fa2" : "#ffd23f"} stroke={INK} strokeWidth="4" />
            <text x="16" y="199" fontSize="18" fill={INK} {...T}>{g.code}</text>
            <text x="111" y="199" fontSize="18" fill={INK} {...T}>{g.title}</text>
          </g>
        ))}
        {/* glass */}
        <path d="M330,128 H410 L190,808 H110 Z M428,128 H444 L224,808 H208 Z" fill="#fff" opacity=".2" pointerEvents="none" />
        <rect x="49" y="123" width="408" height="690" rx="16" fill="none" stroke={INK} strokeWidth="10" pointerEvents="none" />
        {/* side panel */}
        <rect x="480" y="118" width="146" height="700" rx="18" fill="#0d6f78" {...S} strokeWidth="6" />
        <rect x="494" y="136" width="118" height="146" rx="10" fill="#1d1430" {...S} />
        <foreignObject x="500" y="142" width="106" height="134"><p className="lcd">{sold ? "Here it comes!" : now ? now.note : "Hungry? Pick something."}</p></foreignObject>
        {["A", "1", "B", "2", "C", "?"].map((k, i) => { const hit = now?.code.includes(k); return <g key={k} transform={`translate(${500 + (i % 2) * 56} ${302 + Math.floor(i / 2) * 56 + (hit ? 3 : 0)})`}><rect width="48" height="46" rx="10" fill={hit ? "#ff5fa2" : "#fff6df"} {...S} /><text x="24" y="32" fontSize="25" fill={INK} {...T}>{k}</text></g> })}
        <g transform="translate(553 528)"><circle r="37" fill="#ffd23f" {...S} /><circle r="24" fill="#e0a800" stroke={INK} strokeWidth="4" /><rect x="-4" y="-16" width="8" height="32" rx="3" fill={INK} /></g>
        <text x="553" y="594" fontSize="17" fill="#fff6df" {...T}>FREE TODAY</text>
        <g transform="translate(553 700)">
          <rect x="-58" y="-84" width="116" height="180" rx="12" fill="#ff5fa2" {...S} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => <path key={i} d="M0,-14 L-9,-52 H9 Z" fill="#ffd23f" transform={`translate(0 -6) rotate(${i * 36})`} />)}
          <circle cy="-6" r="31" fill="#fff6df" {...S} strokeWidth="4" />
          <circle cx="-10" cy="-11" r="4.5" fill={INK} /><circle cx="10" cy="-11" r="4.5" fill={INK} /><path d="M-13,2 Q0,17 13,2" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          <text y="82" fontSize="20" fill="#fff6df" {...T}>YUM!</text>
        </g>
        {/* tray */}
        <path className="flap" d="M76,848 H430 V886 Q253,898 76,886 Z" fill="#2f4a63" stroke="#0b0614" strokeWidth="5" />
        <text className="flap" x="253" y="876" fontSize="20" fill="#c5d6e6" {...T}>PUSH</text>
        <g stroke={INK} strokeWidth="6" strokeLinecap="round"><path d="M500,852 H606 M500,872 H606 M500,892 H606 M500,912 H606" /></g>
      </svg>
    </div>
  )
}
