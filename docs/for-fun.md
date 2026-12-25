# For Fun app collection

Public entry: `https://www.bcoombs.com/for-fun` (the apex domain follows the site's existing www redirect).

## Structure and performance

- `app/for-fun/[[...path]]/route.ts` owns only `/for-fun` and its descendants. No global middleware or root-layout changes.
- `lib/for-fun/apps.ts` is the app registry.
- `lib/for-fun/views.ts` renders the small login and gallery pages with no JavaScript or React hydration.
- `private-apps/for-fun/` contains independent, self-contained HTML apps. These files are outside `/public`; the authenticated route serves them on demand.
- `next.config.ts` traces private app files into only the For Fun server function.
- The existing homepage stays static. All six homepage JavaScript files were byte-for-byte unchanged by adding For Fun (comparison performed on the same Next.js version).

## Add an app

1. Place its standalone HTML file in `private-apps/for-fun/`.
2. Add its slug, title, description, category, symbol, and filename to `funApps` in `lib/for-fun/apps.ts`.
3. Build, test, and deploy. It will appear automatically in the gallery and share the password gate at `/for-fun/apps/<slug>`.

Each app must bundle its CSS and scripts inline and avoid external network dependencies. The response's Content Security Policy hashes the app's inline scripts and blocks network connections, framing, and plugins. If a future app needs external assets or APIs, explicitly review its delivery and policy instead of moving its HTML into `/public`.

`/blackjack` redirects to `/for-fun/apps/blackjack`.

To update blackjack, edit `BrianCoombs/blackjack` (`fun-projects/blackjack-src`), then from this repo:

```sh
python3 ../../fun-projects/blackjack-src/build.py
cp ../../fun-projects/blackjack-tracker.html private-apps/for-fun/blackjack.html
```

Deploy by pushing to `main`. A deploy from a laptop with uncommitted files gets replaced by the next push.

The hosted and local-file copies have separate browser origins, so old local-file game saves do not automatically transfer to the hosted copy.

## Authentication

Server-only Vercel environment variables:

- `FOR_FUN_PASSWORD_HASH`: salted scrypt verifier, formatted `scrypt$<32 hex salt>$<128 hex derived key>`.
- `FOR_FUN_SESSION_SECRET`: at least 32 random characters for HMAC session signing.

No password or signing secret is included in source or client assets. Login sets a host-only, HttpOnly, SameSite=Strict cookie scoped to `/for-fun`, expiring after seven days; deployed cookies are Secure. Changing the verifier or signing secret invalidates existing cookies. Logout clears the cookie. Authentication fails closed if configuration is absent.

Every app request checks the signature and expiry. Login and logout reject cross-origin submissions. Login bodies are limited to 4 KB; scrypt inputs are limited to 256 bytes. Additional login throttling is per server instance, not a distributed brute-force guarantee. Vercel's platform firewall can impose a shared limit if needed.

All For Fun responses are private/no-store for browsers and CDNs and carry noindex/nofollow headers. The gallery's password gate is independent of optional Vercel Deployment Protection.

For local `.env.local` configuration, escape the dollar signs in the scrypt value (`\$`) because Next.js expands environment references. Store the raw, unescaped value in Vercel environment variables. Keep secret files out of Git.

## Validation

```sh
npm run build
node --experimental-strip-types --test scripts/for-fun-security.test.mjs
FOR_FUN_TEST_PASSWORD='<password>' PLAYWRIGHT_MODULE='/path/to/node_modules/playwright' node scripts/for-fun-browser.test.cjs
```

The browser test defaults to a production-mode local server at `http://127.0.0.1:3098`; override with `FOR_FUN_TEST_URL`. It verifies rejected/accepted passwords, protected deep links, tampered-cookie rejection, logout, CSRF rejection, non-public app files, browser caching headers, CSP-compatible gameplay and saving, mobile layout, and homepage isolation.
