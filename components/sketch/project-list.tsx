"use client"

import { useEffect, useRef } from "react"
import { clearSurprises, surprises, type Surprise } from "./surprises"

const projects: { title: string; note: string; href: string; surprise?: Surprise }[] = [
  { title: "Poker Night", note: "No-limit hold’em with friends", href: "/poker" },
  { title: "Blackjack", note: "A single-deck table that keeps the count", href: "/blackjack", surprise: "card" },
  { title: "Low Roll", note: "13 dice, lowest total wins", href: "/dice", surprise: "dice" },
  { title: "Sushi Ledger", note: "Our all-you-can-eat nights, ranked", href: "/sushi", surprise: "plate" },
  { title: "PickFlick", note: "Swipe on movies until everyone agrees", href: "https://pickflick.vercel.app/" },
  { title: "Intern.House", note: "Rooms in Austin houses for tech interns", href: "https://intern.house/" },
  { title: "Home for the Holidays", note: "1,000+ children matched with gifts every year", href: "https://foundcom.org/home-for-the-holidays/" },
]

const HOLD = 850 // how long a first tap waits before the page opens, in ms

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function seen(name: Surprise) {
  try {
    if (sessionStorage.getItem(`surprise-${name}`)) return true
    sessionStorage.setItem(`surprise-${name}`, "1")
    return false
  } catch {
    return true
  }
}

// Plain links first. Mouse and keyboard: pointing at a project plays its
// surprise and a click opens it at once. Touch: the first tap of a visit plays
// the surprise, then opens the page; a second tap, or any later one, opens at once.
export function ProjectList() {
  const hover = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const opening = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const touch = useRef(false)

  useEffect(() => {
    const reset = () => {
      clearTimeout(hover.current)
      clearTimeout(opening.current)
      opening.current = undefined
      clearSurprises()
    }
    // Coming back with the Back button should find a clean page
    window.addEventListener("pagehide", reset)
    return () => {
      window.removeEventListener("pagehide", reset)
      reset()
    }
  }, [])

  return (
    <ul className="sk-list">
      {projects.map(({ title, note, href, surprise }) => {
        const outside = href.startsWith("http")
        const play = (row: HTMLElement) => {
          if (surprise && !calm()) surprises[surprise](row)
        }
        return (
          <li key={title}>
            <a
              href={href}
              {...(outside && { target: "_blank", rel: "noopener noreferrer" })}
              onPointerDown={event => { touch.current = event.pointerType === "touch" }}
              onPointerEnter={event => {
                if (event.pointerType !== "mouse") return
                const row = event.currentTarget
                clearTimeout(hover.current)
                hover.current = setTimeout(() => play(row), 90)
              }}
              onPointerLeave={() => clearTimeout(hover.current)}
              onFocus={event => {
                if (event.currentTarget.matches(":focus-visible")) play(event.currentTarget)
              }}
              onClick={event => {
                const tapped = touch.current && event.detail > 0
                touch.current = false
                // A tap while another page is on its way wins, and opens at once
                const impatient = opening.current !== undefined
                clearTimeout(opening.current)
                opening.current = undefined
                if (!surprise || !tapped || calm() || impatient) return
                if (event.metaKey || event.ctrlKey || event.shiftKey || seen(surprise)) return
                event.preventDefault()
                play(event.currentTarget)
                opening.current = setTimeout(() => window.location.assign(href), HOLD)
              }}
            >
              <span className="sk-title">{title}</span>
              <span className="sk-note">{note}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
