# Our Little Universe — A Personalized Interactive Digital Gift

> *Every little moment, a star in our story.*  
> Crafted by **Abhishek** for the **Handshake — Make an App as a Gift** challenge.

![Our Little Universe Handshake Cover](submission/handshake-preview.png)

---

## Project Overview & Purpose

**Our Little Universe** is a mobile-first, interactive digital gift web application built in React and TypeScript to feel like opening a handcrafted celestial keepsake rather than a generic webpage. Every detail—nickname, palette, shared memory stars, wax-sealed *Open When* letters, *The Love Jar* notes, quiz questions, daily messages, and future wishes—reads from a single centralized typed configuration file (`src/config/universeConfig.ts`).

> **Current Personalization Status:** Because authentic personal details were not supplied during build time, this repository ships with **clearly marked editable template placeholders** (`isPlaceholder: true`) and hides the live relationship counter (`relationshipStartDate: null`) so no personal memories, dates, or photos are fabricated. Follow [`docs/PERSONALIZATION_GUIDE.md`](docs/PERSONALIZATION_GUIDE.md) before publishing to Replit.

---

## Actual Application Screenshots

| Cinematic Gift Opening | Desktop Home |
| :---: | :---: |
| ![Gift Opening](docs/screenshots/gift-opening.png) | ![Desktop Home](docs/screenshots/desktop-home.png) |

| Interactive Memory Constellation | Open When Letters |
| :---: | :---: |
| ![Memory Constellation](docs/screenshots/memory-constellation.png) | ![Open When Letters](docs/screenshots/open-when-letters.png) |

| The Love Jar | Relationship Quiz |
| :---: | :---: |
| ![Love Jar](docs/screenshots/love-jar.png) | ![Relationship Quiz](docs/screenshots/relationship-quiz.png) |

| Our Future Together | Secret Final Surprise |
| :---: | :---: |
| ![Future Bucket List](docs/screenshots/future-bucket-list.png) | ![Final Surprise](docs/screenshots/final-surprise.png) |

| Mobile Viewport (390×844) | Mobile Constellation |
| :---: | :---: |
| ![Mobile Home](docs/screenshots/mobile-home.png) | ![Mobile Constellation](docs/screenshots/mobile-constellation.png) |

---

## Implemented Features

- **Cinematic Gift Opening (`GiftOpeningExperience`)**: Animated celestial gift box (`"A little universe, made just for you."`), skip-animation button, LocalStorage memory of opening state, and replay option from Home & Settings.
- **Personalized Home Page (`HomePage`)**: Recipient greeting, tagline, interactive heart-constellation progress preview, featured next star, Inside Jokes corner, Daily Little Surprise, conditional Live Relationship Counter, and card grid to every experience.
- **Live Relationship Counter (`RelationshipCounterCard` & `relationshipTime.ts`)**: Computes total days, years/months/days, today's clock, and next anniversary countdown across leap years, month boundaries, and time zones—and **gracefully hides itself** whenever `relationshipStartDate` is `null`, invalid, or unapproved.
- **Our Memory Constellation (`MemoriesPage`)**: Signature interactive star map (`Sky Map`) plus accessible `List View` toggle, keyboard navigation, constellation line illumination as stars are discovered, bespoke SVG scene illustrations (or approved personal photos with fallback), and heart-constellation unlock celebration when all stars are illuminated.
- **Open When Letters (`LettersPage`)**: 8 interactive wax-sealed envelopes (`miss me`, `sad`, `stressed`, `motivation`, `cannot sleep`, `happy`, `smile`, `appreciation`) with modal reveal and discovered-envelope tracking.
- **The Love Jar (`LoveJarPage`)**: Illustrated apothecary glass jar with non-repeating `"Pick a Little Love"` draws until exhausted, `"Refill the Jar"` reset, and persistent favorites list.
- **Playroom (`PlayPage` & `MemoryMatchGame`)**:
  - *"How Well Do You Know Our Universe?"* multiple-choice quiz with progress bar, warm non-judgmental feedback, replay, and surprise unlock upon completion regardless of score.
  - *Constellation Memory Match* 4×4 card-flip mini-game with move counter, optional timer toggle, restart, and LocalStorage best score.
- **Our Future Together (`FuturePage`)**: Interactive bucket list supporting completion toggles, filtering (`All`, `To Dream`, `Completed`), adding new items, editing/deleting locally added items, and clear LocalStorage scope disclosure.
- **Daily Little Surprise (`DailySurpriseCard`)**: Deterministic date-based message selection in the configured IANA timezone with reveal interaction and Save-to-Favorites toggle.
- **Secret Final Surprise (`SurprisePage`)**: Unlocks automatically after discovering every memory star **or** completing the quiz; presents the glowing heart constellation and closing letter.
- **Settings & Accessibility (`SettingsPage`)**: System/Reduced/Full motion selector, optional non-autoplaying synthesized chimes & ambient WAV pad, saved favorites overview, readiness checklist, privacy explanation, and confirmed LocalStorage reset.

---

## Technology Stack

- **Frontend:** React 19, TypeScript 5.8, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation & Icons:** Framer Motion 12, Lucide React
- **Routing & State:** React Router 7 (`HashRouter`), React Context + `LocalStorage` persistence with safe memory fallback
- **Testing & Quality:** Vitest 4, React Testing Library, Playwright + Chrome, ESLint 10, TypeScript `tsc`

---

## Project Structure

```text
our-little-universe/
  src/
    components/       # Reusable UI (AppShell, StarfieldBackground, AccessibleModal, etc.)
    pages/            # Route views (Home, Memories, Letters, LoveJar, Play, Future, Surprise, Settings)
    hooks/            # useUniverse context hook
    context/          # UniverseProvider state & LocalStorage sync
    config/           # universeConfig.ts (centralized typed personalization)
    utilities/        # relationshipTime.ts, storage.ts, universeLogic.ts, sound.ts
    styles/           # Tailwind v4 + self-hosted WOFF2 @font-face declarations
    types/            # Strict TypeScript interfaces
    tests/            # Vitest unit & component tests
  public/
    images/           # Celestial watercolor backdrop & Open Graph cover
    illustrations/    # Handcrafted SVG gift box, wax envelope, love jar, heart & 8 memory scenes
    icons/            # Favicon SVG & PNG app icons
    fonts/            # Self-hosted Latin WOFF2 fonts (Cormorant Garamond, Plus Jakarta Sans, Caveat)
    audio/            # Original synthesized celestial ambient loop (WAV)
  tests/e2e/          # Playwright end-to-end & 11-width responsive suite
  docs/               # Full project documentation & captured screenshots
  submission/         # Handshake submission copy, checklists, mobile screenshot, 1800x1200 preview
  dist/               # Built production static bundle
  .replit             # Replit runtime & static deployment config
```

---

## Local Installation & Commands

```bash
npm install
npm run dev        # Starts Vite dev server at http://0.0.0.0:5173
npm run build      # Type-checks and builds production assets to dist/
npm run preview    # Serves production build at http://0.0.0.0:4173
npm run typecheck  # Runs tsc --noEmit
npm run lint       # Runs ESLint across all source files
npm run test       # Runs Vitest unit & component suite (16 tests)
npm run test:e2e   # Runs Playwright end-to-end & viewport QA suite
```

---

## Personalization, Deployment & Documentation

- **Customize Content:** See [`docs/PERSONALIZATION_GUIDE.md`](docs/PERSONALIZATION_GUIDE.md) and edit `src/config/universeConfig.ts`.
- **Replit Import & Public Publishing:** See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for Replit Agent prompts, billing check, `.replit.app` publishing, and physical smartphone verification.
- **Test Results:** See [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md).
- **Asset Licensing & Attribution:** See [`docs/ASSET_CREDITS.md`](docs/ASSET_CREDITS.md).
- **Privacy & Security:** See [`docs/PRIVACY.md`](docs/PRIVACY.md).
- **Handshake Submission Checklist:** See [`docs/CHALLENGE_CHECKLIST.md`](docs/CHALLENGE_CHECKLIST.md) and [`submission/submission-checklist.md`](submission/submission-checklist.md).

---

## Known Limitations & Future Improvements

- **Browser-Local Persistence:** Progress, favorites, and custom bucket-list entries live in `LocalStorage` on the recipient's device and do not sync across phones/browsers without adding an optional backend database.
- **Static Public Visibility:** All frontend text ships in the client bundle; `noindex` discourages search indexing but does not password-protect or hide entries from anyone who has the public `.replit.app` link.
- **Pending Manual Steps:** Replacing template placeholders in `src/config/universeConfig.ts`, running the required Replit Agent build/refinement prompts, deploying publicly on Replit, testing on a physical smartphone, sending the gift link, and submitting on Handshake remain for Abhishek to complete before the December 7, 2026 deadline.
- **Future Improvements:** Downloadable keepsake star-map postcard export (PNG/PDF), optional password/passcode gate if backed by a lightweight server, and collaborative guest notes from close friends.

---

**Author:** Abhishek
#   H a n d S h a k e  
 