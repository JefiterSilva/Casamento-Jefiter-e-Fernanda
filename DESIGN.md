---
name: Convite Jefiter e Fernanda
description: Botanical wedding stationery on warm cotton paper.
colors:
  cream: "#f4efe8"
  sand: "#e3d9cb"
  ink: "#2c2824"
  muted: "#5e564e"
  sage: "#7d8e77"
  sage-deep: "#4f5d4a"
typography:
  display:
    fontFamily: "Great Vibes, cursive"
    fontSize: "clamp(2.85rem, 9vw, 4.35rem)"
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: "normal"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.25rem, 4vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "normal"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.025em"
  body:
    fontFamily: "Outfit, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "normal"
  label:
    fontFamily: "Outfit, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.28em"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  sm: "12px"
  md: "20px"
  lg: "40px"
  section: "80px"
  section-md: "112px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "48px"
  button-letter:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "48px"
    width: "100%"
  button-letter-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
    height: "48px"
    width: "100%"
  nav:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.sage-deep}"
    typography: "{typography.label}"
  section-label:
    textColor: "{colors.sage-deep}"
    typography: "{typography.label}"
  phone-display:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  timeline-node:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.full}"
    size: "40px"
  qr-plate:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.none}"
    padding: "12px"
---

# Design System: Convite Jefiter e Fernanda

## Overview

**Creative North Star: "Papelaria Botânica"**

The invitation reads as a printed suite laid on cotton paper, not as a product website. Warm ivory and sand hold the page; deep sage speaks in calligraphy and small labels; ink does the work of type and of the rare filled action. Floral plates live only in the opening viewport, as physical paper, never as a repeating chrome motif.

Density stays generous. Sections breathe with large vertical padding and a single reading column. Information chapters (local, cronograma, dress code) open with a tracked sage label and a Cormorant title. Intimate address — the couple’s names, the RSVP plea, the footer — speaks in Great Vibes. The system is romantic and restrained: decoration never competes with who, when, and where.

**Key Characteristics:**

- Warm cream and sand paper, not white UI chrome
- Great Vibes for the couple’s voice; Cormorant for titles; Outfit for body
- Sage as voice and hairline, never as a large fill
- Sharp picture frames and full-pill actions; no in-between radii
- Flat surfaces; depth from tone, grain, and a single paper veil

## Colors

A six-swatch stationery palette. Cream is the page, sand is the alternating band, ink is text and action, muted is body copy, sage-deep is the speaking green.

### Primary

- **Sage Deep** (`{colors.sage-deep}`): The voice of the suite. Section labels, navigation, script titles, footer names, timeline clocks, and the RSVP heading. It is how the paper speaks, not a brand block.

### Secondary

- **Sage** (`{colors.sage}`): Hairlines and nodes only — the timeline rail mix and the 40px node ring. Do not paint surfaces with it.

### Neutral

- **Cream** (`{colors.cream}`): Default page, sticky header wash, QR plate, timeline copy mask, filled-button type. Body background.
- **Sand** (`{colors.sand}`): Alternating chapter bands (local, dress code, presença) so cream chapters (cronograma, presente) lift without a card.
- **Ink** (`{colors.ink}`): Primary text, filled pills, letter-button stroke, phone numerals, focus ring.
- **Muted** (`{colors.muted}`): Body paragraphs and secondary lines. Never for titles.

**The Sage Voice Rule.** Sage-deep colors type and marks. It does not fill hero blocks, buttons, or banners. Its rarity on the paper is the point.

## Typography

**Display Font:** Great Vibes (cursive fallback)
**Body Font:** Outfit (sans-serif fallback)
**Title Font:** Cormorant Garamond (Georgia, serif)

**Character:** A handwritten namesake over an editorial serif, with a quiet grotesque for reading. The pairing is stationery, not a UI kit.

### Hierarchy

- **Display** (400, `clamp(2.85rem, 9vw, 4.35rem)`, 1.18): The couple’s voice — RSVP heading, footer names, mobile monogram. The hero names are the same family, oversized (`clamp(3.55rem, 16vw, 6rem)` on small screens; `clamp(6rem, 10vw, 9rem)` from 768px).
- **Headline** (400, `clamp(2.25rem, 4vw, 3.75rem)`, tight): Information chapter titles in Cormorant ink (local, cronograma, presente). Dress-code chapter title is a step smaller and sage-deep.
- **Title** (400, 1.875rem, tracking ~0.025em): Venue name, timeline event names, gift phone. RSVP phone uses the same serif at this size.
- **Body** (400, 1rem / 1.75): Outfit on muted. Venue may step to 1.125rem on desktop. Small print is 0.875rem / 1.5rem on muted.
- **Label** (400, 0.7rem, 0.28em, uppercase): Sage-deep section labels and the nav (nav tracking is 0.16em). Intimate columns may replace the label with a letter-spaced Cormorant wordmark (the RSVP line at 1.35rem / 0.32em).

### Named Rules

**The Script Address Rule.** Great Vibes is reserved for the couple speaking: names, the presence request, the closing. Chapter titles stay in Cormorant. Outfit never titles a section.

## Layout

Mobile is the native width. Horizontal page padding is 20px. Chapters share `80px` vertical padding (`112px` from 768px) and `7rem` scroll offset under the sticky header.

Width follows intimacy, not a single grid:

- **Wide:** `64rem` for header, local, dress code
- **Reading:** `48rem` for hero copy and cronograma
- **Intimate:** `36rem` for presente, `28rem` for presença — centered, one column

Information chapters stack label → title (`12px`) → body (`20px`) → media or actions (`40px`). Sand and cream alternate by chapter so the page turns like stacked sheets. Hero is the floral exception: a full-viewport shell with a centered column, not a padded chapter.

## Elevation & Depth

The suite is flat paper. Surfaces do not lift. Depth comes from the cream/sand band change, a fixed 3px ink grain overlay at 45% multiply on the viewport, and — in the hero only — a radial cream reading veil over the floral plate.

### Shadow Vocabulary

None as a system. Timeline copy uses a cream spread on small screens as a mask over the rail, not as elevation.

**The Flat Paper Rule.** No drop shadows on sections, buttons, or photographs. Tone, grain, and the hero veil do the work.

## Shapes

Two silhouettes only. Photographs and the letter CTA are sharp (`0`). Actions that sit in a pair, timeline nodes (`40px`), and dress-code discs are full pills. Hairline strokes are ink at full strength (letter CTA), ink at 20% (secondary pill), sage-deep at 20% (chapter dividers), or ink at 10% (header, footer).

**The Two Silhouettes Rule.** Sharp or fully round. Do not introduce 4–16px corner radii on cards, buttons, or images.

## Components

### Buttons

- **Shape:** 48px tall. Clustered actions are full pills with 20px horizontal padding. A solitary stationery gesture is a sharp, full-width outline.
- **Primary (filled pill):** Ink fill, cream type, 0.875rem Outfit. Hover keeps the pill and eases ink to 85%. Used for Google Maps and copy-number.
- **Outline (pill):** Transparent, ink type, `1px` ink at 20%. Hover fills cream. Used for Waze beside the primary pill.
- **Letter (sharp, full width):** `1px` ink stroke, transparent fill, 0.875rem with 0.06em tracking. Hover inverts to ink fill and cream type. Used when the chapter has one action (confirmar presença).
- **Hover / Focus:** Color only; no translate, no shadow. Focus-visible is a 2px ink outline with 2px offset.

### Cards / Containers

- **Corner Style:** Sharp. Gallery frames clip at 4/5; dress references at 3/4.
- **Background:** The section band is the container. QR sits on a cream inset plate (`12px` padding) with ink modules on cream, no stroke.
- **Shadow Strategy:** None.
- **Border:** Chapter footers may use a sage-deep 20% hairline above the action row.
- **Internal Padding:** Chapter padding is the spacing scale; do not wrap content in an extra card.

### Navigation

Sticky header, cream at 90% with backdrop blur, ink 10% bottom hairline. Links are the label style in sage-deep, wrapping to a centered row. Hover and focus shift to ink. A Great Vibes monogram appears above the row below 768px only.

### Section heading

Information chapters: uppercase sage-deep label, then Cormorant headline in ink. Intimate chapters skip the label and open in Great Vibes sage-deep.

### Phone display

Cormorant, ink, wide tracking. Gift uses 2.25rem; presença uses 1.875rem. A tiny uppercase sage-deep caption (MB WAY) may sit above it.

### Timeline node

A 40px cream disc with a sage ring. Clock numerals in Cormorant sage-deep, tabular lining figures. A 1px sage rail, filling sage-deep as the page scrolls.

## Do's and Don'ts

### Do:

- **Do** inherit cream, sand, ink, muted, sage, and sage-deep from the theme tokens.
- **Do** alternate sand and cream chapters, and keep intimate columns centered.
- **Do** use Great Vibes only as the couple’s address, Cormorant for titles and numerals, Outfit for body.
- **Do** keep actions 48px tall, either a pill pair or one sharp full-width letter button.
- **Do** honor `prefers-reduced-motion`: reveals, hero entrance, and timeline reels become static.

### Don't:

- **Don't** title sections in Outfit or in a fourth type family.
- **Don't** fill large regions with sage or sage-deep.
- **Don't** add drop shadows or mid-range corner radii.
- **Don't** treat gold, olive dress swatches, or hero-only hexes as UI tokens — they are content or local hero paint.
- **Don't** place floral ornament into the reading column or repeat the hero plate as section chrome.
