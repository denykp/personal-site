# DESIGN.md

Design direction for pamuji.id, the personal portfolio of Deny Kristianto Pamuji.

Reading this as: Senior engineer personal portfolio for hiring managers, tech leads, and consulting clients, in a Midnight Blueprint editorial visual language, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

## 1. Identity & Audience

- **Owner:** Deny Kristianto Pamuji, Fullstack Software Engineer (10+ years of experience across Vue/Nuxt, React/Next.js, Node.js, and enterprise systems; based in Yogyakarta, Indonesia).
- **Primary Audience:** Balanced mix of recruiters/tech leads evaluating for Senior or Staff roles, and consulting/freelance clients looking for a dependable engineer to ship production web applications.
- **Positioning:** Seasoned engineering craft backed by real shipped systems (Mekari Qontak, Privy, Sprint Asia, 3PM Solution). Framed like a structured technical blueprint and monograph with generous editorial whitespace.
- **Tone & Copy Voice:** Direct, specific, calm, and human. Name real projects, real roles, and real stacks. Avoid hype words, generic CTAs, and em dashes.

## 2. Liveliness Dials

- **ENERGY 3 (Bold Architectural):** Expressive display typography (`Bricolage Grotesque` paired with italic `Instrument Serif` accent), strong midnight-blue tonal contrast, spacious full-viewport hero framing with atmospheric blueprint lighting and crisp geometric reticle hairlines, and corner-bracketed portrait presentation.
- **RHYTHM 3 (Varied):** Distinct 5-band page composition: spacious centered-display hero with 3-column architectural bottom rail, tonal `01 / ABOUT` portrait + spec band, `02 / SELECTED WORK` lead viewport + numbered index rows, tonal `03 / TECHNICAL MATRIX` 12-column ledger, and `04 / EXPERIENCE & INQUIRIES` closing band.
- **MOTION 2 (Purposeful Choreography):**
  - **Hero clip-mask staggered entry (`hero-mask-rise` + `hero-fade-up`):** One-shot entrance guiding eye flow from location rail -> monumental display title -> 3-column bottom rail.
  - **Route entry/exit transitions (`.page-enter-active` / `.page-leave-active`):** Smooth 280ms opacity + vertical slide between `/`, `/experience`, and `/portfolio`.
  - **One-shot scroll reveals (`RevealOnScroll.vue`):** `IntersectionObserver` reveals below-the-fold sections cleanly once as the reader scrolls, disconnecting immediately.
  - **Interactive list, hover & scroll feedback:** `/portfolio` uses `TransitionGroup` when filtering cards, `ProjectDetailModal.vue` crossfades screenshots (`img-fade`), elevated cards feature subtle mouse-tracking blueprint spotlights (`useSpotlight`) and gentle vertical lift (`.card-lift`), links use accent underline sweeps (`.link-sweep`), portrait corner brackets expand subtly on hover, and a `2px` scroll-progress hairline tracks reading position under the sticky header.
  - **Restrained Hero Ambient Motion:** Inner dashed SVG reticle rotates slowly (`100s linear infinite`) paired with an ultra-gentle `20s` radial glow drift (`.hero-ambient-glow`). Zero bouncing buttons, pulsing skeletons, or fast loops; `@media (prefers-reduced-motion: reduce)` disables all ambient loops and cursor spotlights cleanly.

## 3. Theme & Color Palette (Midnight Blue Dark + Cool Blueprint Paper Light)

- **Theme Strategy:** Full Light and Dark mode support with a visible, keyboard-accessible toggle, defaulting to **Dark** (`colorMode.preference = 'dark'`). Inspired by deep midnight-blue VS Code themes with restrained directional blue atmospheric lighting and blueprint paper texture in Light mode.
- **Nuxt UI / Tailwind v4 Mapping:** Neutral palette `slate`, primary accent `sky`.

### Dark Mode Tokens (Default: Midnight Blue)

| Role | Token / Hex | Contrast Notes |
|---|---|---|
| Canvas Background | `#0A101F` | Deep midnight navy canvas |
| Tonal Band Surface | `#0D1629` | Subtle band contrast separating page sections |
| Surface / Card | `#111B30` | Elevated navy panel surface |
| Surface Subtle / Hover | `#192744` | Hover and tag container surface |
| Border (Subtle Divider) | `#1E3050` | Structural hairline dividers |
| Border (Interactive Control / Input) | `#5B79A8` | 3.88:1 on `#111B30`, 4.29:1 on `#0A101F` (passes WCAG 1.4.11) |
| Text Primary | `#ECF3FF` | 17.01:1 on `#0A101F`, 15.39:1 on `#111B30` |
| Text Muted / Secondary | `#9EB2CF` | >= 4.5:1 WCAG AA verified on `#0A101F`, `#111B30`, and atmospheric radial glow zones |
| Accent (Sky Cyan-Blue) | `#38BDF8` | 8.86:1 on `#0A101F`, 8.01:1 on `#111B30`; Primary CTA uses `#061325` text on `#38BDF8` at 8.69:1 |
| Accent Hover | `#7DD3FC` | 11.38:1 on `#0A101F` |

### Light Mode Tokens (Cool Blueprint Paper)

| Role | Token / Hex | Contrast Notes |
|---|---|---|
| Canvas Background | `#F4F8FD` | Cool blueprint paper off-white |
| Tonal Band Surface | `#EAF1FB` | Soft cool band separating sections |
| Surface / Card | `#FFFFFF` | Crisp panel surface |
| Surface Subtle / Hover | `#E6EFFA` | Hover and tag container surface |
| Border (Subtle Divider) | `#CFDCEB` | Structural hairline dividers |
| Border (Interactive Control / Input) | `#647EA3` | 4.15:1 on `#FFFFFF` (passes WCAG 1.4.11) |
| Text Primary | `#0D1B2A` | 16.31:1 on `#F4F8FD`, 17.39:1 on `#FFFFFF` |
| Text Muted / Secondary | `#415A77` | 6.67:1 on `#F4F8FD`, 7.11:1 on `#FFFFFF` |
| Accent (Cobalt Blue) | `#1D4ED8` | 6.28:1 on `#F4F8FD`, 6.70:1 on `#FFFFFF`; Primary CTA uses `#FFFFFF` text on `#1D4ED8` at 6.70:1 |
| Accent Hover | `#1E40AF` | 8.18:1 on `#F4F8FD` |

- **Accent Usage Rule:** Reserve Sky/Cobalt Blue for primary CTAs, italic serif display word emphasis, active navigation state, section indices, and focus rings.

## 4. Typography

- **Display Headings (`--font-display`):** `Bricolage Grotesque` (weights 600, 700, 800) for `h1`, `h2`, `h3`, and brand wordmark.
- **Editorial Serif Accent (`--font-serif-accent`):** `Instrument Serif` italic (`weight 400`) used sparingly on a single key display word (`Software`) to create high-contrast typographic tension.
- **Body Sans (`--font-sans`):** `Plus Jakarta Sans` (weights 400, 500, 600, 700) for clean long-form reading at `>=16px`.
- **Metadata Mono (`--font-mono`):** `IBM Plex Mono` (weights 400, 500) strictly for masthead stamps, section/project indices (`01`, `02`), employment dates, and stack tags (`>=12px`).

## 5. Identity Motif & Surface Rules

- **Identity Motif:** Architectural blueprint registration: crisp `1px` structural borders, numbered section/project indices (`01 / ABOUT`, `02 / SELECTED WORK`), 3-column hero definition/practice/action rail, and four static corner L-ticks framing the portrait.
- **Radius Scale:**
  - Feature cards & modals: `rounded-xl` (`12px`)
  - Buttons, inputs, portrait frame & core tiles: `rounded-lg` (`8px`)
  - Stack tags & metadata badges: `rounded-md` (`6px`)
- **Elevation & Atmospheric Depth Rules:**
  - Hero and header bands (`bg-blueprint-hero`, `bg-blueprint-band`) combine restrained directional blue radial lighting (`<= 0.18` opacity in Dark, `<= 0.12` in Light) with masked `48px` blueprint grid hairlines (`.blueprint-grid-overlay`, `.blueprint-grid-overlay-soft`) and a subtle concentric SVG reticle behind the hero display headline.
  - Featured containers (`surface-elevated`) pair a subtle top inner edge highlight with a cool gradient fill (`--surface-grad`) and soft depth shadow (`--card-shadow`).
  - Backdrop blur (`backdrop-blur`) limited to the sticky top header only (1 element).

## 6. Layout & Page Composition (RHYTHM 3)

- **Home (`/`):**
  1. Spacious full-viewport Hero: atmospheric blueprint grid + directional radial lighting, understated geometric reticle SVG backdrop, top location/time rail (`YOGYAKARTA, ID` / local `WIB` time), monumental 2-line display centerpiece (`Fullstack` / `*Software* Engineer.`), and 3-column bottom rail (`A / DEFINITION`, `B / PRACTICE`, `C / ACTION`).
  2. Tonal `bg-blueprint-band` `01 / About` section: ambient radial blue halo behind corner-bracketed `4:5` portrait paired with bio, 4-item spec grid, copy email button, and social links (`GitHub`, `GitLab`, `LinkedIn`, `Instagram`).
  3. `02 / Selected Work`: full-width elevated lead viewport card (`Qontak Omnichannel Dashboard`) + numbered architectural rows (`02`, `03`).
  4. Tonal `bg-blueprint-band` `03 / Technical Matrix`: 4 elevated core framework tiles + grouped 12-column discipline ledger.
  5. `04 / Experience & Inquiries`: elevated atmospheric CTA card (`bg-cta-atmosphere`).
- **Portfolio (`/portfolio`):** Full-bleed atmospheric blueprint archive header, accessible Role + Tech Stack bidirectional faceted filters with live count, `TransitionGroup` filtered grid of elevated cards, explicit empty state + reset, and shared wide `ProjectDetailModal` with image crossfades.
- **Experience (`/experience`):** Full-bleed atmospheric blueprint career header, scroll-revealed numbered timeline with left-aligned `IBM Plex Mono` dates, current role tint badge, Resume CTA, and `Related Work` modal triggers.

## 7. Anti-Patterns Explicitly Rejected

- No neon cyan/magenta blobs, rainbow gradients, or animated floating orbs.
- No fake terminal traffic-light dots or decorative sparkles/emojis.
- No floating pill badges, endless pulses, or bouncing scroll arrows.
- No uniform card grids repeated section after section.
- No em dashes, AI buzzwords, or fabricated statistics/testimonials.
