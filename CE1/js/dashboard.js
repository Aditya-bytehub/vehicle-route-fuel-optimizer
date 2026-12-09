document.addEventListener("DOMContentLoaded", () => {
  const u = RouteForge.requireUser();
  if (!u) return;

  RouteForge.pageChrome(
    "Operations Dashboard",
    "A live view of your delivery operation.",
    "dashboard",
  );

  document.getElementById("welcome").textContent = `Good ${
    new Date().getHours() < 12
      ? "morning"
      : new Date().getHours() < 18
        ? "afternoon"
        : "evening"
  },
        ${u.name.split(" ")[0]}`;

  const routes = RouteForge.routes().filter((r) => r.userId === u.id);
  const vehicles = RouteForge.vehicles().filter((v) => v.userId === u.id);

  const stats = routes.reduce(
    (s, r) => {
      s.stops += r.stops.length;
      s.distance += r.optimizedDistance || 0;
      s.fuel += r.fuelUsed || 0;
      s.cost += r.fuelCost || 0;
      s.urgent += r.stops.filter((x) => x.priority === "urgent").length;
      s.late += r.lateCount || 0;
      s.ontime += r.onTimeRate || 0;
      return s;
    },
    {
      stops: 0,
      distance: 0,
      fuel: 0,
      cost: 0,
      urgent: 0,
      late: 0,
      ontime: 0,
    },
  );

  const values = {
    routes: routes.length,
    stops: stats.stops,
    distance: stats.distance.toFixed(1) + " km",
    fuel: stats.fuel.toFixed(1) + " L",
    cost: "₹" + Math.round(stats.cost).toLocaleString("en-IN"),
    ontime:
      (routes.length ? stats.ontime / routes.length : 100).toFixed(0) + "%",
    urgent: stats.urgent,
    late: stats.late,
  };

  Object.entries(values).forEach(
    ([id, value]) => (document.getElementById(id).textContent = value),
  );

  document.getElementById("vehicle-count").textContent = vehicles.length;

  document.getElementById("recent-routes").innerHTML =
    routes
      .slice(-5)
      .reverse()
      .map(
        (r) => `
            <tr>
                <td><b>${RouteForge.esc(r.routeName)}</b></td>
                <td>${r.stops.length}</td>
                <td>${(r.optimizedDistance || 0).toFixed(1)} km</td>
                <td>₹${Math.round(r.fuelCost || 0)}</td>
                <td>
                    <span class="status ${
                      r.onTimeRate >= 90
                        ? "good"
                        : r.onTimeRate >= 70
                          ? "warn"
                          : "bad"
                    }">
                        ${(r.onTimeRate || 0).toFixed(0)}%
                    </span>
                </td>
            </tr>
        `,
      )
      .join("") ||
    '<tr><td colspan="5" class="empty">No saved routes yet.</td></tr>';
});
