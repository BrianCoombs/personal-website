const ranks = ["A", "K", "Q", "J", "T", "9", "8", "7", "6", "5", "4", "3", "2"]

// A sample range: every pair, suited aces, connected suited cards, big offsuit
function inRange(row: number, col: number) {
  if (row === col) return true
  if (row < col) return row === 0 || (row <= 3 && col <= 6) || (col - row === 1 && row <= 9)
  return (col === 0 && row <= 4) || (col <= 2 && row <= 3)
}

export function RangeGrid() {
  let combos = 0
  const cells = ranks.flatMap((_, row) =>
    ranks.map((_, col) => {
      const on = inRange(row, col)
      if (on) combos += row === col ? 6 : row < col ? 4 : 12
      const [high, low] = row <= col ? [row, col] : [col, row]
      const label = ranks[high] + ranks[low] + (row < col ? "s" : row > col ? "o" : "")
      return <span key={label} className={row === col ? "pair" : undefined} data-on={on || undefined}>{label}</span>
    })
  )
  return (
    <figure>
      <div className="range" aria-hidden="true">{cells}</div>
      <figcaption className="mt-3 text-sm text-[#aebbd6]">
        A range: the {Math.round((combos / 1326) * 100)}% of hands you&apos;d play
      </figcaption>
    </figure>
  )
}

function Card({ rank, suit, tag, red }: { rank: string; suit: string; tag: string; red?: boolean }) {
  return (
    <span className="pcard" data-red={red || undefined}>
      <span className="pcard-rank">{rank}</span>
      <span className="pcard-suit">{suit}</span>
      <span className="pcard-tag">{tag}</span>
    </span>
  )
}

export function CountedCards() {
  return (
    <figure>
      <div className="pcards" aria-hidden="true">
        <Card rank="5" suit="♦" tag="+1" red />
        <Card rank="8" suit="♣" tag="0" />
        <Card rank="A" suit="♠" tag="−1" />
        <Card rank="K" suit="♥" tag="−1" red />
      </div>
      <figcaption className="mt-4 text-sm text-[#cfe0cf]">Running count: −1</figcaption>
    </figure>
  )
}

const nigiri = [
  "..tttttttt....",
  ".ttlttlttltt..",
  "tttlttlttlttt.",
  ".rrrrrrrrrrrtt",
  "..rrrsrrrsrrr.",
]

function Plates({ x, count, top, line }: { x: number; count: number; top: string; line: string }) {
  const colors: Record<string, string> = { t: top, l: line, r: "#fdf6e8", s: "#dccfb8" }
  const base = 64
  const y = base - count * 3 - 6
  return (
    <g>
      {nigiri.flatMap((row, r) =>
        [...row].map((c, i) => c === "." ? null : <rect key={`${r}-${i}`} x={x + i} y={y + r} width="1.02" height="1.02" fill={colors[c]} />)
      )}
      {Array.from({ length: count }, (_, i) => (
        <g key={i}>
          <rect x={x - 1} y={base - (i + 1) * 3 + 0} width="16" height="1" fill="#f7f4ff" />
          <rect x={x + 1} y={base - (i + 1) * 3 + 1} width="12" height="1" fill="#a9b6d8" />
        </g>
      ))}
    </g>
  )
}

export function SushiCounter() {
  const stacks: [number, string, string][] = [
    [17, "#ff8f4d", "#ffd0a6"], [11, "#e0384a", "#ff8c93"], [6, "#f6d97a", "#fff0b8"],
    [13, "#ff8f4d", "#ffd0a6"], [4, "#f8c9c4", "#fff"], [8, "#e0384a", "#ff8c93"],
  ]
  return (
    <svg viewBox="0 0 128 72" className="block h-auto w-full" shapeRendering="crispEdges" aria-hidden="true">
      {stacks.map(([count, top, line], i) => <Plates key={i} x={6 + i * 20.5} count={count} top={top} line={line} />)}
      <rect x="0" y="64" width="128" height="3" fill="#e0a35a" />
      <rect x="0" y="67" width="128" height="5" fill="#8a5428" />
    </svg>
  )
}
