// Fills the page from content.js. You shouldn't need to edit this file for normal updates.
(function () {
  const S = window.STS;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const parse = (d) => new Date(d + "T12:00:00");
  const fmt = (d, opts) => parse(d).toLocaleDateString("en-GB", opts);
  const short = (d) => fmt(d, { day: "2-digit", month: "2-digit" }).replace("/", "·");

  const ig = "https://instagram.com/" + S.instagram;
  const wa = (text) => "https://wa.me/" + S.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");

  // ----- This Saturday's box -----
  // Next Saturday whose Tuesday-night deadline hasn't passed (and isn't skipped).
  const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const now = new Date();
  const sat = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  sat.setDate(sat.getDate() + ((6 - sat.getDay() + 7) % 7 || 7));
  const deadlineOf = (s) => { const d = new Date(s); d.setDate(d.getDate() - 4); d.setHours(23, 59, 59); return d; };
  while (now > deadlineOf(sat) || (S.skipSaturdays || []).includes(iso(sat))) sat.setDate(sat.getDate() + 7);
  const dl = deadlineOf(sat);
  const long = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const satName = sat.toLocaleDateString("en-GB", { day: "numeric", month: "long" });

  if (S.paused) {
    $("box-tape").textContent = "On a break";
    $("box-title").innerHTML = "The oven is resting. <em>" + esc(S.paused) + ".</em>";
    $("box-intro").textContent = "Join the society below and you’ll hear the moment boxes are back.";
    $("box-deadline").textContent = "—";
    $("wa-link").textContent = "Message Miguel";
  } else {
    $("box-tape").textContent = "Saturday " + satName;
    $("box-deadline").textContent = long(dl) + ", 23:59";
  }
  if (S.notice && S.notice.text && now <= parse(S.notice.until)) {
    $("box-notice").textContent = S.notice.text;
    $("box-notice").hidden = false;
  }
  $("box-price").textContent = S.box.price;
  $("box-delivery").textContent = S.box.delivery;
  $("box-area").textContent = S.box.area;
  $("wa-link").href = wa(S.paused ? "" : "Hi! I'd like a Sweet Treat Society box for Saturday " + satName + ".\nName: \nAddress in Leiden: ");
  $("ig-link").href = "https://ig.me/m/" + S.instagram;

  // the last three boxes, so people see what a box can be (not what this one will be)
  // every photo of a box; older entries may still use a single `image`
  const pics = (a) => a.images || (a.image ? [a.image] : []);
  $("recent-grid").innerHTML = S.archive.filter((a) => pics(a).length).slice(0, 3).map((a) => `
    <figure>
      <img src="${esc(pics(a)[0])}" alt="${esc(a.menu)}" loading="lazy">
      <figcaption><span class="tape tape-sm">${esc(a.label)} · ${short(a.date)}</span></figcaption>
    </figure>`).join("");

  // ----- Pop-ups -----
  const upcoming = S.popups.filter((p) => !p.past);
  const rows = S.popups.map((p) => `
    <li>
      <span class="popup-date">${fmt(p.date, { day: "numeric", month: "short" })}</span>
      <div><div class="popup-title">${esc(p.title)} · ${esc(p.place)}</div>${p.menu ? `<p class="popup-menu">${esc(p.menu)}</p>` : ""}</div>
      <span class="popup-status">${p.past ? "Happened" : "Upcoming"}</span>
    </li>`);
  if (!upcoming.length) {
    rows.unshift(`
    <li class="popup-next">
      <span class="popup-date">Next one</span>
      <div><div class="popup-title">To be announced</div><p class="popup-menu">Members of the society hear first — <a href="#society">join the list</a>.</p></div>
      <span class="popup-status">Soon</span>
    </li>`);
  }
  $("popup-list").innerHTML = rows.join("");

  // ----- Archive -----
  // each card is a little gallery: swipe on a phone, arrows on a computer
  const withImg = S.archive.filter((a) => pics(a).length);
  const noImg = S.archive.filter((a) => !pics(a).length);
  const chev = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  $("archive-grid").innerHTML = withImg.map((a) => {
    const p = pics(a);
    const imgs = p.map((src, i) =>
      `<img src="${esc(src)}" alt="${i ? "" : esc(a.menu)}" loading="lazy" width="900" height="900">`).join("");
    const nav = p.length < 2 ? "" : `
        <button class="g-btn g-prev" type="button" aria-label="Previous photo" hidden>${chev("M15 5l-7 7 7 7")}</button>
        <button class="g-btn g-next" type="button" aria-label="Next photo">${chev("M9 5l7 7-7 7")}</button>
        <span class="g-count"><span>1</span> / ${p.length}</span>`;
    return `
    <figure class="archive-card">
      <div class="gallery"><div class="g-track">${imgs}</div>${nav}</div>
      <figcaption><span class="tape tape-sm">${esc(a.label)} · ${short(a.date)}</span><span class="menu">${esc(a.menu)}</span></figcaption>
    </figure>`;
  }).join("");
  document.querySelectorAll(".gallery").forEach((g) => {
    const track = g.querySelector(".g-track");
    const n = track.children.length;
    if (n < 2) return;
    const prev = g.querySelector(".g-prev"), next = g.querySelector(".g-next"), count = g.querySelector(".g-count span");
    const at = () => Math.round(track.scrollLeft / track.clientWidth);
    const go = (i) => track.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * track.clientWidth, behavior: "smooth" });
    prev.addEventListener("click", () => go(at() - 1));
    next.addEventListener("click", () => go(at() + 1));
    track.addEventListener("scroll", () => {
      const i = at();
      count.textContent = i + 1;
      prev.hidden = i === 0;
      next.hidden = i === n - 1;
    }, { passive: true });
  });
  $("archive-text").innerHTML = noImg.map((a) =>
    `<li><b>${esc(a.label)}</b><span class="muted">${fmt(a.date, { day: "numeric", month: "short", year: "numeric" })}</span><br>${esc(a.menu)}</li>`).join("");

  // ----- Links -----
  $("maker-link").href = "https://instagram.com/" + S.maker;
  $("maker-link").textContent = "@" + S.maker;
  $("footer-ig").href = ig;
  $("footer-wa").href = wa();
  $("year").textContent = new Date().getFullYear();

  // ----- Sign-up form (works with Netlify Forms; shows a friendly message either way) -----
  const form = document.querySelector(".signup");
  const msg = $("form-msg");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = "That email doesn’t look quite right."; return; }
    if (/claude|localhost/.test(location.hostname)) { msg.textContent = "Preview only — sign-ups start working once the site is live."; return; }
    msg.textContent = "Signing you up…";
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      msg.textContent = "You’re in. Welcome to the society.";
    } catch (err) {
      msg.textContent = "Couldn’t sign you up just now — send us a DM on Instagram instead.";
    }
  });
})();
