# Image placement

The site uses original studio photographs. Keep the originals; replace or add files only when you have a new approved image.

## Homepage hero
- `site/hero.jpg` — selected hero photograph (`_MG_9468.JPG`).

## Project galleries

Add approved project photographs to the matching folder:
`projects/project-01/` through `projects/project-06/`.

The generator includes every `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, and
`.mp4` file from each folder in that project's gallery. It preserves filenames
and creates URL-encoded paths in `src/generated/project-image-manifest.ts`.
`cover.jpg` is used as the project thumbnail when present; otherwise, another
`cover` image or the first image is used. Videos are not used as thumbnails;
they appear inline with the images and use native playback controls.

Run `npm run generate:project-images` to regenerate the manifest manually.
The development and production build scripts run the generator automatically.
