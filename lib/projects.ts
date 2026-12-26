export type Project = {
  id: string
  title: string
  href: string
  text: string
  built: string
  action: string
  alt: string
  /** Has a short silent loop at /projects/<id>.mp4 that starts on the same picture */
  clip?: true
  /** Card, text and button colors, taken from the project itself */
  colors: { card: string; ink: string; button: string; buttonInk: string }
}

// Pictures live at /projects/<id>.webp (5:4). Neighbors are kept different in color.
export const projects: Project[] = [
  {
    id: "home-for-the-holidays",
    title: "Home for the Holidays",
    href: "https://foundcom.org/home-for-the-holidays/",
    text: "Foundation Communities, an Austin-based housing nonprofit, used to need 20+ volunteers to match kids with holiday gift sponsors. I built a site that does the matching, and every year it covers 1,000+ children and $200,000 in gifts from people in the community.",
    built: "Next.js, Node.js, CosmosDB, Azure, B2C Auth",
    action: "See the program",
    alt: "Foundation Communities’ Home for the Holidays page",
    colors: { card: "#0b66ab", ink: "#ffffff", button: "#ffffff", buttonInk: "#0a4c80" },
  },
  {
    id: "intern-house",
    title: "Intern.House",
    href: "https://intern.house/",
    text: "I built a website to help interns in Austin find housing. It’s helped 500+ interns from Tesla, AMD, SpaceX, Google and more.",
    built: "React, Node.js, SQL, GCP, Twilio, OpenAI",
    action: "Visit Intern.House",
    alt: "Intern.House’s list of houses in the Austin area",
    colors: { card: "#f58a5e", ink: "#22243a", button: "#22243a", buttonInk: "#ffffff" },
  },
  {
    id: "sushi-ledger",
    title: "Sushi Ledger",
    href: "/sushi",
    text: "My friends and I have a tradition of going to all-you-can-eat sushi, and we take it quite seriously. We’d been tracking it on paper, so we built a fun 8-bit website to track all of our sushi-eating exploits.",
    built: "Next.js, Neon Postgres, Claude",
    action: "See the top nights",
    alt: "An 8-bit sushi bar with a table of the top nights",
    clip: true,
    colors: { card: "#5b1a8b", ink: "#ffffff", button: "#ffd166", buttonInk: "#2a0f42" },
  },
  {
    id: "poker",
    title: "Poker Night",
    href: "/poker",
    text: "My friends from college and I have played poker together for a few years, and we wanted an app customized to the way we play. So I built one that tracks everyone’s winnings over time and has custom features, like choosing the ranges you want to play.",
    built: "Next.js, Neon Postgres",
    action: "Take a seat",
    alt: "A hand of hold’em on a green poker table",
    clip: true,
    colors: { card: "#0d6b45", ink: "#ffffff", button: "#fcd34d", buttonInk: "#10291d" },
  },
  {
    id: "blackjack",
    title: "Blackjack",
    href: "/blackjack",
    text: "Just me playing around with ideas and exploring different edges in blackjack.",
    built: "Plain JavaScript",
    action: "Deal a hand",
    alt: "A blackjack hand with the basic strategy move shown under it",
    clip: true,
    colors: { card: "#e9e0c8", ink: "#173c32", button: "#1f6247", buttonInk: "#ffffff" },
  },
  {
    id: "pickflick",
    title: "PickFlick",
    href: "https://pickflick.vercel.app/",
    text: "Our friends could never agree on a movie to watch. So I made a site that syncs all of our watchlists and lets us quickly choose a movie that none of us have seen and everyone’s interested in.",
    built: "Next.js, Neon Postgres, Neon Auth, TMDb API",
    action: "Open PickFlick",
    alt: "Three PickFlick screens: starting a session, swiping on a movie, and the match",
    colors: { card: "#14256b", ink: "#ffffff", button: "#ffd400", buttonInk: "#0d1b4c" },
  },
  {
    id: "low-roll",
    title: "Low Roll",
    href: "/dice",
    text: "I made a backup web version of a dice game we usually play with friends at dinner, in case we ever forget our dice.",
    built: "Three.js, cannon-es, Web Audio, Device Motion",
    action: "Roll the dice",
    alt: "Thirteen colorful dice on a green felt table",
    clip: true,
    colors: { card: "#ffd23f", ink: "#1c2f24", button: "#1c2f24", buttonInk: "#ffffff" },
  },
]
