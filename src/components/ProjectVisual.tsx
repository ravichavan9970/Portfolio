import {
  Bot, FileText, Database, ShieldCheck, Layers,
  MessageSquare, Cpu, Search, Sparkles, Lock, ArrowRight, CheckCircle2
} from 'lucide-react';
import type { ProjectVisualVariant } from '../data/profileData';

interface ProjectVisualProps {
  variant: ProjectVisualVariant;
  mode?: 'preview' | 'architecture';
  className?: string;
}

export default function ProjectVisual({ variant, mode = 'preview', className = '' }: ProjectVisualProps) {
  if (variant === 'multi-agent') {
    if (mode === 'architecture') {
      return (
        <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-5 flex flex-col justify-between font-mono ${className}`}>
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[10px]">
            <span className="text-purple-300 font-bold flex items-center gap-1.5">
              <Layers size={12} /> LANGGRAPH + AUTOGEN TOPOLOGY
            </span>
            <span className="text-emerald-400">IAM · S3 · BEDROCK</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 my-3 items-center text-center">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 space-y-1">
              <MessageSquare size={14} className="mx-auto text-purple-300" />
              <div className="text-[10px] font-bold text-white">FastAPI</div>
              <div className="text-[8px] text-slate-400">Memory & Auth</div>
            </div>
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 space-y-1">
              <Bot size={14} className="mx-auto text-cyan-300" />
              <div className="text-[10px] font-bold text-white">Supervisor</div>
              <div className="text-[8px] text-slate-400">LangGraph Router</div>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
              <ShieldCheck size={14} className="mx-auto text-emerald-300" />
              <div className="text-[10px] font-bold text-white">AWS Bedrock</div>
              <div className="text-[8px] text-slate-400">S3 + IAM RBAC</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[9px]">
            {[
              { name: 'HR Agent', store: 'FAISS Top-K', color: 'border-pink-500/30 bg-pink-500/10 text-pink-300' },
              { name: 'Finance Agent', store: 'ChromaDB RAG', color: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
              { name: 'Ops Agent', store: 'Tool Calling', color: 'border-sky-500/30 bg-sky-500/10 text-sky-300' },
            ].map((node) => (
              <div key={node.name} className={`p-2 rounded-lg border text-center ${node.color}`}>
                <div className="font-bold">{node.name}</div>
                <div className="text-[8px] text-slate-300 mt-0.5">{node.store}</div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[9px] text-slate-400">
            <span className="flex items-center gap-1"><Database size={10} className="text-cyan-400" /> Tuned Chunking &amp; Top-K</span>
            <span className="flex items-center gap-1"><Lock size={10} className="text-emerald-400" /> Dockerized Container</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-4 sm:p-5 flex flex-col justify-between font-mono ${className}`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px]">
          <div className="flex items-center gap-1.5 text-white font-bold">
            <Bot size={13} className="text-purple-400" />
            <span>Multi-Agent Assistant</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[8px] font-bold">
            3 AGENTS ONLINE
          </span>
        </div>

        <div className="space-y-2.5 my-2 flex-1 flex flex-col justify-center">
          <div className="self-end max-w-[82%] px-3 py-2 rounded-xl rounded-tr-sm bg-purple-600/25 border border-purple-400/30 text-[10px] text-slate-100 font-sans">
            Check leave carry-forward policy and Q4 vendor approval SLA.
          </div>

          <div className="flex items-center gap-1.5 text-[8px] text-cyan-300">
            <Sparkles size={10} />
            <span>LangGraph Router → HR Agent + Finance Agent → FAISS &amp; ChromaDB</span>
          </div>

          <div className="max-w-[90%] px-3 py-2.5 rounded-xl rounded-tl-sm bg-white/[0.04] border border-white/10 text-[10px] text-slate-200 font-sans space-y-1.5">
            <p className="leading-snug">
              Retrieved grounded excerpts from <span className="text-cyan-300 font-mono text-[9px]">HR_Policy_v4</span> and <span className="text-amber-300 font-mono text-[9px]">Finance_SOP</span> via Top-K RAG search.
            </p>
            <div className="flex flex-wrap gap-1.5 font-mono text-[8px]">
              <span className="px-1.5 py-0.5 rounded bg-pink-500/15 text-pink-300 border border-pink-500/30">HR Tool</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">Finance Tool</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">IAM Verified</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-[8px] text-slate-400">
          <div className="px-2 py-1 rounded bg-white/[0.03] border border-white/5 text-center text-slate-200">HR</div>
          <div className="px-2 py-1 rounded bg-white/[0.03] border border-white/5 text-center text-slate-200">Finance</div>
          <div className="px-2 py-1 rounded bg-white/[0.03] border border-white/5 text-center text-slate-200">Operations</div>
        </div>
      </div>
    );
  }

  if (variant === 'support-chatbot') {
    if (mode === 'architecture') {
      return (
        <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-5 flex flex-col justify-between font-mono ${className}`}>
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[10px]">
            <span className="text-cyan-300 font-bold flex items-center gap-1.5">
              <Database size={12} /> AZURE OPENAI RAG PIPELINE
            </span>
            <span className="text-sky-300">FASTAPI · DOCKER</span>
          </div>

          <div className="space-y-2.5 my-2">
            {[
              { step: '01', label: 'Document Cleaning & Chunking', detail: 'Tuned chunk size, overlap & metadata', icon: FileText, color: 'text-sky-300' },
              { step: '02', label: 'Embeddings & Vector Index', detail: 'Top-K semantic retrieval over KB', icon: Search, color: 'text-cyan-300' },
              { step: '03', label: 'Grounded Prompt Template', detail: 'Azure OpenAI + out-of-scope guardrails', icon: ShieldCheck, color: 'text-emerald-300' },
              { step: '04', label: 'FastAPI REST Service', detail: 'Memory, validation, logging & Azure Docker', icon: Cpu, color: 'text-purple-300' },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.step} className="flex items-center gap-3 p-2 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className={`text-[9px] font-bold ${row.color}`}>{row.step}</span>
                  <Icon size={13} className={`${row.color} shrink-0`} />
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-white truncate">{row.label}</div>
                    <div className="text-[8px] text-slate-400 truncate">{row.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[9px] text-slate-400">
            <span>Validation · Error Handling · Logs</span>
            <span className="text-emerald-400">Azure Container Ready</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-4 sm:p-5 flex flex-col justify-between font-mono ${className}`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px]">
          <div className="flex items-center gap-1.5 text-white font-bold">
            <MessageSquare size={13} className="text-cyan-400" />
            <span>GenAI Support Chatbot</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300 text-[8px] font-bold">
            AZURE OPENAI
          </span>
        </div>

        <div className="space-y-2.5 my-2 flex-1 flex flex-col justify-center">
          <div className="self-end max-w-[82%] px-3 py-2 rounded-xl rounded-tr-sm bg-sky-600/25 border border-sky-400/30 text-[10px] text-slate-100 font-sans">
            How do I reset my account credentials securely?
          </div>

          <div className="max-w-[90%] px-3 py-2 rounded-xl rounded-tl-sm bg-white/[0.04] border border-white/10 text-[10px] text-slate-200 font-sans space-y-1.5">
            <p className="leading-snug">
              Grounded answer retrieved strictly from your company knowledge base with conversation memory enabled.
            </p>
            <div className="flex items-center gap-1.5 text-[8px] font-mono text-emerald-300">
              <CheckCircle2 size={10} />
              <span>KB Grounded · Out-of-scope guardrail active</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[8px] text-slate-400 bg-white/[0.02] border border-white/5 rounded-lg px-2.5 py-1.5">
            <Search size={10} className="text-cyan-400 shrink-0" />
            <span>Top-K Vector Search → FastAPI Validation → Structured Logs</span>
          </div>
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[8px] text-slate-400">
          <span>LangChain + RAG</span>
          <span className="text-cyan-300 flex items-center gap-1">Docker on Azure <ArrowRight size={9} /></span>
        </div>
      </div>
    );
  }

  // knowledge-assistant
  if (mode === 'architecture') {
    return (
      <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-5 flex flex-col justify-between font-mono ${className}`}>
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[10px]">
          <span className="text-emerald-300 font-bold flex items-center gap-1.5">
            <Cpu size={12} /> MODULAR PYTHON RAG WORKFLOW
          </span>
          <span className="text-rose-300">STREAMLIT UI</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 my-3">
          {[
            { title: 'Document Loader', desc: 'Reusable ingestion utilities', color: 'border-emerald-500/30 bg-emerald-500/10' },
            { title: 'Text Cleaner', desc: 'Normalization & noise removal', color: 'border-cyan-500/30 bg-cyan-500/10' },
            { title: 'Chunking Module', desc: 'Knowledge base preparation', color: 'border-purple-500/30 bg-purple-500/10' },
            { title: 'Semantic Search', desc: 'Vector embeddings & context', color: 'border-amber-500/30 bg-amber-500/10' },
          ].map((m) => (
            <div key={m.title} className={`p-3 rounded-xl border ${m.color}`}>
              <div className="text-[10px] font-bold text-white">{m.title}</div>
              <div className="text-[8px] text-slate-300 mt-1">{m.desc}</div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[9px] text-slate-400">
          <span>Tested: Queries · Retrieval · Errors</span>
          <span className="text-emerald-400">Python · NLP · RAG</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-4 sm:p-5 flex flex-col justify-between font-mono ${className}`}>
      <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px]">
        <div className="flex items-center gap-1.5 text-white font-bold">
          <Sparkles size={13} className="text-emerald-400" />
          <span>Streamlit Knowledge Assistant</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[8px] font-bold">
          SEMANTIC RAG
        </span>
      </div>

      <div className="grid grid-cols-12 gap-2.5 my-2 flex-1 items-stretch">
        <div className="col-span-4 rounded-xl bg-white/[0.03] border border-white/10 p-2.5 flex flex-col justify-between text-[8px]">
          <div className="space-y-1.5">
            <div className="text-slate-400 font-bold uppercase">KB Pipeline</div>
            <div className="flex items-center gap-1 text-emerald-300"><CheckCircle2 size={9} /> Loaded</div>
            <div className="flex items-center gap-1 text-emerald-300"><CheckCircle2 size={9} /> Cleaned</div>
            <div className="flex items-center gap-1 text-emerald-300"><CheckCircle2 size={9} /> Chunked</div>
            <div className="flex items-center gap-1 text-cyan-300"><CheckCircle2 size={9} /> Embedded</div>
          </div>
          <div className="text-[7px] text-slate-500 pt-2 border-t border-white/5">Vector DB Ready</div>
        </div>

        <div className="col-span-8 rounded-xl bg-white/[0.03] border border-white/10 p-2.5 flex flex-col justify-between gap-2">
          <div className="space-y-1.5 font-sans text-[9px]">
            <div className="px-2 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/25 text-slate-100">
              What context matches this support query?
            </div>
            <div className="px-2 py-1.5 rounded-lg bg-black/40 border border-white/10 text-slate-300">
              Semantic search retrieved the highest-relevance chunks to generate a clear, grounded reply.
            </div>
          </div>
          <div className="text-[8px] text-slate-400 flex items-center justify-between pt-1 border-t border-white/5">
            <span>QA: Error cases tested</span>
            <span className="text-emerald-400">Streamlit</span>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[8px] text-slate-400">
        <span>Reusable Python Components</span>
        <span className="text-emerald-300">NLP · Embeddings · LLM</span>
      </div>
    </div>
  );
}
