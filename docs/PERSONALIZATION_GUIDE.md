# Personalization Guide — Our Little Universe

Every customized detail in the app is driven by one TypeScript file:

- **`src/config/universeConfig.ts`**

> **Important:** Before publishing publicly on Replit and submitting to Handshake, replace every `[Template ...]` placeholder and flip each `isPlaceholder: true` flag to `false` (and `recipientNicknameIsPlaceholder: false`).

## Step-by-Step Editing Checklist

1. **Nickname & Sign-off**
   - Update `recipientNickname` with her approved nickname and set `recipientNicknameIsPlaceholder: false`.
   - Confirm `senderName` (`"Abhishek"` or your preferred sign-off).

2. **Relationship Start Date (Optional & Public-Safe)**
   - Keep `relationshipStartDate: null` if you prefer not to publish your anniversary date on a public link—the live relationship counter hides cleanly.
   - To enable the counter, set `relationshipStartDate: "YYYY-MM-DD"` (for example, `"2024-06-14"`) and confirm `timeZone` (e.g., `"Asia/Kolkata"`, `"America/Los_Angeles"`).

3. **Favorite Colors (`themeColors`)**
   - Adjust the hex values in `themeColors` if you want to shift the accent palette toward her favorite colors while maintaining high text contrast against `#0B1026`.

4. **Our Memory Constellation (`memories`)**
   - Edit the 5–10 star objects with real titles, public-safe season/date labels, and 1–3 sentence descriptions.
   - Remove `isPlaceholder: true` (or set to `false`) on each finished star.
   - **Optional Approved Photos:** Place public-safe `.jpg`/`.webp` photos in `public/images/memories/` and add:
     ```ts
     photo: {
       src: '/images/memories/example.jpg',
       alt: 'Descriptive alt text',
       caption: 'Optional short caption',
     }
     ```
     If omitted (or if an image fails to load), the bespoke SVG illustration renders automatically.

5. **Inside Jokes, Open When Letters, Love Jar, Quiz, Bucket List & Daily Messages**
   - Replace each template item with authentic moments, comfort foods, hobbies, and favorite places.
   - Ensure each `quizQuestions[i].correctIndex` matches the 0-based index of the correct answer in `options`.
   - Set `finalSurprise.isPlaceholder = false` once you personalize your closing letter.

6. **Verify Before Publishing**
   Run `npm run typecheck && npm run test && npm run build` and check **Settings -> Personalization Readiness** in the running app until `Editable template items remaining` reads `0`.
