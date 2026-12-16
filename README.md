# julep.io

The website of Julep Technology LLC, served at <https://www.julep.io/> by GitHub Pages from the `gh-pages` branch. The static home page lists the company name and city, a link to <https://www.ashtonkinslow.com> and a contact address. The footer links to the SMS terms and privacy policy. There is no build step. The only script is visitor analytics: self-hosted Matomo, loaded from `t.m.julep.io`.

## Configuration

| Setting | Where | Value | Description |
|---|---|---|---|
| Custom domain | `CNAME` | `www.julep.io` | GitHub Pages serves the site on this host; `julep.io` redirects to it |
| Publishing source | Repository settings, Pages | `gh-pages`, root | Every push to `gh-pages` deploys |
| Jekyll | `.nojekyll` | off | Pages serves the files exactly as they are |
| HTTPS | Repository settings, Pages | enforced | |
| Matomo tracker | `js/site.js` (`u`) | `https://t.m.julep.io/` | The self-hosted Matomo tracker the analytics script loads from (`js/c.js`) and reports to (`c`); the home and error pages’ Content-Security-Policy names the same host |
| Matomo site ID | `js/site.js` (`setSiteId`) | `2` | This site's ID in Matomo, declared with its URLs in home-ops' Matomo settings |
| Matomo domain | `js/site.js` (`setDomains`, `setCookieDomain`) | `*.julep.io` | Links between its hosts count as internal; the visitor cookie is set for the domain and its subdomains |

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
| `sms-terms/index.html` | One-to-one messaging terms, help and opt-out instructions |
| `sms-privacy/index.html` | SMS data use, sharing and retention |
| `sms.css` | Shared typography, layout and themes for the two messaging pages |
| `404.html` | The not-found page GitHub Pages serves for any other path |
| `js/site.js` | Matomo tracking, loaded by the home and error pages; the 404 page passes `data-page="404"` |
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
- **Matomo records no visits.** In devtools on the live site, Network tab, look for `js/c.js` and `c` from `t.m.julep.io`. `c.js` failing: the tracker host is down or does not resolve (open it in a browser). A CSP error in the console: the host in `js/site.js` and in the home or error page policy differ. `c` answering 400: the site ID names no site. `c` answering 204 proves only that the hit arrived, since Matomo answers 204 to hits it drops too: check that the page's origin is one of site 2's URLs in home-ops' Matomo settings. A visitor's blocker refusing either request is expected; the page is unaffected.
- **Certificate errors.** GitHub issues the certificate for the custom domain; the DNS records for `julep.io` and `www.julep.io` must still point at GitHub Pages.

## Security and privacy

The site publishes a name, a city and an email address, and no phone number.
The SMS pages have no signup form, scripts, analytics or third-party resources.
Keep their canonical URLs stable. Check both pages over HTTPS after each deploy
and verify that the home and error pages link to them.

The home and error pages load self-hosted Matomo from `t.m.julep.io` (`js/site.js`): an async script and a beacon to the same host. It sets first-party cookies on `julep.io` and its subdomains (`_pk_id` for 13 months, `_pk_ses` for 30 minutes, `_pk_ref` for 6 months), keeps visitors' full IP addresses, and does not honour Do Not Track; it records page views, time on page, outlinks, downloads, uncaught JavaScript errors, page-load timings, and the browser's screen resolution and client hints (brand and full version, platform and its version, device model). There is no consent banner and no opt-out control. Nothing else is loaded from another site.

A Content-Security-Policy `<meta>` on the home and error pages allows scripts only from this site and the tracker host, sends beacons and image requests only to them, and limits fonts to this site (`default-src 'none'`; styles are inline, so `style-src 'unsafe-inline'`). Inline scripts stay blocked, which is why the tracking code is a file rather than inline. GitHub Pages can't set response headers, so the policy can't include `frame-ancestors`. Keep `connect-src 'self'`: Lighthouse reads `robots.txt` and `llms.txt` from inside the page and fails those audits without it.
