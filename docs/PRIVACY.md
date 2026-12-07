# Privacy & Security Practices — Our Little Universe

## Public Deployment Awareness

When published on Replit with **Public** access and submitted to the **Handshake Showcase**, **anyone with the `.replit.app` URL (including competition reviewers) can inspect the application and its compiled client bundle**.

Accordingly:

1. **No Private or Sensitive Personal Data:** Do not place home addresses, phone numbers, personal emails, passwords, financial data, API secrets, or private photographs inside `src/config/universeConfig.ts` or `public/`.
2. **Conditional Relationship Date:** `relationshipStartDate` defaults to `null` so the live relationship counter remains hidden unless explicitly approved for public sharing.
3. **Zero Backend Secrets / Zero Tracking:** The app requires no API keys, accounts, cookies, or third-party analytics scripts.
4. **Search Engine Metadata (`noindex`) Limitation:** `index.html` includes `<meta name="robots" content="noindex, nofollow" />` to discourage search engine crawling. **Note:** `noindex` does *not* make the site private or restrict direct URL access.
5. **Hidden Frontend Content Is Public:** Content unlocked via the Memory Constellation or Quiz (such as the Secret Final Surprise) is shipped inside the static frontend bundle and should still remain comfortable for public viewing.
6. **LocalStorage Behavior & Input Sanitization:**
   - Recipient progress (discovered stars, opened letters, favorites, quiz completion, motion/sound settings, and custom bucket-list entries) is saved strictly inside the visitor's own browser `LocalStorage` under `our-little-universe:progress:v1`.
   - User-entered bucket-list strings pass through `sanitizeUserText` (stripping `<` and `>` characters and capping length), and React renders all text safely without `dangerouslySetInnerHTML`.
   - Corrupted or blocked `LocalStorage` automatically recovers to defaults with an in-memory fallback.
