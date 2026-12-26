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
    text: "My friends and I play this dice game all the time, so I put it online for when we forget our dice. You shake your phone to roll all 13, then keep at least one each roll. Lowest score wins.",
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
    text: "This is where we rank our all-you-can-eat sushi nights by pieces per person. It looks like a little 8-bit sushi bar, and if we beat the record it throws a dance party.",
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
    text: "If you’re interning in Austin at a place like Google, Tesla or SpaceX, this helps you find a room in a house with other interns. I also built the rental automations for the owners. It’s helped 500+ interns across 20+ houses.",
    built: "React, Node.js, SQL, GCP, Twilio, OpenAI",
    action: "Visit Intern.House",
    alt: "Intern.House’s list of houses in the Austin area",
    colors: { card: "#f58a5e", ink: "#22243a", button: "#22243a", buttonInk: "#ffffff" },
  },
  {
    id: "poker",
    title: "Poker Night",
    href: "/poker",
    text: "I built this so my friends and I can play no-limit hold’em online. You can play as a guest, or sign in and your results go on the group’s ledger. There’s also a mode where you pick the hands you’d play and only get dealt those.",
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
    text: "It’s basically Tinder for movies and shows. You and your friends swipe until you all like the same one. You can start from filters, or pull from everyone’s Trakt and Letterboxd watchlists.",
    built: "Next.js, Neon Postgres, Neon Auth, TMDb API",
    action: "Open PickFlick",
    alt: "Three PickFlick screens: starting a session, swiping on a movie, and the match",
    colors: { card: "#14256b", ink: "#ffffff", button: "#ffd400", buttonInk: "#0d1b4c" },
  },
  {
    id: "blackjack",
    title: "Blackjack",
    href: "/blackjack",
    text: "You can practice counting cards here and try out different bet sizes. It’s a single deck, and it keeps the count for you and shows the book move for every hand. There’s also a tracker for when you’re playing with real cards.",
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
    text: "Foundation Communities used to need 20+ volunteers to match kids with holiday gift sponsors. I built a site that does the matching, and every year it covers 1,000+ children and $200,000 in gifts from people in the community.",
    built: "Next.js, Node.js, CosmosDB, Azure, B2C Auth",
    action: "See the program",
    alt: "Foundation Communities’ Home for the Holidays page",
    colors: { card: "#0b66ab", ink: "#ffffff", button: "#ffffff", buttonInk: "#0a4c80" },
  },
]
