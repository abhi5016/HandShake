# Replit Import & Public Deployment Guide — Our Little Universe

> **Challenge Requirement Reminder:** The Handshake *Make an App as a Gift* challenge requires using **Replit** (with **Replit Core** or higher) and **Replit Agent** interactions, publishing publicly to a `.replit.app` URL, and testing the published link on a **physical smartphone**. Local Antigravity development prepares the verified codebase, configuration, and assets, and does not replace those required Replit steps.

## Step 1: Complete Your Personalization First

Before uploading to Replit, edit `src/config/universeConfig.ts` following [`PERSONALIZATION_GUIDE.md`](PERSONALIZATION_GUIDE.md) so zero unresolved template placeholders remain (`Settings -> Personalization Readiness` should report `0` placeholders remaining).

## Step 2: Import or Upload Into Replit

1. Log into your Replit account (verify your Handshake Replit Core offer if applicable, and **review any subscription or deployment charges before confirming**).
2. Create a new Repl by importing your GitHub repository or uploading the contents of `our-little-universe/` (excluding `node_modules/`).
3. Verify `.replit` and `vite.config.ts` are present at the project root:
   - `.replit` configures `modules = ["nodejs-22", "web"]`, static `build = ["npm", "run", "build"]`, `publicDir = "dist"`, and `run = "npm run dev"`.
   - `vite.config.ts` sets `host: '0.0.0.0'`, `port: 5173` / `4173`, and `allowedHosts: true` so `.replit.dev` and `.replit.app` preview URLs never fail host validation.

## Step 3: Install & Verify Locally on Replit

In the Replit Shell (or via Replit Agent):

```bash
npm install
npm run build
npm run dev
```

Confirm the app renders inside Replit's Preview pane with zero errors.

## Step 4: Complete Required Replit Agent Interactions

To follow the Handshake *Build* workflow authentically:

1. Start a new chat with **Replit Agent** inside your Repl using the Handshake starter prompt (customized for your girlfriend's real interests and nickname).
2. Answer Agent's follow-up questions with your authentic non-private details (favorite meals, inside jokes, shared places, memories).
3. Refine `src/config/universeConfig.ts` and any visual/copy tweaks through plain-English messages with Agent, testing the right-hand preview pane after each round.

## Step 5: Review Deployment Settings & Publish Publicly

1. Click **Publish** at the top-right of your Replit workspace.
2. Review any deployment plan or billing notices before clicking Publish.
3. Choose your clean domain prefix (`our-little-universe.replit.app` or similar).
4. Under **Who can access your app**, select **Public** (*Anyone on the internet with the URL*).
5. Click **Publish** and wait for the static build (`npm run build` -> `dist/`) to finish.
6. Copy the live `https://<your-domain>.replit.app` URL.

## Step 6: Test on a Physical Smartphone & Republish

1. Open the actual `.replit.app` link on your own smartphone (iPhone Safari and/or Android Chrome) using [`submission/mobile-testing-checklist.md`](../submission/mobile-testing-checklist.md).
2. Tap through **Open Gift -> Memory Constellation -> Letters -> Love Jar -> Play Quiz -> Future -> Final Surprise**.
3. If anything clips, lags, or feels off on a real touch screen, describe what you tapped, what you expected, and what happened to Replit Agent, fix it, and click **Republish** so the same `.replit.app` URL updates cleanly.
4. Once confirmed on a physical phone, save the actual URL in `submission/project-link.txt` and `submission/gift-sharing-message.txt`.
