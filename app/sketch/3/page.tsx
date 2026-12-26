import { Bowlby_One, Figtree } from "next/font/google"
import { ToyPile } from "@/components/sketch/scenes/toy-pile"
import { PlainList } from "@/components/sketch/scenes/shared"
import "../sketch.css"
import "../scenes.css"

export const metadata = { title: "Sketch | Brian Coombs", robots: { index: false, follow: false } }
const head = Bowlby_One({ variable: "--f-head", weight: "400", subsets: ["latin"], preload: false })
const body = Figtree({ variable: "--f-body", subsets: ["latin"], preload: false })

export default function Page() {
  return (
    <div className={`sketch scene scene-toy-pile ${head.variable} ${body.variable}`}>
      <ToyPile />
      <PlainList />
    </div>
  )
}
