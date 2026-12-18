/*
  ============================================================
  SWEET TREAT SOCIETY — ALL THE WEBSITE CONTENT LIVES HERE
  ============================================================
  This is the only file you need to edit for normal updates.

  How the box works: people reserve by Tuesday night without knowing what's
  in it; on Saturday Miguel delivers it by bike around Leiden. The site
  works out the next Saturday and its Tuesday deadline by itself.

  After a Saturday:
    1. Add that box to the TOP of `archive` (label, date, menu, image).
    2. Put the photo in /images (a .jpg about 1200px wide is perfect).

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
  // The first one is shown as "last time" next to the order button.
  // `image` is optional — boxes without a photo are listed as text.
  archive: [
    { label: "Spooky box", date: "2026-10-31", image: "images/spooky.jpg",
      menu: "Black cocoa cake + cherry pie + cake pop" },
    { label: "London fog", date: "2026-10-24", image: "images/rocher.jpg",
      menu: "Rocher pain suisse + lavender London fog cookies" },
    { label: "Autumn", date: "2026-10-17", image: "images/apple.jpg",
      menu: "Apple, cinnamon and vanilla custard bun + pumpkin shortbread bars" },
    { label: "Madeira box", date: "2026-10-10", image: "images/madeira.jpg",
      menu: "Passion fruit poncha-inspired croissant + Madeira sugar cane honey cake" },
    { label: "Pistachio", date: "2026-09-19", image: "images/pistachio.jpg",
      menu: "Pistachio and chocolate croissant + matcha and black sesame choux au craquelin" },
    { label: "Pear", date: "2026-09-12", image: "images/pear.jpg",
      menu: "Pear and almond danish + cheesecake and vanilla brownie" },
    { label: "Box #8", date: "2026-09-05", image: "images/box08.jpg",
      menu: "Cinnamon bun + lemon loaf cake with white chocolate namelaka and lemon curd" },
    { label: "Lisbon pop-up #1", date: "2026-08-30", image: "images/lisbon1.jpg",
      menu: "Peach, almond and vanilla danish + runny pão-de-ló de Ovar with blood orange and salty walnuts" },
    { label: "Box #6", date: "2026-08-15", image: "images/box06.jpg",
      menu: "Blueberry and vanilla bun + cornmeal scone with strawberry jam and mascarpone" },
    { label: "Box #5", date: "2026-08-08", image: "images/box05.jpg",
      menu: "Vanilla and strawberry whole wheat Berliner + rye, malt and wheat marble sourdough with whipped miso and lemon butter" },
    { label: "Box #4", date: "2026-08-01", image: "images/box04.jpg",
      menu: "Cardamom bun + pistachio, blackberry and Portuguese olive oil cake" },
    { label: "Box #3", date: "2026-07-25", image: "images/box03.jpg",
      menu: "Pain perdu with seared plums, chantilly, crème anglaise and pecans + Portuguese “god’s bread”" },
  ],
};
