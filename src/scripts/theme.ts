const root = document.querySelector(".sx");
const buttons = document.querySelectorAll<HTMLButtonElement>(
  "[data-theme-toggle]",
);
let stored: string | null = null;
try {
  stored = localStorage.getItem("santo-theme");
} catch {}
const initialTheme = stored === "dark" || stored === "light" ? stored : "light";

function setTheme(theme: "light" | "dark") {
  root?.classList.toggle("t-dark", theme === "dark");
  root?.classList.toggle("t-light", theme === "light");
  root?.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("santo-theme", theme);
  } catch {}
  buttons.forEach((button) => {
    const next = theme === "light" ? "dark" : "light";
    button.setAttribute(
      "aria-label",
      `Trocar para o tema ${next === "dark" ? "escuro" : "claro"}`,
    );
    button.setAttribute("aria-pressed", String(theme === "dark"));
  });
}

setTheme(initialTheme);
for (const button of buttons) {
  button.addEventListener("click", () => {
    setTheme(root?.classList.contains("t-dark") ? "light" : "dark");
  });
}
