"use client"

import { useState } from "react"

const shapes: Record<number, { points: string; color: string; text?: string; y?: number }> = {
  20: { points: "50,3 92,27 92,75 50,98 8,75 8,27", color: "#d63a34" },
  12: { points: "50,3 79,12 97,37 97,66 79,89 50,98 21,89 3,66 3,37 21,12", color: "#7c4bd0" },
  10: { points: "50,2 97,42 97,60 50,98 3,60 3,42", color: "#ec7a24" },
  8: { points: "50,2 93,50 50,98 7,50", color: "#1f9d63" },
  4: { points: "50,6 97,92 3,92", color: "#c9971a", y: 72 },
  6: { points: "10,10 90,10 90,90 10,90", color: "#fbf6e6", text: "#1d2b22" },
}

// The game's real set: a d20, d12, d10, two d8s, a d4 and seven d6s
const dice = [20, 12, 10, 8, 8, 4, 6, 6, 6, 6, 6, 6, 6]
const firstRoll = [17, 12, 4, 8, 5, 3, 6, 2, 5, 6, 1, 4, 3]

export function DiceTray() {
  const [values, setValues] = useState(firstRoll)
  const [rolls, setRolls] = useState(0)
  const score = values.reduce((sum, value, i) => sum + dice[i] - value, 0)

  return (
    <div>
      <ul className="dice" aria-label="One roll of the 13 dice">
        {dice.map((sides, i) => {
          const shape = shapes[sides]
          const off = sides - values[i]
          return (
            <li key={i}>
              <svg
                key={rolls}
                viewBox="0 0 100 100"
                role="img"
                aria-label={`d${sides}: ${values[i]}`}
                className={rolls ? "die die-rolled" : "die"}
                style={{ "--turn": `${((i * 47) % 30) - 15}deg`, "--i": i } as React.CSSProperties}
              >
                <polygon points={shape.points} fill={shape.color} stroke={shape.color} strokeWidth="5" strokeLinejoin="round" />
                <text x="50" y={shape.y ?? 52} textAnchor="middle" dominantBaseline="central" fill={shape.text ?? "#fff"} fontSize={sides === 4 ? 34 : 42} fontWeight="700">
                  {values[i]}
                </text>
              </svg>
              <span className={off ? "die-off" : "die-off die-max"}>{off ? `+${off}` : "max"}</span>
            </li>
          )
        })}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          className="btn-dice"
          onClick={() => {
            setValues(dice.map(sides => 1 + Math.floor(Math.random() * sides)))
            setRolls(n => n + 1)
          }}
        >
          Roll all 13
        </button>
        <p role="status" className="text-[#dcebdc]">
          Keep every one of these and you score <strong className="text-white tabular-nums">{score}</strong>.
        </p>
      </div>
    </div>
  )
}
