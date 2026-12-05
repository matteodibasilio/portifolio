const STORAGE_KEY = "portfolio-theme";
const THEME_DARK = "dark";
const THEME_LIGHT = "light";

/**
 * Resolve o tema inicial combinando localStorage e preferência do sistema.
 */
function getInitialTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === THEME_DARK || savedTheme === THEME_LIGHT) {
    return savedTheme;
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? THEME_DARK : THEME_LIGHT;
}

/**
 * Aplica o tema no elemento raiz <html> e atualiza o estado acessível do botão.
 */
function applyTheme(theme, toggleButton) {
  document.documentElement.setAttribute("data-theme", theme);

  if (!toggleButton) return;

  const isDark = theme === THEME_DARK;
  toggleButton.setAttribute("aria-pressed", String(isDark));
  toggleButton.setAttribute(
    "aria-label",
    isDark ? "Ativar modo claro" : "Ativar modo escuro"
  );

  const labelSpan = toggleButton.querySelector("[data-theme-label]");
  if (labelSpan) {
    labelSpan.textContent = isDark ? "Claro" : "Escuro";
  }
}

/**
 * Inicializa o controle de tema claro/escuro.
 */
export function initTheme() {
  const toggleButton = document.getElementById("theme-toggle");
  let currentTheme = getInitialTheme();

  applyTheme(currentTheme, toggleButton);

  if (toggleButton) {
    toggleButton.addEventListener("click", () => {
      currentTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
      localStorage.setItem(STORAGE_KEY, currentTheme);
      applyTheme(currentTheme, toggleButton);
    });
  }

  // Sincroniza com o sistema operacional apenas se não houver preferência manual salva
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", (event) => {
    if (localStorage.getItem(STORAGE_KEY)) return;

    currentTheme = event.matches ? THEME_DARK : THEME_LIGHT;
    applyTheme(currentTheme, toggleButton);
  });
}