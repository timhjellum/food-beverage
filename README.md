# Food & Beverage — Case Study

Combined case study for Boston Market, Old Chicago, Rock Bottom and Red Robin.

## Run

    npm install
    npm run serve     # dev server
    npm run build     # production build into dist/

## Adding the artifacts

Each placeholder in `index.html` is a `<div class="ph">` with a `PLACEHOLDER` comment above it
naming the file it expects. To swap one in:

1. Put the file in `src/images/` (e.g. `src/images/old-chicago.webp`).
2. Uncomment its `import` line in `src/script.js` (this copies it into `dist/images/`).
3. Replace the placeholder `<div class="ph" …>…</div>` with
   `<img src="images/old-chicago.webp" width="…" height="…" alt="…" loading="lazy">`.
   For the hero, use `<img class="hero__photo" src="images/hero.jpg" alt="…">`.

## Deep links

`#boston-market`, `#old-chicago`, `#rock-bottom` and `#red-robin` open that brand's tab,
so the old case-study URLs can redirect to their chapter.
