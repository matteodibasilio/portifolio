/**
 * Sincroniza os links do menu com a seção atualmente visível na viewport.
 */
export function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  if (navLinks.length === 0) return;

  // Mapeia cada link à sua respectiva <section id="...">
  const sectionMap = new Map();
  navLinks.forEach((link) => {
    const targetId = link.getAttribute("href").slice(1);
    const section = document.getElementById(targetId);
    if (section) {
      sectionMap.set(section, link);
    }
  });

  if (sectionMap.size === 0) return;

  function setActiveLink(activeLink) {
    navLinks.forEach((link) => {
      const isCurrent = link === activeLink;
      link.classList.toggle("is-active", isCurrent);

      if (isCurrent) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const matchingLink = sectionMap.get(entry.target);
        if (matchingLink) {
          setActiveLink(matchingLink);
        }
      });
    },
    {
      // Ativa quando a seção cruza a faixa entre 20% e 30% do topo da janela
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0
    }
  );

  sectionMap.forEach((_, section) => observer.observe(section));
}