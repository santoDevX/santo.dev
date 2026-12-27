import { THEME_STORAGE_KEY } from "../data/site";

const root = document.documentElement;
const buttons = document.querySelectorAll<HTMLButtonElement>(
  "[data-theme-toggle]",
);

function syncButtons() {
  const isDark = root.classList.contains("t-dark");
  for (const button of buttons) {
    button.setAttribute(
      "aria-label",
      `Trocar para o tema ${isDark ? "claro" : "escuro"}`,
    );
    button.setAttribute("aria-pressed", String(isDark));
  }
}

function toggleTheme() {
  const isDark = !root.classList.contains("t-dark");
  root.classList.toggle("t-dark", isDark);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {}
  syncButtons();
}

syncButtons();
for (const button of buttons) {
  button.addEventListener("click", toggleTheme);
}
