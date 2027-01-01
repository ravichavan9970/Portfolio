import { motion } from 'framer-motion';
import {
  Bot, Layers, Database, Server, Cloud, Activity, HardDrive, CheckSquare, CheckCircle2
} from 'lucide-react';
import { Reveal, StaggerGrid, StaggerItem, EASE_SMOOTH, PAGE_TRANSITION } from '../components/MotionPrimitives';
import { SKILL_GROUPS } from '../data/profileData';

const groupIcons: Record<string, React.ReactNode> = {
  'genai-llm': <Bot size={18} className="text-purple-500" />,
  'frameworks-models': <Layers size={18} className="text-cyan-500" />,
  'rag-vector': <Database size={18} className="text-emerald-500" />,
  'backend-apis': <Server size={18} className="text-sky-500" />,
  'cloud-security': <Cloud size={18} className="text-amber-500" />,
  'llmops-devops': <Activity size={18} className="text-rose-500" />,
  'databases-data': <HardDrive size={18} className="text-indigo-500" />,
  'testing-practices': <CheckSquare size={18} className="text-teal-500" />,
};

const appliedUsage = [
  {
    tech: "Amazon Bedrock, LangChain & OpenSearch",
    project: "Pentagram Infotech (Teams Bot)",
    usage: "Built and deployed an enterprise Generative AI chatbot on Microsoft Teams answering internal employee questions from company knowledge in plain language."
  },
  {
    tech: "AWS Lambda, API Gateway, Cognito & IAM",
    project: "Enterprise Security & Serverless",
    usage: "Developed serverless request routing with Amazon Cognito SSO and AWS IAM role-based access control using least-privilege permissions."
  },
  {
    tech: "RAGAS & LangSmith",
    project: "Evaluation & Observability",
    usage: "Evaluated RAG quality with RAGAS and traced prompts, retrieval steps, model calls, token usage, latency, and errors with LangSmith and CloudWatch."
  },
  {
    tech: "LangGraph, AutoGen, FAISS & ChromaDB",
    project: "Multi-Agent Knowledge Assistant",
    usage: "Routed tasks and tools across HR, Finance, and Operations agents with tuned chunking, Top-K retrieval, function calling, and conversation memory."
  },
  {
    tech: "Azure OpenAI, FastAPI & Docker",
    project: "GenAI Customer Support Chatbot",
    usage: "Implemented grounded prompt templates for out-of-scope handling, tuned chunk size/overlap/Top-K, and deployed validated FastAPI services on Azure."
  },
  {
    tech: "Python, NLP, Embeddings & Streamlit",
    project: "Knowledge Assistant",
    usage: "Created reusable Python modules for document loading, cleaning, chunking, semantic search, and an interactive Streamlit chat interface."
  }
];

export default function SkillsPage() {
  return (
    <motion.div
      className="py-16 sm:py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[96px] sm:pt-[118px]"
      {...PAGE_TRANSITION}
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[360px] sm:w-[550px] h-[360px] sm:h-[550px] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 space-y-16 sm:space-y-20">

        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] sm:text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
            Key Skills
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
            Generative AI, RAG &amp; Cloud Expertise
          </h2>
          <p className="text-text-muted mt-4 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
            Production tooling across LLMs, Agentic AI orchestration, vector databases, Python backends, AWS/Azure security, LLMOps, and testing.
          </p>
        </Reveal>

        <StaggerGrid stagger={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
          {SKILL_GROUPS.map((group) => (
            <StaggerItem key={group.id}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                className="h-full flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 text-left shadow-sm transition-colors hover:border-primary/40"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-neutral-200 dark:border-white/10">
                    <div className="p-2 rounded-lg bg-neutral-100 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 shrink-0">
                      {groupIcons[group.id]}
                    </div>
                    <h3 className="text-xs font-bold text-text-title font-display uppercase tracking-wider leading-snug">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 sm:px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.08] text-[10px] font-mono font-semibold text-neutral-800 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-neutral-200 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-text-muted">
                  <span>{group.skills.length} skills</span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                    <CheckCircle2 size={11} /> Production
                  </span>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="border-t border-neutral-200 dark:border-white/10 pt-14 sm:pt-16">
          <div className="max-w-5xl mx-auto space-y-8 sm:space-y-10">
            <Reveal className="text-center max-w-xl mx-auto">
              <h3 className="text-xl md:text-2xl font-bold font-display text-text-title">
                Applied in Production &amp; Projects
              </h3>
              <p className="text-xs text-text-muted mt-2">
                How these frameworks, vector stores, and cloud services work together in real deployments.
              </p>
            </Reveal>

            <StaggerGrid stagger={0.05} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {appliedUsage.map((item, idx) => (
                <StaggerItem key={idx}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="h-full p-5 rounded-2xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 text-left shadow-sm space-y-2.5 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <span className="text-[11px] font-bold text-neutral-900 dark:text-white font-mono bg-neutral-100 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 px-2.5 py-0.5 rounded">
                        {item.tech}
                      </span>
                      <span className="text-[10px] text-primary-light font-mono font-bold">
                        {item.project}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {item.usage}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
