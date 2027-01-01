export const PROFILE = {
  name: "Ravindra Chavan",
  initials: "RC",
  headline: "Generative AI Engineer | LLM Engineer | RAG Developer | Agentic AI | Python Developer",
  shortTitle: "Generative AI & LLM Engineer",
  roles: [
    "Generative AI Engineer",
    "LLM Engineer",
    "RAG Developer",
    "Agentic AI Engineer",
    "Python Developer"
  ],
  location: "Pune, Maharashtra, India",
  locationNote: "Pune, Maharashtra, India (Open to Remote)",
  geo: "18.5204° N, 73.8567° E",
  phoneDisplay: "+91 84462 54078",
  phoneRaw: "918446254078",
  phoneHref: "tel:+918446254078",
  whatsappUrl: "https://wa.me/918446254078",
  email: "ravindrachavan2702@gmail.com",
  emailHref: "mailto:ravindrachavan2702@gmail.com",
  gmailComposeUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=ravindrachavan2702@gmail.com",
  resumePath: "/resume/Ravindra_Chavan_Resume.pdf",
  experienceYears: "3+ Years",
  summary:
    "Generative AI Engineer with 3+ years of experience building, deploying and supporting Large Language Model (LLM) applications, Retrieval-Augmented Generation (RAG) pipelines and AI chatbots on AWS for banking and healthcare clients. Skilled in Python, FastAPI, LangChain, LlamaIndex, Amazon Bedrock and Amazon OpenSearch, with experience using OpenAI GPT, Google Gemini and Anthropic Claude models in secure production backends. Hands-on in Agentic AI, LangGraph, tool calling, prompt engineering, vector search, RAG evaluation and LLM monitoring. Able to own a feature from requirement to deployment and production support.",
  education: {
    degree: "B.Sc. Computer Science",
    university: "Pune University",
    summary: "Undergraduate foundation in computer science, algorithms, data structures, databases, and software engineering."
  },
  experience: {
    role: "Generative AI Engineer",
    company: "Pentagram Infotech Private Limited, Pune",
    period: "Feb 2023 – Present",
    highlights: [
      "Built and deployed an enterprise Generative AI chatbot on Microsoft Teams using Amazon Bedrock, RAG, LangChain and Amazon OpenSearch, so employees can get answers from internal company knowledge in plain language.",
      "Developed the serverless request layer for the chatbot using AWS Lambda and API Gateway.",
      "Designed complete RAG pipelines for company documents, covering ingestion, chunking, embeddings, metadata filtering, hybrid and semantic search, reranking and context retrieval.",
      "Built Agentic AI workflows with tool calling that understand what the user wants and decide whether to search the knowledge base or call backend database services.",
      "Set up secure login and Single Sign-On (SSO) with Amazon Cognito and AWS IAM, using role-based access control and least-privilege permissions so users see only the information they are allowed to see.",
      "Improved answer accuracy and reliability through prompt engineering, few-shot prompting, retrieval tuning, context window management and RAGAS evaluation.",
      "Set up LLM monitoring with LangSmith to trace prompts, retrieval steps and model calls, and to track token usage, response time and errors.",
      "Containerized services with Docker, deployed them on AWS and monitored them with CloudWatch.",
      "Developed and maintained backend services in Python, FastAPI and LangChain, including API integration, debugging, testing, deployment and production support."
    ]
  },
  coreSpecs: [
    { label: "Core Focus", value: "GenAI & LLMs", accent: "neutral" as const },
    { label: "Experience", value: "3+ Years", accent: "emerald" as const },
    { label: "Architecture", value: "RAG & Agents", accent: "cyan" as const },
    { label: "Cloud Stack", value: "AWS Bedrock", accent: "purple" as const },
  ]
};

export interface SkillGroup {
  id: string;
  title: string;
  shortTitle: string;
  accent: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "genai-llm",
    title: "Generative AI and LLM",
    shortTitle: "GenAI & LLM",
    accent: "purple",
    skills: [
      "Generative AI",
      "Large Language Models (LLM)",
      "Agentic AI",
      "AI Agents",
      "Multi-Agent Systems",
      "Agent Workflows",
      "Orchestration",
      "Multi-Step Reasoning",
      "Conversational AI",
      "Chatbots",
      "NLP",
      "Prompt Engineering",
      "Few-Shot and Zero-Shot Prompting",
      "Prompt Chaining",
      "Tool Calling",
      "Function Calling",
      "Guardrails",
      "Fine-Tuning",
      "LoRA",
      "PEFT"
    ]
  },
  {
    id: "frameworks-models",
    title: "Frameworks and Models",
    shortTitle: "Frameworks & Models",
    accent: "cyan",
    skills: [
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "Semantic Kernel",
      "AutoGen",
      "Hugging Face Transformers",
      "Amazon Bedrock",
      "OpenAI API",
      "Azure OpenAI",
      "Anthropic Claude API",
      "Google Gemini"
    ]
  },
  {
    id: "rag-vector",
    title: "RAG and Vector Search",
    shortTitle: "RAG & Vector DBs",
    accent: "emerald",
    skills: [
      "Retrieval-Augmented Generation (RAG)",
      "Vector Databases",
      "Amazon OpenSearch Service",
      "Pinecone",
      "ChromaDB",
      "FAISS",
      "Embeddings",
      "Semantic Search",
      "Hybrid Search",
      "Reranking",
      "Chunking",
      "Metadata Filtering",
      "Context Retrieval",
      "Knowledge Base"
    ]
  },
  {
    id: "backend-apis",
    title: "Backend and APIs",
    shortTitle: "Backend & APIs",
    accent: "sky",
    skills: [
      "Python",
      "FastAPI",
      "Flask",
      "Django REST Framework",
      "REST APIs",
      "GraphQL",
      "Microservices",
      "Async/Await",
      "Swagger/OpenAPI",
      "Postman",
      "Streamlit"
    ]
  },
  {
    id: "cloud-security",
    title: "Cloud and Security",
    shortTitle: "Cloud & Security",
    accent: "amber",
    skills: [
      "AWS Bedrock",
      "AWS OpenSearch",
      "AWS Lambda",
      "API Gateway",
      "Amazon S3",
      "AWS IAM",
      "Amazon Cognito",
      "Amazon ECS",
      "Amazon ECR",
      "CloudWatch",
      "Azure",
      "SSO",
      "Role-Based Access Control (RBAC)"
    ]
  },
  {
    id: "llmops-devops",
    title: "LLMOps and DevOps",
    shortTitle: "LLMOps & DevOps",
    accent: "rose",
    skills: [
      "LLMOps",
      "MLOps",
      "RAGAS",
      "LangSmith",
      "LLM Evaluation",
      "LLM Observability",
      "Tracing",
      "Token and Latency Tracking",
      "MLflow",
      "Model Versioning",
      "Docker",
      "CI/CD",
      "GitHub Actions",
      "Git",
      "GitHub"
    ]
  },
  {
    id: "databases-data",
    title: "Databases and Data",
    shortTitle: "Databases & Data",
    accent: "indigo",
    skills: [
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "MongoDB",
      "Redis",
      "SQL",
      "Pandas",
      "NumPy"
    ]
  },
  {
    id: "testing-practices",
    title: "Testing and Practices",
    shortTitle: "Testing & Practices",
    accent: "teal",
    skills: [
      "Unit Testing",
      "Integration Testing",
      "pytest",
      "Code Review",
      "Technical Documentation",
      "Agile",
      "Scrum"
    ]
  }
];

export type ProjectVisualVariant = 'multi-agent' | 'support-chatbot' | 'knowledge-assistant';

export interface PortfolioProject {
  id: ProjectVisualVariant;
  title: string;
  shortTitle: string;
  tagline: string;
  desc: string;
  tech: string[];
  categories: string[];
  status: string;
  archTab: 'rag-pipeline' | 'multi-agent';
  problem: string;
  solution: string;
  bullets: string[];
  features: string[];
  highlights: { title: string; desc: string }[];
  roadmap: { title: string; desc: string }[];
  metrics: { label: string; value: string }[];
}

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'multi-agent',
    title: "Enterprise Multi-Agent Knowledge Assistant",
    shortTitle: "Multi-Agent Assistant",
    tagline: "HR, Finance & Operations Multi-Agent Workflow on AWS Bedrock",
    desc: "Designed a multi-agent workflow with LangGraph and AutoGen to route tasks and select tools across HR, Finance and Operations, backed by FAISS and ChromaDB RAG search, conversation memory, FastAPI, Docker, and AWS Bedrock with S3 and IAM access control.",
    tech: ["Python", "LangGraph", "AutoGen", "LangChain", "FAISS", "ChromaDB", "OpenAI", "FastAPI", "Docker", "AWS Bedrock", "S3", "IAM"],
    categories: ["All", "Agentic AI", "RAG"],
    status: "AWS Bedrock · Multi-Agent",
    archTab: 'multi-agent',
    problem: "Cross-departmental employee questions spanning HR, Finance, and Operations required manual lookup across disconnected knowledge bases.",
    solution: "Orchestrated specialized AI agents with LangGraph and AutoGen, tool calling, conversation memory, and tuned FAISS/ChromaDB RAG retrieval behind IAM-secured FastAPI services.",
    bullets: [
      "Designed a multi-agent workflow with LangGraph and AutoGen to route tasks and select tools across HR, Finance and Operations.",
      "Built RAG search over department documents using FAISS and ChromaDB, and tuned chunking and Top-K retrieval to give more accurate answers and reduce wrong information.",
      "Added function calling and conversation memory so AI agents can handle follow-up questions and complete tasks.",
      "Served the assistant through FastAPI, packaged it with Docker and used AWS Bedrock, with S3 and IAM-based access control."
    ],
    features: [
      "Multi-agent routing across HR, Finance & Operations",
      "FAISS & ChromaDB RAG with tuned chunking and Top-K",
      "Function calling & multi-turn conversation memory",
      "FastAPI + Docker deployment on AWS Bedrock, S3 & IAM"
    ],
    highlights: [
      { title: "LangGraph & AutoGen Routing", desc: "Routes user intent and selects domain tools dynamically across HR, Finance, and Operations agents." },
      { title: "Dual Vector Search", desc: "Indexes department documents in FAISS and ChromaDB with tuned chunking and Top-K retrieval." },
      { title: "Function Calling & Memory", desc: "Supports tool execution and multi-turn conversation state for accurate follow-up reasoning." },
      { title: "Secure AWS Delivery", desc: "Served via FastAPI and Docker with AWS Bedrock, S3 document storage, and IAM access control." }
    ],
    roadmap: [
      { title: "Document Ingestion & Vector Indexing", desc: "Cleaned HR, Finance, and Operations documents, tuned chunk size/overlap, and indexed in FAISS and ChromaDB." },
      { title: "Supervisor & Specialist Agents", desc: "Built LangGraph and AutoGen routing graphs with function calling and stateful conversation memory." },
      { title: "FastAPI Service & AWS Security", desc: "Containerized with Docker, integrated AWS Bedrock and S3, and enforced IAM-based access control." }
    ],
    metrics: [
      { label: "Domains", value: "HR · Fin · Ops" },
      { label: "Orchestration", value: "LangGraph + AutoGen" },
      { label: "Vector Stores", value: "FAISS & ChromaDB" }
    ]
  },
  {
    id: 'support-chatbot',
    title: "GenAI Customer Support Chatbot",
    shortTitle: "GenAI Support Bot",
    tagline: "Grounded RAG Customer Support System with Azure OpenAI & FastAPI",
    desc: "Built a customer support chatbot using Python, Azure OpenAI, LangChain, and RAG over company knowledge bases with grounded prompt templates, tuned document chunking and Top-K retrieval, conversation memory, and FastAPI REST APIs deployed via Docker on Azure.",
    tech: ["Python", "Azure OpenAI", "LangChain", "RAG", "Vector Database", "FastAPI", "Docker", "Azure"],
    categories: ["All", "RAG", "Chatbots"],
    status: "Azure OpenAI · Dockerized",
    archTab: 'rag-pipeline',
    problem: "Standard LLM responses hallucinated outside company policy and lacked grounding or graceful handling of out-of-scope support queries.",
    solution: "Engineered a grounded RAG pipeline with tuned chunk size, overlap, and Top-K retrieval, strict Azure OpenAI prompt templates, conversation memory, and validated FastAPI endpoints on Azure.",
    bullets: [
      "Built a chatbot that answers customer queries from company knowledge bases using RAG, document embeddings and vector search.",
      "Created prompt templates with Azure OpenAI that keep answers within the knowledge base and handle out-of-scope questions politely.",
      "Cleaned, chunked, embedded and indexed company documents, and tuned chunk size, overlap and Top-K to improve relevance and reduce wrong answers.",
      "Added conversation memory and built FastAPI REST APIs with input validation, error handling and logging; deployed with Docker on Azure."
    ],
    features: [
      "Knowledge-base grounded answers with Azure OpenAI",
      "Strict prompt templates for out-of-scope handling",
      "Tuned chunk size, overlap & Top-K vector retrieval",
      "FastAPI REST APIs with validation, logging & Docker on Azure"
    ],
    highlights: [
      { title: "Grounded Prompt Templates", desc: "Keeps Azure OpenAI responses strictly tied to retrieved company knowledge and politely handles out-of-scope requests." },
      { title: "Tuned RAG Indexing", desc: "Cleans, chunks, embeds, and indexes docs with optimized chunk size, overlap, and Top-K parameters." },
      { title: "Conversation Memory", desc: "Preserves multi-turn context across customer queries for natural follow-up support." },
      { title: "Production FastAPI & Azure", desc: "Implements input validation, error handling, structured logging, and Docker deployment on Azure." }
    ],
    roadmap: [
      { title: "Knowledge Base Preparation", desc: "Cleaned and embedded support documents into a vector database with tuned chunking and overlap." },
      { title: "Prompt Guardrails & Memory", desc: "Designed Azure OpenAI templates to stay within approved sources and track multi-turn context." },
      { title: "API Hardening & Deployment", desc: "Exposed validated FastAPI REST endpoints with logging/error handling and deployed via Docker on Azure." }
    ],
    metrics: [
      { label: "LLM Provider", value: "Azure OpenAI" },
      { label: "Backend API", value: "FastAPI REST" },
      { label: "Deployment", value: "Docker on Azure" }
    ]
  },
  {
    id: 'knowledge-assistant',
    title: "AI-Powered Customer Support and Knowledge Assistant",
    shortTitle: "Knowledge Assistant",
    tagline: "Reusable Python RAG Pipeline & Streamlit Chat Interface",
    desc: "Developed reusable Python components for document loading, text cleaning, chunking and knowledge base preparation, paired with semantic search, a RAG context-retrieval workflow, and an interactive Streamlit chat interface thoroughly tested for retrieval and answer quality.",
    tech: ["Python", "NLP", "Generative AI", "LLM", "RAG", "Embeddings", "Vector Database", "Streamlit"],
    categories: ["All", "RAG", "Chatbots"],
    status: "Python · Streamlit UI",
    archTab: 'rag-pipeline',
    problem: "Preparing raw support documents for semantic retrieval was repetitive and inconsistent, impacting answer clarity and reliability.",
    solution: "Built modular, reusable Python ingestion and chunking components connected to semantic vector search and a clean Streamlit chat interface with end-to-end quality testing.",
    bullets: [
      "Developed reusable Python components for document loading, text cleaning, chunking and knowledge base preparation.",
      "Implemented semantic search and a RAG workflow that gives the language model the right context to answer clearly.",
      "Built a Streamlit chat interface and tested query handling, document retrieval, answer quality and error cases."
    ],
    features: [
      "Reusable Python document loading & cleaning modules",
      "Chunking & knowledge base preparation pipeline",
      "Semantic vector search & RAG context retrieval",
      "Interactive Streamlit chat UI with quality testing"
    ],
    highlights: [
      { title: "Reusable Python Modules", desc: "Clean components for loading documents, stripping noise, chunking text, and preparing knowledge bases." },
      { title: "Semantic Search Workflow", desc: "Retrieves contextually relevant passages using embeddings and vector similarity search." },
      { title: "Grounded LLM Responses", desc: "Feeds targeted context into the language model for clear, accurate customer support answers." },
      { title: "Streamlit Interface & QA", desc: "Interactive chat UI verified against query handling, retrieval precision, answer quality, and edge errors." }
    ],
    roadmap: [
      { title: "Reusable Ingestion Components", desc: "Built modular Python utilities for loading, cleaning, chunking, and formatting knowledge base content." },
      { title: "Embeddings & Semantic Retrieval", desc: "Wired document embeddings into vector search to assemble grounded context windows." },
      { title: "Streamlit UI & Testing", desc: "Delivered an interactive chat interface and tested retrieval accuracy, answer quality, and error handling." }
    ],
    metrics: [
      { label: "Interface", value: "Streamlit Chat" },
      { label: "Retrieval", value: "Semantic Search" },
      { label: "Architecture", value: "Modular Python" }
    ]
  }
];
