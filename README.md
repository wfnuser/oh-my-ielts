# Oh My IELTS

A local-first IELTS flashcard app for vocabulary, listening answer words, writing phrases, Task 1 templates, and speaking sentence patterns.

## Features

- Multiple IELTS decks with spaced-repetition progress.
- Local-first study records stored in browser IndexedDB.
- Legacy `localStorage` progress migration on first load.
- No backend, login, API key, or hosted database required.
- Static deployment ready for Netlify.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build is written to `dist/`.

## Netlify

This repo includes `netlify.toml`.

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `22`

## Data

User progress is saved on the user's current browser/device under this site's origin. It does not sync across devices and can be removed if the user clears browser site data.
