import type { Metadata } from "next"
import Link from "next/link"
import { Schibsted_Grotesk, Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google"
import { ProjectList } from "@/components/sketch/project-list"
import { ThemeToggle } from "@/components/theme-toggle"
import "../sketch.css"

// A sketch for Brian to react to, not the finished home page. Two treatments
// of one idea: /sketch/1 and /sketch/2.
export const metadata: Metadata = { title: "Sketch | Brian Coombs", robots: { index: false, follow: false } }
export const dynamicParams = false
export const generateStaticParams = () => [{ look: "1" }, { look: "2" }]

const wide = Schibsted_Grotesk({ variable: "--font-wide", subsets: ["latin"], preload: false })
const tall = Sofia_Sans_Extra_Condensed({ variable: "--font-tall", subsets: ["latin"], preload: false })
const tallBody = Sofia_Sans({ variable: "--font-tall-body", subsets: ["latin"], preload: false })

const work = [
  ["Malleable AI", "AI engineer", "now"],
  ["Alteryx", "Senior Product Manager", "2022–2025"],
  ["Accenture", "Tech Consulting Associate Manager", "2020–2022"],
]

export default async function Sketch({ params }: { params: Promise<{ look: string }> }) {
  const { look } = await params
  return (
    <div className={`sketch look-${look} ${look === "1" ? wide.variable : `${tall.variable} ${tallBody.variable}`}`}>
      <div className="sk-page">
        <nav className="sk-nav" aria-label="Main">
          <Link href="/#about">About</Link>
          <Link href="/blog">Blog</Link>
          <a href="mailto:brian@malleable.ai">Email</a>
          <ThemeToggle />
        </nav>
        <h1>Brian Coombs</h1>
        <div className="sk-intro">
          <p className="sk-line">
            AI engineer at <a href="https://malleable.ai" target="_blank" rel="noopener noreferrer">Malleable AI</a>, helping
            companies and non-profits use AI to automate monotony and create wow moments.
          </p>
          <dl className="sk-work" aria-label="Work">
            {work.map(([place, role, when]) => (
              <div key={place}>
                <dt>{place}</dt>
                <dd>{role}, <span className="whitespace-nowrap">{when}</span></dd>
              </div>
            ))}
          </dl>
        </div>
        <h2>Things I&rsquo;ve made</h2>
        <ProjectList />
      </div>
    </div>
  )
}
