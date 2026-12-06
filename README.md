# Sessão Aberta

Sessão Aberta is a Portuguese-language film and TV discovery catalogue. It helps viewers decide what to watch and keep a shortlist in their browser. It completes a web development exercise whose course files contain two Bootstrap prototypes. The nested version has a complete home page with two carousels and placeholder pages for films, series and about. The top-level MediaVault-labelled HTML explores tabs and richer cards, but ends mid-section and contains no Bootstrap script. Both historical versions remain available in the repository.

**[Open the live demo](https://davidlopes99.github.io/Desenvolvimento_Web/)**

![Desktop home page with the lighthouse feature and catalogue cards](docs/screenshots/desktop.png)

[Mobile capture](docs/screenshots/mobile.png)

## Features

- Browse six fictional titles as a complete catalogue or by film and series.
- Search titles with or without accents, combine the query with a genre and recover from an empty result.
- Browse the home highlights at your own pace and open shareable title pages.
- Save and remove items in a watchlist. Changes sync between tabs on the same origin and persist across reloads when storage is available.

## Architecture

| Layer | Implementation |
| --- | --- |
| Routes and metadata | Next.js App Router and React. Main routes and six title pages are prerendered at build time. |
| Data | A typed TypeScript catalogue supplies the listing pages and `generateStaticParams`. |
| Interactive features | Small client components handle carousel navigation, filtering and watchlist changes. |
| Storage | `localStorage` with cross-tab updates, invalid-data recovery and an in-memory fallback when browser storage is unavailable. |
| Hosting | GitHub Pages serves the static export. GitHub Actions builds and tests it under the real project URL prefix before deployment. |

A production build needs no API keys or remote font downloads. The original project had no API, database, server actions or authenticated forms. The search and watchlist use browser state, so the demo can keep its full functionality through static hosting. The catalogue contains fictional entries and does not stream media, synchronise lists between devices or retrieve real-time listings.

## Run locally

Use Node.js 22 and npm.

```sh
cd Site1/next-app
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run build` and `npm start` to serve the exported production files on loopback. To reproduce Pages locally, set `NEXT_PUBLIC_BASE_PATH=/Desenvolvimento_Web` in your shell before running both commands.

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The Playwright suite visits all exported product pages, checks search, genre filters, empty results, carousel controls, watchlist persistence and cross-tab updates, direct links and the 404 page. It checks layout at 320, 390, 768, 1280 and 1920 pixels. Automated axe checks cover the home, catalogue and watchlist.

## Original work and credits

The [original coursework commit](https://github.com/Davidlopes99/Desenvolvimento_Web/commit/c9c154c) is authored under the historical alias `MrDemiurgos`, linked by GitHub to `Davidlopes99`. It contains the original film and series exercise and the initial Next.js scaffold. The original materials remain in [Trabalho1](Trabalho1). Bootstrap was used in that exercise. React and Next.js provide the current application.

The later AI-assisted portfolio update implemented the finished Next.js catalogue using the same premise, including its interface, interactions, artwork and tests. Historical poster files have no verified reuse record and stay outside the deployed export. The demo uses purpose-made fictional visuals. [Artwork and source notes](ARTWORK.md)
