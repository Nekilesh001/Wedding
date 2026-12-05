# DESIGN SPEC — Digital Wedding Invitation Reference Analysis
**Source:** https://theluxuryinvites.com/custom/kashishrahul/somnath.html  
**Analysed:** 2026-11-29 · Puppeteer headless Chrome 158  
**Purpose:** Technical blueprint for recreating in a Guruvayur Temple / Krishna–Radha theme  

> [!IMPORTANT]
> Images, audio, and personal names are documented as placeholders only. No copyrighted assets are reproduced here.

---

## A. PAGE FLOW — Sections in Order

| # | Section | Purpose | Background color |
|---|---------|---------|-----------------|
| 0 | **Envelope / Seal Screen** | Full-screen gate; user must tap seal to open | `#fdf5f5` (blush white) |
| 1 | **Hero / Names** | Couple names, temple illustration, Sanskrit shloka | `#cb2c51` (deep rose/crimson) |
| 2 | **Invitation Text** | Formal invitation copy + couple note | `#fcf9f2` (warm ivory) |
| 3 | **Events / Schedule** | Wedding event cards with date, time, venue | `#fcf9f2` |
| 4 | **Countdown Timer** | Live countdown to wedding date | `#fcf9f2` |
| 5 | **RSVP Form** | Guest name, attendance count, event checkboxes, dietary, message | `#fcf9f2` |
| 6 | **Footer / Closing** | Closing blessing, map link buttons | `#8b1c31` (dark maroon) |

### Section 0 — Envelope / Seal Screen (Gate)
- **Layout:** `position: fixed; width: 100%; height: 100svh; z-index: 9999`
- **Stacking layers (bottom → top):**
  1. `#envelope-wrapper` — full-viewport blush container (`background: #fdf5f5`)
  2. `#envelope` — centred box (~90 vw × 70 vh on mobile) with four fabric flaps
  3. `.env-decor` — SVG floral motif tiled repeating background, `opacity: 0.75`, z-index 25
  4. `.flap-bottom` — lower triangle, z-index 20
  5. `.flap-left / .flap-right` — side triangles, z-index 10
  6. `.flap-top` — upper flap (opens on tap), z-index 30
  7. `.envelope-shine` — shimmer pass, z-index 35
  8. `#seal-container` — wax seal centred absolutely over the envelope, z-index 40
  9. `.envelope-text-wrapper` — "Tap to Open" label below seal
- **Envelope flap colours:** `#fdf2f0 → #ecd0c9` (top), `#f9dfdb → #f0cfc8` (left/right), `#ecc4bc → #f5d7d2` (bottom)
- **Flap borders:** `1px solid rgba(212, 175, 55, 0.3)` on all; top flap has `2px solid #d4af37`
- **Flap shapes (clip-path):**
  - Top: `polygon(0 0, 100% 0, 50% 50.5%)` → opens upward with `rotateX(180deg)`
  - Left: `polygon(0 0, 50% 50%, 0 100%)`
  - Right: `polygon(100% 0, 50% 50%, 100% 100%)`
  - Bottom: `polygon(0 100%, 50% 50%, 100% 100%)`
- **Seal:** 120 × 120 px circle (est. mobile), `border-radius: 50%`
  - `background: linear-gradient(135deg, #a67c00 0%, #bf953f 40%, #fcf6ba 60%, #b38728 100%)`
  - `box-shadow: 0 8px 25px rgba(0,0,0,0.3), inset 0 4px 8px rgba(255,255,255,0.6), inset 0 -4px 8px rgba(184,134,11,0.4)`
  - `::before` inner ring: `background: linear-gradient(135deg, #8b6508, #ffec8b, #6b4226)`
  - Text inside seal: `color: #6b4226`, font: Playfair Display 700
  - Hover: `transform: scale(1.08) rotate(3deg); transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)`
- **SVG decor pattern on envelope:** Inline SVG botanical leaf/petal motif, stroke `#d4af37`, tiled at `160px × 160px`

### Section 1 — Hero / Names
- **Background:** `#cb2c51` (deep rose crimson), `min-height: 100svh`, `z-index: 30`, `padding-bottom: 12rem`
- **Content (top → bottom):**
  1. Sanskrit shloka in Devanagari (Tiro Devanagari Sanskrit font), centred, golden colour `#f3e5ab`
  2. Bride name — large calligraphy (Great Vibes or Cinzel Decorative)
  3. "WEDS" label — uppercase, letter-spacing `0.3em`, colour `#2d3436`
  4. Groom name — large calligraphy
  5. Temple illustration image — full-width, `w-[115%]` on mobile, `translate-y-10 scale-105`, positioned at bottom
  6. Peacock feather fan (40 feathers spread in arc) — scroll-revealed
  7. Peacock image — centred, `w-32 md:w-48`
  8. Lamp emoji/icon elements with flameFlicker glow animation
  9. Garland divider with windSway animation
- **Parallax asset:** `#carriage-parallax-trigger` with GSAP ScrollTrigger `yPercent: 15, scrub: true`

### Section 2 — Invitation Text / Couple Note
- **Background:** `#fcf9f2` / `rgba(252, 249, 242, 0.6)`, `min-height: 100svh`, `z-index: 30`, `padding: 12rem top, 12rem bottom`
- **Content:**
  1. Second Sanskrit shloka (Tiro Devanagari Sanskrit)
  2. "Together with our families…" formal invitation copy (Playfair Display italic)
  3. "A Note From The Bride & Groom" subheading
  4. Personal message paragraphs
  5. Small elephant decor icons (rocking animation) — top-left and top-right of this card
- **Parallax asset:** Shiv-Parvati (decorative connector) `#parallax-shiv-parvati` with `yPercent: 5, scale: 1.15, scrub`

### Section 3 — Events / Schedule
- **Background:** Shared with Section 2 (`#fcf9f2`), `min-height: 100svh`, `z-index: 30`, `pt-48 pb-56`
- **Layout:** Flex column centred; event cards in `grid-cols-1 md:grid-cols-2`
- **Event cards:** `rounded-2xl`, `border border-[#d4af37]/50`, `bg-white/70 backdrop-blur-sm`, `shadow-lg`
  - Card content: Font Awesome icon, event name (Playfair Display), date, time, venue, map button
  - Map button: external Google Maps link, `bg-[#8b1c31]`, `text-white`, `rounded-full`
- **Date options in RSVP** (source of truth for event dates): `19th Nov`, `20th Nov`, `21st Nov`
- **Parallax asset:** `#parallax-elephant-wrapper` → elephant with `yPercent: 30, scrub`

### Section 4 — Countdown Timer
- **Background:** `#fcf9f2`, `min-height: 100svh`, `z-index: 40`, `pt-40 pb-24`
- **Layout:** Centred column, heading "The Celebration Begins In"
- **Countdown boxes:** 4 boxes (Days, Hours, Minutes, Seconds), Cinzel Decorative font, `border-[#d4af37]`
- **Lotus parallax asset:** `#parallax-lotus` → `yPercent: 30, scale: 1.25, rotation: 12, scrub`

### Section 5 — RSVP Form
- **Background:** `#fcf9f2`, `min-height: 100svh`, `z-index: 30`, `pt-64 pb-56`
- **Form fields (in order):**
  1. Text input — "Mr. & Mrs. Sharma" placeholder, required
  2. Select — Number of guests: `[Select, 1, 2, 3, 4+]`, required
  3. Select — Attending date: `[Select, 19th Nov, 20th Nov, 21st Nov]`, required
  4. Checkboxes (name="events") — event selection (at least one required, JS-validated)
  5. Text input — Dietary restrictions, placeholder "e.g. Nuts, Dairy (Leave blank if none)", optional
  6. Textarea — Personal message, placeholder "Wishing you…", optional
- **Submit:** Form `method="get" action="[same page URL]"` — no backend; likely a no-op or Netlify/Cloudflare form
- **Validation:** JS `validateCheckboxes()` on submit; HTML5 `required` for most fields

### Section 6 — Footer / Closing
- **Background:** `#8b1c31` (dark maroon), `min-height: 100svh`, `z-index: 40`, `pt-40 pb-24`
- **Content:** Closing blessing text (Playfair Display italic, golden), map/directions buttons
- **Map buttons:** External Google Maps links, styled `rounded-full bg-[#d4af37]`

---

## B. DESIGN TOKENS

### Color Palette

| Swatch | Hex | Usage |
|--------|-----|-------|
| **Deep Crimson** | `#8b1c31` | Hero bg, footer bg, borders, accent |
| **Rose** | `#cb2c51` | Hero section background |
| **Gold** | `#d4af37` | All accent lines, borders, button fills, countdown box borders |
| **Light Gold** | `#eed578` / `#f3e5ab` | Sanskrit text on dark bg, secondary gold tones |
| **Warm Ivory** | `#fcf9f2` | Main page background |
| **Blush White** | `#fdf5f5` | Envelope background |
| **Deep Brown** | `#6b4226` | Seal text, body text |
| **Medium Brown** | `#5c3317` | Gradient stops, text |
| **Warm Taupe** | `#5a4a42` | Body text, placeholder text |
| **Muted Taupe** | `#8a7970` | Secondary text |
| **Sky Blue** | `#91c6ea` | Opening envelope overlay fade |
| **Near-black** | `#2d3436` | "WEDS" text, theme-color meta |
| **Off-white** | `#1a1a1a` | Title text |
| **Flap Pink** | `#f9dfdb` / `#ecd0c9` | Envelope flap gradients |
| **Petal Pink** | `#ffb6c1` / `#ffc0cb` / `#fbcce7` / `#fdf5f6` | Falling petals |

### Typography

| Style | Font Family | Weight | Mobile Size | Desktop Size | Letter-Spacing | Line-Height | Colour |
|-------|------------|--------|-------------|--------------|----------------|-------------|--------|
| **Couple Names** | Cinzel Decorative | 400/700 | `text-4xl` (2.25rem) | `text-6xl` (3.75rem) | `0.05em` | 1 | white / `#f3e5ab` |
| **Calligraphic accents** | Great Vibes | 400 | `text-5xl` | `text-7xl` (sm) | none | 1 | white |
| **Section Headings** | Playfair Display | 600–700 | `text-2xl` | `text-4xl` | `0.15em` uppercase | 1.625 | `#8b1c31` / `#d4af37` |
| **Body / Invite copy** | Playfair Display | 400/italic | `text-base` (1rem) | `text-lg` | normal | 1.625 | `#5a4a42` |
| **Sanskrit / Devanagari** | Tiro Devanagari Sanskrit | 400 | `text-sm` | `text-base` | normal | 2 (loose) | `#f3e5ab` |
| **WEDS label** | Playfair Display | 500 | `text-xs` / `text-sm` | `text-base` | `0.3em` uppercase | 1 | `#2d3436` |
| **Labels / Caps** | Playfair Display | 600 | `text-xs` | `text-sm` | `0.15em` | 1.25 | `#8a7970` / `#5a4a42` |
| **Countdown digits** | Cinzel Decorative | 700 | `text-4xl` | `text-5xl` | `0.2em` | 1 | `#8b1c31` |
| **Countdown labels** | Playfair Display | 400 | `text-[8px]` | `text-[10px]` | `0.4em` | 1 | `#8a7970` |
| **Button text** | Playfair Display | 600 | `text-sm` | `text-base` | `0.15em` | 1 | white / `#8b1c31` |
| **Font Awesome icons** | Font Awesome 6 Free | — | 1rem–1.5rem | 1.5rem–2rem | — | — | `#d4af37` |

**Google Fonts import URL:**
```
https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Great+Vibes&family=Pixelify+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Tiro+Devanagari+Sanskrit&display=swap
```
> Note: `Pixelify Sans` is imported but not visibly used in core UI — may be used in a debug/pixel-art fallback.

---

## C. BACKGROUNDS AND DECOR

### Background Colours per Section
| Section | Background |
|---------|-----------|
| Envelope gate | `#fdf5f5` solid → fades to transparent on open |
| Hero | `#cb2c51` solid |
| Invitation / Events / RSVP / Countdown | `#fcf9f2` (warm ivory) |
| Footer | `#8b1c31` (dark maroon) |
| `<body>` base | `#fcf9f2` |

### Decorative Elements

**1. Envelope flaps (`.flap-*`)**
- Four triangular clip-path divs absolutely positioned over the envelope box
- Blush-pink gradients; gold `1–2px` border bottom/top on key flaps
- The top flap is the only one that animates (flips open)

**2. SVG inline tile on envelope (`.env-decor`)**
- Inline SVG: paired leaf/petal botanical motif, stroke `#d4af37 1.5px`
- `background-size: 160px 160px`, `opacity: 0.75`
- Fades out (`opacity: 0`) when envelope is opening

**3. Gold shimmer sweep (`.envelope-shine`)**
- `position: absolute`, `width: 60%`, `skewX(-25deg)`
- `background: linear-gradient(to right, transparent, rgba(255,255,255,0.7), transparent)`
- Infinite left-to-right sweep via `envShine` keyframe, 5s, `ease-in-out`

**4. Falling petals (`#petal-container`)**
- `position: fixed`, full-viewport, `z-index: 50`, `pointer-events: none`
- 40 `<div class="petal">` elements generated via JS
- Each petal: 10–22px square, `border-radius: 15px 0 15px 0` (petal shape), random pink colour
- `opacity: 0.6`; fall animation starts after seal tap

**5. Peacock feather fan**
- 40 `<img>` elements (`.peacock-feather`) in `#feathers` container
- `position: absolute; bottom: 10%; left: 50%; height: 180px`
- `transform-origin: bottom center`; each feather spread by GSAP `rotation` offset
- Revealed on scroll by GSAP ScrollTrigger timeline (scrub 1)

**6. Garland / divider**
- `transform-origin: top center; animation: windSway 5s ease-in-out infinite`
- Horizontal divider between sections

**7. Lamp / diya decor**
- Emoji or image element
- `animation: flameFlicker 4s infinite ease-in-out`
- Filter-based drop-shadow glow in amber/gold

**8. Parallax overlapping assets** (each in a `.parallax-asset-wrapper`):
- `position: relative; width: 100%; height: 0; z-index: 45; overflow: visible`
- Child `img` is `position: absolute; transform: translateY(-50%)` — floats at section boundary
- Mobile: `max-width: 260px`; desktop: `max-width: 420px`

**9. Event card styling**
- `border: 1px solid rgba(212, 175, 55, 0.5)` (gold dashed)
- `background: rgba(255,255,255,0.7)` with `backdrop-blur(4px)`
- `border-radius: 1rem` (rounded-2xl)
- `box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1)`

**10. Countdown box**
- `border-2 border-[#d4af37]`, `rounded-xl`
- `bg-[#8b1c31]/10` tint background

**11. RSVP form**
- Input fields: `border-b-2 border-[#d4af37]`, transparent bg, `rounded-t-full`-ish on select
- Submit button: `bg-[#8b1c31]`, `rounded-full`, `hover:bg-[#a82241]`
- `accent-[#8b1c31]` for checkboxes

---

## D. ANIMATION INVENTORY

### CSS `@keyframes` (all 10 defined)

```css
@keyframes flameFlicker {
  0%   { filter: drop-shadow(0 0 10px rgba(255,165,0,0.5)) brightness(0.95); }
  25%  { filter: drop-shadow(0 0 30px rgba(255,220,0,1)) brightness(1.2); }
  50%  { filter: drop-shadow(0 0 15px rgba(255,180,0,0.6)) brightness(1.05); }
  75%  { filter: drop-shadow(0 0 35px rgba(255,210,0,1.1)) brightness(1.25); }
  100% { filter: drop-shadow(0 0 10px rgba(255,165,0,0.5)) brightness(0.95); }
}

@keyframes windSway {
  0%, 100% { transform: rotate(-1deg) translateY(0); }
  50%       { transform: rotate(1deg) translateY(2px); }
}

@keyframes envShine {
  0%   { left: -120%; }
  25%  { left: 220%; }
  100% { left: 220%; }
}

@keyframes fall {
  0%   { top: -5%; transform: rotate(0deg); }
  100% { top: 110%; transform: rotate(360deg); }
}

@keyframes sway {
  0%   { margin-left: -25px; }
  100% { margin-left: 25px; }
}

@keyframes carriageLoop {
  0%   { transform: translateY(-50%) translateX(-25px) rotate(-1.5deg); }
  50%  { transform: translateY(-55%) translateX(25px) rotate(1.5deg); }
  100% { transform: translateY(-50%) translateX(-25px) rotate(-1.5deg); }
}

@keyframes elephantWalk {
  0%   { transform: translateY(-50%) rotate(-1deg) scale(1); }
  50%  { transform: translateY(calc(-50% - 5px)) rotate(1.5deg) scale(1.1); }
  100% { transform: translateY(-50%) rotate(-1deg) scale(1); }
}

@keyframes rockElephantLHS {
  0%, 100% { transform: rotate(-3deg) translateY(0); }
  50%       { transform: rotate(3deg) translateY(-4px); }
}

@keyframes rockElephantRHS {
  0%, 100% { transform: scaleX(-1) rotate(-3deg) translateY(0); }
  50%       { transform: scaleX(-1) rotate(3deg) translateY(-4px); }
}

@keyframes floatLotus {
  0%, 100% { transform: translateY(0) rotate(-3deg) scale(1); filter: drop-shadow(0 10px 15px rgba(0,0,0,0.15)); }
  50%       { transform: translateY(-20px) rotate(3deg) scale(1.08); filter: drop-shadow(0 15px 30px rgba(212,175,55,0.45)); }
}
```

### Complete Animation Table

| # | Element | Trigger | Type | Duration | Delay | Easing | Loop | Notes |
|---|---------|---------|------|----------|-------|--------|------|-------|
| 1 | Lamp/diya glow | Page load (always) | filter brightness + drop-shadow | 4s | 0 | ease-in-out | ∞ | `flameFlicker` |
| 2 | Garland | Page load (always) | rotate + translateY | 5s | 0 | ease-in-out | ∞ | `windSway` |
| 3 | Envelope shine | Page load (always) | translateX sweep | 5s | 0 | ease-in-out | ∞ | `envShine`; pauses 75% of time |
| 4 | Seal hover | Hover | scale(1.08) rotate(3deg) | 0.4s | 0 | cubic-bezier(0.175, 0.885, 0.32, 1.275) | No | CSS transition |
| 5 | Falling petals | Seal tap → `startPetalFall()` | translateY + rotate (fall) + margin sway | 7–12s random | 0–15s random | linear (fall), ease-in-out alt (sway) | ∞ | 40 petals, staggered |
| 6 | Flap-top open | Seal tap | rotateX(180deg) | 2.2s | ~300ms after tap | ease-in-out | No | Opens upward |
| 7 | Seal container disappear | Seal tap | opacity→0, scale→1.5 | 2s | 0 | ease-in-out | No | `.is-opening #seal-container` |
| 8 | Envelope text fade | Seal tap | opacity→0 | 0.3s | 0 | default | No | Fast fade |
| 9 | Envelope bg fade | Seal tap | background-color → transparent | 1.5s | 0 | ease-in-out | No | `#envelope-wrapper` |
| 10 | Envelope decor fade | Seal tap | opacity→0 | 1.5s | 0 | ease-in-out | No | `.env-decor` |
| 11 | Royal Carriage | Scroll into view | translateX + rotate float | 4s | 0 | ease-in-out | ∞ | `carriageLoop` CSS |
| 12 | Carriage parallax | Scroll (scrub) | yPercent: 15 | — | — | none (scrub) | — | GSAP ScrollTrigger scrub |
| 13 | Large Elephant walk | Always (once visible) | rotate + scale + translateY | 4s | 0 | ease-in-out | ∞ | `elephantWalk` |
| 14 | Elephant parallax | Scroll (scrub) | yPercent: 30 | — | — | none (scrub) | — | GSAP ScrollTrigger scrub |
| 15 | Small elephant LHS | Always visible | rotate + translateY | 3.5s | 0 | ease-in-out | ∞ | `rockElephantLHS` |
| 16 | Small elephant RHS | Always visible | scaleX(-1) + rotate | 3.5s | 0 | ease-in-out | ∞ | `rockElephantRHS` |
| 17 | Shiv-Parvati figure | Scroll (scrub) | yPercent: 5, scale: 1.15 | — | — | none (scrub) | — | GSAP ScrollTrigger scrub |
| 18 | Lotus float | Always (loop) | translateY + rotate + scale | 4s | 0 | ease-in-out | ∞ | `floatLotus` |
| 19 | Lotus parallax | Scroll (scrub) | yPercent: 30, scale: 1.25, rotation: 12 | — | — | none (scrub) | — | GSAP ScrollTrigger scrub |
| 20 | Peacock feathers reveal | Scroll: `#peacock-section top 85%→center 45%` | opacity 0→1, y 50→0 | 0.5 each | stagger 0.02 | GSAP default | No | 40 feathers fanned by rotation |
| 21 | Feather fan spread | Same scroll trigger | rotation spread around arc | — | stagger | GSAP | No | Each feather gets unique rotation |
| 22 | `.reveal-item` elements | Scroll IntersectionObserver | scale(0.3)→scale(1), opacity 0→1 | 0.8s | 0 | cubic-bezier(0.34, 1.56, 0.64, 1) | No | Bouncy spring reveal |
| 23 | Event cards | Scroll into view | Likely `.reveal-item` class | 0.8s | stagger | spring cubic-bezier | No | |
| 24 | Countdown numbers | Real-time JS | DOM text update every 1s | — | — | — | ∞ | No CSS animation |
| 25 | Petal container opacity | After seal tap | opacity 0→1 | 1.5s | ~2s | ease-in-out | — | CSS transition |

**Total distinct animations: 25**

### SEAL-TAP OPENING SEQUENCE (Frame by Frame)

```
t=0ms    User taps .seal
         → JS adds class 'is-opening' to #envelope-wrapper

t=0–300ms  .envelope-text-wrapper fades out (opacity→0, 0.3s)

t=0–1500ms #envelope-wrapper background transitions to transparent
           .env-decor transitions opacity→0

t=0–2000ms #seal-container: opacity→0, scale→1.5 (disappears upward)

t=0–2200ms .flap-top: rotateX(180deg) — top envelope flap folds back
           (transform-origin: top; ease-in-out)

t=~500ms   class 'is-zooming' applied to envelope → opacity:0 → whole envelope gone

t=~2500ms  #envelope-wrapper fades out completely (opacity: 0, 1.5s transition)

t=~3000ms  Petal fall starts (startPetalFall() called after open)
           petalContainer.style.opacity = '1' (1.5s CSS transition)
           Each petal gets animation: fall + sway with random duration/delay

t=~3000ms  Scroll is unlocked → user can scroll into the Hero section
```

---

## E. INTERACTIONS AND LOGIC

### Background Music
- **File:** `[AUDIO: mangalyam_sathiya.mp3]` — hosted on theluxuryinvites.com
- **Element:** `<audio loop>` with `<source src="..." type="audio/mpeg">`
- **Autoplay:** `autoplay` attribute is NOT set on the `<audio>` element
- **Start trigger:** UNKNOWN — likely triggered by JS after the seal tap (`audio.play()`)
- **Mute control:** A fixed music button (bottom-right corner, estimated) — exact class UNKNOWN from DOM snapshot but `position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 9999` is typical
- **Loop:** `loop` attribute present → infinite loop

### Countdown Timer
- **Heading:** "The Celebration Begins In"
- **Target date:** Derived from RSVP date options (`19th Nov` = likely 2026-11-19)
- **JS mechanism:** Standard `setInterval(1000)` countdown, computing `Math.floor(diff / 86400000)` days, hours, minutes, seconds
- **Timezone:** UNKNOWN (not explicitly captured; likely uses `new Date()` local time or hardcoded IST offset)
- **Display:** 4 boxes — `DD | HH | MM | SS` with labels Days / Hours / Minutes / Seconds

### RSVP Form
- **Action:** `https://theluxuryinvites.com/custom/kashishrahul/somnath.html` (self)
- **Method:** `GET`
- **Fields:** Name (text), Guests (select), Date (select), Events (checkbox ×2), Dietary (text), Message (textarea)
- **Validation:** HTML5 `required` on most fields; JS `validateCheckboxes()` ensures at least one event checkbox is ticked before submit
- **Endpoint mechanism:** The form appears to be a placeholder or uses a Cloudflare/Netlify hidden form handler (no visible backend endpoint in source). Data likely goes nowhere, or to a third-party form service not visible in the HTML.
- **On submit:** No success page or AJAX observed — appears to reload same page with GET params

### Map / Directions Buttons
- Styled `<a>` tags (not `<button>`) linking to external Google Maps URLs
- `target="_blank" rel="noopener"` (assumed standard)
- Styled: `bg-[#8b1c31] text-white rounded-full px-6 py-3`

### Scroll Behaviour
- **Before seal tap:** Page scroll is locked (`overflow: hidden` on body or `pointer-events` block via fixed overlay)
- **After seal tap:** Scroll unlocked, smooth scroll enabled
- **No Lenis, no snap:** Standard browser scroll with GSAP ScrollTrigger `scrub` for parallax
- **No scroll-snap:** Sections are continuous, not snapped

---

## F. RESPONSIVE BEHAVIOR

### Breakpoints (Tailwind defaults used throughout)
| Breakpoint | Min-width | Key changes |
|-----------|-----------|-------------|
| `sm` | 640px | Font sizes step up 1 level; feather height 280px; padding adjustments |
| `md` | 768px | Event grid switches to 2 columns; parallax images larger (max-width 420px); some images switch aspect |
| `lg` | 1024px | Further font and layout refinements |
| `xl` / `2xl` | 1280px / 1536px | UNKNOWN — no lg/xl specific overrides seen beyond above |

### Desktop Layout (1440×900)
- **Layout is a centred narrow column** — the page is designed mobile-first; at 1440px it appears as a centred ~800–1000px column with the background filling the rest
- Max widths observed: `max-w-2xl (42rem)`, `max-w-3xl (48rem)`, `max-w-5xl (64rem)`, `max-w-6xl (72rem)` on different containers
- **Full-width elements:** Hero temple illustration (`max-w-[1800px]`), section backgrounds
- **No horizontal layout split** — it is NOT a traditional two-column desktop layout; always a single centred column

### Key Responsive Differences
| Element | Mobile | Desktop |
|---------|--------|---------|
| Couple name size | `text-4xl` (2.25rem) | `sm:text-6xl sm:text-7xl` |
| Temple illustration | `w-[115%]` overflows | `md:w-[100%]` fits |
| Peacock feathers | `height: 180px` | `md: height: 280px` |
| Event cards | 1 column | `md:grid-cols-2` 2 columns |
| Parallax images | `max-width: 260px` | `md: max-width: 420px` |
| Small elephant decor | `-left-6` / `-right-6` | `sm:-left-12 / sm:-right-12` |

---

## G. ASSET LIST

| # | File / Role | Display Size | Aspect | Transparent BG | Description for replacement artwork |
|---|-------------|-------------|--------|----------------|-------------------------------------|
| 1 | `[IMAGE: ganesha-outline]` — framerusercontent CDN | Full section width, `opacity-0` initially | 1328×1856 (portrait) | Yes | Ganesha line-art / outline illustration, used as decorative layer |
| 2 | `[IMAGE: temple-illustration]` — main hero illustration | `w-[115%]` mobile, up to 1800px | 1850×2304 (portrait) | Yes | Exterior temple illustration (Somnath-style): tall shikhara, ornate gopuram, golden details, sky background cut out |
| 3 | `[IMAGE: feather-transparent]` × 40 instances | `height: 180px` each | 1024×1024 | Yes | Single peacock feather, eye visible, iridescent blues/greens, transparent background — used in fan spread |
| 4 | `[IMAGE: peacock-transparent]` | `w-32 md:w-48` | 1024×1024 | Yes | Full peacock bird illustration, standing, transparent background |
| 5 | `[IMAGE: royal-carriage]` | `max-width: 260px md:420px` | 2208×1946 (landscape) | Yes | Ornate royal wedding palanquin / baraat carriage, gold details, transparent background |
| 6 | `[IMAGE: elephant-large]` | `w-52 sm:w-64 md:w-72 lg:w-80` | 700×700 | Yes | Decorated royal elephant, full body, ornate howdah/cloth, transparent background |
| 7 | `[IMAGE: elephant-small]` × 2 | `w-20 sm:w-28` | 500×500 | Yes | Small decorative elephant icon (same style), one mirrored with scaleX(-1) |
| 8 | `[IMAGE: decorative-connector]` — Shiv-Parvati figure | `max-width: 420px` | 1536×1940 (portrait) | Yes | Divine couple deity illustration (decorative), used as section transition connector |
| 9 | `[IMAGE: lotus-flower]` | `w-48 sm:w-56 md:w-64 lg:w-72` | 736×736 | Yes | Lotus flower, overhead view, pink/white petals, transparent background, gold drop shadow |
| 10 | `[IMAGE: og-preview]` — favicon + OG image | 1200×630 (OG), 32px (favicon) | Various | Partial | Temple or deity artwork used as preview image for social sharing |
| 11 | `[AUDIO: mangalyam_sathiya.mp3]` | — | — | — | Wedding background music — "Mangalyam" (traditional Hindu wedding song). Replace with a Krishna bhajan or Guruvayur temple instrumental |

---

## H. PERFORMANCE AND META

### Meta Tags
```html
<title>[BRIDE] Weds [GROOM] - Wedding Invitation</title>
<meta name="description" content="Wedding Invitation of [BRIDE] & [GROOM]">
<meta name="keywords" content="Wedding, Invitation, [BRIDE], [GROOM]">
<meta name="author" content="[BRIDE] & [GROOM]">
<meta name="theme-color" content="#2d3436">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:url" content="[INVITATION_URL]">
<meta property="og:title" content="[BRIDE] Weds [GROOM] | Wedding Invitation">
<meta property="og:description" content="Auspicious Beginning of [BRIDE] & [GROOM]. Join us for the celebration of love.">
<meta property="og:image" content="[IMAGE: og-preview]">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">

<!-- Favicon -->
<link rel="icon" href="[IMAGE: og-preview]" type="image/png">
<link rel="apple-touch-icon" href="[IMAGE: og-preview]">
```

### Libraries and External Resources
| Library | Version | URL | Purpose |
|---------|---------|-----|---------|
| Tailwind CSS | 3.4.17 | `https://cdn.tailwindcss.com/` | Utility CSS framework (CDN play version) |
| GSAP | 3.12.2 | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js` | Animation engine |
| GSAP ScrollTrigger | 3.12.2 | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js` | Scroll-driven animations and parallax |
| Font Awesome | 6.4.0 | `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css` | Event card icons |
| Google Fonts | — | fonts.googleapis.com | Cinzel Decorative, Great Vibes, Pixelify Sans, Playfair Display, Tiro Devanagari Sanskrit |

**NOT used:** jQuery, AOS, Swiper, Lenis, ScrollMagic, Framer Motion, Three.js

### CSS Custom Properties
- **None defined in `:root {}`** — the page uses Tailwind utility classes with inline arbitrary values (`bg-[#8b1c31]`, `text-[#d4af37]`) rather than CSS variables.

### Preloaders
- **No explicit preloader/spinner** — the envelope screen itself acts as the gate
- **Font preconnect:** `<link rel="preconnect" href="https://fonts.googleapis.com">` and `fonts.gstatic.com crossorigin`
- **No lazy loading** (`loading="lazy"`) observed on images — all loaded eagerly

### Performance Notes
- Tailwind CDN version (`cdn.tailwindcss.com`) — not recommended for production (generates all classes at runtime in browser)
- GSAP and Font Awesome from cdnjs (fast CDN)
- Heavy image assets (1850×2304 temple image) — no WebP, no `srcset` observed
- 40 peacock feather `<img>` elements added via JS (not in HTML)
- 40 petal `<div>` elements added via JS

---

## WHAT COULD NOT BE DETERMINED

| Item | Reason |
|------|--------|
| Exact countdown target date/time | Countdown JS code was truncated; date string not captured. RSVP options suggest **19 Nov 2026** (or 2027). |
| Music autoplay trigger JS | Full inline JS was truncated at 5000 chars; the `audio.play()` call likely comes after seal tap but was not captured in full |
| Exact fixed music button HTML/position | Not found in DOM snapshot; may be near `z-index: 9999` bottom-right |
| RSVP actual data endpoint | Form uses `method="get"` to same URL; data may go nowhere, or a hidden Cloudflare/Netlify form is present but not visible in the extracted DOM |
| ScrollIntersectionObserver code | For `.reveal-item` — the full JS was cut off; this uses standard `IntersectionObserver` or a scroll event listener |
| Exact peacock feather rotation spread values | GSAP feather rotation code was cut off after first few lines; the spread formula was not fully captured |
| `Pixelify Sans` usage | Imported but no element found using it in the extracted computed styles |
| Desktop max-width of the content column | Approximate from breakpoints but not explicitly measured |
| Any cookie/localStorage usage | Not inspected |

---

## QUICK REFERENCE — Libraries & Stack

```
CSS Framework :  Tailwind CSS 3.4.17 (CDN)
Animation     :  GSAP 3.12.2 + ScrollTrigger 3.12.2
Icons         :  Font Awesome 6.4.0
Fonts         :  Google Fonts — Cinzel Decorative, Great Vibes, Playfair Display, Tiro Devanagari Sanskrit
Scroll        :  Native browser scroll (no Lenis/smooth-scroll library)
JS Framework  :  Vanilla JS (no jQuery, no React, no Vue)
Hosting hint  :  Cloudflare Pages (og:url is *.pages.dev)
```
