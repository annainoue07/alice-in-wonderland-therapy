# Images

Put **`portrait.jpg`** here (`.jpeg`, `.png`, `.webp` and `.avif` also work) and
it appears in the Home page hero automatically — no code change needed.

Guidance for the portrait:
- Portrait orientation, roughly 5:6. The frame crops to that ratio.
- At least 900px wide so it stays sharp on retina screens.
- Face positioned slightly above centre; the organic frame softens the corners.

Astro resizes it, converts it to webp, and emits width/height so the page does
not shift while it loads. Files in this folder are processed at build time —
that is why they go here rather than in `public/`.
