# MASSTAB Studio — Next.js website

A real multi-file Next.js / React / TypeScript / Tailwind CSS / Framer Motion project, based on the available MASSTAB Next.js source rather than a single-file HTML mockup.

## Run on Windows
1. Install Node.js 20.9 or newer.
2. Extract this folder.
3. Open `masstab-studio` in VS Code.
4. Open Terminal → New Terminal and run:

```powershell
npm.cmd install
npm.cmd run dev
```

5. Open http://localhost:3000/en

## Included
- Existing immersive animated home hero and motion components
- Armenian, English and Russian interface dictionaries
- Projects, Services and Contact pages
- Uploaded MASSTAB photographs in `public/images/`
- Supplied logo preview PNG and original PDF
- Clickable phone, email and Instagram links

## Edit
- `src/content/site.ts` — contact and brand settings
- `src/content/projects.ts` — homepage featured project order
- `src/i18n/dictionaries/` — language copy
- `public/images/` — website images

## Validation
This archive has not been executed in a browser in this environment. After installing dependencies, run `npm.cmd run typecheck` and `npm.cmd run build` before publishing. Keep the original source photos backed up.
