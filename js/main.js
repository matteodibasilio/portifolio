import { initTheme } from "./modules/theme.js";
import { initScrollSpy } from "./modules/scrollSpy.js";
import { initScrollReveal } from "./modules/scroll-reveal.js";
import { initProjectsPortfolio } from "./modules/renderProjects.js";
import { initUIEnhancements } from "./modules/ui-enhancements.js";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initScrollSpy();
  initProjectsPortfolio();
  initScrollReveal();
  initUIEnhancements();
});