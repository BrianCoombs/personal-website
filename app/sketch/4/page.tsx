import { Press_Start_2P, VT323 } from "next/font/google"
import { House } from "@/components/sketch/house/house"
import { Intro, PlainList } from "@/components/sketch/scenes/shared"
import "../sketch.css"
import "../scenes.css"

export const metadata = { title: "Sketch | Brian Coombs", robots: { index: false, follow: false } }
const pixel = Press_Start_2P({ variable: "--f-head", weight: "400", subsets: ["latin"], preload: false })
const text = VT323({ variable: "--f-body", weight: "400", subsets: ["latin"], preload: false })

export default function Page() {
  return (
    <div className={`sketch scene scene-house ${pixel.variable} ${text.variable}`}>
      <Intro />
      <House />
      <PlainList />
    </div>
  )
}
