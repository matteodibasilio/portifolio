import { initProjectsPortfolio } from "./modules/renderProjects.js";
import { initScrollSpy } from "./modules/scrollSpy.js";
import { initScrollReveal } from "./modules/scroll-reveal.js";
import { initTheme } from "./modules/theme.js";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initProjectsPortfolio();
  initScrollReveal();
  initScrollSpy();
});
