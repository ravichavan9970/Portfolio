import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Bot, Server, Database, Sparkles, ShieldCheck, Activity,
  CheckCircle2, ArrowRight
} from 'lucide-react';
import { Reveal, StaggerGrid, StaggerItem, PAGE_TRANSITION } from '../components/MotionPrimitives';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  deliverables: string[];
  techStack: string[];
}

export default function ServicesPage() {
  const navigate = useNavigate();

  const services: ServiceItem[] = [
    {
      icon: <Database size={24} className="text-emerald-500" />,
      title: "RAG Pipelines & Vector Search",
      desc: "Designing end-to-end Retrieval-Augmented Generation systems covering ingestion, chunking, embeddings, metadata filtering, hybrid search, and reranking.",
      deliverables: ["Document Ingestion & Chunking", "Hybrid & Semantic Search", "Metadata Filtering & Reranking", "Grounded Context Retrieval"],
      techStack: ["OpenSearch", "FAISS", "ChromaDB", "Pinecone"]
    },
    {
      icon: <Bot size={24} className="text-purple-500" />,
      title: "Agentic AI & Multi-Agent Systems",
      desc: "Building multi-step reasoning AI agents with tool calling, function calling, and conversation memory to route tasks across business domains.",
      deliverables: ["LangGraph / AutoGen Workflows", "Tool & Function Calling", "Conversation Memory State", "Multi-Agent Orchestration"],
      techStack: ["LangGraph", "AutoGen", "LangChain", "LlamaIndex"]
    },
    {
      icon: <Sparkles size={24} className="text-cyan-500" />,
      title: "Enterprise LLM Chatbots",
      desc: "Delivering production conversational AI assistants for Microsoft Teams, web apps, and customer support backed by foundation models.",
      deliverables: ["Microsoft Teams Chatbots", "Grounded Prompt Templates", "Out-of-Scope Guardrails", "Streamlit / Web Chat UIs"],
      techStack: ["Amazon Bedrock", "OpenAI", "Azure OpenAI", "Claude"]
    },
    {
      icon: <Server size={24} className="text-sky-500" />,
      title: "Python & FastAPI AI Backends",
      desc: "Developing async REST and GraphQL APIs, serverless Lambda layers, and microservices built for reliable LLM integration.",
      deliverables: ["Async FastAPI Services", "AWS Lambda & API Gateway", "Input Validation & Logging", "Swagger / OpenAPI Docs"],
      techStack: ["Python", "FastAPI", "Flask", "DRF"]
    },
    {
      icon: <ShieldCheck size={24} className="text-amber-500" />,
      title: "Secure Cloud AI Deployment",
      desc: "Deploying enterprise GenAI workloads on AWS and Azure with Single Sign-On, role-based access control, and least-privilege permissions.",
      deliverables: ["Amazon Cognito SSO", "AWS IAM RBAC Policies", "Docker & ECS / ECR", "CloudWatch Monitoring"],
      techStack: ["AWS", "Azure", "IAM", "Docker"]
    },
    {
      icon: <Activity size={24} className="text-rose-500" />,
      title: "LLMOps, Evaluation & QA",
      desc: "Measuring answer quality with RAGAS, tracing prompts and tokens in LangSmith, and validating APIs with pytest and CI/CD pipelines.",
      deliverables: ["RAGAS Evaluation Suites", "LangSmith Prompt Tracing", "Token & Latency Tracking", "pytest & GitHub Actions"],
      techStack: ["RAGAS", "LangSmith", "MLflow", "pytest"]
    }
  ];

  return (
    <motion.div
      className="py-16 sm:py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[96px] sm:pt-[118px]"
      {...PAGE_TRANSITION}
    >
      <div className="absolute top-[10%] left-[5%] w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] bg-secondary/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 space-y-16 sm:space-y-20">

        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] sm:text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
            Capabilities
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
            Generative AI Engineering Services
          </h2>
          <p className="text-text-muted mt-4 max-w-lg mx-auto text-xs md:text-sm leading-relaxed">
            End-to-end delivery of LLM applications, RAG pipelines, Agentic AI workflows, and secure AWS/Azure deployments.
          </p>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {services.map((serv, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                className="h-full p-6 sm:p-7 rounded-2xl sm:rounded-[28px] border border-neutral-300 dark:border-white/10 bg-white dark:bg-[#0b0f19] flex flex-col justify-between shadow-lg relative hover:border-primary/40 text-left group transition-colors"
                whileHover={{ y: -4 }}
              >
              <div className="space-y-5">
                <div className="p-3 w-fit rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10">
                  {serv.icon}
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-bold text-text-title font-display tracking-tight">
                    {serv.title}
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {serv.desc}
                  </p>
                </div>

                <div className="border-t border-neutral-200 dark:border-white/10 pt-4 space-y-2">
                  <span className="text-[9px] font-mono font-bold text-text-muted uppercase tracking-wider block">Key Deliverables:</span>
                  <div className="space-y-1.5">
                    {serv.deliverables.map((del) => (
                      <div key={del} className="flex items-center gap-2 text-[11px] text-neutral-700 dark:text-slate-300 font-medium">
                        <CheckCircle2 size={11} className="text-emerald-500 shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-200 dark:border-white/10 pt-4 mt-6 flex flex-wrap gap-1.5">
                {serv.techStack.map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.03] border border-neutral-300 dark:border-white/10 text-neutral-800 dark:text-slate-200 text-[9px] font-bold font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="border-t border-neutral-200 dark:border-white/10 pt-14">
          <div className="p-10 rounded-[32px] bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl text-left">
            <div className="space-y-2">
              <h3 className="text-lg font-bold font-display text-text-title">Planning an LLM or RAG system?</h3>
              <p className="text-xs text-text-muted max-w-md">Let&apos;s discuss your retrieval architecture, agent workflows, evaluation metrics, or AWS deployment.</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white text-xs font-bold shadow-md hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              Get In Touch
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
