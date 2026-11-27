# Asset manifest — Evolve.AI / The Archive

Static site assets only: no build step, no CDN. Files are served relative to the HTML root and resolved through `EVO.asset(path)` (inline `EVO.assetMap` data-URI when present, otherwise plain path). All 72 asset files are tracked in git.

## Folders

| Path | Files | Purpose | Naming convention |
|---|---:|---|---|
| `assets/logo.png` | 1 | Club logo: favicon (`data-asset`), File 001 logo button, footer brand, and the traced SVG head in `index.html`; also the favicon on the other pages. | single fixed name |
| `assets/gallery/` | 29 | Event photographs that drive the Archive detections in `gallery.html` (also in `gallery.backup.html` / `gallery.events.backup.html`). Split by event: `mindlabs-01..12.jpg` (12, Mind Labs / Workshops, 2023-12), `codemates-01..07.jpg` (7, Code Mates / Workshops, 2024-05), `codefather-01..10.jpg` (10, CodeFather / Hackathons, 2024-06). | `<event-slug>-NN.jpg`, two-digit zero-padded sequence, lowercase, hyphenated |
| `assets/team/` | 11 | Cropped member portraits used by `team.html` (neural-network nodes and detail cards) and a subset reused in the `index.html` easter-egg portraits. | `<firstname>.webp` (lossless), lowercase, no separators (e.g. `saqib.png`, `yashaswini.png`) |
| `assets/icons/` | 31 | Period desktop icons (alexh/vintage-icons, MIT) used by the desktop-era UI in `index.html`. | `<object>_<variant>.png`, lowercase with underscores; trailing digit selects artwork variant/size, e.g. `computer_0..3.png`, `modem_0..3.png` |

Total: **72 files** (1 + 29 + 11 + 31), 4,938,749 bytes (~4.94 MB / 4.71 MiB).

## How references work

- `index.html` inlines all 31 icon PNGs plus the logo as base64 in `EVO.assetMap` (`assets/icons/*.png`, `assets/logo.png`), so the desktop UI never depends on separate image requests. `gallery.html` / `team.html` (and backups) inline only the logo. `EVO.asset()` falls back to the literal path when no map entry exists, so the files on disk remain the source of truth.
- Gallery photos are listed by bare filename in the `file:` fields of the data array in `gallery.html` and prefixed at render time with `assets/gallery/`.
- Team portraits are listed as `photo: "assets/team/<name>.webp"` (2025-26) and `photo: "assets/team/2026-27/<name>.webp"` (2026-27) in the `team.html` data array. They are **lossless** WebP — pixel-identical to the PNG cutouts they replaced, about 40% smaller. Gallery photographs, posters and About photos are left as the original JPEGs, untouched.
- `<link rel="icon">`, the logo buttons, and the optional About photos use `data-asset="assets/..."` attributes.

## Reference audit (read-only grep of all six HTML files)

- **Orphan files (on disk, never referenced): none.** All 29 gallery photos, 11 team portraits, 31 icons and the logo are referenced at least once.
- **Missing gallery/team/icon files: none.** Every filename in the data arrays and asset maps exists on disk.
- **Referenced but absent (optional photos, no folders exist):**
  - `assets/about/01.jpg`, `assets/about/02.jpg`, `assets/about/03.jpg` — `index.html` "About" panel photos; each `<img>` has `onerror="this.remove()"`, so the layout degrades cleanly without them.
  - `assets/era/bliss.jpg` — `index.html` optional wallpaper; guarded by an `onerror`/`WALLIMG = false` check that falls back to the procedurally drawn canvas scene.
  - These are intentional optional hooks, not broken required assets. Adding real photos at those paths would light them up without code changes.
- Three `*.backup.html` files are gitignored but still reference the same asset set; no assets are exclusive to backups.

## Maintenance notes

- Keep filenames lowercase and keep gallery sequence numbers contiguous when adding/removing event photos; the data arrays must be updated in step.
- The base64 `EVO.assetMap` blobs embedded in the HTML are generated snapshots: after replacing any icon or the logo, re-inline the new bytes in every HTML page (or rely on the path fallback while updating).
- No binaries were modified as part of this inventory.
