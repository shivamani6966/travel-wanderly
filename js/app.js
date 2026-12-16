// Builds the header, footer and each page. <body data-page="destinations"> picks which function runs.
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const param = (k) => new URLSearchParams(location.search).get(k);
const byId = (list, id) => list.find((x) => x.id === id);
const place = (id) => byId(PLACES, id);
const pic = (n) => `images/${n}.jpg`;
const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Saved in the browser. "wanderly." prefix: all my GitHub Pages sites share one storage.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem("wanderly." + k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem("wanderly." + k, JSON.stringify(v));
let saved = load("saved", []);

const NAV = [["index","Home"],["destinations","Destinations"],["packages","Packages"],["experiences","Experiences"],["deals","Deals"],["planner","Budget"],["compare","Compare"],["gallery","Gallery"],["blog","Blog"]];
const PHOTOS = [...PLACES.flatMap((p) => [0, 1, 2].map((i) => `${p.id}_${i}`)), "balloon_0", "balloon_2", "hike_0", "hike_1"];

function layout(page) {
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="top">
    <a class="logo" href="index.html">Wander<b>ly</b></a>
    <nav id="links">${NAV.map(([h, t]) => `<a href="${h}.html"${h === page ? ' class="on"' : ""}>${t}</a>`).join("")}</nav>
    <div class="tools"><a href="saved.html">Saved <sup id="count"></sup></a><a class="hide" href="bookings.html">My trips</a>
      <button id="burger" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>
  </header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer>
    <div><h3>Wander<b>ly</b></h3><p>Trips planned around what you love. A demo travel website.</p></div>
    <div><h4>Explore</h4><a href="destinations.html">Destinations</a><a href="packages.html">Packages</a><a href="experiences.html">Experiences</a></div>
    <div><h4>Plan</h4><a href="planner.html">Budget planner</a><a href="compare.html">Compare</a><a href="deals.html">Deals</a></div>
    <div><h4>More</h4><a href="about.html">About</a><a href="reviews.html">Reviews</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a></div>
    <small>Demo content. Photos: Unsplash.</small>
  </footer>
  <div class="bottom"><a href="index.html">Home</a><a href="destinations.html">Places</a><a href="packages.html">Packs</a><a href="saved.html">Saved</a><a href="bookings.html">Trips</a></div>`);
  $("#burger").onclick = () => $("#burger").setAttribute("aria-expanded", $("#links").classList.toggle("open"));
  badge();
}
const badge = () => ($("#count").textContent = saved.length || "");

function toggle(id, button) {
  saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
  save("saved", saved); badge();
  button.textContent = saved.includes(id) ? "Saved" : "Save trip";
}

/* ---------- building blocks ---------- */
const tile = (href, img, tag, title, text, extra = "") => `<a class="card" href="${href}"><img src="${pic(img)}" alt="${title}" loading="lazy"><div><span class="tag">${tag}</span><h3>${title}</h3><p>${text}</p>${extra ? `<strong>${extra}</strong>` : ""}</div></a>`;
const placeCard = (p) => tile(`destination.html?id=${p.id}`, `${p.id}_0`, `${p.type} · ${p.rating}`, p.name, `${p.days} days · ${p.best}`, `From ${money(p.price)}`);
const packCard = (k) => tile(`package.html?id=${k.id}`, k.img, k.tag, k.name, `${k.days} days · ${k.places.map((i) => place(i).name).join(", ")}`, money(k.price));
const expCard = (e) => tile(`experience.html?id=${e.id}`, e.img, e.time, e.name, place(e.place).name, money(e.price));
const dealCard = (d) => tile(`deal.html?id=${d.id}`, d.img, `${d.off}% off`, d.name, place(d.place).name, `Code ${d.code}`);
const postCard = (p) => tile(`post.html?id=${p.id}`, p.img, "Guide", p.title, p.text[0]);
const review = ([n, w, s, t]) => `<blockquote><b>Rated ${s} / 5</b><p>"${t}"</p><cite>${esc(n)} · ${esc(w)}</cite></blockquote>`;
const grid = (html) => `<div class="grid">${html}</div>`;
const head = (title, href) => `<div class="head"><h2>${title}</h2>${href ? `<a href="${href}">See all</a>` : ""}</div>`;
const ticks = (list) => `<ul class="ticks">${list.map((p) => `<li>${p}</li>`).join("")}</ul>`;
const banner = (title, sub, img) => `<section class="banner" style="background-image:url('${pic(img)}')"><div><h1>${title}</h1><p>${sub}</p></div></section>`;
const show = (html) => ($("#app").innerHTML = html);
const listPage = (title, sub, img, html) => show(`${banner(title, sub, img)}<main>${html}</main>`);
const missing = () => listPage("Off the map", "We could not find that page.", "hike_2", `<a class="btn" href="index.html">Back home</a>`);
const options = (list, sel) => list.map((p) => `<option value="${p.id}"${p.id === sel ? " selected" : ""}>${p.name}</option>`).join("");

/* ---------- pages ---------- */
const PAGES = {
  index() {
    show(`<section class="hero" id="hero"><div>
        <span class="tag">${PLACES.length} destinations (demo)</span>
        <h1>Go where the<br><em>colours</em> are</h1>
        <p>Beaches, mountains, palaces and cities, planned simply.</p>
        <form class="search" action="destinations.html"><input name="q" placeholder="Where to? Try Goa" aria-label="Destination"><button class="btn">Search</button></form>
        <div class="dots">${["ladakh_0", "maldives_0", "jaipur_1", "santorini_1"].map((p, i) => `<button class="${i ? "" : "on"}" data-p="${p}" aria-label="Background ${i + 1}" style="background-image:url('${pic(p)}')"></button>`).join("")}</div>
      </div></section>
    <main>
      <div class="types">${[...new Set(PLACES.map((p) => p.type))].map((t) => `<a href="destinations.html?type=${t}" style="background-image:url('${pic(PLACES.find((p) => p.type === t).id + "_1")}')"><span>${t}</span></a>`).join("")}</div>
      ${head("Loved in India", "destinations.html?region=India")}${grid(PLACES.filter((p) => p.region === "India").slice(0, 8).map(placeCard).join(""))}
      ${head("Fly abroad", "destinations.html")}${grid(PLACES.filter((p) => p.region !== "India").slice(0, 4).map(placeCard).join(""))}
      ${head("Tour packages", "packages.html")}${grid(PACKAGES.map(packCard).join(""))}
      ${head("Things to do", "experiences.html")}${grid(EXPERIENCES.map(expCard).join(""))}
      ${head("Deals", "deals.html")}${grid(DEALS.map(dealCard).join(""))}
      ${head("Travellers say", "reviews.html")}${grid(REVIEWS.map(review).join(""))}
      ${head("Travel guides", "blog.html")}${grid(POSTS.map(postCard).join(""))}
    </main>`);
    const set = (p) => ($("#hero").style.backgroundImage = `linear-gradient(90deg, #141414e6, #24488766), url('${pic(p)}')`);
    $$(".dots button").forEach((b) => (b.onclick = () => { set(b.dataset.p); $$(".dots button").forEach((x) => x.classList.toggle("on", x === b)); }));
    set("ladakh_0");
  },
  destinations() {
    listPage("Destinations", "Search, filter and sort.", "swiss_0", `<input id="q" type="search" placeholder="Search a place" aria-label="Search" value="${esc(param("q") || "")}">
      <div class="controls"><select id="region" aria-label="Region"><option value="">All regions</option>${["India", "Asia", "Europe"].map((r) => `<option>${r}</option>`).join("")}</select>
      <select id="type" aria-label="Type"><option value="">All types</option>${[...new Set(PLACES.map((p) => p.type))].map((t) => `<option>${t}</option>`).join("")}</select>
      <select id="sort" aria-label="Sort"><option value="rating">Top rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="days">Shortest</option></select><span id="total"></span></div><div id="list"></div>`);
    $("#region").value = param("region") || "";
    $("#type").value = param("type") || "";
    const draw = () => {
      const q = $("#q").value.trim().toLowerCase(), r = $("#region").value, t = $("#type").value, s = $("#sort").value;
      const list = PLACES.filter((p) => (!r || p.region === r) && (!t || p.type === t) && p.name.toLowerCase().includes(q))
        .sort((a, b) => s === "low" ? a.price - b.price : s === "high" ? b.price - a.price : s === "days" ? a.days - b.days : b.rating - a.rating);
      $("#total").textContent = `${list.length} places`;
      $("#list").innerHTML = list.length ? grid(list.map(placeCard).join("")) : "<p>No place matches.</p>";
    };
    $("#q").oninput = $("#region").onchange = $("#type").onchange = $("#sort").onchange = draw;
    draw();
  },
  destination() {
    const p = place(param("id"));
    if (!p) return missing();
    document.title = p.name + " | Wanderly";
    listPage(p.name, `${p.region} · ${p.type}`, `${p.id}_0`, `<div class="split"><section><p class="lead">${p.about}</p>
        <div class="facts"><span><b>${p.days}</b>days</span><span><b>${p.rating}</b>rating</span><span><b>${p.best}</b>best time</span></div>
        <h3>Highlights</h3>${ticks(p.highlights)}
        <p class="actions"><a class="btn" href="book.html?place=${p.id}">Book from ${money(p.price)}</a><button class="btn alt" onclick="toggle('${p.id}', this)">${saved.includes(p.id) ? "Saved" : "Save trip"}</button><a class="btn blue" href="compare.html?a=${p.id}">Compare</a></p></section>
        <div class="shots">${[1, 2].map((i) => `<a href="photo.html?n=${PHOTOS.indexOf(`${p.id}_${i}`)}"><img src="${pic(`${p.id}_${i}`)}" alt="${p.name} photo ${i}"></a>`).join("")}</div></div>
      ${head("Day by day")}<ol class="days">${Array.from({ length: p.days }, (_, i) => `<li><b>Day ${i + 1}</b>${i === 0 ? "Arrive, settle in and take an easy walk." : i === p.days - 1 ? "Breakfast, last shopping and departure." : p.highlights[(i - 1) % p.highlights.length] + (i > p.highlights.length ? " (free time option)" : "")}</li>`).join("")}</ol>
      ${head("You may also like", "destinations.html")}${grid(PLACES.filter((x) => x.type === p.type && x !== p).slice(0, 4).map(placeCard).join(""))}`);
  },
  packages() { listPage("Tour packages", "Several places in one trip.", "udaipur_0", grid(PACKAGES.map(packCard).join(""))); },
  package() {
    const k = byId(PACKAGES, param("id"));
    if (!k) return missing();
    listPage(k.name, `${k.days} days · ${money(k.price)} per person`, k.img, `${ticks(["Stays with breakfast", "Transfers between stops", "A local guide at each stop", `${k.days} days in all`])}<a class="btn" href="book.html?pack=${k.id}">Book this package</a>${head("Stops")}${grid(k.places.map((i) => placeCard(place(i))).join(""))}`);
  },
  experiences() { listPage("Experiences", "Add something memorable.", "balloon_2", grid(EXPERIENCES.map(expCard).join(""))); },
  experience() {
    const e = byId(EXPERIENCES, param("id"));
    if (!e) return missing();
    listPage(e.name, `${place(e.place).name} · ${e.time}`, e.img, `<div class="read">${e.text.map((t) => `<p>${t}</p>`).join("")}<a class="btn" href="destination.html?id=${e.place}">See ${place(e.place).name}</a></div>`);
  },
  deals() { listPage("Deals", "Demo offer codes.", "goa_0", grid(DEALS.map(dealCard).join(""))); },
  deal() {
    const d = byId(DEALS, param("id"));
    if (!d) return missing();
    listPage(d.name, `${d.off}% off ${place(d.place).name}`, d.img, `<div class="center"><p class="code">${d.code}</p><p>Price after offer: <b>${money(place(d.place).price * (1 - d.off / 100))}</b> <s>${money(place(d.place).price)}</s></p><a class="btn" href="book.html?place=${d.place}&code=${d.code}">Use this deal</a></div>`);
  },
  planner() {
    listPage("Budget planner", "Estimate a trip in seconds.", "hike_3", `<div class="split"><form class="box" id="f">
      <label>Destination<select id="where">${options(PLACES, "goa")}</select></label>
      <label>Travellers<input id="people" type="number" min="1" max="12" value="2"></label>
      <label>Days<input id="days" type="number" min="1" max="30" value="4"></label>
      <label>Style<select id="style"><option value="0.8">Budget</option><option value="1" selected>Comfort</option><option value="1.6">Luxury</option></select></label></form>
      <div class="box" id="out" role="status"></div></div>`);
    const draw = () => {
      const p = place($("#where").value), n = Math.max(1, +$("#people").value || 1), days = Math.max(1, +$("#days").value || 1);
      const total = (p.price / p.days) * days * n * $("#style").value;
      $("#out").innerHTML = `<h2>${money(total)}</h2><p>${n} travellers, ${days} days in ${p.name}</p>${[["Stay", 0.45], ["Travel", 0.25], ["Food", 0.18], ["Activities", 0.12]].map(([l, f]) => `<p class="row"><span>${l}</span><span>${money(total * f)}</span></p><i class="meter"><i style="width:${f * 100}%"></i></i>`).join("")}<p class="meta">A rough demo estimate.</p>`;
    };
    $("#where").onchange = () => { $("#days").value = place($("#where").value).days; draw(); };
    $("#people").oninput = $("#days").oninput = $("#style").onchange = draw;
    $("#f").onsubmit = (e) => e.preventDefault();
    draw();
  },
  compare() {
    const start = [place(param("a")) ? param("a") : "goa", "bali", "maldives"];
    if (start[0] === "bali" || start[0] === "maldives") start[start[0] === "bali" ? 1 : 2] = "goa";
    listPage("Compare places", "Three trips side by side.", "maldives_2", `<div class="compare">${start.map((s) => `<div class="box"><select aria-label="Place">${options(PLACES, s)}</select><div></div></div>`).join("")}</div>`);
    const draw = (sel) => {
      const p = place(sel.value);
      sel.nextElementSibling.innerHTML = `<img src="${pic(p.id + "_0")}" alt="${p.name}">${[["Price", money(p.price)], ["Days", p.days], ["Rating", p.rating], ["Type", p.type], ["Best time", p.best]].map(([l, v]) => `<p class="row"><span>${l}</span><b>${v}</b></p>`).join("")}<a class="btn" href="destination.html?id=${p.id}">View</a>`;
    };
    $$(".compare select").forEach((s) => { s.onchange = () => draw(s); draw(s); });
  },
  saved() {
    const list = saved.map(place).filter(Boolean);
    listPage("Saved trips", "Kept in this browser.", "santorini_0", list.length ? grid(list.map(placeCard).join("")) : `<p>Nothing saved yet.</p><a class="btn" href="destinations.html">Find a place</a>`);
  },
  book() {
    const pack = byId(PACKAGES, param("pack")), p = place(param("place"));
    const items = pack ? PACKAGES : PLACES;
    listPage("Book a trip", "Demo only: no payment, nothing is sent.", pack ? pack.img : `${p ? p.id : "kerala"}_0`, `<form class="box narrow" id="f">
      <label>Trip<select id="what">${options(items, (pack || p || items[0]).id)}</select></label>
      <label>Name<input id="who" required></label><label>Phone (10 digits)<input type="tel" pattern="[0-9]{10}" required></label>
      <label>Start date<input type="date" id="date" required></label><label>Travellers<input type="number" id="n" min="1" max="12" value="2"></label>
      <label>Offer code<input id="code" value="${esc(param("code") || "")}"></label><p class="note" id="sum"></p><button class="btn">Confirm demo booking</button></form>`);
    $("#date").min = new Date().toISOString().slice(0, 10);
    const price = () => {
      const t = byId(items, $("#what").value), n = Math.max(1, +$("#n").value || 1);
      const d = DEALS.find((x) => x.code === $("#code").value.trim().toUpperCase() && x.place === t.id);
      return { t, n, pay: t.price * n * (d ? 1 - d.off / 100 : 1), d };
    };
    const draw = () => { const x = price(); $("#sum").textContent = `Total ${money(x.pay)}${x.d ? ` (${x.d.off}% off applied)` : ""}`; };
    $("#f").oninput = draw;
    draw();
    $("#f").onsubmit = (e) => {
      e.preventDefault();
      const x = price();
      save("trips", [{ name: x.t.name, who: $("#who").value, date: $("#date").value, n: x.n, pay: Math.round(x.pay) }, ...load("trips", [])]);
      location.href = "bookings.html";
    };
  },
  bookings() {
    const list = load("trips", []);
    listPage("My trips", "Demo bookings in this browser.", "hike_0", list.length
      ? `<ul class="lines">${list.map((t) => `<li><div><b>${esc(t.name)}</b><span>${esc(t.who)} · ${esc(t.date)} · ${+t.n} travellers</span></div><strong>${money(+t.pay)}</strong></li>`).join("")}</ul><button class="btn alt" id="clear">Clear all</button>`
      : `<p>No trips yet.</p><a class="btn" href="packages.html">See packages</a>`);
    if ($("#clear")) $("#clear").onclick = () => { save("trips", []); PAGES.bookings(); };
  },
  gallery() { listPage("Gallery", "Tap a photo.", "kyoto_0", `<div class="gallery">${PHOTOS.map((p, i) => `<a href="photo.html?n=${i}"><img src="${pic(p)}" alt="Travel photo ${i + 1}" loading="lazy"></a>`).join("")}</div>`); },
  photo() {
    const all = PHOTOS.length, n = Math.min(Math.max(parseInt(param("n")) || 0, 0), all - 1);
    const p = place(PHOTOS[n].split("_")[0]);
    show(`<main class="center"><img class="round full" src="${pic(PHOTOS[n])}" alt="Travel photo ${n + 1}">${p ? `<h2>${p.name}</h2><a class="btn" href="destination.html?id=${p.id}">View destination</a>` : ""}<p class="pager"><a href="photo.html?n=${(n + all - 1) % all}">Previous</a><a href="gallery.html">All photos</a><a href="photo.html?n=${(n + 1) % all}">Next</a></p></main>`);
  },
  blog() { listPage("Travel guides", "Short and practical.", "hike_1", grid(POSTS.map(postCard).join(""))); },
  post() {
    const p = byId(POSTS, param("id"));
    if (!p) return missing();
    listPage(p.title, "Guide", p.img, `<div class="read">${p.text.map((t) => `<p>${t}</p>`).join("")}</div>${head("Read next", "blog.html")}${grid(POSTS.filter((x) => x !== p).map(postCard).join(""))}`);
  },
  reviews() { listPage("Reviews", "Sample traveller notes.", "andaman_0", grid(REVIEWS.map(review).join(""))); },
  about() { listPage("About us", "A demo travel studio.", "balloon_0", `<div class="split"><img class="round" src="${pic("hike_0")}" alt="Hikers"><section><h2>How we plan</h2>${ticks(["Clear prices", "Time to rest built in", "Local guides", "Honest advice on seasons"])}<a class="btn" href="contact.html">Talk to us</a></section></div>`); },
  faq() { listPage("FAQ", "Quick answers.", "varanasi_1", `<div class="read">${FAQS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`); },
  contact() {
    listPage("Contact", "Demo form: nothing is sent.", "kerala_0", `<form class="box narrow" id="f"><input placeholder="Name" aria-label="Name" required><input type="email" placeholder="Email" aria-label="Email" required><textarea rows="4" placeholder="Where would you like to go?" aria-label="Message" required></textarea><button class="btn">Send</button></form>`);
    $("#f").onsubmit = (e) => { e.preventDefault(); e.target.innerHTML = "<h2>Thank you</h2><p>This is a demo, so nothing was sent.</p>"; };
  },
  404: missing,
};

layout(document.body.dataset.page);
PAGES[document.body.dataset.page]();
