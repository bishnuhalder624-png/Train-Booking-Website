const $ = (id) => document.getElementById(id);
const stations = [
  "Kolkata",
  "Sealdah",
  "Howrah",
  "Murshidabad Jun" ,
  "New Delhi",
  "Nalhati Junction",
  "Ranchi Junction",
  "Mumbai",
  "Chennai",
  "Patna Junction",
  "Guwahati",
];
const trains = [
  {
    no: "13403",
    name: "Vananchal Express",
    dep: "11:00",
    arr: "11:02",
    fare: 245,
  },
  {
    no: "70234",
    name: "farziman Express",
    dep: "20:30",
    arr: "09:10",
    fare: 520,
  },
  {
    no: "70388",
    name: "Monsoon Superfast",
    dep: "14:05",
    arr: "23:55",
    fare: 610,
  },
];
const classes = { Sleeper: 1, "AC 3 Tier": 2.4, "AC 2 Tier": 3.3 };
const bookings = {};
let chosen;

stations.forEach((s) => {
  $("from").add(new Option(s));
  $("to").add(new Option(s));
});
$("to").selectedIndex = 1;
const d = new Date();
$("date").min = $("date").value = new Date(d - d.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);

function show(id) {
  ["search", "passenger", "status"].forEach((s) => ($(s).hidden = s !== id));
  $("ticket").hidden = true;
  $("msg").textContent = "";
}

function findTrains(e) {
  e.preventDefault();
  $("msg").textContent = "";
  $("results").innerHTML = "";
  if ($("from").value === $("to").value) {
    $("msg").textContent = "Choose two different stations.";
    return;
  }
  trains.forEach((t, i) => {
    const buttons = Object.entries(classes)
      .map(
        ([c, m]) =>
          `<button onclick="pick(${i},'${c}')">${c}: ₹${Math.round(t.fare * m)}</button>`,
      )
      .join("");
    $("results").innerHTML += `<div class="box"><h3>${t.name} (${t.no})</h3>
      <p>Departs ${t.dep}, arrives ${t.arr}</p><div class="classes">${buttons}</div></div>`;
  });
}

function pick(i, c) {
  const t = trains[i];
  chosen = {
    train: `${t.name} (${t.no})`,
    cls: c,
    fare: Math.round(t.fare * classes[c]),
    route: `${$("from").value} to ${$("to").value}`,
    date: $("date").value,
  };
  show("passenger");
  $("summary").textContent =
    `${chosen.train}, ${c}, ${chosen.route}, ₹${chosen.fare}`;
}

function book(e) {
  e.preventDefault();
  const pnr = "DEMO" + Math.floor(100000 + Math.random() * 900000);
  bookings[pnr] = {
    ...chosen,
    name: $("name").value,
    age: $("age").value,
    berth: $("berth").value,
  };
  e.target.reset();
  show("search");
  $("results").innerHTML = "";
  showTicket(pnr);
}

function showTicket(pnr) {
  const b = bookings[pnr],
    box = $("ticket");
  box.textContent = "";
  [
    "Demo ticket, PNR " + pnr,
    b.train,
    `${b.route}, ${b.date}`,
    `${b.name}, age ${b.age}`,
    `${b.cls}, ${b.berth} berth preference`,
    `Fare ₹${b.fare}`,
  ].forEach(
    (line) => (box.appendChild(document.createElement("p")).textContent = line),
  );
  box.hidden = false;
}

function checkPNR(e) {
  e.preventDefault();
  const pnr = $("pnr").value.trim().toUpperCase();
  $("msg").textContent = "";
  $("ticket").hidden = true;
  if (bookings[pnr]) showTicket(pnr);
  else
    $("msg").textContent =
      "PNR not found. Check the number or book a ticket first.";
}
