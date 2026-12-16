// All the content of the site is in this list. Add a line here to add an item.
const ITEMS = [
  {"id": 1, "name": "Goa Beaches", "type": "Beach", "tag": "₹4,500 / day", "img": "1", "about": "Sunny shores, seafood shacks and slow evenings.", "price": 4500},
  {"id": 2, "name": "Munnar Hills", "type": "Hills", "tag": "₹3,800 / day", "img": "2", "about": "Tea gardens, mist and quiet mountain roads.", "price": 3800},
  {"id": 3, "name": "Jaipur Forts", "type": "Heritage", "tag": "₹3,500 / day", "img": "3", "about": "Pink streets, palaces and busy bazaars.", "price": 3500},
  {"id": 4, "name": "Hampi Ruins", "type": "Heritage", "tag": "₹2,900 / day", "img": "4", "about": "Stone temples spread across giant boulders.", "price": 2900},
  {"id": 5, "name": "Ladakh Road", "type": "Hills", "tag": "₹5,500 / day", "img": "5", "about": "High passes and blue lakes for road-trip lovers.", "price": 5500},
  {"id": 6, "name": "Andaman Islands", "type": "Beach", "tag": "₹6,000 / day", "img": "6", "about": "Clear water, coral reefs and white sand.", "price": 6000},
];

const $ = (selector) => document.querySelector(selector);

// Saved ids stay in the browser, even after closing the page.
let saved = JSON.parse(localStorage.getItem("trips") || "[]");

function toggleSave(id) {
  saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
  localStorage.setItem("trips", JSON.stringify(saved));
  draw();
}

const card = (item) => `
  <a class="card" href="detail.html?id=${item.id}">
    <img src="images/${item.img}.jpg" alt="${item.name}" loading="lazy">
    <div><h3>${item.name}</h3><p>${item.type} · ${item.tag}</p></div>
  </a>`;

// search box + category buttons on the list page
let activeType = "All";

function pickType(type) {
  activeType = type;
  draw();
}

function draw() {
  if ($("#featured")) $("#featured").innerHTML = ITEMS.slice(0, 3).map(card).join("");

  if ($("#all")) {
    const word = $("#search").value.toLowerCase();
    const found = ITEMS.filter((i) => (activeType === "All" || i.type === activeType) && i.name.toLowerCase().includes(word));
    $("#all").innerHTML = found.map(card).join("") || "<p>Nothing found.</p>";
    const types = ["All", ...new Set(ITEMS.map((i) => i.type))];
    $("#types").innerHTML = types.map((t) => `<button class="${t === activeType ? "on" : ""}" onclick="pickType('${t}')">${t}</button>`).join("");
  }

  // detail page: the id comes from the address, e.g. detail.html?id=2
  if ($("#detail")) {
    const id = Number(new URLSearchParams(location.search).get("id"));
    const item = ITEMS.find((i) => i.id === id) || ITEMS[0];
    $("#detail").innerHTML = `
      <img src="images/${item.img}.jpg" alt="${item.name}">
      <section>
        <h2>${item.name}</h2>
        <p>${item.type} · ${item.tag}</p>
        <p>${item.about}</p><br>
        <button class="btn" onclick="toggleSave(${item.id})">${saved.includes(item.id) ? "✓ Saved" : "Save to my trip"}</button>
      </section>`;
  }

  if ($("#saved")) {
    const mine = ITEMS.filter((i) => saved.includes(i.id));
    $("#saved").innerHTML = mine.length
      ? mine.map((i) => `<li><span>${i.name} · ${i.tag}</span><button class="btn" onclick="toggleSave(${i.id})">Remove</button></li>`).join("")
      : "<p>Nothing here yet.</p>";

  }
}

function calculate(event) {
  event.preventDefault();
  const trip = ITEMS.find((i) => i.id === Number($("#place").value));
  const total = trip.price * $("#days").value * $("#people").value;
  $("#out").textContent = `Estimated cost: ₹${total.toLocaleString("en-IN")}`;
}
if ($("#place")) $("#place").innerHTML = ITEMS.map((i) => `<option value="${i.id}">${i.name}</option>`).join("");

draw();
