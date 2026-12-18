# Sweet Treat Society website

## Miguel: how to update the site

**Most weeks you don't need to touch it.** The next Saturday and the Tuesday deadline update by themselves.

When you want to change something, just ask Claude:
1. Go to claude.ai/code and pick this repository (sweet-treat-society).
2. Type what you want, in plain words. For example:
   - "Add last Saturday's box to the archive: cardamom bun + plum tart." (attach the photos — as many as you posted — or upload them to the `images` folder on GitHub first)
   - "No box on 14 February."
   - "Add a Lisbon pop-up on 3 April."
   - "Change the price to €8."
3. Claude makes the change and saves it. The live site updates about a minute later.

Everything below is for Claude.

---

A plain static site (no build step) for a Saturday microbakery in Leiden with occasional Lisbon pop-ups.
Hosted on Netlify, which redeploys automatically on every push to `main`.

## Files
- `content.js` — ALL content: current box, pickup info, pop-ups, archive, contact. Almost every edit happens here.
- `index.html` — page structure and fixed text (hero, "How Saturdays work", About, sign-up form).
- `styles.css` — look and feel. `main.js` — renders content.js into the page; rarely needs touching.
- `unbox.css` + `unbox.js` — the opening scene at the top: a kraft box sealed with the tape logo that opens as you scroll. Captions are in index.html (`.beat`); timings are in unbox.js.
- `images/` — photos (~1200px wide JPGs) and the masking-tape logos (SVG, from the owner's own hand-lettering).

## How the bakery works (so the copy stays right)
- Miguel Mata, from Lisbon, PhD student at Leiden University. Bakes with a lab mindset; loves fermentation.
- People reserve a box by Tuesday night (WhatsApp or Instagram DM) without knowing what's in it.
- On Saturday Miguel delivers it by bike anywhere in Leiden. €7.50 a box. Occasional pop-ups in Lisbon.
- The site works out the next Saturday and its Tuesday deadline automatically (main.js).

## Common requests
- **After a Saturday**: add that box to the TOP of `archive` in content.js (`label`, `date`, `menu` as "item + item", `images`). `images` lists every photo of that box, cover first (`images/name.jpg`, `images/name-2.jpg`…). Save the photos to `images/` as compressed JPGs about 1200px wide. Each archive card is a swipeable gallery of those photos; the three newest boxes show their cover as "Past boxes" next to the order button.
- **No box one week**: add the Saturday ("YYYY-MM-DD") to `skipSaturdays`.
- **Short message above the order button** (e.g. a break): set `notice.text` and `notice.until`; it hides itself after that date.
- **Longer break**: set `paused` to a short message such as "Back on 10 January"; set it back to "" afterwards.
- **New Lisbon pop-up**: add to the top of `popups` with `past: false`. Mark old ones `past: true`.
- **Price, deadline text, delivery area**: edit `box` in content.js.

## Style rules (keep them)
The full design guide is in `DESIGN.md` (logo, colours, fonts, tape labels, photos, voice). Logo files for use outside the site are in `brand/`.
- Copenhagen-bakery minimal: warm paper background (#f4f0e8), ink black, lots of space, photos do the work.
- Headings Instrument Serif, body Instrument Sans, small labels on "masking tape" in Permanent Marker (`.tape`).
- No extra colours, gradients, emoji or stock images. Only real photos of the bakes.
- British English, short sentences, warm but understated.

## After editing
Check the page locally by opening index.html, then commit and push. Netlify deploys in about a minute.
The sign-up form uses Netlify Forms (`data-netlify="true"`); submissions appear in the Netlify dashboard under Forms.
