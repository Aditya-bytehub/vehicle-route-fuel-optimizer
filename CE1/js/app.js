(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);

  let stops = [];
  let fuel = { mileage: 15, price: 95, speed: 40, start: "09:00" };

  const sample = [
    {
      id: "d",
      name: "Chandigarh Depot",
      lat: 30.7046,
      lng: 76.7179,
      type: "Warehouse",
      priority: "normal",
      windowStart: "09:00",
      windowEnd: "18:00",
      service: 0,
      load: 0,
    },
    {
      id: "a",
      name: "Sector 17",
      lat: 30.7333,
      lng: 76.7794,
      type: "Delivery",
      priority: "urgent",
      windowStart: "10:00",
      windowEnd: "11:00",
      service: 10,
      load: 120,
    },
    {
      id: "b",
      name: "Industrial Area",
      lat: 30.705,
      lng: 76.801,
      type: "Delivery",
      priority: "normal",
      windowStart: "11:30",
      windowEnd: "13:00",
      service: 10,
      load: 100,
    },
    {
      id: "c",
      name: "Mohali Phase 7",
      lat: 30.7046,
      lng: 76.7179,
      type: "Delivery",
      priority: "high",
      windowStart: "12:00",
      windowEnd: "13:30",
      service: 8,
      load: 140,
    },
    {
      id: "e",
      name: "Airport Road",
      lat: 30.72,
      lng: 76.8,
      type: "Delivery",
      priority: "urgent",
      windowStart: "14:00",
      windowEnd: "16:00",
      service: 10,
      load: 80,
    },
  ];

  const esc = RouteForge.esc;

  function load() {
    stops =
      JSON.parse(localStorage.getItem("routeforge_stops_v2") || "null") ||
      sample;
    fuel =
      JSON.parse(localStorage.getItem("routeforge_fuel_v2") || "null") || fuel;
  }

  function save() {
    localStorage.setItem("routeforge_stops_v2", JSON.stringify(stops));
    localStorage.setItem("routeforge_fuel_v2", JSON.stringify(fuel));
  }

  function render() {
    $("stop-count").textContent = Math.max(0, stops.length - 1);

    $("stop-list").innerHTML =
      stops
        .slice(1)
        .map(
          (s, i) => `
        <div class="stop-item">
            <div class="stop-num">${i + 1}</div>
            <div class="stop-info">
                <b>${esc(s.name)}</b>
                <small>${s.lat.toFixed(4)}, ${s.lng.toFixed(4)} · ${esc(s.type)}</small>
                <span class="priority ${s.priority}">${s.priority.toUpperCase()}</span>
                <small>⏱ ${s.windowStart}–${s.windowEnd} · ${s.service} min</small>
            </div>
            <button class="icon-btn" data-del="${s.id}">×</button>
        </div>
    `,
        )
        .join("") || '<div class="empty">Add delivery stops to begin.</div>';

    document.querySelectorAll("[data-del]").forEach(
      (b) =>
        (b.onclick = () => {
          stops = stops.filter((s) => s.id !== b.dataset.del);
          save();
          render();
        }),
    );
  }

  function add() {
    const name = $("stop-name").value.trim();
    const lat = +$("stop-lat").value;
    const lng = +$("stop-lng").value;

    if (
      !name ||
      !Number.isFinite(lat) ||
      lat < -90 ||
      lat > 90 ||
      !Number.isFinite(lng) ||
      lng < -180 ||
      lng > 180
    )
      return RouteForge.toast("Enter a valid stop and coordinates", "error");

    stops.push({
      id: RouteForge.uid("s"),
      name,
      lat,
      lng,
      type: $("stop-type").value,
      priority: $("stop-priority").value,
      windowStart: $("window-start").value,
      windowEnd: $("window-end").value,
      service: +$("service-time").value || 0,
      load: +$("stop-load").value || 0,
    });

    save();
    render();

    ["stop-name", "stop-lat", "stop-lng"].forEach((id) => ($(id).value = ""));
  }

  function run() {
    if (stops.length < 3)
      return RouteForge.toast("Add at least two delivery stops", "warning");

    const result = RouteForge.optimize(stops, {
      startTime: fuel.start,
      speed: fuel.speed,
    });

    const liters = result.totalKm / fuel.mileage;
    const cost = liters * fuel.price;
    const originalLiters = result.originalKm / fuel.mileage;

    $("results-empty").style.display = "none";
    $("results-content").style.display = "block";

    const results = {
      "result-distance": result.totalKm.toFixed(1),
      "result-fuel": liters.toFixed(2) + " L",
      "result-cost": "₹" + cost.toFixed(0),
      "on-time-rate": result.simulation.onTimeRate.toFixed(0) + "%",
      "late-count": result.simulation.lateCount,
      "saved-km": Math.max(0, result.savedKm).toFixed(1) + " km",
      "savings-pct": Math.max(0, result.savedPct).toFixed(1) + "%",
      "savings-fuel": Math.max(0, originalLiters - liters).toFixed(2) + " L",
    };

    Object.entries(results).forEach(
      ([id, value]) => ($(id).textContent = value),
    );

    $("route-list").innerHTML = result.route
      .map((s, i) => {
        const leg = result.simulation.legs[i] || {};
        const isStart = i === 0;
        const isEnd = i === result.route.length - 1;

        const badge = isStart ? "D" : isEnd ? "✓" : i;
        const badgeClass = isStart
          ? "route-badge-start"
          : isEnd
            ? "route-badge-end"
            : "route-badge-mid";

        const arrival =
          Math.floor((leg.arrival || 0) / 60)
            .toString()
            .padStart(2, "0") +
          ":" +
          Math.round((leg.arrival || 0) % 60)
            .toString()
            .padStart(2, "0");

        return `
            <div class="route-item">
                <div class="route-badge ${badgeClass}">${badge}</div>
                <div class="route-info">
                    <b>${esc(s.name)}</b>
                    <small>${isStart ? "Start" : "Arrival " + arrival} · ${leg.status || "DEPOT"}</small>
                </div>
            </div>
        `;
      })
      .join("");

    RouteForge.toast("Route optimized with priority + time windows", "success");
  }

  $("add-stop-btn").onclick = add;
  $("optimize-btn").onclick = run;

  $("sample-btn").onclick = () => {
    stops = sample.map((s) => ({ ...s }));
    save();
    render();
  };

  $("clear-btn").onclick = () => {
    stops = [sample[0]];
    save();
    render();
  };

  const fuelInputs = {
    "fuel-mpg": "mileage",
    "fuel-price": "price",
    "avg-speed": "speed",
    "start-time": "start",
  };

  Object.entries(fuelInputs).forEach(([id, key]) => {
    $(id).onchange = (e) => {
      fuel[key] =
        key === "start"
          ? e.target.value || "09:00"
          : +e.target.value || fuel[key];

      save();
    };
  });

  load();

  Object.entries(fuelInputs).forEach(([id, key]) => ($(id).value = fuel[key]));

  render();
})();
