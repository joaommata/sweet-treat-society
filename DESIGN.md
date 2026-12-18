# Sweet Treat Society — design guide

Everything that makes the website (and anything else) look like Sweet Treat Society.
Keep this file with the logo files in `brand/`, and use it for Instagram posts, labels, menus or a future shop sign.

---

## 1. The idea

**A kitchen label on a takeaway box.**
The look comes from two things Miguel already uses:

- **Masking tape with Sharpie lettering**, like the labels on quart containers in professional kitchens (the Bon Appétit test kitchen look).
- **Kraft fold-top takeaway boxes**, the boxes the bakes are delivered in.

Around those, the style follows the small bakeries of Copenhagen (Hart, Lille, Juno, Noma's bakery): lots of space, warm paper, black type, and real photos doing the work. Simple, careful, a bit playful, never cute.

---

## 2. Logo

The logo is **Miguel's own hand-lettering** ("SWEET TREAT SOCIETY" in Sharpie capitals), traced into a vector and set on a strip of masking tape with torn ends.

| File | Use it for |
|---|---|
| `brand/logo-tape-cream.svg` / `.png` | Main logo (two lines). Profile pictures, stickers, packaging, the end of a post. |
| `brand/logo-tape-cream-line.svg` / `.png` | One-line strip. Website header, footers, wide banners, email signatures. |
| `brand/logo-tape-blue.svg` / `.png` | Alternative on blue painter's tape. Use rarely, for something special (an event, a pop-up poster). |

- **SVG** files scale to any size (print, website). **PNG** files have a transparent background (Instagram, Canva, documents).
- The tape is always slightly crooked (rotated 1–4°), never perfectly straight.
- Don't redraw, stretch, outline or recolour the lettering. The ink is always black (`#151515`).
- Put the logo on light backgrounds (paper, kraft, white). On a photo, place it on a calm area.

---

## 3. Colours

| Name | Hex | Where it's used |
|---|---|---|
| Paper | `#F4F0E8` | Main background of everything. Warm off-white, never pure white. |
| Paper, darker | `#ECE6DA` | Placeholders, quiet panels. |
| Ink | `#171512` | All text, buttons, lines. Near-black, slightly warm. |
| Muted ink | `#6B655C` | Secondary text, labels, captions. |
| Hairline | `#171512` at 16% | Thin dividing lines between sections and rows. |
| Masking tape | `#EADFC4` | The tape behind the logo and every small label. |
| Tape underside | `#E4D8BC` | The back of the tape when it peels. |
| Kraft | `#C6A87F` | The takeaway box (lighter `#CBB08A` for flaps, darker `#B99A70` for the side in shade). |
| Parchment | `#F7F2E8` | The paper inside the box and the note cards. |
| Painter's-tape blue | `#4C8FD6` | Only for the blue logo variant. |

**Rule:** paper + ink + tape does 95% of the work. Colour comes from the bakes in the photos, not from the design.

---

## 4. Typography

All free on Google Fonts.

| Font | Used for | Notes |
|---|---|---|
| **Instrument Serif** | Headlines, big statements, numbers | Large and tight. Use the *italic* for the second half of a headline: "A tiny bakery that only opens on *Saturdays.*" |
| **Instrument Sans** | Body text, buttons, details | Regular (400) and Medium (500) only. |
| **Permanent Marker** | Tape labels only | Always capitals, always on a piece of tape: SATURDAY 9 JANUARY, BOX #8, LISBOA. Never for sentences. |

Sizes on the website: headlines 46–88px, section titles 36–60px, body 17px, small print 14px, tape labels 12–15px.

Small overlines ("SATURDAY MICROBAKERY · LEIDEN") are Instrument Sans, capitals, wide letter-spacing, muted ink.

---

## 5. Recurring elements

- **Tape labels.** A small strip of masking tape (`#EADFC4`) with torn ends, slightly rotated, with Permanent Marker capitals. Used for dates, box names and section names. This is the house detail; use it anywhere something needs a label.
- **The kraft box.** The site opens with a 3D takeaway box sealed with the tape logo. Scrolling peels the tape, the flaps open, and a parchment note rises out: "Nobody knows what's inside. *Not even you.*"
- **Parchment notes.** Off-white cards held by a bit of tape, with serif text. For short messages.
- **Pill buttons.** Fully rounded, black with paper-coloured text, or outlined. The main one is always "Reserve…".
- **Hairline lists.** Facts like price and deadline sit in rows split by thin lines, with the label in muted ink on the left.
- **Numbers as words.** Steps are named by day ("Tue", "Wed–Fri", "Sat") in italic serif, not 1-2-3.

---

## 6. Photography

The photos are the colour of the brand. Keep shooting them the way Miguel already does:

- **Two bakes per photo**, on a **brushed steel tray**, a plain plate or in the open kraft box.
- **From above or a low three-quarter angle**, natural daylight, soft shadows.
- Plain backgrounds: wood, a white sill, coloured fabric. Nothing staged around the food.
- Crop square or 3:2. On the site they're shown at about 1200px wide.
- People only occasionally: hands holding a tray, or Miguel himself, unposed.

---

## 7. Voice

- **Short sentences. Warm, dry, a little funny.** "Nobody knows what's inside. Not even you." "Mid-bleach. Not mid-bake."
- Concrete over fancy: name the bakes exactly ("pistachio and chocolate croissant + matcha and black sesame choux au craquelin").
- Box names: a number ("Box #8") or a theme ("Spooky box", "Madeira box").
- British English on the website. Portuguese words stay Portuguese: pão-de-ló, Lisboa.
- Never: "artisanal", "crafted with love", exclamation marks, emoji on the website.

---

## 8. Layout rules

- Lots of empty space. One idea per section.
- Content no wider than 1240px. Sections separated by a single hairline.
- Left-aligned text; centred only for the sign-up block.
- On phones, everything stacks in one column with the photo after the text.
- In the archive, each box is one card holding all its photos: swipe on a phone, arrows on hover on a computer, a small "1 / 3" count in a paper pill. The first photo is the cover.

---

## 9. Where it lives in the code

- Colours and fonts: the top of `styles.css` (`:root` variables).
- Tape labels: the `.tape` style in `styles.css`.
- The box animation: `unbox.css` and `unbox.js`.
- Logo files: `images/` (used by the site) and `brand/` (for everything else).
