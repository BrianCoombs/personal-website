"use client"

import Image from "next/image"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"
import { projects } from "@/lib/projects"

const COUNT = projects.length
const TURN_MS = 6000
const wrap = (i: number) => ((i % COUNT) + COUNT) % COUNT

/*
 * A plain scrolling row of cards, so swiping, tabbing and no-script visits all
 * work. It loops by changing the cards' CSS order while the row is still: the
 * card on the left stays where it is and its neighbors are dealt out again
 * around it. Nothing is duplicated.
 */
export function ProjectCarousel() {
  const track = useRef<HTMLUListElement>(null)
  const current = useRef(0)
  const touching = useRef(false)
  const swiped = useRef(false)
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined)

  const [ready, setReady] = useState(false)
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(1)
  const [turning, setTurning] = useState(false)
  const [clips, setClips] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [touched, setTouched] = useState(false)
  const [inView, setInView] = useState(false)

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[]

  const offset = (card: HTMLElement) =>
    card.getBoundingClientRect().left - track.current!.getBoundingClientRect().left + track.current!.scrollLeft

  /** Keep the current card in place, with `before` cards waiting on its left. */
  const arrange = useCallback((before: number) => {
    if (!track.current) return
    const all = cards()
    all.forEach((card, i) => { card.style.order = String(wrap(i - current.current + before)) })
    const first = all[wrap(current.current - before)]
    track.current!.scrollTo({ left: offset(all[current.current]) - offset(first), behavior: "instant" })
  }, [])

  /** Room on both sides, so a swipe can go either way. */
  const center = useCallback(() => {
    // Gone once the page is left, and briefly without a width while it's being laid out.
    const width = track.current?.clientWidth
    if (!width) return
    const per = Math.max(1, Math.round(width / cards()[0].getBoundingClientRect().width))
    setShown(per)
    arrange(Math.floor((COUNT - per) / 2))
  }, [arrange])

  const go = useCallback((steps: number) => {
    if (!track.current?.clientWidth) return
    arrange(steps < 0 ? -steps : 0)
    const target = cards()[wrap(current.current + steps)]
    const first = cards()[wrap(current.current + Math.min(steps, 0))]
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    track.current!.scrollTo({ left: offset(target) - offset(first), behavior: calm ? "instant" : "smooth" })
    current.current = wrap(current.current + steps)
  }, [arrange])

  /** Any choice the visitor makes ends the automatic turning. */
  const choose = (steps: number) => {
    setTurning(false)
    go(steps)
  }

  const onSettle = useCallback(() => {
    if (touching.current || !track.current) return
    const left = track.current.getBoundingClientRect().left
    const distance = (card: HTMLElement) => Math.abs(card.getBoundingClientRect().left - left)
    const all = cards()
    const nearest = all.reduce((best, card, i) => (distance(card) < distance(all[best]) ? i : best), 0)
    if (distance(all[nearest]) < 2) current.current = nearest
    else if (swiped.current) {
      // Still being swiped; look again shortly.
      settle.current = setTimeout(onSettle, 140)
      return
    }
    // Otherwise something else moved the row, like a resize: go back to the current card.
    swiped.current = false
    setIndex(current.current)
    center()
  }, [center])

  const settleSoon = () => {
    clearTimeout(settle.current)
    settle.current = setTimeout(onSettle, 140)
  }

  const onScroll = () => {
    if (swiped.current) setTurning(false)
    settleSoon()
  }

  const onTouchEnd = () => {
    touching.current = false
    setTouched(false)
    settleSoon()
  }

  useEffect(() => {
    const el = track.current!
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    setReady(true)
    setTurning(!calm)
    setClips(!calm)
    center()

    let width = el.clientWidth
    const resize = new ResizeObserver(() => {
      if (!el.clientWidth || el.clientWidth === width) return
      width = el.clientWidth
      center()
    })
    resize.observe(el)
    const view = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 })
    view.observe(el)
    return () => {
      resize.disconnect()
      view.disconnect()
      clearTimeout(settle.current)
    }
  }, [center])

  const held = hovered || focused || touched

  // Turn one card at a time. Background tabs wait too.
  useEffect(() => {
    if (!turning || held || !inView) return
    const timer = setInterval(() => { if (!document.hidden) go(1) }, TURN_MS)
    return () => clearInterval(timer)
  }, [turning, held, inView, index, go])

  // Only clips that are mostly on screen play.
  useEffect(() => {
    if (!clips) return
    const videos = Array.from(track.current!.querySelectorAll("video"))
    const seen = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement
        if (isIntersecting) video.play().catch(() => {})
        else video.pause()
      }
    }, { threshold: 0.6 })
    videos.forEach(video => seen.observe(video))
    return () => {
      seen.disconnect()
      videos.forEach(video => video.pause())
    }
  }, [clips])

  const visible = (i: number) => wrap(i - index) < shown
  const jump = (i: number) => {
    const ahead = wrap(i - current.current)
    // Take the short way round, but never past the cards that are laid out.
    choose(ahead <= COUNT - shown && ahead <= COUNT / 2 ? ahead : ahead - COUNT)
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    const steps = event.key === "ArrowRight" ? 1 : -1
    choose(steps)
    // If a card's link had focus, take the focus along.
    if (track.current!.contains(document.activeElement)) {
      cards()[current.current].querySelector("a")!.focus({ preventScroll: true })
    }
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Projects"
      onKeyDown={onKeyDown}
      onPointerEnter={event => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={event => event.pointerType === "mouse" && setHovered(false)}
      onFocus={event => event.target.matches(":focus-visible") && setFocused(true)}
      onBlur={event => !event.currentTarget.contains(event.relatedTarget) && setFocused(false)}
    >
      <ul
        ref={track}
        className="carousel"
        onScroll={onScroll}
        onTouchStart={() => { touching.current = swiped.current = true; setTouched(true) }}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        onWheel={event => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) swiped.current = true }}
      >
        {projects.map(({ id, title, href, text, built, action, alt, clip, colors }, i) => {
          const external = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}
          return (
            <li
              key={id}
              id={id}
              className="project"
              style={{ "--card-color": colors.card, "--ink": colors.ink, "--button": colors.button, "--button-ink": colors.buttonInk } as CSSProperties}
            >
              <div className="project-picture">
                <Image src={`/projects/${id}.webp`} alt={alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" priority={i === 0} />
                {clip && <video src={`/projects/${id}.mp4`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={event => { event.currentTarget.style.opacity = "1" }} />}
              </div>
              <div className="project-text">
                <h3>{title}</h3>
                <p>{text}</p>
                <p className="project-built">{built}</p>
                <a href={href} {...external}>{action}</a>
              </div>
            </li>
          )
        })}
      </ul>

      {/* These need scripts; without them the row still scrolls. */}
      <div className="carousel-controls" hidden={!ready}>
        <div className="carousel-names">
          {projects.map((project, i) => (
            <button key={project.id} type="button" aria-current={visible(i) || undefined} onClick={() => jump(i)}>
              {project.title}
            </button>
          ))}
        </div>
        <p className="carousel-count" aria-live={turning ? "off" : "polite"}>
          {index + 1} of {COUNT}<span className="sr-only">: {projects[index].title}</span>
        </p>
        <div className="carousel-buttons">
          <button type="button" aria-label="Previous project" onClick={() => choose(-1)}><ChevronLeft /></button>
          <button type="button" aria-label={turning ? "Pause" : "Play"} onClick={() => { setTurning(!turning); setClips(!turning) }}>
            {turning ? <Pause /> : <Play />}
          </button>
          <button type="button" aria-label="Next project" onClick={() => choose(1)}><ChevronRight /></button>
        </div>
      </div>
    </div>
  )
}
