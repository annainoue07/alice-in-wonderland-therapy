# Alice Zhang Therapy

Bilingual (English / 简体中文) website for a marriage and family therapy practice.
Built with [Astro](https://astro.build) — static HTML output, no client framework.

## Status

All four pages are built in both languages: Home, About, Services, Contact.
`/privacy` is still a placeholder page awaiting the real policy text.

See `docs/update-prompt.md` for the working spec — standing design and content
constraints, confirmed facts, and what changed in each pass.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Static build into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run check` | TypeScript + Astro diagnostics |
| `npm run check:todo` | **List every placeholder still needing real information** |

## Filling in the real content

Nothing on this site was invented. The Psychology Today and Headway profiles are
bot-protected and could not be read, so every professional fact is a labelled
placeholder.

Two kinds of marker:

- **`[TODO: ...]`** — a missing fact. Renders with a dashed yellow highlight on
  the page. The highlight disappears by itself once you replace the text.
- **`CONFIRM` chip** — real content from two sources that disagreed. Currently
  on Narrative Therapy and EFT in the therapy-methods list: the structured
  methods list named one, her written bio named the other, so both are shown
  until Alice confirms or trims. Methods are a credentials claim — do not launch
  without her sign-off.

Run `npm run check:todo` at any time for the outstanding list.

### Where things live

```
src/
  config/site.ts        ← Facts: contact, credentials, insurance, booking links
  i18n/ui.ts            ← Every visible string, English + Chinese
  i18n/utils.ts         ← Locale detection, path helpers, hreflang
  styles/global.css     ← Design tokens (colour, type, spacing, radius)
  layouts/BaseLayout.astro
  components/
    Header.astro  Footer.astro  LanguageSwitcher.astro
    Fill.astro          ← Renders a value, highlighting it while it is a TODO
    Icon.astro
    sections/           ← The six Home page sections
  pages/
    en/index.astro      ← Home (English)
    zh/index.astro      ← Home (Chinese)
    [lang]/[page].astro ← TEMPORARY stubs, delete in pass 2
```

Most edits only touch **`src/config/site.ts`** (facts) and **`src/i18n/ui.ts`**
(words). Components read from both and should rarely need changing.

### Adding the portrait

Save the photo as **`src/assets/portrait.jpg`** (`.jpeg`, `.png`, `.webp`, `.avif`
also work). It appears in the hero automatically — no code change needed.

Astro resizes it to 400/600/900px, converts it to webp, and sets `width`/`height`
so the page does not shift while it loads. That optimisation is the reason it
goes in `src/assets/` rather than `public/`, which serves files untouched.

Portrait orientation, roughly 5:6, at least 900px wide. See
`src/assets/README.md`.

## Bilingual notes

- URLs are `/en/...` and `/zh/...`. `/` redirects to `/en/`.
- The language switcher keeps you on the same page (`swapLangPath`).
- Every page emits `hreflang` tags for both locales plus `x-default`, so Google
  indexes the English and Chinese versions separately.
- Adding an English string without its Chinese counterpart **fails
  type-checking** — see the parity check at the bottom of `src/i18n/ui.ts`.
- Latin text uses self-hosted Lora + Nunito Sans. Chinese deliberately falls back
  to high-quality system faces (PingFang SC, Microsoft YaHei) rather than
  downloading a multi-megabyte CJK webfont.

## Accessibility

- All text colours meet WCAG AA (4.5:1) against their background.
- Skip link, visible focus rings, `aria-current` on the active nav item.
- Animations are disabled under `prefers-reduced-motion`, and all content is
  visible with JavaScript turned off.

## Privacy

There is no contact form by design. Clinical and intake information is directed
to the secure booking platforms instead, so no personal health information is
ever collected by this site.

## Deploying to Cloudflare Pages

Static output, so no adapter is needed.

- Build command: `npm run build`
- Output directory: `dist`

Before launch, set the real domain in `astro.config.mjs` (`site:`) — it drives
canonical URLs, `hreflang` and the sitemap.
