export type BadgeColor = 'green' | 'blue' | 'accent';

export interface Decision {
  title: string;
  body: string;
}

/** Aviso de infra + credenciales para demos protegidas en el showcase. */
export interface DemoAccess {
  infraWarning: string;
  username: string;
  password: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  badge: string;
  badgeColor: BadgeColor;
  description: string[];
  bullets?: string[];
  stack: string[];
  decisions?: Decision[];
  metrics?: string;
  link?: string;
  linkLabel?: string;
  note?: string;
  demoAccess?: DemoAccess;
  workflows?: { name: string; description: string }[];
  architecture?: string;
}

export interface CompactProject {
  name: string;
  description: string;
  link?: string;
  linkLabel?: string;
  stack?: string[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'concept',
    title: 'Concept',
    badge: 'SaaS · En producción',
    badgeColor: 'green',
    description: [
      'Herramienta SaaS B2B que automatiza la conceptualización de respuestas abiertas en encuestas de mercado. Un proceso que toma días de trabajo manual lo reduce a minutos: la IA extrae conceptos candidatos, el analista los valida, la IA los asigna a miles de respuestas individuales.',
      'Diseñé y construí el sistema completo — arquitectura, backend, frontend, base de datos, integración LLM y lógica de negocio. Es el núcleo de una suite SaaS bootstrapped de market research para el mercado mexicano.',
    ],
    bullets: [
      'Reduce de días a minutos el análisis de respuestas abiertas en encuestas',
      'Multi-tenancy con RBAC completo — aislamiento de datos por organización',
      'Exportación Excel con cortes demográficos y significancias estadísticas (chi-cuadrado)',
    ],
    stack: [
      'FastAPI',
      'React 18',
      'TypeScript',
      'PostgreSQL',
      'Claude Sonnet (Anthropic)',
      'AsyncIO',
      'Pydantic v2',
      'SQLAlchemy 2.0',
      'openpyxl',
      'SciPy',
      'Neon',
    ],
    decisions: [
      {
        title: 'Batching bidimensional para LLMs',
        body: 'Los límites de tokens de salida de los LLMs rompen el procesamiento de encuestas grandes. Implementé un sistema que calcula dinámicamente el tamaño de batch considerando tanto tokens de input como de output esperado, eliminando errores de truncamiento en producción.',
      },
      {
        title: 'Procesamiento asíncrono sin Celery',
        body: 'La generación de conceptos corre en background threads dentro del mismo proceso FastAPI. Sin Redis, sin cola de mensajes — menos infraestructura, misma funcionalidad para la escala actual.',
      },
      {
        title: 'Human-in-the-loop obligatorio',
        body: 'Por decisión de diseño, la IA nunca asigna conceptos sin que un humano haya validado el catálogo. El flujo tiene un paso de revisión bloqueante. Esto no es una limitación — es lo que hace el producto confiable para investigadores profesionales.',
      },
    ],
    link: 'https://concept-dev-beta.vercel.app/',
    linkLabel: 'concept-dev-beta.vercel.app',
    demoAccess: {
      infraWarning:
        'Frontend en Vercel; backend en Render. Render puede estar en reposo (cold start): el primer uso tras la inactividad puede tardar hasta uno o dos minutos. Si ves error de red o algo que no responde, espera ese tiempo y vuelve a cargar.',
      username: 'dario.arteaga92@gmail.com',
      password: 'Dario1Arteaga?',
    },
  },
  {
    id: 'n8n-agent-flows',
    title: 'n8n-agent-flows',
    badge: 'OSS · Material didáctico',
    badgeColor: 'blue',
    description: [
      'Repositorio de workflows de n8n de grado productivo con documentación exhaustiva. Cada workflow incluye propósito, diagrama de arquitectura ASCII, decisiones de diseño y advertencias de producción — no son templates, son implementaciones reales con razonamiento documentado.',
      'Construido a partir de proyectos reales y usado como material didáctico en el Diplomado de IA de la Universidad Panamericana. El objetivo: hacer visible la capa de orquestación que conecta modelos, datos y APIs.',
    ],
    workflows: [
      {
        name: 'RAG Pipeline',
        description: 'PDF → chunking recursivo → embeddings → Supabase pgvector',
      },
      {
        name: 'Invoice Uploader',
        description: 'Gmail poller fiscal → fan-out adjuntos → Google Drive (diario)',
      },
      {
        name: 'Agente Calculator',
        description: 'Loop ReAct stateless con Calculator tool',
      },
      {
        name: 'Agente Researcher',
        description: 'Wikipedia retrieval + memoria de sesión (short-term context)',
      },
      {
        name: 'Content Creator',
        description: 'Multi-agente Supervisor → Analista → Redactor → Editor (Twitter threads)',
      },
      {
        name: 'Fact Checker',
        description: 'Verificación y contraste: SerpAPI vs Tavily → veredicto con confianza',
      },
    ],
    stack: [
      'n8n',
      'LangChain',
      'OpenAI',
      'Claude Sonnet',
      'Supabase',
      'Google Drive API',
      'Gmail API',
      'Wikipedia API',
      'SerpAPI',
      'Tavily',
      'JavaScript',
    ],
    note: 'Los workflows de Content Creator y Fact Checker usan Claude Sonnet 4.5 y GPT-4o en arquitecturas multi-agente — demuestran orquestación real, no demos de "hola mundo".',
    link: 'https://github.com/DarioArteaga/n8n-agent-flows',
    linkLabel: 'github.com/DarioArteaga/n8n-agent-flows',
  },
  {
    id: 'five-global',
    title: '500 Portfolio Intelligence System',
    badge: 'Technical Challenge · MVP',
    badgeColor: 'accent',
    description: [
      'Sistema de inteligencia de portafolio para 500 Global (aceleradora de startups). Descubre, enriquece y hace buscable la información de empresas del portafolio usando scraping con Playwright, extracción multi-agente con CrewAI y búsqueda semántica híbrida con Qdrant.',
      'Desarrollado como Technical Challenge en 500 Global — construido y validado end-to-end en días. El pipeline completo: scraping de 500.co → extracción con 4 agentes especializados → validación con Reflexion (Actor-Crítico) → indexación vectorial → búsqueda semántica en el frontend.',
    ],
    architecture:
      'Discovery (Crawl4AI) → Extraction (CrewAI 4 agents) → Validation (Reflexion) → Search (Qdrant hybrid: dense + sparse) → Dashboard (React 19)',
    stack: [
      'FastAPI',
      'React 19',
      'TypeScript',
      'PostgreSQL 16',
      'Qdrant',
      'Redis',
      'CrewAI',
      'Claude Sonnet',
      'OpenAI',
      'Crawl4AI',
      'LangFuse',
      'Docker Compose',
      'SQLAlchemy 2.0',
      'Alembic',
      'TanStack Router',
      'React Query v5',
      'Tailwind v4',
    ],
    decisions: [
      {
        title: 'Reflexion cycle (Actor-Crítico)',
        body: 'En lugar de confiar ciegamente en la extracción multi-agente, implementé un ciclo Actor-Crítico que evalúa la calidad de cada extracción y reintenta automáticamente si no cumple el umbral. Reduce alucinaciones en datos estructurados de empresas.',
      },
      {
        title: 'Windows-compatible hybrid event loop',
        body: 'Playwright requiere ProactorEventLoop, psycopg requiere SelectorEventLoop. Resolví el conflicto con sitecustomize.py + hilo dedicado para Playwright — sin tocar la arquitectura async del resto del sistema.',
      },
    ],
    metrics: '66/66 tests pasando · MVP funcional en días · Validado E2E con datos reales (Clip.mx)',
    link: 'https://github.com/DarioArteaga/five-global',
    linkLabel: 'github.com/DarioArteaga/five-global',
  },
];

export const compactProjects: CompactProject[] = [
  {
    name: 'Interactive AI Teaching',
    description:
      'Plataforma educativa con mapas de conocimiento interactivos para AI Engineering. Módulos: RAG end-to-end, AgentOps, PM Transition.',
    stack: ['React 19', 'TypeScript', 'Vite'],
    link: 'https://interactive-ai-teaching.vercel.app/',
    linkLabel: 'interactive-ai-teaching.vercel.app',
  },
  {
    name: 'AI for Finance — Soy Henry',
    description:
      'Diseño instruccional y desarrollo de contenidos para programa corporativo de upskilling en Microsoft 365 Copilot para equipos de finanzas de empresa Fortune 500.',
    link: 'https://www.soyhenry.com/',
    linkLabel: 'soyhenry.com (programa cerrado)',
  },
  {
    name: 'intro-transformers',
    description: 'Exploración práctica de la arquitectura Transformer desde primeros principios.',
    link: 'https://github.com/DarioArteaga/intro-transformers',
    linkLabel: 'github.com/DarioArteaga/intro-transformers',
  },
  {
    name: 'content-creator',
    description: 'Pipeline multi-agente en n8n para generación de threads de Twitter/X.',
    link: 'https://github.com/DarioArteaga/content-creator',
    linkLabel: 'github.com/DarioArteaga/content-creator',
  },
  {
    name: 'a2a-demo',
    description: 'Demo de comunicación Agent-to-Agent (A2A protocol).',
    link: 'https://github.com/DarioArteaga/a2a-demo',
    linkLabel: 'github.com/DarioArteaga/a2a-demo',
  },
  {
    name: 'reflex-demo',
    description: 'Prototipo con Reflex (Python full-stack) para interfaces reactivas.',
    link: 'https://github.com/DarioArteaga/reflex-demo',
    linkLabel: 'github.com/DarioArteaga/reflex-demo',
  },
];
