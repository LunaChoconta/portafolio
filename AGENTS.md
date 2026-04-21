# AGENTS.md

## Project

Static HTML/CSS/JS portfolio for Luna Alexandra Choconta Celis — multimedia engineer and creative artist.

## Files

- `index_8.html` — main page (entrypoint)
- `style.css` — all styles
- `script.js` — all interactivity (cursor, stars, reveal, video controls, lightbox)
- `img/` — all assets (images, video files, GIFs)

## Preview

Open `index_8.html` directly in a browser. No build step required.

## Adding content

- **Project card** — add a `.card` inside a `.grid` in the matching `<section>`.
- **Wide card** — add a `.wide-card` inside `.wide-wrap` for two-column layout (media + info).
- **Illustration** — add a `.gal-item` inside `.gallery`.
- **Game jam** — add a `.jam-card` inside `.jam-grid`.
- All images should get the `.zoomable` class for lightbox support.
- Videos go in `.video-wrap` containers with the `<video>` tag; the play overlay is hidden by CSS and JS auto-generates controls.