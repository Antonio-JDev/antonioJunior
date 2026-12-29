// Conteúdo do portfólio. Tudo o que aparece no site sai daqui.
// Fonte dos fatos: o código dos projetos e o currículo atualizado.

export const profile = {
  name: "Antonio Junior dos Santos",
  shortName: "Antonio Junior",
  role: "Desenvolvedor Back-end e AI Engineer",
  focus: "Node.js · TypeScript · Go · .NET · IA aplicada",
  location: "Itajaí, SC",
  availability: "Aberto a vagas CLT ou PJ · remoto, híbrido ou presencial",
  email: "antoniojrtech@gmail.com",
  github: "https://github.com/Antonio-JDev",
  whatsapp: "https://wa.me/5547996362471",
  phone: "(47) 99636-2471",
  cv: "/assets/cv/curriculo-antonio-junior.pdf",
  photo: "/assets/images/antonio-junior-foto.png",
  summary:
    "Construo e mantenho sistemas que rodam em produção e são usados todos os dias: ERP, SaaS multi-tenant, cobrança bancária com emissão fiscal automática, marketplace e gestão financeira. Trabalho de ponta a ponta, da modelagem do banco ao deploy na VPS e ao suporte ao usuário final.",
  aiStatement:
    "Uso IA (Claude Code, Cursor) como ferramenta de engenharia: eu defino a arquitetura e reviso, testo e valido cada mudança antes de ela ir para produção.",
};

export const highlights = [
  { value: "5", label: "sistemas em produção" },
  { value: "1.100+", label: "arquivos de teste automatizado" },
  { value: "2+ anos", label: "entregando software de ponta a ponta" },
  { value: "3", label: "linguagens no back-end: TypeScript, Go e C#" },
];

export type Service = { name: string; detail: string };

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  status: "Em produção" | "Funcional" | "Em desenvolvimento";
  context: string; // empresa ou cliente
  period?: string;
  role: string;
  roleDetail: string;
  url?: string;
  repo: string; // repositório público com arquitetura e diagramas
  cover?: { src: string; alt: string }; // tela de login, usada no cartão da home
  images?: { src: string; alt: string }[]; // dashboard e outro módulo, no estudo de caso
  problem: string;
  solution: string;
  architecture: Service[];
  decisions: { title: string; detail: string }[];
  results: string[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "s3e-system-pro",
    repo: "https://github.com/Antonio-JDev/s3e-system-pro-architecture",
    name: "S3E System PRO",
    tagline: "ERP com assistente de IA para uma empresa de engenharia elétrica",
    status: "Em produção",
    context: "S3E Engenharia",
    period: "jun/2025 – atual",
    role: "Desenvolvedor Full-Stack",
    roleDetail:
      "Desenvolvedor do sistema do início ao fim: requisitos com os usuários, back-end, front-end, integração fiscal, IA, deploy self-hosted e suporte em produção.",
    images: [
      { src: "/assets/projects/s3e-system-pro/dashboard.png", alt: "Dashboard com orçamentos, OS e clientes atendidos" },
      { src: "/assets/images/S3e-system-pro.png", alt: "Interface responsiva no computador, tablet e celular" },
    ],
    cover: { src: "/assets/projects/s3e-system-pro/login.png", alt: "Tela de login do S3E System PRO" },
    problem:
      "Orçamentos, obras, estoque e financeiro viviam em planilhas separadas. Montar um orçamento levava tempo e dependia de copiar dados à mão.",
    solution:
      "Um ERP único com orçamentos (BDI, kits e quadros elétricos, PDF timbrado), obras e OS, estoque, compras, financeiro com DRE, RH e BI. Por cima dele, um assistente de IA que responde com os dados reais da empresa.",
    architecture: [
      { name: "Traefik", detail: "proxy reverso e HTTPS" },
      { name: "API Express + TypeScript", detail: "módulos de negócio, Swagger, Socket.io" },
      { name: "Front-end React + Vite", detail: "TanStack Query/Table, FullCalendar" },
      { name: "PostgreSQL", detail: "dados do ERP via Prisma" },
      { name: "PostgreSQL + pgvector", detail: "banco separado para embeddings do RAG" },
      { name: "Ollama", detail: "LLM local (Qwen3), Gemini como fallback" },
      { name: "Whisper", detail: "transcrição de áudio self-hosted" },
      { name: "Evolution Go + Redis", detail: "canal de WhatsApp" },
    ],
    decisions: [
      {
        title: "LLM local, nuvem só como reserva",
        detail:
          "Dados financeiros e de clientes não saem da empresa: o modelo roda no Ollama, no próprio servidor. O Gemini entra apenas quando o modelo local não está disponível.",
      },
      {
        title: "Tool calling em vez de deixar o modelo adivinhar",
        detail:
          "O assistente consulta financeiro, estoque, OS, compras e agenda por mais de 15 ferramentas tipadas. A resposta sai dos dados do sistema, não da memória do modelo.",
      },
      {
        title: "Busca híbrida no RAG",
        detail:
          "Embeddings de 768 dimensões com índice HNSW (cosseno) combinados com full-text em português, sobre uma base de conhecimento com um documento por módulo do sistema.",
      },
      {
        title: "Servidor MCP para depuração",
        detail:
          "Um servidor MCP interno expõe handlers por domínio (comercial, fiscal, alocação, rastreio) para que a IA investigue problemas de produção lendo o estado real do sistema.",
      },
      {
        title: "Fiscal sem intermediário",
        detail:
          "NF-e e NFS-e montadas em XML, assinadas digitalmente e enviadas por SOAP, com BrasilAPI preenchendo CEP, CNPJ e NCM.",
      },
    ],
    results: [
      "~40% menos tempo para gerar um orçamento",
      "251 arquivos de teste automatizado (Jest e Vitest)",
      "Atendente no WhatsApp com guardrails de entrada e saída contra vazamento de dados internos",
      "Em uso diário pela equipe, com suporte e evolução contínuos",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "pgvector", "Ollama", "Whisper", "Redis", "Docker", "Traefik", "TrueNAS"],
  },
  {
    slug: "grappy",
    repo: "https://github.com/Antonio-JDev/grappy-architecture",
    name: "Grappy",
    tagline: "SaaS de ERP + e-commerce multi-tenant e multi-filial",
    status: "Em produção",
    context: "2J Tech",
    role: "Arquiteto e desenvolvedor full-stack",
    roleDetail:
      "Defini a arquitetura e a stack, integrei o Asaas como gateway das assinaturas, montei a infraestrutura de serviços em containers e fiz o deploy em produção numa VPS Debian.",
    url: "https://grappy.com.br",
    images: [
      { src: "/assets/projects/grappy/ordens-de-servico.png", alt: "Ordens de serviço de uma assistência técnica" },
      { src: "/assets/projects/grappy/home.png", alt: "Vitrine pública: PDV, estoque, fiscal e loja online" },
    ],
    cover: { src: "/assets/projects/grappy/login.png", alt: "Tela de login do Grappy" },
    problem:
      "Assistências técnicas, autopeças, varejo, alimentação e pet shops precisam de PDV, OS, estoque e loja online, mas cada segmento usa um sistema diferente e caro.",
    solution:
      "Uma plataforma única em que cada empresa (tenant) opera várias filiais e liga apenas os módulos do seu segmento. A cobrança da assinatura fica separada do domínio operacional.",
    architecture: [
      { name: "Traefik", detail: "entrada, TLS automático" },
      { name: "API NestJS", detail: "módulos ERP, auth, billing, fiscal" },
      { name: "Worker BullMQ", detail: "jobs assíncronos e filas" },
      { name: "Web TanStack Start", detail: "painel oficial (SSR com Nitro)" },
      { name: "PostgreSQL + PgBouncer", detail: "RLS em todas as tabelas de negócio" },
      { name: "Redis", detail: "filas, rate limit, adapter do Socket.io" },
      { name: "MCP de logs + ops-agent", detail: "leitura de logs e ações automáticas nos containers" },
      { name: "Painel superadmin", detail: "análise de logs própria e métricas do Prometheus" },
      { name: "Prometheus + cAdvisor", detail: "métricas de host e containers, lidas no painel" },
    ],
    decisions: [
      {
        title: "Isolamento de tenant no banco, não só na aplicação",
        detail:
          "Row-Level Security no PostgreSQL em toda tabela de negócio. Mesmo que uma query esqueça o filtro, o banco não devolve dados de outro cliente.",
      },
      {
        title: "Billing desacoplado",
        detail:
          "A assinatura via Asaas vive em um módulo próprio. Inadimplência restringe o acesso com período de carência, mas nunca apaga ou bloqueia os dados.",
      },
      {
        title: "Permissão em camadas",
        detail:
          "Papel do usuário, permissão por módulo e feature flag por segmento, aplicados por guards no NestJS e refletidos no painel.",
      },
      {
        title: "Observabilidade própria no painel superadmin",
        detail:
          "Em vez de um serviço externo, criei a análise de logs dentro do painel superadmin, junto com as métricas do Prometheus. A sessão usa cookies httpOnly, então o navegador não enxerga tudo; o painel mostra o que acontece no servidor, e um servidor MCP deixa a IA ler esses logs.",
      },
      {
        title: "Migrations como serviço",
        detail:
          "Um container dedicado roda as migrations antes da API subir, e o PgBouncer controla o pool de conexões.",
      },
    ],
    results: [
      "866 arquivos de teste (Jest, Vitest e Playwright E2E) no CI do GitHub Actions",
      "NF-e/NFC-e, PDV, OS, estoque, compras e loja online com checkout",
      "Logs e métricas do Prometheus acompanhados no painel superadmin, com agente que reinicia e escala containers",
      "App mobile em Flutter para operação na loja",
    ],
    stack: ["NestJS", "TypeScript", "TanStack Start", "PostgreSQL (RLS)", "PgBouncer", "Prisma", "Redis", "BullMQ", "Socket.io", "Asaas", "Flutter", "Docker", "Traefik", "Prometheus"],
  },
  {
    slug: "honorarios-contabeis",
    repo: "https://github.com/Antonio-JDev/honorarios-contabeis-architecture",
    name: "Honorários Contábeis",
    tagline: "Cobrança bancária com emissão automática de NFS-e para um escritório de contabilidade",
    status: "Em produção",
    context: "2J Tech · Contabilidade Santa Catarina",
    role: "Desenvolvedor, QA e DevOps",
    roleDetail:
      "Desenvolvi o back-end, a integração bancária e a cadeia de certificados, testei o fluxo inteiro, configurei a VPS com Docker, escrevi o compose de produção e fiz o deploy. O protótipo inicial da interface foi feito no Lovable por outro desenvolvedor; a partir dele, o resto foi comigo.",
    images: [
      { src: "/assets/projects/honorarios-contabeis/financeiro.png", alt: "Contas a receber com boletos do Itaú e da Cora (dados de demonstração)" },
      { src: "/assets/projects/honorarios-contabeis/alvaras.png", alt: "Controle de alvarás e certificados por urgência (dados de demonstração)" },
    ],
    cover: { src: "/assets/projects/honorarios-contabeis/login.png", alt: "Tela de login do sistema da Contabilidade Santa Catarina" },
    problem:
      "O escritório emitia boletos, conferia pagamentos e emitia notas fiscais à mão todo mês, cliente por cliente. Erros de baixa e notas esquecidas eram comuns.",
    solution:
      "O ciclo inteiro ficou automático: contrato assinado → cobrança da competência → boleto com Pix → pagamento → confirmação no banco → NFS-e emitida sozinha.",
    architecture: [
      { name: "Traefik", detail: "HTTPS com Let's Encrypt" },
      { name: "API Fastify", detail: "rate limit, JWT, validação com Zod" },
      { name: "Front-end TanStack", detail: "painel da competência e pendências" },
      { name: "PostgreSQL", detail: "via Prisma, com trilha de auditoria" },
      { name: "Redis", detail: "apoio aos jobs" },
      { name: "API do Itaú", detail: "boleto com Pix por mTLS + OAuth2" },
      { name: "Focus NFe", detail: "emissão da NFS-e" },
      { name: "Google Drive", detail: "backup automático" },
    ],
    decisions: [
      {
        title: "mTLS com o banco",
        detail:
          "Toda chamada ao Itaú sai por um agente HTTPS com certificado de cliente. O token OAuth2 fica em cache e é renovado um minuto antes de expirar.",
      },
      {
        title: "Webhook é gatilho, não verdade",
        detail:
          "A notificação do banco só dispara uma consulta direta e autenticada à API. A baixa vale pelo que o banco responde, o que impede pagamento forjado por webhook.",
      },
      {
        title: "Nota nasce do pagamento",
        detail:
          "Não existe emissão em lote. A NFS-e é emitida quando o pagamento é confirmado, e falhas vão para uma fila de pendências com reprocessamento.",
      },
      {
        title: "Jobs de conciliação",
        detail:
          "Rotinas agendadas conciliam cobranças e notas, avisam alvarás e certificados perto de vencer e fazem o backup.",
      },
      {
        title: "Assinatura digital de documentos",
        detail: "Contratos em PDF assinados com certificado A1 (PKCS#12) direto pelo sistema.",
      },
    ],
    results: [
      "Ciclo mensal de cobrança e faturamento sem intervenção manual",
      "Baixa manual só com justificativa obrigatória e registro em auditoria",
      "49 arquivos de teste cobrindo integração bancária, webhook e regras fiscais",
      "Deploy em produção em VPS com Docker Compose e Traefik",
    ],
    stack: ["Fastify", "TypeScript", "Prisma", "PostgreSQL", "Redis", "mTLS", "OAuth2", "API Itaú", "Focus NFe", "TanStack", "Docker", "Traefik"],
  },
  {
    slug: "gateway-fiscal",
    repo: "https://github.com/Antonio-JDev/gateway-fiscal-architecture",
    name: "Gateway Fiscal 2J",
    tagline: "API própria de emissão fiscal em C#/.NET com a ACBrLib como motor",
    status: "Em desenvolvimento",
    context: "2J Tech",
    period: "dez/2026 – atual",
    role: "Arquiteto e desenvolvedor",
    roleDetail:
      "Escrevi a especificação de arquitetura e estou desenvolvendo a solução, começando pela execução da biblioteca fiscal nativa em container Linux.",
    problem:
      "Os sistemas da 2J Tech dependiam de APIs fiscais de terceiros, pagas por mês e por documento, sem controle sobre a infraestrutura.",
    solution:
      "Um gateway fiscal multi-tenant que recebe pedidos de vários ERPs, processa com a ACBrLib e devolve o resultado. O Grappy é o primeiro consumidor.",
    architecture: [
      { name: "Fiscal.Api", detail: "ASP.NET Core, REST e Swagger; não carrega código nativo" },
      { name: "Fiscal.Worker", detail: "único processo que carrega a ACBrLib" },
      { name: "Fiscal.Application", detail: "interfaces e DTOs, como INFeEngine" },
      { name: "Fiscal.Domain", detail: "entidades e enums" },
      { name: "Fiscal.Infrastructure", detail: "ACBrLib, certificados e PostgreSQL" },
      { name: "PostgreSQL", detail: "dados e fila inicial" },
      { name: "Nginx", detail: "proxy reverso" },
    ],
    decisions: [
      {
        title: "Código nativo isolado num processo",
        detail:
          "A ACBrLib roda só no Worker. Se a biblioteca nativa travar ou vazar memória, a API continua respondendo.",
      },
      {
        title: "Motor fiscal atrás de interface",
        detail:
          "Nenhuma chamada nativa fica espalhada pelo código: tudo passa por INFeEngine, o que permite testar e trocar o motor.",
      },
      {
        title: "ACBrLib compilada do fonte",
        detail:
          "A biblioteca é compilada no build do Docker a partir de uma revisão fixa do código oficial, respeitando a licença LGPL.",
      },
      {
        title: "Fila no PostgreSQL primeiro",
        detail:
          "Redis e RabbitMQ ficam para quando o volume justificar. Começar simples reduz peças para operar.",
      },
    ],
    results: [
      "ACBrLib rodando em container Linux AMD64",
      "Testes de integração executando contra a biblioteca real",
      "Próxima etapa: emissão de NF-e em homologação",
    ],
    stack: ["C#", ".NET 10", "ASP.NET Core", "ACBrLib", "PostgreSQL", "Docker", "Nginx", "xUnit"],
  },
  {
    slug: "thelive",
    repo: "https://github.com/Antonio-JDev/thelive-architecture",
    name: "TheLive",
    tagline: "Transmissão ao vivo para várias plataformas ao mesmo tempo",
    status: "Funcional",
    context: "Projeto freelancer · fora do ar no momento",
    role: "Desenvolvedor full-stack",
    roleDetail:
      "Back-end em Go, BFF em TanStack Start, pipeline de vídeo e infraestrutura. O protótipo inicial da interface foi feito no Lovable por outro desenvolvedor; a partir dele, o resto foi comigo.",
    images: [
      { src: "/assets/projects/thelive/live-room.png", alt: "Sala de transmissão com destinos e chat unificado" },
      { src: "/assets/projects/thelive/landing.png", alt: "Página inicial do TheLive" },
    ],
    cover: { src: "/assets/projects/thelive/landing.png", alt: "Página inicial do TheLive" },
    problem:
      "Quem transmite em YouTube, Twitch, Kick e Facebook precisa abrir uma transmissão por plataforma e repetir a configuração em cada uma.",
    solution:
      "O criador envia um único sinal de vídeo (OBS ou celular) e a plataforma distribui para os canais conectados.",
    architecture: [
      { name: "Back-end Go", detail: "serviços gRPC, sqlc, migrations com Goose" },
      { name: "BFF TanStack Start", detail: "camada Node.js entre o navegador e o gRPC" },
      { name: "MediaMTX", detail: "ingestão RTMP e WHIP" },
      { name: "Dispatcher FFmpeg", detail: "um processo por destino, com reinício automático" },
      { name: "PostgreSQL", detail: "contas, canais e sessões" },
    ],
    decisions: [
      {
        title: "Go para o núcleo, Node só na borda",
        detail:
          "O back-end em Go expõe contratos gRPC definidos em Protobuf. O BFF em TanStack Start traduz para o navegador.",
      },
      {
        title: "Um FFmpeg por destino",
        detail:
          "Cada plataforma recebe o sinal de um processo próprio. Se um destino cai, só ele reinicia; os outros continuam no ar. As chaves de stream são mascaradas nos logs.",
      },
      {
        title: "SQL tipado",
        detail: "Queries escritas em SQL e geradas com sqlc, com migrations versionadas pelo Goose.",
      },
      {
        title: "OAuth 2.0 por plataforma",
        detail:
          "Adaptadores OAuth para YouTube, Twitch, Kick e Facebook. O canal é conectado pelo fluxo da própria plataforma, sem pedir senha ao usuário.",
      },
    ],
    results: [
      "Aplicação funcional de ponta a ponta: ingestão, distribuição e painel do streamer",
      "Chat unificado das plataformas numa única tela",
      "Preparado para deploy com Docker Compose, Traefik e Cloudflare",
    ],
    stack: ["Go", "gRPC", "Protobuf", "sqlc", "PostgreSQL", "TanStack Start", "MediaMTX", "FFmpeg", "Docker"],
  },
  {
    slug: "gemlink",
    repo: "https://github.com/Antonio-JDev/gemlink-architecture",
    name: "GEMLink",
    tagline: "Marketplace de gemas e metais preciosos com sigilo entre as partes",
    status: "Em produção",
    context: "Projeto freelancer",
    role: "Desenvolvedor full-stack e DevOps",
    roleDetail: "API, front-end, segurança dos dados e infraestrutura de produção.",
    url: "https://gemlink.com.br",
    problem:
      "Negociar gemas exige confiança: comprador e vendedor não podem se expor, e cada parte precisa ser validada antes de negociar.",
    solution:
      "Uma plataforma de intermediação com validação documental (CPF/CNPJ, prova de vida e capacidade de compra), revisão jurídica, curadoria e chat em tempo real sem revelar identidades.",
    architecture: [
      { name: "Cloudflare", detail: "proxy, SSL Full (strict)" },
      { name: "Traefik", detail: "Origin Certificate, redireciona HTTP e www" },
      { name: "API Fastify", detail: "WebSocket, upload, rate limit, Zod" },
      { name: "Container de migrations", detail: "roda antes da API subir" },
      { name: "PostgreSQL", detail: "sem porta pública" },
    ],
    decisions: [
      {
        title: "Dados sensíveis criptografados",
        detail: "Documentos e dados pessoais protegidos com chave de criptografia guardada fora do servidor.",
      },
      {
        title: "IP real atrás do proxy",
        detail:
          "O Traefik confia apenas nas faixas de IP da Cloudflare, para que rate limit e auditoria vejam o visitante e não o proxy.",
      },
      {
        title: "Produção protegida contra acidente",
        detail: "Seed de exemplo travado em produção e banco sem exposição na internet.",
      },
    ],
    results: [
      "Chat em tempo real via WebSocket entre partes anônimas",
      "Fluxo de validação e curadoria antes de qualquer negociação",
    ],
    stack: ["Fastify", "TypeScript", "TanStack Start", "Prisma", "PostgreSQL", "WebSocket", "Docker", "Traefik", "Cloudflare"],
  },
  {
    slug: "pd-gesso-financy",
    repo: "https://github.com/Antonio-JDev/pd-gesso-financy-architecture",
    name: "PD Gesso Financy",
    tagline: "Gestão financeira e operacional para uma empreiteira de drywall",
    status: "Em produção",
    context: "Projeto freelancer · PD Gesso Drywall",
    role: "Desenvolvedor full-stack",
    roleDetail: "Projeto meu do início ao fim: levantamento com o cliente, modelagem do banco, interface, segurança e testes.",
    cover: { src: "/assets/projects/pd-gesso-financy/login.png", alt: "Tela de login do PD Gesso Financy" },
    images: [
      { src: "/assets/projects/pd-gesso-financy/dashboard.png", alt: "Painel com saldo, fluxo de caixa e pró-labore (dados de demonstração)" },
      { src: "/assets/projects/pd-gesso-financy/relatorio.png", alt: "Relatório financeiro com leitura automática dos dados (dados de demonstração)" },
    ],
    problem:
      "A empresa controlava obras, medições de equipe, despesas e retiradas dos sócios em planilhas, misturando o caixa da empresa com o pessoal.",
    solution:
      "Um sistema interno com contas a pagar e receber, fluxo de caixa, obras, equipe e medições, pró-labore e relatórios em PDF, separando o escopo da empresa do escopo pessoal.",
    architecture: [
      { name: "Next.js (App Router)", detail: "SSR, rotas e middleware de sessão" },
      { name: "Supabase Auth", detail: "sessão em cookies via @supabase/ssr" },
      { name: "PostgreSQL + RLS", detail: "papéis admin, manager e viewer" },
      { name: "Edge Functions", detail: "criação e exclusão de usuários com service_role" },
      { name: "Funções RPC", detail: "fechamentos e lançamentos em transação" },
    ],
    decisions: [
      {
        title: "Autorização no banco",
        detail:
          "As regras ficam em políticas RLS no PostgreSQL. A interface só reflete as permissões; mesmo uma chamada direta à API respeita o papel do usuário.",
      },
      {
        title: "Chave privilegiada fora do navegador",
        detail:
          "O cliente só tem a chave pública. Operações administrativas, como criar ou excluir usuários, rodam em Edge Functions autenticadas.",
      },
      {
        title: "Escopo pessoal isolado",
        detail: "O \"Modo Casa\", com as finanças pessoais dos sócios, só é visível para administradores.",
      },
      {
        title: "Operações financeiras em transação",
        detail: "Fechamento de medições e geração de contas a pagar rodam em funções RPC, para nunca ficarem pela metade.",
      },
    ],
    results: [
      "16 migrations versionadas, com políticas RLS e constraints de integridade",
      "Exclusão completa de usuário (Auth e perfil), atendendo à LGPD",
      "Testes com Vitest e Testing Library nos serviços financeiros, de obras e de equipe",
    ],
    stack: ["Next.js", "React 19", "TypeScript", "Supabase", "PostgreSQL (RLS)", "Edge Functions", "Tailwind CSS", "Vitest"],
  },
];

export const otherProjects = [
  {
    name: "Sites institucionais",
    detail: "2jtech.net, s3eengenharia.com.br e pdgessodrywall.com.br, com foco em SEO técnico e Core Web Vitals.",
    stack: "Next.js · TypeScript · Tailwind CSS",
  },
  {
    name: "Este portfólio",
    detail: "Next.js com App Router, páginas estáticas por projeto e um painel admin com MongoDB.",
    stack: "Next.js · TypeScript · Tailwind CSS · MongoDB",
  },
];

export const aiPractice = [
  {
    title: "Tool calling com dados reais",
    detail: "Mais de 15 ferramentas tipadas para o modelo consultar o ERP em vez de inventar respostas.",
  },
  {
    title: "RAG com pgvector",
    detail: "Embeddings de 768 dimensões, índice HNSW por cosseno e busca híbrida com full-text em português.",
  },
  {
    title: "Servidores MCP",
    detail: "Depuração assistida no ERP e leitura de logs no SaaS, com um agente que reinicia e escala containers.",
  },
  {
    title: "Guardrails e LLM local",
    detail: "Ollama no próprio servidor, Whisper self-hosted e filtros de entrada e saída contra vazamento de dados.",
  },
];

export const experience = [
  {
    period: "jun/2025 – atual",
    title: "Desenvolvedor Full-Stack",
    org: "S3E Engenharia",
    detail: "Desenvolvimento, IA, deploy e suporte do ERP usado no dia a dia da empresa.",
  },
  {
    period: "set/2024 – atual",
    title: "Desenvolvedor Full-Stack e fundador",
    org: "2J Tech · freelancer",
    detail: "Grappy, Gateway Fiscal, Honorários Contábeis, TheLive, GEMLink, PD Gesso Financy e sites institucionais, do requisito ao deploy.",
  },
  {
    period: "jun/2024 – jun/2027",
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    org: "Univali",
    detail: "Conclusão prevista em 2027.",
  },
];

export const stackGroups = [
  { label: "Back-end", items: ["Node.js", "TypeScript", "NestJS", "Fastify", "Express", "Go (gRPC)", "C# / .NET", "REST", "WebSockets", "OAuth 2.0"] },
  { label: "Front-end", items: ["React", "Next.js", "TanStack Start/Router/Query", "Tailwind CSS", "shadcn/ui", "Zustand"] },
  { label: "Dados", items: ["PostgreSQL (RLS)", "pgvector", "Prisma", "sqlc", "Redis", "BullMQ", "Supabase", "MongoDB"] },
  { label: "Infra", items: ["Docker", "Docker Compose", "Traefik", "Nginx", "Cloudflare", "VPS Linux", "GitHub Actions", "Prometheus"] },
  { label: "IA", items: ["RAG", "Tool calling", "MCP", "Ollama", "Gemini", "Whisper", "Embeddings"] },
  { label: "Integrações", items: ["NF-e / NFC-e / NFS-e", "ACBrLib", "Focus NFe", "API Itaú (mTLS)", "Asaas", "BrasilAPI"] },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
