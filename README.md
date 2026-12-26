# Brian Coombs - Personal Website

My personal portfolio website built with Next.js 15, showcasing projects, blog posts, and professional experience.

## About Me

I'm an AI engineer and entrepreneur with a passion for building products that make people's lives easier. Currently at Malleable AI, I help companies leverage artificial intelligence to automate repetitive tasks and create remarkable experiences. Based in Austin, TX.

## App structure

```
app/page.tsx          Home: game stack, the games, projects, about
app/blackjack/        Serves content/blackjack.html as a public static page
app/blog, privacy, tc, workout-coach
components/home/      Game stack, dice tray, poker/blackjack/sushi artwork
content/blog/         Markdown posts
content/blackjack.html
lib/games.ts          The games in the stack
public/dice/          Low Roll, built elsewhere and copied in
docs/design/          Direction B, the design that wasn't picked
```

## Games

| Address | Where it lives |
|---|---|
| `/poker` | Its own Vercel project (`BrianCoombs/range-poker`), reached by a rewrite |
| `/sushi` | Its own Vercel project (`BrianCoombs/sushi-ledger`), reached by a rewrite |
| `/dice` | `public/dice`, published from `fun-projects/dice` with `npm run publish-site` |
| `/blackjack` | `content/blackjack.html`, built from `BrianCoombs/blackjack` |

Rewrites and the old `/for-fun` redirects are in `next.config.ts`.

To update blackjack, edit `fun-projects/blackjack-src`, then from this repo:

```sh
python3 ../../fun-projects/blackjack-src/build.py
cp ../../fun-projects/blackjack-tracker.html content/blackjack.html
```

`lib/blackjack.ts` adds the link home and a Content Security Policy that allows only that file's own inline scripts
and blocks network access. Games are saved in the visitor's browser under `blackjack-tracker-v1`,
`blackjack-simulator-v1` and `blackjack-view`; renaming those loses saved sessions.

## Design

The home page is a stack of game boxes. Each box and its open tray use that game's own lettering and colors, so when a
game's look changes, change its box in `app/globals.css` too. Light and dark follow the device until someone uses the
toggle.

The PickFlick home screenshot is the live site. The swipe and match screenshots are PickFlick's real components rendered
locally with one sample film (Forbidden Planet, public-domain poster).

## Check it

```sh
npm run lint
npm run build && npm start   # then, in another terminal:
npm test                     # SITE_URL=https://... tests another copy
```

Pushing `main` deploys. Built with Next.js 15, Tailwind CSS v4 and TypeScript.
