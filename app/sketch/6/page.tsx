import { Bagel_Fat_One, Gabarito } from "next/font/google"
import { SnackMachine } from "@/components/sketch/scenes/snack-machine"
import { PlainList } from "@/components/sketch/scenes/shared"
import "../sketch.css"
import "../scenes.css"

export const metadata = { title: "Sketch | Brian Coombs", robots: { index: false, follow: false } }
const head = Bagel_Fat_One({ variable: "--f-head", weight: "400", subsets: ["latin"], preload: false })
const body = Gabarito({ variable: "--f-body", subsets: ["latin"], preload: false })

export default function Page() {
  return (
    <div className={`sketch scene scene-snack-machine ${head.variable} ${body.variable}`}>
      <SnackMachine />
      <PlainList />
    </div>
  )
}
