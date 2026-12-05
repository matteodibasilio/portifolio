/**
 * Módulo de melhorias progressivas de interface (UI/UX).
 */

const STYLE_ELEMENT_ID = "portfolio-ui-enhancements-style";

/**
 * Injeta estilos isolados usando as variáveis de cor do portfólio.
 */
function injectEnhancementStyles() {
  if (document.getElementById(STYLE_ELEMENT_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ELEMENT_ID;
  style.textContent = `
    .scroll-progress-bar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background-color: var(--cor-terciaria, #C5B0CD);
      transform-origin: 0 50%;
      transform: scaleX(0);
      z-index: 9999;
      pointer-events: none;
      transition: transform 0.08s linear;
    }

    .back-to-top-btn {
      position: fixed;
      right: 1.25rem;
      bottom: 1.25rem;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid var(--cor-terciaria, #C5B0CD);
      background-color: var(--cor-primaria, #17313E);
      color: var(--cor-secundaria, #F3E2D4);
      font-size: 1.15rem;
      line-height: 1;
      display: grid;
      place-items: center;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transform: translateY(10px);
      transition: opacity 0.25s ease, transform 0.25s ease, background-color 0.2s ease;
      z-index: 9990;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
    }

    .back-to-top-btn.is-visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .back-to-top-btn:hover {
      background-color: var(--cor-hover, #415E72);
    }

    .portfolio-toast {
      position: fixed;
      left: 50%;
      bottom: 1.5rem;
      transform: translate(-50%, 16px);
      max-width: min(90vw, 380px);
      padding: 0.75rem 1.2rem;
      border-radius: 8px;
      border: 1px solid var(--cor-terciaria, #C5B0CD);
      background-color: var(--cor-primaria, #17313E);
      color: var(--cor-secundaria, #F3E2D4);
      font-size: 0.9rem;
      text-align: center;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s ease, transform 0.25s ease;
      z-index: 9999;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
    }

    .portfolio-toast.is-visible {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  `;

  document.head.appendChild(style);
}

/**
 * Exibe uma mensagem temporária na parte inferior da tela.
 */
export function showToast(message, durationMs = 2800) {
  let toast = document.getElementById("portfolio-toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "portfolio-toast";
    toast.className = "portfolio-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(toast._hideTimer);
  toast._hideTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, durationMs);
}

/**
 * Cria e atualiza a barra de progresso de rolagem no topo da página.
 */
function initScrollProgressBar() {
  const bar = document.createElement("div");
  bar.className = "scroll-progress-bar";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  let ticking = false;

  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    bar.style.transform = `scaleX(${ratio})`;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateProgress();
}

/**
 * Cria o botão flutuante para retornar suavemente ao topo da página.
 */
function initBackToTopButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "back-to-top-btn";
  button.setAttribute("aria-label", "Voltar ao topo da página");
  button.setAttribute("title", "Voltar ao topo");
  button.textContent = "↑";
  document.body.appendChild(button);

  function toggleVisibility() {
    const shouldShow = window.scrollY > 320;
    button.classList.toggle("is-visible", shouldShow);
  }

  button.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();
}

/**
 * Intercepta links mailto: e atributos [data-copy] para copiar texto
 * para a área de transferência com notificação visual.
 */
function initClipboardActions() {
  document.addEventListener("click", async (event) => {
    const copyTarget = event.target.closest('[data-copy], a[href^="mailto:"]');
    if (!copyTarget || !navigator.clipboard) return;

    const rawValue = copyTarget.dataset.copy
      ? copyTarget.dataset.copy
      : copyTarget.getAttribute("href").replace(/^mailto:/i, "").split("?")[0];

    if (!rawValue) return;

    event.preventDefault();

    try {
      await navigator.clipboard.writeText(rawValue);
      showToast(`Copiado: ${rawValue}`);
    } catch {
      showToast("Não foi possível copiar automaticamente.");
    }
  });
}

/**
 * Adiciona atalho de teclado (tecla T) para alternar o tema claro/escuro.
 */
function initKeyboardShortcuts() {
  document.addEventListener("keydown", (event) => {
    const activeTag = document.activeElement?.tagName;
    const isTyping =
      activeTag === "INPUT" ||
      activeTag === "TEXTAREA" ||
      activeTag === "SELECT" ||
      document.activeElement?.isContentEditable;

    if (isTyping || event.ctrlKey || event.metaKey || event.altKey) return;

    if (event.key.toLowerCase() === "t") {
      const themeButton = document.getElementById("theme-toggle");
      if (themeButton) {
        themeButton.click();
      }
    }
  });
}

/**
 * Ponto de entrada único das melhorias de interface.
 */
export function initUIEnhancements() {
  injectEnhancementStyles();
  initScrollProgressBar();
  initBackToTopButton();
  initClipboardActions();
  initKeyboardShortcuts();
}