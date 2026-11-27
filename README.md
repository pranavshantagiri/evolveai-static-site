# Evolve.AI / The Archive

Static site for **Evolve.AI**, the AI & ML club of New Horizon College of Engineering,
Department of Artificial Intelligence & Machine Learning, Bengaluru.

> Explore. Empower. Evolve.

## What this repository is

The **built output only**: one self-contained HTML file per page, with CSS and JavaScript
inlined. No build step. It is deployed as-is to GitHub Pages from
`pranavshantagiri/evolveai-static-site` (see Deployment below).

| Repository | What it is |
|---|---|
| `evolveai-static-site` (public) | **This site, live.** GitHub Pages serves `main`. |
| `evolveai-static-backup-2026-11-22` (private) | Backup of the site as it was on 22 Nov 2026. Not live, not edited. |
| `../wordpress-theme` (local folder, not in Git) | The WordPress / CMS version, built from these files by `build.py`. |

Assets live in `assets/` (logo, 29 event photographs, 11 member portraits, 31 period icons).
`EVO.asset(path)` uses the small inlined data-URI map on `index.html` — the frozen Evolution
story reads the logo there — and the plain path elsewhere. `gallery.html` and `team.html` no
longer carry the unused 479 KB logo payload. A few optional `assets/about/*` and
`assets/era/bliss.jpg` hooks are referenced but absent by design; their `<img>` tags fail
silently. `*.backup.html` files are gitignored and are not deployed.

External requests at runtime: Google Fonts on every page; `index.html` additionally loads
GSAP (+ ScrollTrigger, ScrambleTextPlugin) from jsDelivr, Lenis from unpkg, Three.js from
jsDelivr for the head scan. There is no media file and no embed anywhere on the page, and no
background music. Arcade beeps are synthesised with the Web Audio API on one shared
`AudioContext`. `gallery.html` and `team.html` need only the fonts.

## Pages

| File | Page | What it is |
|---|---|---|
| `index.html` | File 001 | The question, then a self-playing scroll story of AI from 1950 to now |
| `gallery.html` | File 003 | **The Archive** — event carousel and photograph lightbox |
| `team.html` | File 004 | **The network** — the club drawn as a neural network |

### `index.html` — File 001

- Autoplaying, scroll-driven story through the eras of AI. After the answer is logged, the
  **Evolution unlocked** stamp lands, holds a readable 2.4-second beat and lifts away; scroll
  and clicks are locked for that beat, the story then starts by itself, and a further 1.4
  seconds of guard keeps a stray wheel or click from stopping it before it is visibly moving.
  After that, input only *pauses* the hand-off — it can no longer disarm it. `Space` is the
  only interaction that can pause or resume the story, and neither press skips, scrolls a
  fixed amount, or activates whatever control has focus.
- **The Evolution/AI scroll animation is otherwise frozen.** Hero, era timelines, autoplay
  pacing, GSAP/ScrollTrigger definitions and pinned sections are off-limits without explicit
  approval. The same rule is written at the top of the hero CSS in `index.html`. The unlock
  hand-off, the Space handler and the ruler's 1991 rise were deliberately reworked on
  2026-11-25 and are described above.
- There is no background music. Only the arcade/terminal beeps make sound.
- The timeline is hidden: click the logo or type `evolve` to reveal it.
- A working terminal overlay opens from the `>_` button (or type `term`). Type `about` for the club's New Horizon College of Engineering
  identity, and `members 2025-26` or `members 2026-27` for a roster (`2026`, `26-27` and
  similar shorthands work too). Naming a page (`archive`, `team`, `join`) hands over a link button and stays
  put; only `cd <page>` navigates. `whoami` tells a real answer apart from one the machine
  guessed for you, and hidden `pranav` launches the playable `PRANAV.exe` Easter egg.
  `arcade` is one cartridge menu with five playable games: Pong, Snake, Flappy Bird, Tetris
  and 2048. Use `1`–`5` or the arrow keys, `Enter` to launch, `Esc` to return to the terminal.
  Tetris is the competition ruleset — 7-bag, SRS kicks, hold, lock delay, level gravity — and takes
  one player or two on the same keyboard, the second player's clears dropping garbage on the
  first. The JOIN stage games are no longer arcade cartridges; they live only under `join/`.
- An About section covers the three verbs — Explore, Empower, Evolve.

### `gallery.html` — File 003, The Archive

- Infinite 3D card-file carousel for three event sets: **Mind Labs** (12 photos), **Code Mates**
  (7) and **CodeFather** (10). Drag, swipe, use the `‹` / `›` buttons, or use the keyboard.
- Selecting a file opens a lightbox with only that event's photographs, a metadata panel and a
  `01 / 12` position counter.
- Also carries the terminal overlay (`>_` or type `term`).

### `team.html` — File 004, The network

- The club as a neural network: committee → board → core team → faculty coordinator.
  Forward/backward "passes" light the layers and wires in order — no moving dots or dash
  particles. HUD counters run only for the length of a pass, and the custom cursor's animation
  loop wakes only while the pointer is active.
- Two views: **network** (the SVG diagram) and **grid**. Reduced-motion users and narrow
  screens start in grid view.
- Year selectors ("weights") change the roster; click a node or grid cell to open its dossier.
- Also carries the terminal overlay (`>_` or type `term`).

### `join/` — File 005, The assessment

- `join/index.html` is the gate, quiz, submission and finale. From the main site use **JOIN US**,
  the terminal `join` command, or `cd join`; all land on this file.
- The three games are `join/stage-1.html`, `join/stage-2.html` and `join/stage-3.html`. They hand
  off in order and then return to `join/index.html?stage3=done` for the intake quiz.
- Stage 3's Phaser bundle and music live in `join/assets/`. Shared site media stays in `assets/`.
- Arcade cartridges 6 and 7 open Stage 3 and Stage 2 directly; `?arcade=1` returns to the arcade.
- Visible labels are only `Stage 1`, `Stage 2`, `Stage 3` and `Intake Test` — no public game titles.
- Flow: gate → Stage 1 → Stage 2 → Stage 3 → intake quiz → submission → 76-second dodge →
  processing → congratulations → certificate → rejection stamp → trollface → return.
- Scoring: Stage 1 is `200 - attempts`, Stage 2 is `100 - deaths`, quiz is `10` per correct;
  total `/400`. Stage 3 is an unscored gate.
- Hidden `evolveai` skips all three stages with perfect clears and auto-solves the quiz.
- The finale always ends in rejection; there is no pass/fail branch.
- Stage 2 has 3 mandatory stages plus 3 optional challenges, procedural graphics, checkpoints,
  coin gating, patrols and `MOVE TO NEXT STAGE`; optional challenges never block the handoff.
- Stage 3 is a beat-locked platform game with cube/ship modes, portals, spikes/blocks/gates,
  practice checkpoints, mute, pause/retry and touch controls. Its music restarts at zero on
  every death, stays playing through restarts, and drives the beat pulse/click from the audio clock.
- If an exact public-game layout is wanted later: get a `.gmd` export or level ID, decode the
  level string, map object IDs to our primitives, convert coordinates to the `BEAT_PX = 180`
  grid, regenerate the level array, supply the MP3, then replay-test.

## Keyboard controls

| Context | Keys | Action |
|---|---|---|
| `index.html` | `Space` | Pause or resume the moving story. Every press is swallowed, so it never skips a page, scrolls a fixed amount, or activates a focused button or link (`Enter` still activates controls). Works during the unlock hand-off too; ignored only while typing in a field, in the arcade or in the case viewer. |
| `index.html` | type `evolve` | Reveal the hidden timeline |
| Any page with a terminal | type `term` | Open the terminal overlay |
| Archive carousel (`gallery.html`) | `←` / `→` | Step between files (focus the deck or a nav button); `Home` / `End` jump to first / last |
| Archive lightbox | `←` / `→` | Step through photographs inside the open file |
| Team network (`team.html`) | focus a node, then `Enter` / `Space` | Open that unit's dossier; arrow keys move focus between nodes |
| Team dossier | `←` / `↑` and `→` / `↓` | Previous / next unit |
| Any overlay | `Esc` | Close the lightbox, dossier or terminal |
| Terminal | `↑` / `↓`, `Tab`, `Enter` | Command history, completion, run |
| Terminal | `pranav` | Hidden Easter egg — playable `PRANAV.exe` |
| Arcade — Tetris P1 | `A`/`D`, `W` (`E` back), `S`, `Q`, `C` (or left `Shift`) | Move, rotate, soft drop, hard drop, hold |
| Arcade — Tetris P2 | `←`/`→`, `↑` (`Enter` back), `↓`, `Space`, right `Shift` | Move, rotate, soft drop, hard drop, hold. In 1-player mode both key sets drive the one well |
| Arcade — Pong | `1` vs CPU, `2` two players; P1 `W`/`S` (or mouse), P2 `↑`/`↓` | Against the CPU every serve goes to the CPU |
| JOIN | `Space` / `↑` / `W` / click / tap | Start and play the stage games |
| Stage 3 | `P` / `R` / `M` | Pause / instant retry / mute |
| Stage 2 arcade | `Esc` | Return to the arcade |

## Local preview

Serve the repository root over HTTP so relative `assets/...` paths resolve:

```powershell
python -m http.server 8765
```

Then open <http://localhost:8765/>, <http://localhost:8765/gallery.html>,
<http://localhost:8765/team.html> and <http://localhost:8765/join/index.html>. Opening the
files with `file://` is not equivalent.
An internet connection is needed for fonts and the libraries used by `index.html`; without
them the pages still render but motion and the head scan degrade.

## Deployment — GitHub Pages (public repo)

Live at <https://pranavshantagiri.github.io/evolveai-static-site/> from the public repository
`pranavshantagiri/evolveai-static-site`: GitHub Pages publishes `main` at the repository root, and
every push to `main` redeploys within a minute or two. `.nojekyll` makes Pages serve the
files exactly as they are. GitHub Pages ignores `_headers` (that file is for Cloudflare).

The WordPress (CMS) version of the site is built separately from these files: see
`../wordpress-theme/README.md`.

## Deployment — private Cloudflare Pages (alternative)

GitHub Pages is not an option for a private repository on a free plan. Cloudflare Pages
connects directly to a private repo and publishes the site publicly, and it applies
`_headers`.

1. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
2. Authorise Cloudflare for `evolveai-static-site` (the app can be limited to this repo).
3. Build settings: **no build command**, output directory **`/`**, production branch **`main`**.
   These files are already the built output; do not point Pages at a subdirectory.
4. Deploy. Every subsequent push to `main` redeploys automatically.

The repository stays private; the published site is public, as with any static host.

## Release & licensing

**v1.0.0 — proprietary. All rights reserved.** See [`LICENSE`](LICENSE). No part of the work
may be copied, modified, distributed, published or reused without prior written permission
from the club. There is **no exceptions file** in this repository — the notice covers v1.0.0
and all later versions unless a different written licence is supplied.

Credits: head scan by Lee Perry-Smith (Infinite-Realities), CC BY 3.0; period desktop icons
by alexh/vintage-icons, MIT. Event photographs and the 2026 roster/portraits come from the
club's official site and team page.

## Troubleshooting

- **GitHub Pages won't enable / 404s.** Expected for a private repo on a free plan. Use
  Cloudflare Pages as above.
- **`git push` over SSH fails.** Use the HTTPS remote and authenticate with the GitHub CLI:
  `gh auth login`, then `gh auth setup-git`. Anonymous HTTPS cannot reach a private repo.
- **Deploy succeeded but assets are missing.** Output directory must be `/` and `assets/`
  must be committed at the repo root. Check with `git ls-files assets` before pushing.
- **Deploy did not update.** Confirm the commit is on `main`; Cloudflare redeploys only from
  the configured production branch.
- **Styles/animation/head look wrong locally.** Check network access and ad blockers: fonts
  come from Google, and GSAP/Lenis/Three.js from jsDelivr/unpkg. `index.html` is the only page
  that needs the script CDNs.
- **`Space` does not pause the story.** Focus may be in a text field, the arcade or the case
  viewer, which keep Space for themselves; click a neutral part of the page first. Both presses
  pause and resume without scrolling — a resumed story starts moving on its own, it does not
  jump, and it can no longer bounce back to the hero.
- **No arcade sound.** Browsers block audio until the page has been clicked or typed on; the
  beeps start working after that first gesture.
- **Team page opens in grid view.** Intentional for reduced-motion settings and screens
  narrower than 720px; switch to **network** in the view control if desired.
- **Missing photos on the About panel or the desktop-era wallpaper.** Those paths are optional
  hooks with no files in the repo; the page is designed to degrade without them.
