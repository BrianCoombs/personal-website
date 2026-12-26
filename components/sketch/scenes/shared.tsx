export const doors = [
  { id: "poker", title: "Poker Night", note: "No-limit hold’em with friends", href: "/poker" },
  { id: "blackjack", title: "Blackjack", note: "A single-deck table that keeps the count", href: "/blackjack" },
  { id: "dice", title: "Low Roll", note: "13 dice, lowest total wins", href: "/dice" },
  { id: "sushi", title: "Sushi Ledger", note: "Our all-you-can-eat nights, ranked", href: "/sushi" },
  { id: "pickflick", title: "PickFlick", note: "Swipe on movies until everyone agrees", href: "https://pickflick.vercel.app/" },
] as const

const others = [
  { title: "Intern.House", note: "Rooms in Austin houses for tech interns", href: "https://intern.house/" },
  { title: "Home for the Holidays", note: "1,000+ children matched with gifts every year", href: "https://foundcom.org/home-for-the-holidays/" },
]

export function Intro() {
  return (
    <header className="sc-intro">
      <h1>Brian Coombs</h1>
      <p>
        AI engineer at <a href="https://malleable.ai">Malleable AI</a>, helping companies and non-profits automate
        monotony and create wow moments. <a href="#work">See my work</a>
      </p>
    </header>
  )
}

export function PlainList() {
  return (
    <div className="sc-lists">
      <section id="work">
        <h2>Work</h2>
        <ul>
          <li><b>Malleable AI</b> AI engineer, now</li>
          <li><b>Alteryx</b> Senior Product Manager, 2022–2025</li>
          <li><b>Accenture</b> Tech Consulting Associate Manager, 2020–2022</li>
        </ul>
      </section>
      <section>
        <h2>Things I’ve made</h2>
        <ul>
          {[...doors, ...others].map(d => (
            <li key={d.href}><a href={d.href}><b>{d.title}</b></a> {d.note}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
