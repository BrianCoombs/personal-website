# Brian Coombs - Personal Website

My personal portfolio website built with Next.js 15, showcasing projects, blog posts, and professional experience.

## About Me

I'm an AI engineer and entrepreneur with a passion for building products that make people's lives easier. As co-founder of Malleable AI, I help companies leverage artificial intelligence to automate repetitive tasks and create remarkable experiences. Based in Austin, TX.

## App structure

```
app/page.tsx          Home: hero, project carousel, about
app/blackjack/        Serves content/blackjack.html as a public static page
app/blog, privacy, tc, workout-coach
components/project-carousel.tsx
content/blog/         Markdown posts
content/blackjack.html
lib/projects.ts       The projects in the carousel: text, links, colors
public/dice/          Low Roll, built elsewhere and copied in
public/projects/      A picture (and sometimes a clip) for each project
docs/design/carousel/ Stills and a phone video of the home page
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

## Project carousel

Three projects at a time on a computer, two on a tablet, one on a phone. It moves on by one every 6 seconds, waits while
someone points at it, touches it or tabs into it (controls included), and stops once they use the arrows, names or a swipe.
Play starts it again; Pause stops the clips too. With reduced motion on, nothing moves by itself. Without scripts it's a plain row that scrolls sideways.

To add a project, add it to `lib/projects.ts` and put a 960×768 picture at `public/projects/<id>.webp`. For a clip, set
`clip: true` and add a silent 5:4 `public/projects/<id>.mp4` whose first frame is that picture.

The pictures are the real apps. Poker was run locally with made-up players. Sushi Ledger is its live page with people's names
hidden, and its clip ends with the record party, run locally. Keep names out when retaking them.
The two inner PickFlick screens are its real components with a sample film.

## Look

Green felt and dice yellow, with Caprasimo for headings and Figtree for everything else. The colors are the variables at
the top of `app/globals.css`; the two backgrounds are repeated in `lib/theme.ts` for the browser bar. `app/font-stand-ins.css` sizes the visitor's own
fonts to match until those two arrive; redo its numbers if a font changes. Each project card
brings its own colors from `lib/projects.ts`. The site is dark until someone switches it to light.

## Check it

```sh
npm run lint
npm run build && npm start   # then, in another terminal:
npm test                     # SITE_URL=https://... tests another copy
```

Pushing `main` deploys. Built with Next.js 15, Tailwind CSS v4 and TypeScript.
