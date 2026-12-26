"use client"

import { useEffect, useRef, useState } from "react"
import { games, pickflickUrl } from "@/lib/games"

// A stack of game boxes seen from the side. Every box is a link; the button
// flicks through them and pulls one out, for when nobody can decide.
export function GameStack() {
  const [picked, setPicked] = useState<number | null>(null)
  const [settled, setSettled] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  function pick() {
    clearTimeout(timer.current)
    const last = settled ? picked : null
    const choices = games.map((_, i) => i).filter(i => i !== last)
    const winner = choices[Math.floor(Math.random() * choices.length)]
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPicked(winner)
      setSettled(true)
      return
    }
    setSettled(false)
    let step = games.length * 2 + winner
    const total = step
    const tick = () => {
      setPicked((total - step) % games.length)
      if (step-- > 0) timer.current = setTimeout(tick, 60 + (total - step) * 14)
      else setSettled(true)
    }
    tick()
  }

  const winner = settled && picked !== null ? games[picked] : null

  return (
    <div className="stack-wrap">
      <ul className="stack" aria-label="Games">
        <li className="stack-row" style={{ "--i": 0 } as React.CSSProperties}>
          <a href={pickflickUrl} target="_blank" rel="noopener noreferrer" className="tape">
            <span className="tape-label">
              <span className="tape-title">PickFlick</span>
              <span className="tape-tag">Swipe till you agree</span>
            </span>
          </a>
        </li>
        {games.map((game, i) => (
          <li key={game.id} className="stack-row" style={{ "--i": i + 1 } as React.CSSProperties}>
            <a href={game.href} className={`box box-${game.id}`} data-picked={picked === i || undefined}>
              <span className="box-title">{game.title}</span>
              <span className="box-tag">{game.tag}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="stack-pick">
        <button type="button" onClick={pick} className="btn">
          {winner ? "Pick again" : "Can’t decide? Pick one"}
        </button>
        <p aria-live="polite">
          {winner && (
            <>
              <a href={winner.href} className="link font-semibold">{winner.title}</a> it is.
            </>
          )}
        </p>
      </div>
    </div>
  )
}
