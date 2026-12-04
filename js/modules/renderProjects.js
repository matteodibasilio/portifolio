import { projectsData } from "../data/projectsData.js";

/**
 * Escapa caracteres especiais para evitar injeção de HTML acidental.
 */
function escapeHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/**
 * Gera o HTML de um card individual de projeto.
 */
function createProjectCard(project) {
  const tagsHTML = project.stack
    .map((tech) => `<li class="tech-tag">${escapeHTML(tech)}</li>`)
    .join("");

  return `
    <article class="project-card" data-project-id="${escapeHTML(project.id)}">
      <header class="project-card__header">
        <span class="project-card__category">${escapeHTML(project.category)}</span>
        <span class="project-card__status">${escapeHTML(project.status)}</span>
      </header>

      <h3 class="project-card__title">${escapeHTML(project.title)}</h3>
      <p class="project-card__summary">${escapeHTML(project.summary)}</p>

      <ul class="project-card__tags" aria-label="Tecnologias utilizadas">
        ${tagsHTML}
      </ul>

      <footer class="project-card__footer">
        <button
          type="button"
          class="btn-case-study"
          data-action="open-modal"
          data-id="${escapeHTML(project.id)}"
        >
          Ver estudo de caso
        </button>
      </footer>
    </article>
  `;
}

/**
 * Preenche e abre o modal <dialog> com os detalhes do projeto selecionado.
 */
function openCaseStudyModal(project, modalElement, modalBody) {
  if (!project || !modalElement || !modalBody) return;

  const highlightsHTML = project.highlights
    .map((item) => `<li>${escapeHTML(item)}</li>`)
    .join("");

  const stackHTML = project.stack
    .map((tech) => `<span class="tech-tag">${escapeHTML(tech)}</span>`)
    .join("");

  const liveButtonHTML = project.liveUrl
    ? `<a href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">Acessar projeto</a>`
    : "";

  modalBody.innerHTML = `
    <div class="modal-header">
      <span class="modal-badge">${escapeHTML(project.category)} • ${escapeHTML(project.year)}</span>
      <h2 id="modal-title">${escapeHTML(project.title)}</h2>
      <div class="modal-stack">${stackHTML}</div>
    </div>

    <div class="modal-section">
      <h3>Contexto & Problema</h3>
      <p>${escapeHTML(project.problem)}</p>
    </div>

    <div class="modal-section">
      <h3>Arquitetura & Solução</h3>
      <p>${escapeHTML(project.solution)}</p>
    </div>

    <div class="modal-section">
      <h3>Destaques Técnicos</h3>
      <ul class="modal-highlights">
        ${highlightsHTML}
      </ul>
    </div>

    <div class="modal-actions">
      ${liveButtonHTML}
      <a href="${escapeHTML(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
        Código no GitHub
      </a>
    </div>
  `;

  modalElement.showModal();
}

/**
 * Inicializa os filtros, a grade dinâmica de projetos e o modal.
 */
export function initProjectsPortfolio() {
  const filterBar = document.getElementById("filter-bar");
  const projectsGrid = document.getElementById("projects-grid");
  const projectsCount = document.getElementById("projects-count");
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.getElementById("close-modal-btn");

  if (!filterBar || !projectsGrid) return;

  let activeCategory = "Todos";

  // Extrai categorias únicas mantendo "Todos" na primeira posição
  const categories = ["Todos", ...new Set(projectsData.map((p) => p.category))];

  function renderFilters() {
    filterBar.innerHTML = categories
      .map((category) => {
        const isActive = category === activeCategory;
        return `
          <button
            type="button"
            class="filter-btn ${isActive ? "is-active" : ""}"
            data-category="${escapeHTML(category)}"
            aria-pressed="${isActive}"
          >
            ${escapeHTML(category)}
          </button>
        `;
      })
      .join("");
  }

  function renderGrid() {
    const filtered =
      activeCategory === "Todos"
        ? projectsData
        : projectsData.filter((project) => project.category === activeCategory);

    if (projectsCount) {
      const label = filtered.length === 1 ? "projeto" : "projetos";
      projectsCount.textContent = `Exibindo ${filtered.length} ${label}`;
    }

    projectsGrid.innerHTML = filtered.map(createProjectCard).join("");
  }

  // Delegação de eventos para os botões de filtro
  filterBar.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    const selectedCategory = button.dataset.category;
    if (selectedCategory === activeCategory) return;

    activeCategory = selectedCategory;
    renderFilters();
    renderGrid();
  });

  // Delegação de eventos para abrir o modal a partir de qualquer card
  projectsGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest('[data-action="open-modal"]');
    if (!trigger) return;

    const project = projectsData.find((item) => item.id === trigger.dataset.id);
    openCaseStudyModal(project, modal, modalBody);
  });

  // Controles de fechamento do modal
  if (modal && closeModalBtn) {
    closeModalBtn.addEventListener("click", () => modal.close());

    // Fecha ao clicar no backdrop (fora da caixa interna do dialog)
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.close();
      }
    });
  }

  renderFilters();
  renderGrid();
}