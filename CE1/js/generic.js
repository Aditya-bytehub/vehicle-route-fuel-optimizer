document.addEventListener("DOMContentLoaded", () => {
  const u = RouteForge.requireUser();
  if (!u) return;

  const page = document.body.dataset.page || "dashboard";
  RouteForge.pageChrome(
    document.body.dataset.title || "RouteForge",
    document.body.dataset.subtitle || "",
    page,
  );

  const $ = (id) => document.getElementById(id);
  const routes = () => RouteForge.routes().filter((r) => r.userId === u.id);

  // ROUTES / HISTORY
  if (["routes", "history"].includes(page)) {
    const body = $("route-table");

    function render() {
      const q = $("search")?.value.trim().toLowerCase() || "";

      const arr = routes()
        .filter((r) => !q || (r.routeName || "").toLowerCase().includes(q))
        .sort(
          (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
        );

      body.innerHTML =
        arr
          .map((r) => {
            const rate = r.onTimeRate || 0;
            const status = rate >= 90 ? "good" : rate >= 70 ? "warn" : "bad";

            return `<tr>
          <td>
            <b>${RouteForge.esc(r.routeName || "Untitled Route")}</b>
            <small>${new Date(r.createdAt || Date.now()).toLocaleDateString("en-IN")}</small>
          </td>
          <td>${r.stops?.length || 0}</td>
          <td>${(+r.optimizedDistance || 0).toFixed(1)} km</td>
          <td>${(+r.fuelUsed || 0).toFixed(2)} L</td>
          <td>₹${Math.round(r.fuelCost || 0).toLocaleString("en-IN")}</td>
          <td><span class="status ${status}">${rate.toFixed(0)}%</span></td>
          <td>
            <button class="btn btn-ghost btn-xs" data-view="${r.id}">View</button>
            <button class="btn btn-ghost btn-xs" data-copy="${r.id}">Duplicate</button>
            <button class="btn btn-danger btn-xs" data-del="${r.id}">Delete</button>
          </td>
        </tr>`;
          })
          .join("") ||
        '<tr><td colspan="7" class="empty">No routes found. Create your first RouteForge route.</td></tr>';

      body.querySelectorAll("[data-view]").forEach(
        (b) =>
          (b.onclick = () => {
            const r = routes().find((x) => x.id === b.dataset.view);
            if (r) {
              RouteForge.write(RouteForge.KEYS.draft, r);
              location.href = "route-result.html";
            }
          }),
      );

      body.querySelectorAll("[data-copy]").forEach(
        (b) =>
          (b.onclick = () => {
            const r = routes().find((x) => x.id === b.dataset.copy);
            if (!r) return;

            const copy = {
              ...JSON.parse(JSON.stringify(r)),
              id: RouteForge.uid("route"),
              routeName: `${r.routeName} (Copy)`,
              createdAt: new Date().toISOString(),
            };

            RouteForge.write(RouteForge.KEYS.routes, [
              ...RouteForge.routes(),
              copy,
            ]);

            RouteForge.toast("Route duplicated successfully", "success");
            render();
          }),
      );

      body.querySelectorAll("[data-del]").forEach(
        (b) =>
          (b.onclick = () => {
            if (!confirm("Delete this route?")) return;

            RouteForge.write(
              RouteForge.KEYS.routes,
              RouteForge.routes().filter((r) => r.id !== b.dataset.del),
            );

            render();
            RouteForge.toast("Route deleted", "success");
          }),
      );
    }

    $("search")?.addEventListener("input", render);
    render();
  }

  // VEHICLES
  if (page === "vehicles") {
    const box = $("vehicle-grid");

    function renderVehicles() {
      const vs = RouteForge.vehicles().filter((v) => v.userId === u.id);

      box.innerHTML =
        vs
          .map(
            (v) => `
        <div class="glass vehicle-card">
          <div class="vehicle-icon">▱</div>
          <h3>${RouteForge.esc(v.name)}</h3>
          <p>${RouteForge.esc(v.reg)}</p>

          <div class="vehicle-specs">
            <span>${v.fuelType}<small>Fuel</small></span>
            <span>${v.mileage} km/L<small>Mileage</small></span>
            <span>₹${v.fuelPrice}/L<small>Fuel price</small></span>
            <span>${v.speed} km/h<small>Avg speed</small></span>
          </div>

          <button class="btn btn-danger btn-xs" data-vdel="${v.id}">
            Delete
          </button>
        </div>
      `,
          )
          .join("") || '<div class="empty">No vehicles yet.</div>';

      box.querySelectorAll("[data-vdel]").forEach(
        (b) =>
          (b.onclick = () => {
            RouteForge.write(
              RouteForge.KEYS.vehicles,
              RouteForge.vehicles().filter((v) => v.id !== b.dataset.vdel),
            );

            renderVehicles();
            RouteForge.toast("Vehicle deleted", "success");
          }),
      );
    }

    $("vehicle-form").onsubmit = (e) => {
      e.preventDefault();

      const reg = $("v-reg").value.trim();
      const allVehicles = RouteForge.vehicles();

      if (
        allVehicles.some(
          (v) => v.userId === u.id && v.reg.toLowerCase() === reg.toLowerCase(),
        )
      ) {
        return RouteForge.toast(
          "A vehicle with this registration already exists",
          "warning",
        );
      }

      const v = {
        id: RouteForge.uid("veh"),
        userId: u.id,
        name: $("v-name").value.trim(),
        reg,
        fuelType: $("v-fuel").value,
        mileage: +$("v-mileage").value,
        fuelPrice: +$("v-price").value,
        capacity: +$("v-capacity").value,
        speed: +$("v-speed").value,
      };

      RouteForge.write(RouteForge.KEYS.vehicles, [...allVehicles, v]);

      e.target.reset();
      renderVehicles();
      RouteForge.toast("Vehicle added", "success");
    };

    renderVehicles();
  }

  // PROFILE
  if (page === "profile") {
    $("p-name").value = u.name;
    $("p-email").value = u.email;
    $("p-phone").value = u.phone || "";

    $("profile-form").onsubmit = (e) => {
      e.preventDefault();

      u.name = $("p-name").value.trim();
      u.phone = $("p-phone").value.trim();

      RouteForge.saveUser(u);
      RouteForge.toast("Profile updated", "success");
    };
  }

  // SETTINGS
  if (page === "settings") {
    const prefs = RouteForge.read(RouteForge.KEYS.prefs, {
      theme: "dark",
      motion: "full",
      unit: "km",
      currency: "INR",
    });

    Object.entries(prefs).forEach(([key, value]) => {
      const el = $("set-" + key);
      if (el) el.value = value;
    });

    function applyPrefs(p) {
      document.documentElement.dataset.theme = p.theme;
      document.body.dataset.motion = p.motion;
    }

    applyPrefs(prefs);

    $("settings-form").onsubmit = (e) => {
      e.preventDefault();

      const p = ["theme", "motion", "unit", "currency"].reduce((obj, key) => {
        obj[key] = $("set-" + key).value;
        return obj;
      }, {});

      RouteForge.write(RouteForge.KEYS.prefs, p);
      applyPrefs(p);

      RouteForge.toast("Settings saved", "success");
    };
  }

  // ANALYTICS
  if (page === "analytics") {
    const rs = routes();

    const stats = rs.reduce(
      (s, r) => {
        const saved = Math.max(
          0,
          (r.originalDistance || 0) - (r.optimizedDistance || 0),
        );

        const mileage = r.vehicle?.mileage || 15;
        const price = r.vehicle?.fuelPrice || 95;

        s.stops += r.stops?.length || 0;
        s.saved += saved;
        s.fuel += saved / mileage;
        s.cost += (saved / mileage) * price;
        s.onTime += r.onTimeRate || 0;

        return s;
      },
      {
        stops: 0,
        saved: 0,
        fuel: 0,
        cost: 0,
        onTime: 0,
      },
    );

    const values = {
      "a-routes": rs.length,
      "a-stops": stats.stops,
      "a-saved": stats.saved.toFixed(1) + " km",
      "a-fuel": stats.fuel.toFixed(1) + " L",
      "a-cost": "₹" + Math.round(stats.cost).toLocaleString("en-IN"),
      "a-time": (rs.length ? stats.onTime / rs.length : 100).toFixed(0) + "%",
    };

    Object.entries(values).forEach(([id, value]) => {
      const el = $(id);
      if (el) el.textContent = value;
    });
  }

  // CHART
  function makeCanvas() {
    const c = document.querySelector("canvas[data-chart]");
    if (!c) return;

    const ctx = c.getContext("2d");
    const ratio = devicePixelRatio;
    const W = c.clientWidth;
    const H = c.clientHeight;

    c.width = W * ratio;
    c.height = H * ratio;

    ctx.scale(ratio, ratio);
    ctx.strokeStyle = "rgba(34,211,238,.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();

    for (let i = 0; i < 20; i++) {
      const x = (i * W) / 19;
      const y =
        H * 0.65 - Math.sin(i * 0.6) * H * 0.2 - Math.random() * H * 0.18;

      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }

    ctx.stroke();
  }

  makeCanvas();
});
