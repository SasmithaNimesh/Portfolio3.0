# Vertical — Editorial Portfolio & Archive

A high-fidelity implementation of the **Vertical** editorial portfolio website (originally designed by Tamas Bodo for Framer), built from the video recording `Recording 2026-11-05 222634.mp4`.

---

## ✦ Key Sections & Features (from the Video Recording)

1. **Header & Navigation Bar (`Navbar.tsx`)**:
   - Fixed minimal header with bold brand mark `vertical`.
   - Upper-case tracking navigation: `WORK`, `ABOUT`, `THOUGHTS`, `CONTACT`.
   - Built-in tactile Web Audio FX toggle (`SOUND ON / OFF`) with mechanical clicks.
   - Mobile responsive drawer menu.

2. **Hero Staggered Parallax Gallery (`HeroParallax.tsx`)**:
   - Deep pitch-black background with a 3-lane vertical column layout.
   - Parallax scrolling with asymmetric velocities across lanes.
   - High-contrast editorial artworks extracted directly from the video:
     - Lane 1: `NEW YORK (2025)` & `OSAKA (2019)`
     - Lane 2: `PARIS (2023)` & `BRIGHTON (2018)`
     - Lane 3: `SINGAPORE (2014)` & `SYDNEY (2021)`
   - Hover zoom / tactile sound / click to inspect case study.

3. **Editorial Conceptual Study (`ConceptualSection.tsx`)**:
   - Warm paper/stone tone background (`#CAD0C7`).
   - Metadata tags: `INDX — // CONCEPTUAL` and `REVISION — NEUE 7.6`.
   - Giant bold headline: `NOTHING STAYS UNTOUCHED`.
   - Right top column: `PERSPECTIVE NOT THE TRUTH`, dual catalog columns (`CAT — 1.07` and `CAT — 1.08`).
   - Right bottom zone: Fluid ink explosion with manifesto quote:
     > *"PAGES BECOME PLACES WORTH LINGERING IN, AND ISSUES BECOME EXPERIENCES PEOPLE ANTICIPATE, KEEP, AND SHARE."*

4. **Exploration Phase & Field Notes (`ExplorationPhase.tsx`)**:
   - Atmospheric darkroom backdrop with ambient glow.
   - Fluorescent green pill: `[ EXPLORATION PHASE ]`.
   - Giant center headline:
     > *"SOME PIECES SETTLE. SOME DON'T. BOTH REVEAL SOMETHING THE FINISHED VERSION CAN'T."*
   - 4-column module grid (`MODULE — A.1` through `MODULE — A.4`) with neon green horizontal bars.

5. **Modern Rituals (`ModernRituals.tsx`)**:
   - Full-bleed high-voltage electric neon lime green section (`#65FF00`).
   - Left side: `MODERN RITUALS`, `STUDY — 04.13`, `SELECTED WORK`, black accent bar with:
     > *"LINES BECOME SIGNALS. SURFACES BECOME STORIES."*
     > *"STRUCTURE ARGUES WITH IMPULSE UNTIL BOTH LEARN TO STAND STILL. GRIDS SET THE PACE. MARGINS HOLD THE QUIET."*
   - Three interactive study swatches (`thumb1.jpg`, `thumb2.jpg`, `thumb3.jpg`).
   - Right side: Cellophane-wrapped woman's portrait with the animated frosted glass `[CONFESS]` badge.

6. **Kinetic Vertical Banner (`KineticVerticalBanner.tsx`)**:
   - Huge screen-filling kinetic neon green marquee `VERTICAL`.
   - High-impact statement: *"THE ARCHIVE OF EVERYTHING I CAN'T KEEP IN ONE PLACE."*

7. **Vertical Storage / Analog Archives (`ArchiveSection.tsx`)**:
   - Header: `📁 VERTICAL STORAGE — 2015-2026` / `ANALOG ARCHIVES`.
   - 5 interactive modules with expandable specimen drawers:
     - `MOD — I/AK (//001)`: `VISUAL EXPERIMENTS`
     - `MOD — II/AK (//002)`: `FORM & FUNCTION`
     - `MOD — III/AK (//003)`: `SOUND & MOTION`
     - `MOD — IV/AK (//004)`: `WRITTEN FRAGMENTS`
     - `MOD — V/AK (//005)`: `THINGS I CAN'T EXPLAIN`
   - Highlights key terms in neon green (`LIGHT, AND DISTORTION`, `SHAPED WITH INTENTION`, etc.).

8. **Embracing the Unknown (`EmbracingUnknown.tsx`)**:
   - Crisp gallery light grey backdrop (`#E5E5E5`).
   - Left: `ILLUSION LATENCY PERSPECTIVE CONTROL` with red indicator pulse, audio waveform glitch artwork, `PATTERNS EMERGE. FRICTION CREATES MEANING.`, and `SIGNALS FORM. SURFACES RESPOND.`
   - Right: `EMBRACING THE UNKNOWN`, blurred butterfly artwork, `WHAT HOLDS UP IS WHAT MATTERS.`, `OBSERVATION OVER EXPLANATION. PROCESS OVER CERTAINTY.`, and the 360° rotating circular path text `CHASING THE HORIZON • VERTICAL 2026 •`.

9. **Interactive Drawers & Modals**:
   - **Work Modal**: Filterable gallery (by city/year) with full case study reader.
   - **About Modal**: Studio manifesto, philosophy, coordinates, and institutional clients.
   - **Thoughts Modal**: Reader view for editorial monographs with reading times and typography.
   - **Contact Modal**: Dispatch inquiry sheet, direct email clipboard copy, live UTC universal clock, and network links.

10. **Tactile Interaction & Cursor**:
    - Smooth dual-element magnetic cursor with differential blend mode.
    - Web Audio API haptic sound synthesizer for clicks and deep drawer thuds.

---

## ✦ Getting Started

### 1. Development Server
To run the live interactive development server on your machine:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Production Build & Preview
```bash
npm run build
npm run preview
```

# Portfolio3.0
