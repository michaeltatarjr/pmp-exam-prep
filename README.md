# PMP exam prep

Offline phone PWA for PMP flashcards, visuals, and definitions.

Live app: [https://michaeltatarjr.github.io/pmp-exam-prep/](https://michaeltatarjr.github.io/pmp-exam-prep/)

Progress stays on the device (`localStorage`). It does not sync with the Cursor canvas.

## Local

```bash
npm ci
npm test
npm run dev
```

Open `http://localhost:5174/`.

## Install on iPhone

1. Open the Pages URL in **Safari** (not Chrome).
2. Share → **Add to Home Screen**.
3. Open the **PMP Review** icon.

Clearing Safari data for the site resets progress.

## Tests

```bash
npm test
npm run lint
```
