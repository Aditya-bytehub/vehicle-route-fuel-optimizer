document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const form = $("login-form");
  const error = $("auth-error");
  const button = $("submit-btn");

  RouteForge.seed();

  // Password show/hide
  document.querySelectorAll(".auth-pw-toggle").forEach(
    (toggle) =>
      (toggle.onclick = () => {
        const input = $(toggle.dataset.target);
        input.type = input.type === "password" ? "text" : "password";
      }),
  );

  // Login
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    error.style.display = "none";

    const email = $("email").value.trim().toLowerCase();
    const password = $("password").value;

    const user = RouteForge.users().find(
      (u) => u.email.toLowerCase() === email && u.password === password,
    );

    const showError = (message) => {
      error.textContent = message;
      error.style.display = "block";
    };

    if (!user) return showError("Invalid email or password");

    if (user.status === "blocked")
      return showError("This account is blocked by an administrator.");

    button.disabled = true;

    RouteForge.setCurrent(user);

    location.href =
      user.role === "admin" ? "admin-dashboard.html" : "dashboard.html";
  });
});
