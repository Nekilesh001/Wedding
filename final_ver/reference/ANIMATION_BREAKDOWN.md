# ANIMATION BREAKDOWN — Reference Reel Analysis

**Source Video:** `reference/reel.mp4` (copied from `Screen Recording 2026-12-05 210337.mp4`)  
**Probed Specs (`ffprobe`):** `18.03s` duration (`0.0s–16.4s` invitation content; `16.5s–18.0s` unrelated Instagram feed auto-advance), `376 × 624` resolution (portrait), `30 fps`, H.264 video + AAC stereo audio (`48000 Hz`).  
**Framing / Cropping Note:** The recording shows a hand holding an iPhone against red velvet curtains (`#800000`–`#e00000`) with the iOS status bar (`23.20`, signal/battery) at the top of the phone screen. All analysis below ignores the outer curtain, hand, and status bar and describes strictly what happens **inside the phone screen**.

---

## A. OVERVIEW

- **Duration:** `16.4s` of actual invitation animation (`18.03s` total recording including `1.6s` unrelated clip at the end).
- **Orientation:** Portrait (`9:16` mobile-first screen).
- **Number of Distinct Scenes:** **4 scenes** (plus 1 unrelated feed cut at `16.5s`).
- **Mood (two sentences):** An intimate, theatrical dark-mode reveal that feels like blowing stardust off a velvet night sky to awaken a luminous stage. Warm rose-gold, champagne, and soft lavender-violet lighting turn a minimalist screen into a magical, fairy-tale spotlight moment.
- **Overall Palette (sampled from inside the phone screen):**

| Role | Hex | Where Observed |
|------|-----|----------------|
| **Stage Black** | `#000000` / `#0a0808` | Deep night-sky backdrop across all 4 scenes |
| **Warm Dark Umber** | `#201010` / `#302030` | Floor & subtle ambient glow beneath stage |
| **Champagne / Warm Ivory** | `#e8b8b8` / `#f5e6d3` | Glowing calligraphy, couple names, light ring |
| **Blush Rose-Gold** | `#d8a8a8` / `#e0b0b0` | Butterfly wings, particle trail, spotlight rim |
| **Muted Mauve / Lavender** | `#786080` / `#584060` | Volumetric spotlight cone & floor reflections |
| **Warm Spotlight Gold** | `#d4b48c` (est.) | Circular stage floor pool under the couple |
| **Starfield Dust** | `#ffffff` / `#c89898` | Hundreds of tiny drifting star particles |

---

## B. SCENE-BY-SCENE TIMELINE

| Scene | Time Range | Plain Description | Elements Inside Phone Screen |
|-------|-----------|-------------------|------------------------------|
| **1. Starfield & Blow Prompt** | `0.0s – 1.8s` | Dense sparkling starfield fills the dark screen; prompt text fades/dissolves as the user "blows" on the stars, causing particles to scatter outward/upward. | 1. Dark `#000` canvas<br>2. ~250–350 white/warm-tinted star particles<br>3. Prompt text: `BLOW ON THE STARS` + `ONE GENTLE BREATH IS ENOUGH` (`0.0s–0.3s`, then gone) |
| **2. Glowing Script Reveal** | `1.9s – 8.5s` | As the dense starfield calms and thins, a luminous calligraphy phrase writes itself stroke-by-stroke from left to right with a soft rose-gold glow, followed by a crisp serif subtitle below it. | 1. Drifting starfield (thinning gradually)<br>2. Glowing cursive stroke reveal: `You are invited` (`1.9s–3.6s`)<br>3. Subtitle fade-in: `To celebrate our wedding` (`2.5s–3.5s`)<br>4. Hold & gentle star drift (`3.6s–8.0s`)<br>5. Text fade-out (`8.0s–8.5s`) |
| **3. Couple Title & Butterfly Entrance** | `8.5s – 10.7s` | Dark stage settles; couple names fade in at the top while a glowing blush butterfly flies in from the left edge, banking downward in a smooth arc and leaving a trail of sparkling dust as a faint floor ring begins to appear. | 1. Top title block: `THE WEDDING OF` / `VIVIENNE & JULIAN` / `31 · 12 · 2027` (`8.7s–9.3s`)<br>2. Animated glowing butterfly entering left → right-center (`8.5s–10.5s`)<br>3. Curved sparkle dust wake behind butterfly<br>4. Faint glowing floor ellipse (`9.6s+`) |
| **4. Spotlight Stage & Orbiting Butterfly** | `10.7s – 16.4s` | A dramatic volumetric spotlight beam shines down from the top center onto a glowing circular stage; the couple silhouette/figure appears in the golden pool and slowly dances/turns while the butterfly sweeps behind/around them in a wide figure-8/orbit trail. | 1. Top title block (remains visible; spotlight passes slightly behind/over it)<br>2. Volumetric purple-white spotlight cone (`10.7s+`)<br>3. Glowing circular floor ring + warm center pool<br>4. Dancing couple (white gown + black tuxedo) rotating/swaying in spotlight<br>5. Butterfly orbiting left ↔ right across the stage (`10.5s–16.4s`) with sparkle trail<br>6. Subtle herringbone/wood floor reflection |
| *(Overflow)* | `16.5s – 18.0s` | *Instagram feed auto-scrolled to an unrelated reel.* | *Ignore — not part of invitation.* |

---

## C. ELEMENT-BY-ELEMENT MOTION TABLE

| Element | Time | Motion / Property Changes | Direction | Duration | Easing Feel | Loops? | Trigger |
|---------|------|--------------------------|-----------|----------|-------------|--------|---------|
| **Prompt text (`BLOW ON THE STARS`)** | `0.0s–0.3s` | Opacity `1 → 0`, slight scale/scatter dissolve | Outward / fade | `~0.3s` | Ease-out | No | Microphone breath / tap |
| **Starfield particles (Scene 1–2)** | `0.0s–8.5s` | Radial burst / upward drift (`0.2s–2.0s`), then slow ambient float & opacity fade (`3.0s–8.5s`) | Radial → upward/ambient | Continuous | Ease-out burst, linear drift | Yes (ambient) | Load / breath |
| **`You are invited` calligraphy** | `1.9s–3.6s` | Stroke/mask write-on from left to right + soft rose-gold outer glow | Left → Right | `~1.7s` | Smooth ease-in-out | No | Post-blow sequence |
| **`To celebrate our wedding`** | `2.5s–3.5s` | Opacity `0 → 1`, subtle upward/reveal settle | Bottom → up / fade | `~1.0s` | Ease-out | No | Delayed after script |
| **Scene 2 text fade-out** | `8.0s–8.5s` | Opacity `1 → 0` | In place | `~0.5s` | Ease-in-out | No | Timeline cue |
| **Couple header (`VIVIENNE & JULIAN`)** | `8.7s–9.3s` | Opacity `0 → 1`, tiny `translateY` settle | Slight down/in | `~0.6s` | Ease-out | No | Scene 3 start |
| **Butterfly flight (entrance)** | `8.5s–10.7s` | Curved Bezier arc from left edge (`x: -10% → 85%`), wing flap cycle, scale `0.7 → 1.0` | Left → Right-down → Right | `~2.2s` | Smooth ease-in-out | Wing flap loops | Scene 3 start |
| **Butterfly sparkle wake** | `8.9s–16.4s` | Particles spawned along butterfly path, fading opacity `1 → 0` and drifting down | Trailing behind butterfly | `~1.0s` per particle | Linear fade | Continuous emit | Butterfly position |
| **Glowing floor ring** | `9.6s–11.2s` | Opacity `0 → 1`, subtle scale/pulse | Center-out | `~1.6s` | Ease-out | Subtle pulse | Butterfly pass |
| **Volumetric spotlight cone** | `10.7s–11.6s` | Opacity `0 → 1`, slight beam width expansion from top point | Top → Bottom | `~0.9s` | Ease-out | No | Stage reveal |
| **Dancing couple** | `10.5s–16.4s` | Fade in (`10.5s–11.2s`), continuous slow waltz/turn (`360°` / sway) | Rotational sway | Continuous (`~5s` cycle) | Linear / smooth | Yes | Spotlight on |
| **Butterfly orbit (Scene 4)** | `11.0s–16.4s` | Sweeps right → center-front (`11.9s–12.4s`) → left (`12.5s–13.5s`) → rises left → sweeps back right (`14.0s–15.8s`) | Figure-8 / orbit | `~5.4s` | Smooth Bezier | Yes | Timeline loop |

---

## D. TRANSITIONS

1. **Scene 1 → Scene 2 (`0.2s – 1.9s`, `~1.7s`):** **Particle scatter & dissolve.** Prompt text dissolves immediately (`0.3s`), stars burst/drift for ~`1.5s`, then the dark sky clears slightly as the calligraphy stroke begins writing at `1.9s`.
2. **Scene 2 → Scene 3 (`8.0s – 8.8s`, `~0.8s`):** **Cross-fade + element entrance.** `You are invited` fades out cleanly (`8.0s–8.5s`), followed immediately by `VIVIENNE & JULIAN` fading in (`8.7s–9.3s`) while the glowing butterfly enters from the left edge (`8.5s`).
3. **Scene 3 → Scene 4 (`10.4s – 11.2s`, `~0.8s`):** **Lighting reveal.** As the butterfly sweeps across the lower stage, the circular floor ring brightens, the top volumetric spotlight beam fades on (`10.7s`), and the couple emerges inside the golden pool.

---

## E. CAMERA AND DEPTH

- **Zoom / Pan:** No true camera pan or zoom inside the app; the phone screen itself stays locked in 2D framing (`0.0s–16.4s`). *(Slight handheld wobble is from the person holding the phone.)*
- **Depth Layers (Front → Back):**
  1. **Foreground:** Butterfly orbit pass (`12.0s–12.4s`, passes in front of couple) + sparkle wake.
  2. **Midground:** Couple figure + golden floor spotlight pool + glowing floor ring.
  3. **Lighting / Atmosphere:** Volumetric spotlight cone + couple title text at top.
  4. **Background:** Herringbone stage floor reflection + `#000000` night void + starfield.
- **3D Perspective:** The circular floor ring is foreshortened as an ellipse (`scaleY ~ 0.32`), creating a 2.5D stage illusion.

---

## F. TEXT AND TYPOGRAPHY

| Text (Exact Transcription) | Closest Google Font | Relative Size | Color | Entrance / Exit Animation |
|----------------------------|---------------------|---------------|-------|---------------------------|
| `BLOW ON THE STARS` | `Cinzel` or `Cormorant Garamond` (uppercase, wide tracking `0.15em`) | ~`5%` screen width (`~20px` mobile) | `#f5e6d3` | Visible on load (`0.0s`), dissolves out `0.0s–0.3s` |
| `ONE GENTLE BREATH IS ENOUGH` | `Montserrat` or `Playfair Display` (uppercase, `0.2em` tracking) | ~`2.2%` (`~9px`) | `#d8c8b8` | Visible on load, dissolves with prompt `0.0s–0.3s` |
| `You are invited` | `Great Vibes` or `Alex Brush` (script calligraphy) | ~`11%` (`~40px`) | `#f5e6d3` with `#e8b8b8` glow | Stroke/mask write-on L→R (`1.9s–3.6s`), fade out `8.0s–8.5s` |
| `To celebrate our wedding` | `Playfair Display` (regular serif) | ~`3.5%` (`~13px`) | `#e8dcd0` | Fade in (`2.5s–3.5s`), fade out `8.0s–8.5s` |
| `THE WEDDING OF` | `Montserrat` (uppercase, `0.25em` tracking) | ~`2.2%` (`~9px`) | `#c8b8a8` | Fade in `8.7s–9.3s`, stays |
| `VIVIENNE & JULIAN` | `Cinzel` / `Cormorant Garamond` (light/regular, uppercase) | ~`7.5%` (`~28px`, 2 lines) | `#f5e6d3` | Fade in `8.7s–9.3s`, stays |
| `31 · 12 · 2027` | `Montserrat` (uppercase, wide tracking) | ~`2.5%` (`~10px`) | `#d8c8b8` | Fade in `8.7s–9.3s`, stays |

---

## G. PARTICLES AND EFFECTS

1. **Starfield (Scenes 1–2):** ~250–350 particles (`1px–3px`), white/warm-ivory, radial/upward scatter on breath (`0.0s–2.0s`), then slow drift (`~8–15px/s`) and gradual fade-out.
2. **Butterfly Sparkle Trail (Scenes 3–4):** ~30–50 active particles at a time (`1.5px–3px`), `#e8b8b8` / `#ffffff`, emitted along the butterfly's path, drifting down `10–20px` while fading out over `~1s`.
3. **Volumetric Spotlight Cone (Scene 4):** Soft CSS/SVG/Canvas radial+conic light beam from top-center `(50%, 10%)` widening to the elliptical stage (`width ~75%`), `opacity ~0.35–0.55`, subtle `#786080` → `#f5e6d3` gradient.
4. **Glowing Floor Ring & Pool (Scene 4):** Elliptical neon/gold-blush ring (`1.5px` stroke + `12px` blur glow) with a warm radial spotlight pool in the center.
5. **Text Glow:** Soft `text-shadow` / `drop-shadow` (`0 0 14px rgba(232, 184, 184, 0.75)`) on `You are invited` and the butterfly.

---

## H. AUDIO

- **Analysis (`audio.wav`, `18.01s`, `48 kHz` stereo):**
  - **Style:** Soft, romantic instrumental/ambient underscore (likely piano/strings/pad — **UNCERTAIN** exact instruments without listening, inferred from smooth sustained RMS envelope `[2237, 2422, 2468, 1625 ... 2070, 434, 1991 ...]`).
  - **Dynamic Cues Observed in RMS Envelope:**
    - `0.0s–1.5s`: Steady intro (`RMS ~2200–2468`).
    - `1.5s–2.0s`: Slight dip (`RMS 1625`) right as the breath scatter finishes and `You are invited` begins writing (`1.9s`).
    - `5.5s–6.0s` & `8.5s–9.0s`: Brief breath/pause dips (`RMS 940` at `5.5s`, `RMS 434` at `8.5s`) — notice `8.5s` is **exact sync** with Scene 2 → Scene 3 transition (`You are invited` fades out, butterfly enters)!
    - `9.0s–16.0s`: Swells back up (`RMS ~1800–2219`) through the butterfly flight & spotlight dance.
    - `16.0s–18.0s`: Drops sharply (`RMS 910 → 25`) at the end of the reel.
- **Note:** Do not reuse this track; select a licensed/royalty-free soft instrumental (e.g., flute/veena/piano Krishna bhajan instrumental) with a gentle swell around `8.5s–10s`.

---

## I. TECHNIQUE CLASSIFICATION (For Rebuilding in Guruvayur / Krishna–Radha Theme)

| Element / Effect | Best Technique | Why | Confidence |
|-----------------|---------------|-----|------------|
| **Starfield + Breath/Tap Scatter** | **3. Canvas 2D Particles** (custom `<canvas>`) | 300+ particles at 60fps with radial velocity burst on tap/mic breath is trivial and ultra-smooth in Canvas 2D. | **High** |
| **Breath Trigger (`BLOW ON THE STARS`)** | **1/2. Web Audio API (`getUserMedia` mic volume) + Tap Fallback** | Mic permission can be denied on iOS/Android, so pairing mic-blow detection with "Tap or Blow" ensures 100% reliability. | **High** |
| **`You are invited` Stroke Write-On** | **2. GSAP + SVG `stroke-dashoffset`** (or CSS clip-path wipe) | SVG path draw (or left-to-right `clip-path` reveal on `Great Vibes` text + glow) matches the exact `1.7s` write-on feel. | **High** |
| **Typography Fades & Staggers** | **2. GSAP Timeline** | Exact timing sync (`1.9s`, `2.5s`, `8.0s`, `8.7s`) with zero drift. | **High** |
| **Glowing Butterfly / Peacock Feather Flight** | **4. Lottie** OR **2. GSAP MotionPath + Sprite/SVG** | A 2D vector butterfly/peacock-feather wing flap + curved flight path is clean in Lottie or GSAP; **Canvas** handles the sparkle wake behind it. | **High** |
| **Sparkle Trail behind Butterfly** | **3. Canvas 2D Particles** | Spawning fading dust at the butterfly's `(x, y)` coordinates each frame is ~20 lines of Canvas code. | **High** |
| **Volumetric Spotlight Cone & Floor Ring** | **1. CSS only** (radial/conic gradients + `clip-path` + `mix-blend-mode: screen`) | Pure CSS gradients + blur + elliptical `border` ring reproduce the spotlight and floor pool at 60fps with zero asset weight. | **High** |
| **Dancing Couple (Krishna–Radha) in Spotlight** | **6. Pre-rendered transparent WebM/MP4 loop** OR **7. AI-generated image/video sequence** | A photoreal/illustrated 3D-lit couple slowly waltzing/turning in 3D space cannot be coded in CSS/SVG; an AI-generated video loop (or stylized 2D animated illustration) is required. | **Medium–High** |
| **Herringbone Floor Reflection** | **1. CSS only** (repeating linear gradient / subtle pattern + radial mask) | Lightweight and crisp. | **High** |

---

## J. RECOMMENDED ARCHITECTURE

- **Where this fits:** Use this `16s` theatrical sequence as the **Opening Intro / Hero Experience** (replacing or upgrading the current envelope gate!), which then transitions/scrolls smoothly into the existing **Guruvayur Temple → Peacock Fan → Events (Scratch Card) → Note → RSVP → Countdown** page!
  - **Guruvayur / Krishna–Radha Adaptation:**
    - Scene 1: `"BLOW OR TAP THE STARS"` (golden temple dust / vrindavan night sky)
    - Scene 2: `"You are invited"` / `"To celebrate the wedding of"` (or Malayalam invocation `ഓം നമോ നാരായണായ`)
    - Scene 3: `"THE WEDDING OF / NISHA & HARISH / 14 · 03 · 2027"` + glowing **golden peacock feather or butterfly** flying across with sparkle trail
    - Scene 4: Volumetric spotlight shines down onto **Krishna & Radha** (or the Guruvayur Temple / couple illustration) inside the glowing gold floor ring, with a `"SCROLL TO EXPLORE"` cue that unlocks the rest of the invitation!
- **Mobile & Performance Risks:**
  1. **iOS / Android Mic & Autoplay:** `getUserMedia` (blow detection) requires HTTPS and user permission; **always** provide a `"Tap or Blow"` fallback button/tap anywhere so users in quiet/public places or denied mic permissions are never stuck. Audio must start on that first tap.
  2. **Video Loop Size & Battery:** If using an AI-generated video for the dancing couple, keep it short (`4–5s` seamless loop), compressed (`< 1.5 MB` MP4/WebM), `muted playsinline autoplay loop`, and pause it once the user scrolls past the hero.
  3. **Canvas DPR:** Cap `window.devicePixelRatio` at `2` on the particle canvas so high-DPI phones don't burn battery.

---

## K. ASSET LIST

| Asset | Format | Size | Transparency | AI Generation / Sourcing Prompt |
|-------|--------|------|-------------|--------------------------------|
| **1. Dancing Couple / Krishna–Radha Stage Loop** | MP4 (H.264) + WebM (or PNG illustration) | `720 × 960` (`< 1.5 MB`) | Black `#000` bg (`mix-blend-mode: screen`) or alpha WebM | *"Full-body romantic Indian bride and groom in Kerala kasavu wedding attire (or Krishna and Radha) standing inside a single dramatic warm overhead spotlight on a pitch-black stage, gentle slow sway, dark `#000000` background, cinematic rim lighting."* |
| **2. Glowing Butterfly / Peacock Sprite** | Lottie JSON or PNG/SVG | `256 × 256` | Yes (transparent) | *"Minimalist luminous rose-gold butterfly with delicate translucent glowing wings, side-profile flight pose, isolated on transparent background."* |
| **3. Script & Serif Fonts** | Google Fonts (WOFF2) | — | — | `Great Vibes` (script), `Cinzel` (names), `Playfair Display` (subtitle), `Montserrat` (micro labels) |
| **4. Ambient Wedding Track** | MP3 | `< 1.5 MB` | — | Soft 18–30s instrumental (flute/piano/veena) with a gentle swell at ~`8.5s` (`assets/audio/bhajana.mp3` can be reused). |

---

## L. WHAT CANNOT BE MATCHED EXACTLY

1. **True 3D Volumetric Couple Rotation:** Pure CSS/HTML cannot rotate a photorealistic 3D couple smoothly in space. **Closest alternative:** An AI-generated `4s` seamless video loop (`mix-blend-mode: screen` on `#000`) or a stylized 2D illustrated Krishna–Radha centerpiece with gentle CSS/GSAP sway + parallax.
2. **Exact Breath-to-Particle Physics without Mic Permission:** Browser security blocks microphone access until a user gesture occurs. **Closest alternative:** `"Tap or Blow on the Stars"` — tapping triggers the burst + music immediately, or enables mic blow detection if granted.
3. **Exact After Effects Glow/Lens-Bloom:** CSS `drop-shadow` + `mix-blend-mode: screen` gets ~90% close; true AE optical glow is slightly softer.

---

## M. EFFORT ESTIMATE (In Build Order)

| Step | Task | Difficulty |
|------|------|------------|
| **1** | **Canvas Starfield + Tap/Blow Scatter** (300 particles, radial burst, ambient drift) | **Medium** |
| **2** | **Scene 1–2 Text & `You are invited` Write-On** (GSAP timeline + clip-path/SVG stroke + glow) | **Easy** |
| **3** | **Scene 3–4 Couple Header + Glowing Floor Ring + CSS Spotlight Cone** | **Easy** |
| **4** | **Butterfly MotionPath + Canvas Sparkle Trail** (GSAP Bezier/orbit + Canvas emitter) | **Medium** |
| **5** | **AI-Generated Couple/Stage Loop Integration & Audio Sync** (`8.5s` cue + scroll handoff) | **Medium–Hard** |
| **6** | **Mobile Polish & Scroll Integration** (connect smoothly into existing Guruvayur page, iOS Safari testing) | **Easy–Medium** |
