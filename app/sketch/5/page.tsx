import { Rammetto_One, Karla } from "next/font/google"
import { SushiBelt } from "@/components/sketch/scenes/sushi-belt"
import { PlainList } from "@/components/sketch/scenes/shared"
import "../sketch.css"
import "../scenes.css"

export const metadata = { title: "Sketch | Brian Coombs", robots: { index: false, follow: false } }
const head = Rammetto_One({ variable: "--f-head", weight: "400", subsets: ["latin"], preload: false })
const body = Karla({ variable: "--f-body", subsets: ["latin"], preload: false })

export default function Page() {
  return (
    <div className={`sketch scene scene-sushi-belt ${head.variable} ${body.variable}`}>
      <SushiBelt />
      <PlainList />
    </div>
  )
}
