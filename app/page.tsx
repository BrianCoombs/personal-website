import Image from "next/image"
import { GameStack } from "@/components/home/game-stack"
import { DiceTray } from "@/components/home/dice-tray"
import { CountedCards, RangeGrid, SushiCounter } from "@/components/home/art"
import { pickflickUrl } from "@/lib/games"

const external = { target: "_blank", rel: "noopener noreferrer" }

const projects = [
  {
    title: "Intern.House",
    href: "https://intern.house/",
    image: "/projects/intern.house.webp",
    description:
      "Site for matching tech interns at Google, Tesla, Amazon, AMD, Apple, SpaceX, and other companies to rent by the room houses in Austin. Also built rental automation stack for owners. 500+ interns helped across 20+ houses in Austin Texas.",
    built: "React, Node.js, SQL, GCP, Twilio, OpenAI",
  },
  {
    title: "Home for the Holidays",
    href: "https://foundcom.org/home-for-the-holidays/",
    image: "/projects/h4h.webp",
    description:
      "Site to match ~1000+ children with $200,000 in holiday gifts from sponsors in the community every year. Previously took a team of 20+ Foundation Communities volunteers.",
    built: "Next.js, Node.js, CosmosDB, Azure, B2C Auth",
  },
]

const expertise = [
  "Machine Learning", "Web Development", "Product Management", "Natural Language Processing",
  "Prompt Engineering", "LLM Integrations", "RAG Systems", "AI Strategy", "Data Engineering",
]

export default function Home() {
  return (
    <>
      <section id="home" className="container grid items-center gap-x-14 gap-y-10 pb-20 pt-8 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:pb-28">
        <div>
          <div className="flex items-center gap-5 lg:block">
            <Image
              src="/media/headshot.webp"
              alt="Brian Coombs"
              width={148}
              height={148}
              className="h-24 w-24 shrink-0 -rotate-3 rounded-md object-cover sm:h-32 sm:w-32 lg:mb-7 lg:h-36 lg:w-36"
              priority
            />
            <h1 className="hero-name">Brian Coombs</h1>
          </div>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed">
            AI engineer (currently at <a href="https://malleable.ai" {...external} className="link">Malleable AI</a>)
            passionate about helping companies and non-profits use AI to automate monotony and create wow moments.
            Love iterating quickly with customers on tools that make life easier.
          </p>
        </div>
        <GameStack />
      </section>

      <section id="games" className="container pb-24">
        <h2 className="section-title">What’s in the boxes</h2>

        <div className="mt-8 grid gap-5">
          <article className="tray tray-poker lg:grid-cols-[1fr_auto]">
            <div className="tray-text">
              <h3 className="box-poker-type">Poker Night</h3>
              <p>
                No-limit hold&apos;em for my friends. Play as a guest, or sign in so your results follow you onto the
                group&apos;s ledger. In a range room, everyone picks the hands they&apos;d play and only gets dealt from
                those.
              </p>
              <a href="/poker" className="tray-link">Take a seat</a>
            </div>
            <RangeGrid />
          </article>

          <article className="tray tray-blackjack lg:grid-cols-[auto_1fr]">
            <div className="tray-text lg:order-2">
              <h3 className="box-blackjack-type">Blackjack</h3>
              <p>
                A single-deck table for exploring card counts, bet sizing, and basic strategy. It keeps the count, shows
                the book move for every hand, and has a manual tracker for real cards.
              </p>
              <a href="/blackjack" className="tray-link">Deal a hand</a>
            </div>
            <CountedCards />
          </article>

          <article className="tray tray-dice">
            <div className="tray-text">
              <h3 className="box-dice-type">Low Roll</h3>
              <p>
                A dice game my friends and I play all the time, hosted here in case we forget our dice. Shake to roll 13
                dice and keep at least one each roll. Each kept die scores how far it lands below its max, and the
                lowest total wins.
              </p>
              <a href="/dice" className="tray-link">Play it properly</a>
            </div>
            <DiceTray />
          </article>

          <article className="tray tray-sushi lg:grid-cols-[1fr_1.15fr]">
            <div className="tray-text">
              <h3 className="box-sushi-type">Sushi Ledger</h3>
              <p>
                Our all-you-can-eat sushi nights, ranked by pieces per person and kept in a little 8-bit sushi bar.
              </p>
              <a href="/sushi" className="tray-link">See the top nights</a>
            </div>
            <SushiCounter />
          </article>
        </div>
      </section>

      <section id="projects" className="container pb-24">
        <h2 className="section-title">Projects</h2>
        <p className="mt-3 max-w-[38rem] text-lg text-muted-foreground">
          Some projects I&apos;ve built to learn new technologies and solve real world problems
        </p>

        <article className="store mt-8">
          <div className="store-text">
            <h3 className="store-title">PickFlick</h3>
            <p>
              Swipe on movies or shows with your friends until you all like the same one. Start from filters, or pull
              from everyone&apos;s Trakt and Letterboxd watchlists. Rent it, pass, or mark it seen. When everyone picks
              the same tape, you get the receipt.
            </p>
            <p className="store-built">Next.js, Neon Postgres, Neon Auth, TMDb API, Vercel</p>
            <a href={pickflickUrl} {...external} className="store-btn">Open PickFlick</a>
          </div>
          <div className="store-screens" tabIndex={0} role="group" aria-label="PickFlick screenshots">
            <Image src="/projects/pickflick-home.webp" alt="PickFlick’s home screen: “What are we watching?” over a shelf of tapes" width={600} height={1169} sizes="(min-width: 1024px) 220px, 200px" />
            <Image src="/projects/pickflick-swipe.webp" alt="Swiping on Forbidden Planet, with Pass, Seen it and Rent it buttons" width={600} height={1169} sizes="(min-width: 1024px) 220px, 200px" />
            <Image src="/projects/pickflick-match.webp" alt="“Everyone picked it”: the match screen, printed as a rental receipt" width={600} height={1169} sizes="(min-width: 1024px) 220px, 200px" />
          </div>
        </article>

        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {projects.map(project => (
            <article key={project.title}>
              <a href={project.href} {...external} className="project">
                <Image src={project.image} alt="" width={1200} height={675} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/9] w-full rounded-md object-cover object-top" />
                <h3 className="mt-5 font-display text-2xl">{project.title}</h3>
              </a>
              <p className="mt-2 leading-relaxed">{project.description}</p>
              <p className="mt-3 text-sm text-muted-foreground">Built with {project.built}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="container pb-28">
        <h2 className="section-title">About me</h2>
        <div className="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-[1.05fr_1fr]">
          <p className="max-w-[36rem] text-xl leading-relaxed">
            I&apos;m an AI engineer and entrepreneur with a passion for building products that make people&apos;s lives
            easier. I also enjoy basketball, rock climbing,{" "}
            <a href="https://www.goodreads.com/user/show/51064473-brian-coombs" {...external} className="link">reading fantasy and hard sci-fi</a>,
            and spent the last 2 years traveling the US{" "}
            <a href="https://www.trustedhousesitters.com/house-and-pet-sitters/united-states/texas/austin/l/3565438/" {...external} className="link">dogsitting</a>.
          </p>
          <dl className="facts">
            <div>
              <dt>Location</dt>
              <dd>Austin, TX</dd>
            </div>
            <div>
              <dt>Currently at</dt>
              <dd>
                <a href="https://malleable.ai" {...external} className="link">Malleable AI</a>, building custom AI
                solutions that transform how businesses operate
              </dd>
            </div>
            <div>
              <dt>Before that</dt>
              <dd>Alteryx, Senior Product Manager, 2022–2025</dd>
              <dd>Accenture, Tech Consulting Associate Manager, 2020–2022</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>Computer Engineering, UT Austin</dd>
            </div>
            <div>
              <dt>Expertise</dt>
              <dd>{expertise.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  )
}
