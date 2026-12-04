export const projectsData = [
  {
    id: "atraves-do-prismo",
    title: "Através do Prismo",
    category: "Cartografia & Full-Stack",
    year: "2026",
    status: "Em expansão",
    summary:
      "Revista digital interativa de divulgação científica em História, Geografia, Tecnologia e Atualidades.",
    stack: ["HTML5", "CSS Grid", "JavaScript", "Leaflet.js", "Node.js", "SQL"],
    problem:
      "Publicações tradicionais de humanidades raramente integram contexto espacial interativo e tipografia editorial legível na web.",
    solution:
      "Desenvolvimento de layout editorial inspirado em revistas acadêmicas clássicas, acoplado a mapas físicos/topográficos via Leaflet.js e pipeline em Node.js para ingestão de artigos em .docx.",
    highlights: [
      "Camadas cartográficas Esri World Physical e Terrain sincronizadas com a narrativa.",
      "Grid editorial responsivo focado em leitura longa e hierarquia tipográfica.",
      "Arquitetura preparada para upload e parse de documentos .docx no back-end."
    ],
    repoUrl: "https://github.com/matteodibasilio/atravesdoprismo",
    liveUrl: "https://matteodibasilio.github.io/portifolio/"
  },
  {
    id: "bentos-apicultura",
    title: "Bento's Apicultura",
    category: "Front-end & UI",
    year: "2026",
    status: "Publicado",
    summary:
      "Portal institucional e educativo para microempresa de apicultura, unindo identidade visual orgânica e divulgação ambiental.",
    stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    problem:
      "Necessidade de apresentar a produção apícola com credibilidade comercial e conteúdo educativo acessível ao público local.",
    solution:
      "Criação de interface responsiva de carregamento rápido, estruturada em seções educativas sobre polinização, manejo e catálogo institucional.",
    highlights: [
      "Projeto de extensão universitária com foco em impacto comunitário real.",
      "Arquitetura semântica otimizada para SEO local e acessibilidade.",
      "Deploy contínuo integrado ao GitHub via Vercel."
    ],
    repoUrl: "https://github.com/matteodibasilio/bentos-apicultura",
    liveUrl: "https://bentos-apicultura.vercel.app/"
  },
  {
    id: "alice-atelier",
    title: "Alice Atelier",
    category: "Front-end & UI",
    year: "2026",
    status: "Em desenvolvimento",
    summary:
      "Catálogo editorial para ateliê de crochê artesanal sob encomenda com conversão direta via WhatsApp.",
    stack: ["HTML5", "CSS Grid", "JavaScript ES6+"],
    problem:
      "Peças artesanais feitas sob medida (tapetes, passadeiras e jogos americanos) possuem prazo de produção variável e não se adaptam a carrinhos de e-commerce engessados.",
    solution:
      "Catálogo visual autoral com tipografia clássica (Cochin), paleta artesanal e geração dinâmica de links pré-preenchidos para orçamento direto no WhatsApp.",
    highlights: [
      "Zero dependência de back-end ou gateways de pagamento complexos.",
      "Montagem dinâmica da mensagem de encomenda com nome e especificações da peça.",
      "Design centrado na valorização visual do trabalho manual."
    ],
    repoUrl: "https://github.com/matteodibasilio/alice-atelier",
    liveUrl: "https://matteodibasilio.github.io/alice-atelier/"
  },

];