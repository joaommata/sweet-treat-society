/*
  ============================================================
  SWEET TREAT SOCIETY — ALL THE WEBSITE CONTENT LIVES HERE
  ============================================================
  This is the only file you need to edit for normal updates.

  How the box works: people reserve by Tuesday night without knowing what's
  in it; on Saturday Miguel delivers it by bike around Leiden. The site
  works out the next Saturday and its Tuesday deadline by itself.

  After a Saturday:
    1. Add that box to the TOP of `archive` (label, date, menu, images).
    2. Put the photos in /images (.jpg about 1200px wide is perfect).
       List them in `images`, best photo first: it is the cover.

  No box one week (holidays, conference…)? Add that Saturday to `skipSaturdays`.
  Taking a longer break? Set `paused` to a short message, e.g. "Back on 10 January".

  Dates are written as "YYYY-MM-DD".
*/

window.STS = {
  // ---- Contact & ordering --------------------------------------------
  instagram: "sweet_treat_society",          // without the @
  maker: "pasteldemata",                     // Miguel's personal Instagram
  whatsapp: "351937210550",                  // international format, digits only

  // ---- The weekly box ----------------------------------------------------
  box: {
    price: "€7.50",
    deadline: "Tuesday, 23:59",              // shown on the site; the countdown assumes Tuesday night
    delivery: "Saturday, by bike",
    area: "Anywhere in Leiden",
  },
  skipSaturdays: ["2026-12-26", "2027-01-02"],  // Saturdays with no box (Christmas break)
  paused: "",                                // e.g. "Back on 10 January" — leave "" when boxes are running

  // Optional short notice above the order button; it disappears by itself after `until`.
  notice: { text: "Christmas break — the first box of 2027 is on Saturday 9 January.", until: "2027-01-09" },

  // ---- Lisbon pop-ups --------------------------------------------------
  // Put upcoming ones first. Set `past: true` once it has happened.
  popups: [
    {
      title: "Lisbon pop-up #1",
      date: "2026-08-30",
      place: "Lisbon",
      past: true,
      menu: "Peach, almond and vanilla danish + runny pão-de-ló de Ovar with blood orange and salty walnuts",
    },
  ],

  // ---- Past boxes (newest first) ------------------------------------------
  // The three newest boxes with photos are shown as "Past boxes" next to the order button.
  // `images` holds every photo of that box, cover first. In the archive you can
  // swipe or click through them. Leave it out and the box is listed as text.
  archive: [
    { label: "Spooky box", date: "2026-10-31", images: ["images/spooky.jpg", "images/spooky-2.jpg", "images/spooky-3.jpg", "images/spooky-4.jpg", "images/spooky-5.jpg"],
      menu: "Black cocoa cake + cherry pie + cake pop" },
    { label: "London fog", date: "2026-10-24", images: ["images/rocher.jpg", "images/rocher-2.jpg"],
      menu: "Rocher pain suisse + lavender London fog cookies" },
    { label: "Autumn", date: "2026-10-17", images: ["images/apple.jpg", "images/apple-2.jpg", "images/apple-3.jpg"],
      menu: "Apple, cinnamon and vanilla custard bun + pumpkin shortbread bars" },
    { label: "Madeira box", date: "2026-10-10", images: ["images/madeira.jpg", "images/madeira-2.jpg", "images/madeira-3.jpg"],
      menu: "Passion fruit poncha-inspired croissant + Madeira sugar cane honey cake" },
    { label: "Pistachio", date: "2026-09-19", images: ["images/pistachio.jpg", "images/pistachio-2.jpg", "images/pistachio-3.jpg"],
      menu: "Pistachio and chocolate croissant + matcha and black sesame choux au craquelin" },
    { label: "Pear", date: "2026-09-12", images: ["images/pear.jpg", "images/pear-2.jpg", "images/pear-3.jpg"],
      menu: "Pear and almond danish + cheesecake and vanilla brownie" },
    { label: "Box #8", date: "2026-09-05", images: ["images/box08.jpg", "images/box08-2.jpg"],
      menu: "Cinnamon bun + lemon loaf cake with white chocolate namelaka and lemon curd" },
    { label: "Lisbon pop-up #1", date: "2026-08-30", images: ["images/lisbon1.jpg", "images/lisbon1-2.jpg"],
      menu: "Peach, almond and vanilla danish + runny pão-de-ló de Ovar with blood orange and salty walnuts" },
    { label: "Box #6", date: "2026-08-15", images: ["images/box06.jpg", "images/box06-2.jpg", "images/box06-3.jpg"],
      menu: "Blueberry and vanilla bun + cornmeal scone with strawberry jam and mascarpone" },
    { label: "Box #5", date: "2026-08-08", images: ["images/box05.jpg"],
      menu: "Vanilla and strawberry whole wheat Berliner + rye, malt and wheat marble sourdough with whipped miso and lemon butter" },
    { label: "Box #4", date: "2026-08-01", images: ["images/box04.jpg", "images/box04-2.jpg"],
      menu: "Cardamom bun + pistachio, blackberry and Portuguese olive oil cake" },
    { label: "Box #3", date: "2026-07-25", images: ["images/box03.jpg", "images/box03-2.jpg", "images/box03-3.jpg"],
      menu: "Pain perdu with seared plums, chantilly, crème anglaise and pecans + Portuguese “god’s bread”" },
  ],
};
