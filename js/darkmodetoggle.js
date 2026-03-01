(() => {
  const key = "theme";
  const btn = document.getElementById("themeToggle");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    if (btn) btn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  }

  const saved = localStorage.getItem(key);
  applyTheme(saved || "light");

  btn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-bs-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(key, next);
    applyTheme(next);
  });
})();