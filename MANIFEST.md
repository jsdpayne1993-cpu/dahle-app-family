# Hub all-apps staging tree — built 2026-12-27 evening

Goal: every one of Jack's apps live on the GitHub Pages hub
(repo `jsdpayne1993-cpu/dahle-app-family`, base https://jsdpayne1993-cpu.github.io/dahle-app-family/).

## What's in this folder

- `new-folders/` — **391 new app folders** (298 MB total, no single file over 95 MB), each with an
  `index.html` carrying the exact `DAHLE-INSTALL-BTN` snippet from the Dec 27 flagship pages.
  - 19 full PWAs copied from their Netlify deploy sources (Booked Solid, Build King, Dahle Job Cam,
    Dahle Main Hub, Dahle Marketplace™, DahleDash, Easy Trader, WrenchReels (107 MB), etc.)
  - 151 full built apps copied from their Space `client/dist` builds (relative asset paths, subpath-safe)
  - 204 landing pages for apps with no deployable build in local sources (name + category + install
    button + hub link; their full builds exist only as un-built Space sources)
  - 17 bonus brand-promo apps from the hosting bundle (Billo, Brtr&Pay, Backstage, Castiron Lift, …)
- `ROOT-index.html` — replacement hub home page linking **all 415 app folders**
  (24 already in the repo + 391 new). Drop it in as the repo root `index.html`.

## Inventory math (App HQ tracker, pulled 2026-12-27 via getdashboard)

- 390 apps tracked in App HQ (Jack's "388" + 2 later builds)
- 16 already had folders in the GitHub repo → already live
- 374 built here → every HQ app now has a hub folder ready
- Repo-only folders (ae-life-simulator, auto-tap-pro, dirt-city, engine-removal, kids-tool-learning,
  robot-lab, tool-snap, businesses) were already live and are untouched.

## Why this is NOT pushed yet (the one blocker)

Git push from this machine is not authenticated, and there is no safe workaround from the shell:

- `gh auth status` → not logged into any GitHub host
- No git credential helper / stored HTTPS credentials on this VM
- SSH to github.com (port 22 and ssh.github.com:443) is reset by the network proxy
- HTTPS clone (read) works; HTTPS push needs a credential this VM does not have

## Exactly what's needed to push (pick one)

**Option A — browser upload (how the Dec 27 commits were made):** a browser task signed into
GitHub as jsdpayne1993 uploads `new-folders/*` into the repo root in batches and replaces
`index.html` with `ROOT-index.html`, committing to `main` each batch. 391 folders / 298 MB —
expect several upload batches; GitHub web upload caps at 100 files per batch, so folders with
many files (wrenchreels: 1,120 files) are better done via Option B.

**Option B — token for git CLI:** Jack creates a GitHub personal access token (classic, `repo`
scope) or fine-grained token with Contents read/write on `dahle-app-family`, and provides it
through the Secure Vault (never in chat). Then from a fresh clone:
`git clone https://github.com/jsdpayne1993-cpu/dahle-app-family.git`, copy `new-folders/*` into
the root, copy `ROOT-index.html` over `index.html`, commit in ~6 batches, `git push origin main`.

## After pushing — verify

- https://jsdpayne1993-cpu.github.io/dahle-app-family/ (root lists 415 apps)
- Spot-check the last batch, e.g. /wrenchreels/, /booked-solid-booking-reminders/, /app-creatortm/
  — each should render with the orange "📲 Install This App — Free" button.
