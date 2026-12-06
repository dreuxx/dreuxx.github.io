# dreuxx.github.io

Personal site of Giovanny Rodríguez: Live at <https://dreuxx.github.io>.

## Edit the content

All text lives in `src/data.js`: profile, measurements, highlights,
projects, Kaggle record, experience, education, and skills. The
components only lay it out.

Every chart is drawn from the `measures` object in `src/data.js` by
`src/components/Measure.jsx`. Bars start at zero and share one scale per
chart. Take every number from the resume; `value` is what gets drawn,
and `text` is what gets printed next to it (rounded as on the resume).

Search engines read the metadata in `index.html` (title, description,
Open Graph tags and the JSON-LD block with the medals) and
`public/sitemap.xml`. When a medal or a number changes, update the
JSON-LD `award` list and the sitemap's `lastmod` too.

The hosted resume is `public/Giovanny_Rodriguez_CV.pdf`. Replace the file
to update it; keep the name so every link still works.

The link preview `public/og.png` is rendered from `scripts/og.html`. Its
numbers and bar widths are written by hand, so update them when the kernel
or decode-step numbers in `src/data.js` change:

```bash
npm run og   # needs Playwright with Chromium installed
```

## Run and deploy

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run lint
npm run build    # builds dist/ and prerenders the page into dist/index.html
npm run deploy   # builds, then publishes dist/ to the gh-pages branch
```

GitHub Pages must serve from the `gh-pages` branch, root folder
(Settings → Pages → Deploy from a branch). `.github/workflows/ci.yml`
runs lint and build on every push to `main`.

## Stack

React 18 and Vite. The page is prerendered at build time
(`src/entry-server.jsx`, `scripts/prerender.mjs`), so its content is in
the HTML without JavaScript; React then hydrates it. One self-hosted,
preloaded font. Charts are hand-written HTML tables and CSS. No trackers
and no third-party requests at runtime.

Instrument Sans © The Instrument Sans Project Authors, SIL Open Font
License 1.1, via Fontsource.
