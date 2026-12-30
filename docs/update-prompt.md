# Update prompt — pass 2

A reusable brief for an AI coding agent working on this repo. Written as a spec
rather than a chat message, so it stays accurate as the site changes.

## How to use this

Paste the whole file, or point the agent at it:

```
Read docs/update-prompt.md and implement it.
```

Keep it updated as the source of truth for *intent*. `src/config/site.ts` stays
the source of truth for *facts*.

---

## Standing constraints

These apply to every change and must survive every edit:

1. **Preserve the design direction** — warm, calming, professional. Cream, warm
   beige, muted sage, soft earth tones. Elegant readable type, generous white
   space, rounded corners. Never clinical or corporate.
2. **Preserve the architecture** — reusable components, facts in
   `src/config/site.ts`, strings in `src/i18n/ui.ts`. Do not hardcode copy or
   contact details into components.
3. **Preserve bilingual parity** — every new English string needs its Simplified
   Chinese counterpart in the same commit. The type system enforces this.
4. **Preserve responsiveness and accessibility** — mobile-first, WCAG AA contrast,
   keyboard navigable, works with JavaScript disabled, honours
   `prefers-reduced-motion`.
5. **Never invent professional facts.** Credentials, licence numbers, insurance
   coverage, rates, services and contact details come from Alice or they stay as
   `[TODO: ...]` placeholders. This is a healthcare site; a plausible-sounding
   guess is worse than a visible blank.
6. **No contact form.** Clinical and intake information goes to the secure
   booking platforms, never through this site.

---

## Terminology

| Context | Use |
| --- | --- |
| Branding, headlines, intro copy, nav, meta titles | **Therapist** |
| Professional qualifications section, footer | **LMFT (Licensed Marriage and Family Therapist)** |

The broader term widens the audience; the licence term appears where it is a
formal credential claim. Do not mix them.

---

## Facts (confirmed by Alice)

**Contact**
- Location: Irvine, CA 92612
- Phone: (949) 264-2108
- Email: *not yet supplied — placeholder*

**Qualifications**
- 5 years of experience
- MS (Master of Science), California State University, San Bernardino
- LMFT (Licensed Marriage/Family Therapist), California
- Licensed in: California
- Licence number: *not yet supplied — placeholder*
- Languages: English, 中文(Chinese)

**Care types:** Individual therapy, Couples therapy
**Ages served:** Adults

**Top specialties:** Anxiety, Women's issues, Trauma, PTSD
**More specialties:** Depression, Stress management, Cultural & ethnic issues

**Therapy methods:** CBT, EMDR, EFT, Gottman Method, Narrative Therapy,
Attachment-Based — *combined from two sources that disagreed; flagged for Alice
to confirm.*

**Insurance → platform routing**

| Platform | Plans | Booking URL |
| --- | --- | --- |
| Headway | Aetna, Anthem Blue Cross, Carelon Behavioral Health, Cigna | confirmed |
| Rula | Kaiser Permanente Southern California, Optum | *placeholder* |
| Grow Therapy | Kaiser Permanente Northern California | *placeholder* |
| Private Pay / Other Insurance | — | contact Alice directly |

**Private pay rates**
- Individual sessions: $160 per session
- Couples sessions: $200 per session
- Sliding scale: available for eligible clients, please inquire for details

---

## Changes in this pass

### Home page
- Hero headline becomes **"A Space to Feel Heard."**
- Remove the "Getting Started / three steps" section entirely.
- Rebuild the insurance section grouped by scheduling platform, each with its
  plan list and one clear action button: *Book through Headway*, *Book through
  Rula*, *Book through Grow Therapy*, *Contact Alice Directly*. A visitor should
  find their insurer and reach the right platform without reading prose.
- Languages read **中文(Chinese)**, not "简体中文 (Simplified Chinese)".

### New pages
**About** — portrait, "Great to meet you", her background, approach to therapy,
what to expect from a first session, qualifications, verification links.

**Services** — Individual and Couples care types first, then the specialty grid,
then therapy methods, then FAQ, then booking.

**Contact** — the central entry point. Insurance grouped by platform with direct
scheduling links, private pay, phone, location, consultation availability,
general enquiry guidance. No form.

### Content handling
- Alice's bio arrived with a duplicated paragraph and two overlapping drafts of
  "Great to meet you" — de-duplicated, with the fuller version used on About.
- Her personal writing is translated into Chinese and flagged for her review,
  since it is her own voice in a second language.
- "Family therapy" is removed everywhere: care types are Individual and Couples
  only.

---

## Definition of done

```
npm run check       → 0 errors
npm run build       → builds clean
npm run check:todo  → every remaining item is genuinely unknown, not forgotten
```

Plus: both languages reviewed at phone and desktop width, language switcher keeps
you on the same page, and no placeholder is presented as fact.
