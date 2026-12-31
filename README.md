<p align="center">
  <img src="screenshots/hero-banner.svg" alt="Web Dev Study Notebook" width="100%" />
</p>

# Web Dev Study Notebook (`Dummy.html_files`)

**Type:** Learning series — HTML, CSS, JavaScript, and college lab experiments

An interactive course hub unifying the repository's CSS lessons, JavaScript exercises, college lab files, and starter HTML pages into one offline-ready study site with a shared drafting-blueprint design system.

## Screenshots

![Course Hub light mode at 1440px](screenshots/after-hub-1440.png)
![Course Hub dark mode at 1440px](screenshots/after-hub-dark-1440.png)
![Northstar Flow CSS Lesson 12 at 1440px](screenshots/after-northstar-1440.png)
![Demo Dispatch offline News App at 1440px](screenshots/after-news-1440.png)
![Course Hub mobile at 375px](screenshots/after-hub-375.png)

## What it does

- Turns loose tutorial folders and standalone lab files into a single navigable study notebook (`index.html`) with live search, track filters, light/dark theme toggle, and `localStorage` lesson completion tracking.
- Replaces the incomplete `learncss/` folder (`1`, `10`, `11`, and empty assets in `12`) with a full 12-lesson sequence including live interactive controls and a rebuilt responsive Flexbox landing page (**Northstar Flow**, an original fictional practice brand).
- Converts `learnjs/` lessons `1–18` into editable, runnable in-browser playgrounds with captured console output, plus an interactive **Demo Dispatch** news app (`15. News App`) powered by clearly labeled local demo articles.
- Catalogs all **52** college exercises in `Lab Experiments/index.html` and adds hub navigation to `mycoolwebsite/`.

## Features

- **Course Hub (`index.html`)**: Search (`/`), track filters (`All`, `CSS`, `JavaScript`, `Lab Experiments`, `Starter Pages`), dark/light theme, and local completion progress bar.
- **CSS Foundations (`learncss/`, 12 lessons)**:
  - Lessons `1–9`: cascade, specificity scorer, fluid typography, box model visualizer, display/positioning, borders/shadows, pseudo-classes, CSS variables & media queries, CSS Grid.
  - Lesson `10`: demo-only Signup / Sign In form with live validation and password strength meter (no credentials sent or stored).
  - Lesson `11`: interactive Flexbox Playground with live CSS code readout.
  - Lesson `12`: rebuilt responsive Flexbox landing page (**Northstar Flow**) using the existing generic illustrations with third-party company logos omitted.
- **JavaScript Series (`learnjs/`, 18 lessons)**:
  - Editable JS editor with `Run Code`, `Reset Example`, `Copy Code`, and on-page console capture across lessons `1–14` and `16–18` (including live ES module import from `utility.js` in Lesson `17`).
  - Lesson `15`: **Demo Dispatch** offline news app with category tabs, search, native `<dialog>` reader, and zero API keys.
- **Lab Experiments (`Lab Experiments/`)**: Searchable 52-file catalog covering HTML/DOM, objects, loops, and Node.js modules (`node "Lab Experiments/main.js"`).
- **Starter Pages (`mycoolwebsite/`)**: Preserved HTML exercises with hub navigation and demo-only form/contact placeholders.

## Security & privacy cleanup

- **NewsAPI key removed**: The hardcoded API key previously in `learnjs/15. News App/script.js` was removed from `HEAD` and replaced with fictional offline demo articles plus a `.env.example` note explaining why API keys belong on a backend proxy. **Action needed:** revoke/rotate that NewsAPI key because it remains in earlier git history (not rewritten).
- **Student identifiers anonymized**:
  - `Lab Experiments/OCTYPE.html`: Removed the script generating 123 live college-portal student photo URLs and replaced it with 12 fictional `DEMO-001`–`DEMO-012` placeholder cards.
  - `Lab Experiments/11a.html`, `11b.html`, `11c.html`, `11d.html`: Replaced personal names and roll numbers with fictional demo values and fixed broken single-line comments in `11c.html` and `11d.html`.
  - `learncss/10. mini project signup/index.html` and `mycoolwebsite/resume/index.html`: Replaced personal/tutorial contact placeholders (`email`, `tel:`) and external avatar link with safe demo placeholders while retaining tutorial attribution.

## Tech used

- Plain HTML5, CSS3 (custom properties, Grid, Flexbox, `prefers-reduced-motion`), and vanilla ES6+ JavaScript — zero build tools or npm dependencies.
- Local Node.js is only needed for `Lab Experiments/main.js` and `basic-node.js` or running a quick static HTTP server for ES module Lesson `17`.

## Project structure

```text
Dummy.html_files/
├── index.html                  # Course Hub linking all 4 tracks
├── styles.css                  # Shared blueprint light/dark design system
├── hub.js                      # Hub catalog, search, filters, progress bar
├── lesson-nav.js               # Theme toggle, completion state, safe JS runner
├── favicon.svg                 # Custom SVG icon
├── learncss/                   # Complete 12-lesson CSS track (2–9 added, 12 rebuilt)
├── learnjs/                    # 18 interactive JS lessons + offline Demo Dispatch app
├── Lab Experiments/            # 52 original college files + index.html catalog
├── mycoolwebsite/              # Early HTML practice pages + hub nav strips
├── screenshots/                # Verified desktop & mobile QA captures
├── .gitignore                  # Ignores .env files and OS artifacts
└── README.md                   # This file
```

## How to run it

From a fresh clone:

```bash
git clone https://github.com/SnvvSuchandraEtti/Dummy.html_files.git
cd Dummy.html_files
```

- **Quick view**: Open `index.html` in a browser.
- **Recommended (enables ES Module Lesson `17` cleanly)**: Serve locally over HTTP, for example with `npx serve .` or `python3 -m http.server 8000`, then open `http://localhost:8000`.
- **Node.js lab scripts**: Run `node "Lab Experiments/main.js"` or `node "Lab Experiments/basic-node.js"`.

## What was improved

| Before | Now |
|---|---|
| Placeholder `index.html` with lorem ipsum headings | Searchable Course Hub with progress tracking and dark/light themes |
| `learncss/` missing lessons `2–9` and HTML/CSS in `12` | All 12 CSS lessons complete with interactive demos & Northstar Flow |
| `learnjs/` console-only pages + exposed NewsAPI key | Editable in-page runners (1–18), live ES module demo, offline Demo Dispatch |
| Unindexed 52 lab files + student photo URL loop | Searchable `Lab Experiments/index.html` + anonymized `OCTYPE.html` |

## Credits

The original `learncss/`, `learnjs/`, and `mycoolwebsite/` exercises were adapted from [Coding Shuttle](https://www.codingshuttle.com) / Anuj Kumar Sharma web development tutorials. Original assets remain preserved where safe, with third-party company brand logos omitted from the rebuilt Northstar Flow demo page.

## Known limitations

- ES module imports (`learnjs/17`) require serving the folder over `http://localhost` rather than opening `file://` directly.
- Original `Lab Experiments/` files keep their legacy filenames and minimal beginner styling (for example `4b.txt` remains a `.txt` snippet) to preserve history; only files containing personal identifiers or broken comments were edited.
- Older git commits (before this upgrade) remain accessible under the `original-before-upgrade` tag; secrets present in prior history must be revoked on the provider dashboard.
