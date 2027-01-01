import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Server, ShieldCheck, Database, Layers,
  Copy, Check, ArrowRight, ExternalLink
} from 'lucide-react';
import { PROFILE } from '../data/profileData';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'rag-pipeline' | 'multi-agent';
}

export default function ArchitectureModal({
  isOpen,
  onClose,
  defaultTab = 'rag-pipeline'
}: ArchitectureModalProps) {
  const [activeTab, setActiveTab] = useState<'rag-pipeline' | 'multi-agent'>(defaultTab);
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  const ragPipelineCode = `from langchain_aws import ChatBedrock, BedrockEmbeddings
from langchain_community.vectorstores import OpenSearchVectorSearch
from langsmith import traceable

@traceable(name="enterprise_rag_pipeline")
def answer_employee_query(query: str, user_role: str) -> dict:
    # 1. Role-aware hybrid retrieval (Amazon OpenSearch + metadata filter)
    docs = opensearch_store.similarity_search_with_score(
        query=query,
        k=8,
        pre_filter={"allowed_roles": user_role},
        search_type="hybrid_search",
    )
    # 2. Rerank top candidates for grounded context window
    top_chunks = reranker.compress_documents(docs, query=query)[:4]
    context = "\\n\\n".join(chunk.page_content for chunk in top_chunks)

    # 3. Grounded generation via Amazon Bedrock (Claude)
    response = bedrock_llm.invoke(
        grounded_prompt.format(context=context, question=query)
    )
    return {
        "answer": response.content,
        "sources": [c.metadata.get("source") for c in top_chunks],
    }`;

  const multiAgentCode = `from langgraph.graph import StateGraph, END
from typing import TypedDict, Literal

class AgentState(TypedDict):
    query: str
    department: Literal["hr", "finance", "ops"]
    history: list
    answer: str

graph = StateGraph(AgentState)
graph.add_node("supervisor", route_department_intent)
graph.add_node("hr_agent", run_faiss_hr_agent)
graph.add_node("finance_agent", run_chroma_finance_agent)
graph.add_node("ops_agent", run_ops_tool_agent)

graph.set_entry_point("supervisor")
graph.add_conditional_edges(
    "supervisor",
    lambda s: s["department"],
    {"hr": "hr_agent", "finance": "finance_agent", "ops": "ops_agent"},
)
for node in ("hr_agent", "finance_agent", "ops_agent"):
    graph.add_edge(node, END)

workflow = graph.compile()`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 pointer-events-auto">
          <motion.div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden border border-neutral-300 dark:border-white/15 shadow-[0_25px_80px_rgba(0,0,0,0.35)] dark:shadow-[0_25px_80px_rgba(0,0,0,0.85)] z-10 flex flex-col bg-white dark:bg-[#0b0f19] text-neutral-900 dark:text-text-main"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-neutral-50 dark:bg-white/[0.03] border-b border-neutral-200 dark:border-white/10 flex items-start sm:items-center justify-between gap-3 select-none">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="p-2 rounded-xl bg-primary/15 text-primary-hover dark:text-primary-light border border-primary/30 shrink-0">
                  <Layers size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white font-display">
                      GenAI System Architecture Blueprint
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[9px] sm:text-[10px] font-mono font-bold">
                      AWS &amp; FASTAPI
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-neutral-600 dark:text-text-muted truncate">
                    {PROFILE.name} · Python, LangChain, LangGraph, Amazon Bedrock &amp; OpenSearch
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-neutral-900 dark:bg-white/5 dark:hover:bg-white/10 dark:text-text-muted dark:hover:text-white border border-neutral-300 dark:border-white/10 transition cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            {/* Tab Selector */}
            <div className="p-2 bg-neutral-100 dark:bg-black/40 border-b border-neutral-200 dark:border-white/10 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2 text-[11px] sm:text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('rag-pipeline')}
                className={`py-2.5 px-4 rounded-xl border flex items-center justify-center gap-2 font-mono transition cursor-pointer ${
                  activeTab === 'rag-pipeline'
                    ? 'bg-white text-neutral-900 border-neutral-300 dark:bg-primary/20 dark:border-primary dark:text-white shadow-sm font-bold'
                    : 'bg-neutral-200/50 text-neutral-600 border-transparent dark:bg-white/[0.02] dark:border-white/5 dark:text-text-muted dark:hover:text-white font-medium'
                }`}
              >
                <Database size={14} className={activeTab === 'rag-pipeline' ? 'text-primary-hover dark:text-primary-light' : ''} />
                <span>01: Enterprise RAG Pipeline</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('multi-agent')}
                className={`py-2.5 px-4 rounded-xl border flex items-center justify-center gap-2 font-mono transition cursor-pointer ${
                  activeTab === 'multi-agent'
                    ? 'bg-white text-neutral-900 border-neutral-300 dark:bg-emerald-500/20 dark:border-emerald-500 dark:text-white shadow-sm font-bold'
                    : 'bg-neutral-200/50 text-neutral-600 border-transparent dark:bg-white/[0.02] dark:border-white/5 dark:text-text-muted dark:hover:text-white font-medium'
                }`}
              >
                <Server size={14} className={activeTab === 'multi-agent' ? 'text-emerald-600 dark:text-emerald-400' : ''} />
                <span>02: Multi-Agent LangGraph</span>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-left">
              {activeTab === 'rag-pipeline' ? (
                <div className="space-y-6">
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/10 space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-cyan-700 dark:text-primary-light font-bold">
                        Pentagram Infotech · Enterprise Teams Chatbot
                      </span>
                      <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                        RAGAS + LangSmith
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                      Amazon Bedrock, OpenSearch Hybrid Search &amp; Serverless AWS Gateway
                    </h4>
                    <p className="text-xs text-neutral-700 dark:text-text-muted leading-relaxed">
                      End-to-end RAG architecture covering ingestion, chunking, embeddings, metadata filtering, hybrid and semantic search, reranking, and context retrieval — secured with Amazon Cognito SSO and AWS IAM role-based access control.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-900 text-slate-100 border border-neutral-700 dark:border-white/10 space-y-3 font-mono text-xs">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">Production Request Flow</span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
                      <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30">
                        <div className="text-cyan-400 font-bold mb-1">TEAMS &amp; API LAYER</div>
                        <div className="text-[11px] text-slate-300">AWS Lambda + API Gateway</div>
                        <div className="text-[10px] text-emerald-400 mt-1">Cognito SSO + IAM RBAC</div>
                      </div>
                      <div className="flex flex-col items-center justify-center text-primary-light text-[10px]">
                        <span>Hybrid Search &amp; Rerank</span>
                        <ArrowRight size={16} className="my-1 hidden md:block" />
                        <span>Amazon OpenSearch</span>
                      </div>
                      <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30">
                        <div className="text-purple-300 font-bold mb-1">LLM &amp; MONITORING</div>
                        <div className="text-[11px] text-slate-300">Amazon Bedrock + LangChain</div>
                        <div className="text-[10px] text-amber-400 mt-1">LangSmith + CloudWatch</div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-neutral-700 dark:border-white/10 bg-black/90">
                    <div className="px-4 py-2 bg-white/[0.04] border-b border-white/10 flex items-center justify-between text-xs font-mono">
                      <span className="text-amber-400 uppercase font-bold">rag_pipeline.py</span>
                      <button
                        type="button"
                        onClick={() => copyCode(ragPipelineCode, 'rag')}
                        className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white transition cursor-pointer"
                      >
                        {copiedSnippet === 'rag' ? (
                          <>
                            <Check size={12} className="text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-[11px] sm:text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed">
                      <code>{ragPipelineCode}</code>
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/10 space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold">
                        Enterprise Multi-Agent Assistant
                      </span>
                      <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                        HR · Finance · Operations
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                      LangGraph &amp; AutoGen Multi-Agent Orchestration with Tool Calling
                    </h4>
                    <p className="text-xs text-neutral-700 dark:text-text-muted leading-relaxed">
                      Routes user requests to specialized domain agents across HR, Finance, and Operations with function calling, conversation memory, and tuned FAISS/ChromaDB RAG retrieval — served via FastAPI and Docker on AWS Bedrock with S3 and IAM access control.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-900 text-slate-100 border border-neutral-700 dark:border-white/10 space-y-2 text-xs font-mono">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">Agent Execution Flow</span>
                    <div className="space-y-2 text-[11px] leading-relaxed">
                      {[
                        { n: '1', color: 'bg-emerald-500/20 text-emerald-400', text: 'FastAPI receives query with conversation memory and authenticated IAM scope.' },
                        { n: '2', color: 'bg-cyan-500/20 text-cyan-400', text: 'LangGraph supervisor classifies intent and routes to HR, Finance, or Operations agent.' },
                        { n: '3', color: 'bg-purple-500/20 text-purple-300', text: 'Selected agent queries FAISS / ChromaDB with tuned chunking and Top-K or invokes backend tools.' },
                        { n: '4', color: 'bg-amber-500/20 text-amber-400', text: 'AWS Bedrock synthesizes a grounded answer, updates memory, and logs telemetry.' },
                      ].map((step) => (
                        <div key={step.n} className="p-2 rounded bg-white/[0.04] border border-white/5 flex items-center gap-2">
                          <span className={`w-5 h-5 rounded-full ${step.color} flex items-center justify-center font-bold text-[10px] shrink-0`}>{step.n}</span>
                          <span>{step.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-neutral-700 dark:border-white/10 bg-black/90">
                    <div className="px-4 py-2 bg-white/[0.04] border-b border-white/10 flex items-center justify-between text-xs font-mono">
                      <span className="text-amber-400 uppercase font-bold">multi_agent_graph.py</span>
                      <button
                        type="button"
                        onClick={() => copyCode(multiAgentCode, 'agent')}
                        className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white transition cursor-pointer"
                      >
                        {copiedSnippet === 'agent' ? (
                          <>
                            <Check size={12} className="text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-[11px] sm:text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed">
                      <code>{multiAgentCode}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-3 bg-neutral-100 dark:bg-black/40 border-t border-neutral-200 dark:border-white/10 flex flex-col xs:flex-row sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-neutral-600 dark:text-text-muted">
              <span className="text-[11px] font-mono flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400" />
                RBAC · Guardrails · LangSmith Tracing
              </span>
              <a
                href="#/projects"
                onClick={onClose}
                className="flex items-center gap-1 text-cyan-700 dark:text-primary-light hover:text-neutral-900 dark:hover:text-white font-medium transition cursor-pointer"
              >
                <span>View Projects Showcase</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
