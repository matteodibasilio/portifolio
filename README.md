# Portfólio — Matteo Di Basilio

Vitrine de projetos em Desenvolvimento Web construída com foco em arquitetura modular em Vanilla JavaScript (ES6+), performance e acessibilidade.

🔗 **Acesse online:** [matteodibasilio.github.io/portifolio](https://matteodibasilio.github.io/portifolio/)

---

## Arquitetura & Decisões Técnicas

O projeto foi refatorado de uma página estática para uma **aplicação orientada a dados** sem dependências externas:

* **Separação entre Dados e Interface (`projectsData.js`):** Os metadados, stacks e estudos de caso são centralizados em uma estrutura de dados única, desacoplando o conteúdo da manipulação do DOM.
* **Modularização Nativa (ES Modules):** Código dividido em módulos coesos via `type="module"`, evitando poluição do escopo global e facilitando a manutenção.
* **Delegação de Eventos (Event Delegation):** Listeners anexados apenas aos contêineres pais (barra de filtros e grade de projetos) para reduzir o consumo de memória.
* **Observadores Assíncronos (`IntersectionObserver`):** Sincronização do menu ativo (*Scroll Spy*) e animações de entrada (*Scroll Reveal*) sem sobrecarregar a thread principal com eventos `scroll`.
* **Acessibilidade Nativa:** Uso do elemento semântico `<dialog>` para modais de estudo de caso (com fechamento via `Esc` e foco gerenciado), suporte a `prefers-color-scheme` e respeito a `prefers-reduced-motion`.

---

## Estrutura do Projeto

```text
portifolio/
├── index.html                    # Estrutura semântica e modal <dialog>
├── css/
│   └── style.css                 # Layout responsivo (CSS Grid/Flexbox) e variáveis de tema
└── js/
    ├── main.js                   # Ponto de entrada e orquestração dos módulos
    ├── data/
    │   └── projectsData.js       # Base estruturada dos projetos e estudos de caso
    └── modules/
        ├── renderProjects.js     # Renderização dinâmica, filtros e controle do modal
        ├── theme.js              # Alternância de tema claro/escuro com localStorage
        ├── scrollSpy.js          # Destaque da seção ativa na navegação
        ├── scroll-reveal.js      # Animações de entrada sob demanda
        └── ui-enhancements.js    # Barra de progresso, cópia com toast, voltar ao topo e atalhos
