const THEME_KEY = "taskflow-theme";
const root = document.documentElement;
const button = document.getElementById("themeToggle");

const applyTheme = (theme) => {
  root.setAttribute("data-bs-theme", theme);
  button.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem(THEME_KEY, theme);
};

applyTheme(localStorage.getItem(THEME_KEY) ?? "light");

button.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");
});