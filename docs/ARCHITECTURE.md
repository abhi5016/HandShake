# System Architecture — Our Little Universe

## High-Level Architecture

**Our Little Universe** is a static-first React + TypeScript Single Page Application powered by Vite 8 and Tailwind CSS v4. All personal narrative data resides in a single declarative configuration module (`src/config/universeConfig.ts`), while recipient interactions persist locally in `LocalStorage` with automatic schema normalization and in-memory fallback.

```mermaid
flowchart TD
    Config["src/config/universeConfig.ts\n(Typed Personalization Data)"] --> Context["UniverseProvider\n(src/context/UniverseContext.tsx)"]
    Storage["LocalStorage / Memory Fallback\n(src/utilities/storage.ts)"] <--> Context
    Logic["Pure Domain Logic\n(relationshipTime.ts, universeLogic.ts)"] --> Context

    Context --> Gift["GiftOpeningExperience"]
    Context --> Shell["AppShell + StarfieldBackground"]

    Shell --> Home["HomePage\n(Greeting, Counter, Daily Note)"]
    Shell --> Memories["MemoriesPage\n(SVG Sky Map & List View)"]
    Shell --> Letters["LettersPage\n(8 Wax-Sealed Envelopes)"]
    Shell --> Jar["LoveJarPage\n(Non-Repeating Notes & Favorites)"]
    Shell --> Play["PlayPage\n(Quiz + Memory Match)"]
    Shell --> Future["FuturePage\n(Editable Bucket List)"]
    Shell --> Surprise["SurprisePage\n(Heart Constellation Finale)"]
    Shell --> Settings["SettingsPage\n(Motion, Audio, Reset, Privacy)"]
```

## Routing & Deployment Resilience

- Uses **`HashRouter`** (`#/memories`, `#/letters`, etc.) so refreshing any deep link on Replit Static Deployment, Vite preview, or local static servers never returns a `404 Not Found`.
- Route pages (`MemoriesPage`, `LettersPage`, `LoveJarPage`, `PlayPage`, `FuturePage`, `SurprisePage`, `SettingsPage`) are code-split via `React.lazy` and `Suspense`, keeping the initial JavaScript payload small on mobile connections.

## Key Architectural Decisions

1. **Zero Backend / Zero API Keys:** Eliminates external service downtime, token leaks, and paid tier dependencies while keeping all core interactions instantaneous.
2. **Self-Hosted Static Assets:** Fonts (`public/fonts/*.woff2`), original vector illustrations (`public/illustrations/*.svg`), backdrop artwork (`public/images/celestial-backdrop.jpg`), and ambient audio (`public/audio/celestial-ambient.wav`) are served directly from `public/`.
3. **Strict Input & Storage Safety:** User-added bucket-list text passes through `sanitizeUserText` before storage/rendering, and `normalizeProgressState` recovers gracefully from malformed or partial JSON in `LocalStorage`.
