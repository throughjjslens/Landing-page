# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/through-jj's-lens/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Through JJ's Lens
**Updated:** 2026-12-27
**Category:** Event videography, all event types
**Reference:** Interactive film-roll landing page (cream field, brass reel, unrolling strip)

---

## Global Rules

### Color Palette

Warm paper field so the film and photographs stay the focus. Brass is reserved for the reel and small accents. No blue UI chrome.

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Paper | `#F2EEE6` | `--bg` |
| Ink | `#17140F` | `--fg` |
| Muted | `#5F594F` | `--muted` |
| Brass | `#8F6A32` | `--accent` |
| Gold | `#C4A15A` | `--gold` |
| Film | `#1A1611` | `--film` |
| Line | `#DDD5C6` | `--line` |
| Button | `#17140F` | `--btn-bg` |
| On button | `#F7F3EB` | `--btn-fg` |

Dark theme:

| Role | Hex |
|------|-----|
| Paper | `#12110E` |
| Ink | `#F3EEE6` |
| Muted | `#A39C90` |
| Brass | `#D4B57A` |
| Line | `#3A342C` |

**Color Notes:** Cream + ink + brass. Photographs supply the only saturated color.

### Typography

- **Brand / hero headline:** Cormorant Garamond
- **UI / body / section headings:** Outfit, headings in two tones (`--fg`, `--soft`)
- **Mood:** clean, editorial, quiet, professional
- **Avoid:** script invitation fonts, Inter, Roboto, Arial

### Layout

- Hero is a full viewport with the 3D film reel as the only spectacle
- Poster-scale serif headline sits behind the film: first line top-left, second line bottom-right
- Lead and booking action sit bottom-left; availability sits top-right
- Navbar is a floating bar with a center capsule holding the links
- Sections below the hero are light, sans-serif and grid-based: view counts and expanding clip panels, experience bars, event cards, services, package builder with a dark estimate panel, steps, reasons, Meet JJ, FAQ, a dark booking panel
- No small label above headings; no repeated fade-in reveals
- Generous negative space; no identical SaaS cards
- Full-bleed sections with a shared gutter (32px, 20px on small screens)
- Mobile-first; no horizontal page scroll

### Motion

- One orchestrated hero load
- Film reel is interactive (drag to advance)
- Scroll movement is in `app/motion.css`: each section moves in a way that fits its content, once, in about a second
- Honor `prefers-reduced-motion`
- Page scroll is never hijacked by the reel

### Effects

- Subtle paper grain is optional and low opacity
- No VHS tracking, glitch, or neon glow
- Focus rings stay visible
- Touch targets at least 44px

### Avoid

- Generic wedding-script templates
- Purple gradients
- Emoji icons
- Hover-only primary actions
- Fake testimonials or invented stats

## Logo

- `public/logo.svg`, shown through `app/components/Logo.js`. Letters follow the text color; the lens and line follow `--gold`
- The lens on its own is the browser tab icon (`app/icon.svg`)

## Sections and cards

- Every section has a short `.label` above its heading
- Sections alternate between `--bg` and `--band`; text blocks sit in cards (`--card` on a band, `--pill` on the page color)
