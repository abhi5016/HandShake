# Physical Smartphone Testing Checklist

Browser mobile emulation (`390×844` in Chromium) was verified during automated QA, **but real-device verification on a physical smartphone is still pending** until you publish on Replit.

## How to Test Your Live `.replit.app` Link on a Phone

1. Publish your personalized Repl publicly and copy the `https://<name>.replit.app` URL.
2. Open the URL directly on your **iPhone (Safari)** and/or **Android phone (Chrome)**.
3. Verify every flow with thumb gestures:
   - [ ] **Gift Opening:** Ribboned box, `"Open Your Gift"`, welcome note, and `"Step Inside Our Sky"` look crisp with no text cutoff.
   - [ ] **Mobile Bottom Bar:** `Home`, `Memories`, `Letters`, `Play`, and `More` fit above the home indicator / gesture bar without overlapping content.
   - [ ] **Memory Constellation:** Tapping stars in `Sky Map` opens the memory sheet cleanly; switching to `List View` works smoothly; all 8 stars unlock the heart finale.
   - [ ] **Open When Letters:** Wax-sealed envelopes open smoothly inside the bottom-sheet modal and fold back cleanly.
   - [ ] **Love Jar:** `"Pick a Little Love"` pulls notes and `"Save Favorite"` persists after closing/reopening the tab.
   - [ ] **Playroom:** Quiz buttons are easy to tap; Memory Match cards align cleanly in a 4×4 grid.
   - [ ] **Our Future Together:** Adding, editing, checking off, and deleting a custom wish works cleanly with the on-screen mobile keyboard.
   - [ ] **Orientation & Zoom:** Test portrait and landscape; confirm zero horizontal sideways scrolling.
4. If anything feels cramped or broken on your real phone, tell Replit Agent exact tap steps + what happened, fix, and **Republish**.

## Replacing the Preview Cover With a Physical-Phone Screenshot (Optional)

- `submission/handshake-preview.png` (`1800×1200`) currently showcases verified **Chrome mobile-emulated screenshots** (`submission/mobile-screenshot.png` and `docs/screenshots/mobile-constellation.png`).
- If you prefer to showcase a screenshot captured on your physical smartphone instead:
  1. Take portrait screenshots on your phone of the Home page and Memory Constellation.
  2. Replace `submission/mobile-screenshot.png` (and optionally regenerate or design a 1800×1200 3:2 cover image with your phone screenshots).
