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
    id: "low-roll",
    title: "Low Roll",
    href: "/dice",
    text: "A dice game my friends and I play all the time, hosted here in case we forget our dice. Shake to roll 13 dice and keep at least one each roll. Lowest score wins.",
    built: "Three.js, cannon-es, Web Audio, Device Motion",
    action: "Roll the dice",
    alt: "Thirteen colorful dice on a green felt table",
    clip: true,
    colors: { card: "#ffd23f", ink: "#1c2f24", button: "#1c2f24", buttonInk: "#ffffff" },
  },
  {
    id: "sushi-ledger",
    title: "Sushi Ledger",
    href: "/sushi",
    text: "Our all-you-can-eat sushi nights, ranked by pieces per person and kept in a little 8-bit sushi bar. Beat the record and it throws a party.",
    built: "Next.js, Neon Postgres, Claude",
    action: "See the top nights",
    alt: "An 8-bit sushi bar with a table of the top nights",
    clip: true,
    colors: { card: "#5b1a8b", ink: "#ffffff", button: "#ffd166", buttonInk: "#2a0f42" },
  },
  {
    id: "intern-house",
    title: "Intern.House",
    href: "https://intern.house/",
    text: "Matches tech interns at companies like Google, Tesla and SpaceX with rooms in shared Austin houses. It also automates the rentals for owners. 500+ interns helped across 20+ houses.",
    built: "React, Node.js, SQL, GCP, Twilio, OpenAI",
    action: "Visit Intern.House",
    alt: "Intern.House’s list of houses in the Austin area",
    colors: { card: "#f58a5e", ink: "#22243a", button: "#22243a", buttonInk: "#ffffff" },
  },
  {
    id: "poker",
    title: "Poker Night",
    href: "/poker",
    text: "No-limit hold’em for my friends. Play as a guest, or sign in so your results follow you onto the group’s ledger. In a range room, you only get dealt the hands you said you’d play.",
    built: "Next.js, Neon Postgres",
    action: "Take a seat",
    alt: "A hand of hold’em on a green poker table",
    clip: true,
    colors: { card: "#0d6b45", ink: "#ffffff", button: "#fcd34d", buttonInk: "#10291d" },
  },
  {
    id: "pickflick",
    title: "PickFlick",
    href: "https://pickflick.vercel.app/",
    text: "Swipe on movies or shows with your friends until you all like the same one. Start from filters, or pull from everyone’s Trakt and Letterboxd watchlists.",
    built: "Next.js, Neon Postgres, Neon Auth, TMDb API",
    action: "Open PickFlick",
    alt: "Three PickFlick screens: starting a session, swiping on a movie, and the match",
    colors: { card: "#14256b", ink: "#ffffff", button: "#ffd400", buttonInk: "#0d1b4c" },
  },
  {
    id: "blackjack",
    title: "Blackjack",
    href: "/blackjack",
    text: "A single-deck table for exploring card counts, bet sizing and basic strategy. It keeps the count and shows the book move for every hand. There’s a manual tracker for real cards too.",
    built: "Plain JavaScript",
    action: "Deal a hand",
    alt: "A blackjack hand with the basic strategy move shown under it",
    clip: true,
    colors: { card: "#e9e0c8", ink: "#173c32", button: "#1f6247", buttonInk: "#ffffff" },
  },
  {
    id: "home-for-the-holidays",
    title: "Home for the Holidays",
    href: "https://foundcom.org/home-for-the-holidays/",
    text: "Matches 1,000+ children with $200,000 in holiday gifts from community sponsors every year. It used to take a team of 20+ Foundation Communities volunteers.",
    built: "Next.js, Node.js, CosmosDB, Azure, B2C Auth",
    action: "See the program",
    alt: "Foundation Communities’ Home for the Holidays page",
    colors: { card: "#0b66ab", ink: "#ffffff", button: "#ffffff", buttonInk: "#0a4c80" },
  },
]
