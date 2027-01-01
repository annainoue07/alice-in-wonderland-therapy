# Repository instructions

Alice Zhang Therapy — a bilingual static Astro site. This file is binding for
anyone working in this repo, human or agent. Read it before making changes.

---

## 1. Branching — never work on `main`

`main` is the production branch. A push to `main` deploys to the live site at
the custom domain, where prospective therapy clients will see it.

**Never commit to `main`. Never push to `main`. Never merge a pull request.**

Changes reach `main` one way only: through a pull request that the repository
owner merges themselves. Claude opens and updates pull requests; clicking Merge
belongs to the owner, always.

Every change starts on its own branch:

```bash
git checkout main
git pull
git checkout -b <type>/<short-description>
```

Use a descriptive name so the branch explains itself in the Cloudflare
dashboard and in the preview URL:

| Prefix | Use for | Example |
| --- | --- | --- |
| `feat/` | New pages, sections, features | `feat/blog-page` |
| `fix/` | Bug fixes | `fix/mobile-nav-overflow` |
| `content/` | Copy, translations, real facts replacing placeholders | `content/add-license-number` |
| `chore/` | Config, tooling, docs, dependencies | `chore/deployment-workflow-docs` |
| `design/` | Visual changes | `design/hero-spacing` |

One logical change per branch. A branch mixing a content update with a config
change is harder to review and harder to roll back.

---

## 2. Before every push

All three must pass. Do not push a branch that fails any of them.

```bash
npm run check       # TypeScript + Astro diagnostics — must be 0 errors
npm run build       # must complete; note the page count
npm run check:todo  # review what is still placeholder
```

`npm run build` should report **10 pages**. A sudden change in that number means
routing broke — investigate before pushing.

---

## 3. Deployment and preview flow

```
 branch push ──► Cloudflare preview build ──► preview URL
      │                                            │
      └─────────► pull request ◄───────────────────┘
                       │
              owner reviews the preview
                       │
              owner clicks Merge ──► main ──► production
```

1. Push the branch: `git push -u origin <branch>`
2. Wait for the Cloudflare preview deployment to finish.
3. Open a pull request and post the preview URL in it.
4. **Tell the owner the preview URL** and say what to look at.
5. **Wait for explicit approval.** Silence is not approval.
6. **The owner merges the pull request. Claude never merges.**

### Why a pull request, when the preview does not need one

Cloudflare builds every non-production branch on push, so a preview appears
with or without a pull request (see section 4). The pull request exists for a
different reason.

Merging locally would mean:

```bash
git checkout main && git merge <branch> && git push origin main
```

— a direct push to `main`, which rule 1 forbids. Merging through GitHub keeps
the merge server-side, so a feature branch stays the only thing Claude ever
pushes. It also records the diff, the preview link and the approval somewhere
auditable, rather than leaving approval in a chat log.

**Never merge or deploy unapproved changes to production.** If a preview build
fails, fix it on the same branch and push again — never bypass it by merging.

### Reviewing a preview

Check both languages and both widths before asking for approval:

```
/en/  /en/about  /en/services  /en/contact
/zh/  /zh/about  /zh/services  /zh/contact
```

Confirm the language switcher keeps you on the same page, and that no
`[TODO: ...]` placeholder has been presented as a real fact.

---

## 4. Cloudflare configuration

This repo deploys on **Cloudflare Workers Builds** (not Pages), connected to
`annainoue07/alice-in-wonderland-therapy`. Each build runs two steps: a build
command, then a deploy command that invokes Wrangler.

| | Production | Preview branches |
| --- | --- | --- |
| Build command | `npm run build` | `npm run build` |
| Deploy command | `npx wrangler deploy` | `npx wrangler preview` |
| Root directory | `/` | `/` |

Production branch is `main`. Builds for preview branches are enabled.

### Why `wrangler.jsonc` is required

The site is static Astro. `npm run build` emits plain HTML, CSS and images into
`dist/` with no server runtime and no adapter — so this is an **assets-only
Worker**: it serves files and runs no code.

`wrangler.jsonc` is what tells Wrangler that. Without it the build succeeds and
the deploy step fails with:

```
✘ [ERROR] Missing entry-point to Worker script or to assets directory
```

That error means Wrangler found no configuration, not that the build broke.

Three things in that file are load-bearing:

- **No `main` key.** Adding one makes Wrangler look for a Worker script that
  does not exist here, and the deploy fails.
- **`previews: {}` must be present**, even though it is empty. `wrangler
  preview` refuses to run without it.
- **`name` must exactly match the existing Worker.** A different name silently
  creates a *second* Worker, deploys there, and leaves the custom domain on the
  original — the deploy reports success while the live site never updates.

`dist/` stays in `.gitignore`. Cloudflare builds it; it is never committed.

### How previews are triggered

Workers Builds watches the repository's branches directly. **Pull requests are
not the trigger** — the branch push is:

| Push to | Pipeline | Command | Result |
| --- | --- | --- | --- |
| `main` | Production | `npx wrangler deploy` | the live site |
| any other branch | Previews Base | `npx wrangler preview` | a preview URL |

The preview hostname is built from the branch name, with `/` replaced by `-`:

```
branch:  chore/deployment-workflow-docs
URL:     chore-deployment-workflow-docs-alice-in-wonderland-therapy
             .alice-therapy.workers.dev
```

Production is `alice-in-wonderland-therapy.alice-therapy.workers.dev`.

⚠️ Preview URLs are **public** — "anyone with this URL can visit", no login.
While the site carries placeholder credentials and an unreviewed Chinese
translation, consider putting Cloudflare Access in front of previews
(Settings → Domains & Routes → Enable Access on the preview URL).

### Preview URLs must stay enabled

Settings → Builds → **Previews Base** has a separate *Preview URLs* switch, and
it is independent of "Builds for Preview branches". With builds on but URLs off,
preview branches build successfully and produce **no URL to look at** — the
review step in section 3 becomes impossible. If previews stop producing links,
check this switch before debugging anything in the repo.

### Never change without approval

- The custom domain and DNS
- The production branch setting
- The Worker or Pages project name
- `site` in `astro.config.mjs` — it drives canonical URLs, hreflang and the
  sitemap, and changing it affects SEO on the live site

---

## 5. Package manager

This repo uses **npm**, and `package-lock.json` is committed. Do not add
`pnpm-lock.yaml` or `yarn.lock` — two lockfiles let the CI build resolve
different dependency versions than local, which produces bugs that cannot be
reproduced on a developer machine.

---

## 6. Content integrity

This is a healthcare site. These rules are not stylistic.

- **Never invent a professional fact.** Credentials, licence numbers, insurance
  coverage, rates, services and contact details come from Alice, or they stay as
  `[TODO: ...]` placeholders. A plausible guess is worse than a visible blank.
- Facts live in `src/config/site.ts`. Strings live in `src/i18n/ui.ts`. Do not
  hardcode either into components.
- Every English string needs its Chinese counterpart in the same commit. The
  parity check at the bottom of `src/i18n/ui.ts` enforces this at compile time.
- **No contact form.** Clinical and intake details go to the secure booking
  platforms, never through this site.
- `CONFIRM`-flagged content is real but came from conflicting sources. It needs
  Alice's sign-off before launch, not a developer's judgement.

See `docs/update-prompt.md` for the full working spec.

---

## 7. Development

```bash
npm run dev     # http://localhost:4321
```

Astro's dev server runs in the background: manage it with `astro dev stop`,
`astro dev status` and `astro dev logs`.

### Project layout

```
src/
  config/site.ts        Facts: contact, credentials, insurance, booking
  i18n/ui.ts            Every visible string, English + Chinese
  i18n/utils.ts         Locale detection, path helpers, hreflang
  styles/global.css     Design tokens
  layouts/              BaseLayout
  components/           Shared components; sections/ holds page sections
  pages/en/ pages/zh/   Routes, one folder per locale
```

### Astro documentation

- [Routing and dynamic routes](https://docs.astro.build/en/guides/routing/)
- [Components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling](https://docs.astro.build/en/guides/styling/)
- [Internationalization](https://docs.astro.build/en/guides/internationalization/)
