# CLAUDE.md — Živinarska farma Laće

Single-page cinematic site for a real Serbian egg farm (Tešica, near Aleksinac).
B2B: the visitor is a shop owner, bakery, distributor or restaurateur looking for
regular wholesale egg delivery.

**Site language is Serbian (Latin script). Never translate UI copy to English.**

---

## Content — source of truth

All copy, FAQ, meta tags, form fields and JSON-LD live in `docs/lace-sadrzaj-seo.md`.

- **Never invent, paraphrase or "improve" copy.** Use it verbatim.
- Anything marked `[POTVRDITI]` is unconfirmed — do not publish it. Leave a visible
  `TODO` comment in the code instead of guessing a value.
- **Never add claims about egg class, size, certification, housing method, organic
  status, or nutritional content.** Food claims are regulated. If a section feels
  thin, tell me — do not fill it.

---
## Next.js version notice

This project uses a Next.js version whose APIs, conventions and file structure
may differ from your training data. Before writing any Next.js-specific code —
routing, metadata, fonts, image handling, server components — read the relevant
guide in `node_modules/next/dist/docs/`. Heed deprecation notices.

---
## Stack

| | |
|---|---|
| Framework | Next.js (App Router), TypeScript |
| Styling | Tailwind + CSS variables |
| Components | shadcn/ui |
| Scroll | Lenis + GSAP ScrollTrigger |
| State animation | Motion (`motion`, not `framer-motion`) |
| Package manager | **npm** — never pnpm, never bun |

Do not add libraries without asking. Especially: no Three.js / React Three Fiber.
The "3D" feel comes from a canvas frame sequence, not WebGL.

---

## Design tokens

Defined once in `app/globals.css` under `@theme`. **Never hardcode a hex value in a
component.** If you need a colour that isn't here, stop and ask.

```css
--color-forest:        #004518;  /* brand green — hero, dark sections */
--color-forest-deep:   #002F10;  /* deeper green for layering */
--color-cream:         #FAF7F0;  /* body background */
--color-surface:       #F2EDE3;  /* cards, alternating bands */
--color-border:        #E3DACB;  /* decorative rules, card edges */
--color-border-strong: #8F8577;  /* input + interactive edges — 3.4:1 on cream */
--color-text:          #14180F;
--color-muted-text:    #5A5A4E;  /* muted TEXT on cream — not a background */
--color-brand:         #F78B0D;  /* brand orange — fills, buttons, graphics */
--color-brand-text:    #A35A06;  /* orange TEXT on cream — WCAG AA safe */
/* swap option: --color-brand: #2E5233 (deep field green) */
```

**Brand discipline:** brand orange `#F78B0D` is bright and fails WCAG AA as text
on cream. Use it for fills, button backgrounds, icons and graphics — never as body
or link text. For orange text on a light background use `--color-brand-text`.
CTA buttons: orange background with `--color-text` on top, not white.

**Borders:** `--color-border` is decorative only — it measures 1.3:1 on cream and
must never be the sole visual boundary of a control. Anything interactive (inputs,
selects, outline buttons) uses `--color-border-strong`, which clears the 3:1
required by WCAG 1.4.11.

### Token names that belong to shadcn — do not reuse

shadcn's semantic variables are remapped onto this palette in `app/globals.css`.
Three Tailwind colour keys are deliberately left to shadcn, which is why the farm
tokens carry different names:

| shadcn key | means | farm token |
|---|---|---|
| `--color-muted` | light surface | `--color-muted-text` |
| `--color-accent` | subtle hover surface in dropdown / select / command | `--color-brand` |
| `--color-primary` | maps to `--color-brand` | — |

Never redefine `--color-muted` or `--color-accent` in the farm `@theme` block —
it silently repaints every shadcn hover state. CTA buttons reference
`--color-brand` (or `bg-primary`), never `bg-accent`.

### Typography

- Display: **Fraunces** (serif) — headings, the hero lockup, numbers
- Body: **Manrope** (sans) — everything else
- Load via `next/font/google` with `subsets: ['latin', 'latin-ext']`

**Serbian diacritics are mandatory:** č ć š ž đ Č Ć Š Ž Đ must render correctly in
both fonts. Verify visually before building anything else. If a glyph is missing,
stop and tell me — do not substitute a fallback silently.

---

## Page structure

Single page, sections in this order:

1. Hero — scroll-scrubbed canvas frame sequence, number strip counts up
2. Proces (5 steps) — pinned, one step per scroll beat
3. Kvalitet — three cards, staggered reveal
4. Hladnjača / pakovanje — plain stills, plus the sortiranje and hladnjača scrubs
5. Isporuka — SVG map of Serbia, **static** (no effect; the kombi scrub lands here)
6. Tradicija — plain stills, no effect
7. Recenzije — **static.** No horizontal scroll
8. FAQ — accordion
9. Kontakt — form, Google map embed, click-to-call

Persistent on mobile: sticky bottom bar with the phone number. Always visible.
Roughly half the leads for this kind of business arrive by phone, not by form.

---

## Animation rules

### The budget: three effects, video scrubs counted separately

Two categories, counted apart:

**Video scrubs — not part of the three.** Footage shot for this site, extracted to
frames and driven by scroll position. Each lives in its own section and does not
spend from the effect budget:

| | section |
|---|---|
| hero frame sequence | 1. Hero |
| sortiranje | 4. Hladnjača / pakovanje |
| hladnjača | 4. Hladnjača / pakovanje |
| kombi | 5. Isporuka |

**Effects — three, and all three are now spoken for:**

| | section | status |
|---|---|---|
| pinned steps | 2. Proces | built |
| staggered card reveal | 3. Kvalitet | built |
| counters | 1. Hero — the number strip | built |

The counters sit in the hero because that is where the copy puts them: §1 defines
the three values and calls them "traka sa brojevima (counters na scroll)". §6
Tradicija carries no figures at all, and none may be invented for it.

Three candidates were considered and **dropped** — do not build them, and do not
propose them again:

- animated SVG map of Serbia with cities lighting up (5. Isporuka)
- horizontal scroll for the reviews (7. Recenzije)
- **parallax on stills, anywhere on the page.** A video scrub already is a moving
  photograph; parallax is a weaker version of the same gesture and dilutes it.
  Sections 4 and 6 get plain images.

Isporuka and Recenzije stay static. If a new effect is ever wanted, one of the three
above has to give up its slot first — that is a decision for me, not a judgement
call to make mid-task.

**What the parallax ban does and does not cover.** It bans section effects applied
to static images — a still that drifts at a different rate than the page to fake
depth. That is the weaker copy of a video scrub, and it is out.

It does not cover the hero logo layer. The logo is a DOM element sitting above the
canvas, not a photograph, and its 8–12px drift exists to stop the brain reading it
as a sticker pasted on the footage — it separates the layer from the scene rather
than imitating motion the scene already has. That micro-parallax is specified in
`docs/video-implementacija.md` §5 and stays. It is not an effect from the budget.

### One element, one tool

GSAP and Motion both write to `style` — if both touch the same element you get
flicker that is very hard to debug.

- **GSAP + ScrollTrigger** — anything tied to scroll position: the video scrubs,
  pinned sections, reveals, counters, the progress indicator.
- **Motion** — anything tied to component state: hover, mount/unmount, accordion,
  form transitions.
- **Lenis** — smooth scroll, wired to ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`.

Never animate `top`/`left`/`width`/`height`. Only `transform` and `opacity`.

### `prefers-reduced-motion` — mandatory, not optional

Every scroll animation needs a fallback. Under reduced motion: no scrub, no pinning,
no reveals, no counting. The hero shows a static poster frame, sections simply appear
with their final values. The site must be fully readable and fully usable with all
motion disabled.

---

## The hero scrub

The one technique that makes or breaks this site.

- Frames extracted from video to WebP, **not** a `<video>` element with `currentTime`
  — that stutters badly in Safari.
- Target: ~100–120 frames, 1280px wide, WebP q70
- Path convention: `public/frames/hero/hero-0001.webp`
- Preload all frames before the hero becomes interactive, behind a loader with a real
  progress percentage. The loader is a design element, not an apology.
- Draw to `<canvas>`, never mount 120 `<img>` tags.
- **Mobile (<768px): no scrub.** Static poster image or a short muted autoplay loop.
  Do not ship a 6MB frame sequence to a phone on mobile data.

**The numbers above describe the placeholder sequence** in `public/frames/hero/`,
generated by `scripts/gen-placeholder-frames.mjs` and still what `hero-frames.tsx`
reads today. The real footage has since landed: 72 frames, 1440px, q75, at
`public/seq/01-prilaz/0001.webp`, with its poster at `public/poster/01-prilaz.webp`.
Switching the hero over to it is part of building the shared `<ScrubSequence>`
component — see `docs/video-implementacija.md` §3, which supersedes this section
for anything about paths, frame counts and loading.

---

## Assets

- Client photographs live in `public/img/`. They are real — never replace them with
  stock or AI-generated imagery.
- **Never use Google Street View or Google Maps imagery** as a site asset or as input
  to any generator. Embedding the map widget in the contact section is fine.
- All images WebP, with explicit `width`/`height` to prevent CLS.
- Alt text comes from `docs/lace-sadrzaj-seo.md` §12.
- Logo: `public/logo.svg` only. No PNG in the hero or loader.

---

## Video generation — hard rule

**Never call the Higgsfield MCP. Never generate video or images.**

The credit budget is finite and managed outside this project. Video clips are
produced separately and dropped into `public/video/` and `public/frames/` as
finished files. If an asset is missing, use a placeholder and tell me which one —
do not generate a replacement.

---

## Verification — MANDATORY

chrome-devtools MCP is available. **Never report a UI change complete based on code
you just wrote.** Reading your own diff is not verification.

After every visual change:
1. Screenshot at 1440px
2. Screenshot at 375px
3. Check the console for errors
4. For scroll work: screenshot at three scroll positions, confirm the animation
   actually advances
5. `npm run build` and typecheck must pass

If a screenshot doesn't match what you intended, say so before moving on.

---

## Performance budget

- Lighthouse: Performance ≥ 85 mobile, Accessibility ≥ 95, SEO 100
- LCP < 2.5s on the hero
- CLS < 0.05
- Every animated section must hold 60fps on a mid-range laptop

Measure with chrome-devtools before claiming any of this.

### Scrub sequence weight

Four scrub sequences exist, not one. These are the measured, approved budgets —
a sequence that misses its number is a conversation, not a silent re-encode.

| sequence | frames | encode | budget |
|---|---|---|---|
| `public/seq/01-prilaz` (hero) | 72 | q75 @ 1440 | 5.4 MB |
| `public/seq/02-pakerna` | 36 | q50 @ 1200 | 3.2 MB |
| `public/seq/03-hladnjaca` | 72 | q60 @ 1200 | 3.3 MB |
| `public/seq/04-kombi` | 72 | q60 @ 1200 | 2.1 MB |

Ceiling: **14 MB for all four**, of which the hero's 5.4 MB is the only part on
the critical path. The other three load lazily behind an IntersectionObserver and
are never requested below 768px, so they cost desktop transfer, not LCP.

Everything that is not a scrub sequence stays ≤ 2MB combined.

Why the numbers are uneven: weight here is scene entropy, not encoder settings.
`02-pakerna` is a dense wooden roof lattice, and dropping it from q75 to q50 only
saved 22% — it pays for its budget in frames instead, which a scroll scrub can
afford because the reader controls the tempo. Do not "fix" that asymmetry.

---

## Accessibility

- WCAG AA contrast on every section, including amber on cream and cream on ink
- Full keyboard navigation with visible focus rings
- Form inputs have real `<label>` elements, never placeholder-as-label
- FAQ accordion needs correct ARIA
- Phone number is a real `tel:` link everywhere it appears

---

## Working style

- Plan mode first for anything larger than a one-line fix.
- One section = one task = one commit.
- Never touch a section I didn't ask about.
- When something is broken: reproduce it in the browser, tell me the cause, and wait
  for approval before changing anything. Diagnosis and treatment are separate steps.

### Commit format

```
feat: add scroll-scrubbed hero frame sequence
fix: map section overflowing at 375px
chore: wire Lenis to ScrollTrigger
style: tighten process section spacing to tokens
```
