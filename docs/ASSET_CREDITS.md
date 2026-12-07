# Asset Credits & Attribution — Our Little Universe

All non-personal visual, typographic, and audio assets are bundled locally inside `public/` so the application requires zero third-party runtime image CDNs or API keys.

| Asset Path | Type | Creator / Source | License | Attribution / Modifications |
| :--- | :--- | :--- | :--- | :--- |
| `public/images/celestial-backdrop.jpg` | Raster JPEG (16:9 sky artwork) | Originally generated for *Our Little Universe* using Antigravity `image-generator` | Project-owned original generated asset | Resized/applied at 50% opacity with CSS gradient overlay in `StarfieldBackground.tsx` |
| `public/images/og-cover.png` | Raster PNG (1200×630) | Originally rendered locally via headless Chrome composition from `celestial-backdrop.jpg` & `heart-constellation.svg` | Project-owned original asset | Used for Open Graph / social preview metadata |
| `public/icons/favicon.svg` | Vector SVG | Original SVG illustration created for *Our Little Universe* | Project-owned original asset | Also rendered to PNG icons below |
| `public/icons/apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Raster PNG icons | Rendered locally from `public/icons/favicon.svg` | Project-owned original asset | Standard 180px / 192px / 512px PWA & touch icons |
| `public/illustrations/celestial-gift-box.svg` | Vector SVG | Original SVG illustration created for *Our Little Universe* | Project-owned original asset | Gift opening screen |
| `public/illustrations/wax-seal-envelope.svg` | Vector SVG | Original SVG illustration created for *Our Little Universe* | Project-owned original asset | Open When Letters header |
| `public/illustrations/love-jar.svg` | Vector SVG | Original SVG illustration created for *Our Little Universe* | Project-owned original asset | The Love Jar illustration |
| `public/illustrations/heart-constellation.svg` | Vector SVG | Original SVG illustration created for *Our Little Universe* | Project-owned original asset | Home progress card, Constellation completion, Final Surprise crest |
| `public/illustrations/memories/*.svg` (8 files) | Vector SVG | Original scene illustrations (`spark`, `coffee-table`, `rainy-walk`, `laughter`, `late-night-sky`, `little-ritual`, `adventure`, `quiet-moment`) | Project-owned original assets | Fallback / default artwork for Memory Constellation stars |
| `public/fonts/cormorant-garamond-*.woff2` (4 files) | Web Font (WOFF2) | Christian Thalmann (Catharsis Fonts) via Google Fonts (`fonts.googleapis.com`) | SIL Open Font License 1.1 (OFL) | Self-hosted Latin subset `@font-face` in `src/styles/fonts.css` |
| `public/fonts/plus-jakarta-sans-*.woff2` (4 files) | Web Font (WOFF2) | Tokotype Studio via Google Fonts (`fonts.googleapis.com`) | SIL Open Font License 1.1 (OFL) | Self-hosted Latin subset `@font-face` in `src/styles/fonts.css` |
| `public/fonts/caveat-*.woff2` (2 files) | Web Font (WOFF2) | Impallari Type / Pablo Impallari via Google Fonts (`fonts.googleapis.com`) | SIL Open Font License 1.1 (OFL) | Self-hosted Latin subset `@font-face` in `src/styles/fonts.css` |
| `public/audio/celestial-ambient.wav` | Audio WAV (8s loop, 22.05 kHz) | Originally synthesized via Python harmonic sine-wave DSP (`wave` + `math`) | Project-owned original audio | Optional user-triggered ambient pad (never autoplays) |
| UI Icons (`lucide-react`) | React SVG components | Lucide Contributors (`lucide.dev`) | ISC License | Imported via npm dependency |
