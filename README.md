# julep.io

The website of Julep Technology LLC, served at <https://www.julep.io/> by GitHub Pages from the `gh-pages` branch. It is one static page: the logo, the company name and city, a link to <https://www.ashtonkinslow.com> and a contact address. There is no build step, no JavaScript, and nothing loaded from another site.

## Configuration

| Setting | Where | Value | Description |
|---|---|---|---|
| Custom domain | `CNAME` | `www.julep.io` | GitHub Pages serves the site on this host; `julep.io` redirects to it |
| Publishing source | Repository settings, Pages | `gh-pages`, root | Every push to `gh-pages` deploys |
| Jekyll | `.nojekyll` | off | Pages serves the files exactly as they are |
| HTTPS | Repository settings, Pages | enforced | |

## Design

| Element | Value |
|---|---|
| Typeface | Nunito (SIL Open Font License, `fonts/OFL.txt`), self-hosted as a variable font limited to weights 400–700 and subset to Latin |
| Wordmark | Nunito at weight 820, converted to outlines in `logo.svg`, so the logo needs no font |
| Leaf | A serrated mint leaf with its midrib cut out, floating above the e |
| Background | `#f4f9f6` |
| Text and wordmark | `#10261d` |
| Muted text | `#55695f` |
| Links | `#137a4c` |
| Rule | `#d6e6dc` |
| Leaf and favicon tile | `#1fa968` |

A dark theme follows the reader's system setting (`prefers-color-scheme`): background `#0e1a15`, text and wordmark `#e6efe9`, muted text `#9fb3a8`, links `#5fd39a`, rule `#24382f`. The leaf keeps its colour. `logo.svg` and `og.png` stay in the light colours.

Every text colour, in both themes, has at least 4.5:1 contrast against its background. The page is centred, scales its type between 16 and 18 px with the viewport, reflows without sideways scrolling from 320 px wide and at 200% text size, and shows a 2 px focus ring on each link for keyboard use.

## Files

| Path | Holds |
|---|---|
| `index.html` | The page, with its styles inline and the logo as inline SVG |
| `404.html` | The not-found page GitHub Pages serves for any other path |
| `logo.svg` | The logo on its own, for documents and email signatures |
| `favicon.svg` | The browser-tab icon: the leaf on a mint tile |
| `favicon.ico` | The same icon at 16, 32 and 48 px for browsers that ask for `/favicon.ico` |
| `apple-touch-icon.png` | The 180 px home-screen icon for iOS |
| `og.png` | The 1200×630 preview shown when the link is shared |
| `robots.txt` | Allows every crawler |
| `llms.txt` | A short Markdown summary for AI assistants ([llms.txt](https://llmstxt.org/)) |
| `fonts/` | The Nunito subset and its licence |

## Changing it

Edit `index.html` directly; `404.html` carries the same styles, so change both. The raster files (`favicon.ico`, `apple-touch-icon.png`, `og.png`) are renders of the SVGs and the page: re-export them from the SVGs at the sizes above when the logo or colours change.

Preview locally with `python3 -m http.server 8000` from the repository root and open <http://127.0.0.1:8000/>. The page uses root-relative paths (`/fonts/…`), so serve the root rather than opening the file directly.

## Operations

- **Deploys.** Pushing to `gh-pages` publishes within a minute or two. Check with `curl -sI https://www.julep.io/`: `last-modified` changes to the deploy time.
- **Checks.** Lighthouse (`npx lighthouse https://www.julep.io/`, and again with `--preset=desktop`) scores 100 in every category. GitHub Pages sets a 10-minute cache lifetime that can't be changed, which Lighthouse notes without lowering the score.
- **The site shows GitHub's 404 page.** The Pages source or the custom domain changed. Check repository settings → Pages: source `gh-pages`, custom domain `www.julep.io`, HTTPS enforced.
- **Certificate errors.** GitHub issues the certificate for the custom domain; the DNS records for `julep.io` and `www.julep.io` must still point at GitHub Pages.

## Security and privacy

The page publishes a name, a city and an email address, and nothing else: no phone number, analytics, cookies or third-party requests.

A Content-Security-Policy `<meta>` in both pages blocks every script and limits fonts, images and fetches to this site (`default-src 'none'`; styles are inline, so `style-src 'unsafe-inline'`). GitHub Pages can't set response headers, so the policy can't include `frame-ancestors`. Keep `connect-src 'self'`: Lighthouse reads `robots.txt` and `llms.txt` from inside the page and fails those audits without it.
