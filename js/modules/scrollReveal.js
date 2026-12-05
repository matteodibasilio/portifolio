let revealObserver = null;

/**
 * Observa todos os elementos [data-reveal] ainda não revelados.
 * Pode ser rechamada após renderizações dinâmicas (ex.: filtro de projetos).
 */
export function observeRevealElements(root = document) {
  const elements = Array.from(root.querySelectorAll("[data-reveal]:not(.is-revealed)"));
  if (elements.length === 0) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = entry.target;
          const delay = target.dataset.revealDelay;
          if (delay) {
            target.style.transitionDelay = `${delay}ms`;
          }

          target.classList.add("is-revealed");
          observer.unobserve(target);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.1
      }
    );
  }

  elements.forEach((el) => revealObserver.observe(el));
}

/**
 * Inicializa as animações de entrada no carregamento da página.
 */
export function initScrollReveal() {
  observeRevealElements();
}