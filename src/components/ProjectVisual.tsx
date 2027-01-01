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
        <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-3.5 sm:p-5 flex flex-col justify-between gap-2 font-mono ${className}`}>
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[9px] sm:text-[10px]">
            <span className="text-purple-300 font-bold flex items-center gap-1.5 min-w-0 truncate">
              <Layers size={12} className="shrink-0" /> LANGGRAPH + AUTOGEN
            </span>
            <span className="text-emerald-400 shrink-0">IAM · S3 · BEDROCK</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 my-1 items-stretch text-center">
            <div className="p-2 sm:p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 space-y-1 min-w-0">
              <MessageSquare size={13} className="mx-auto text-purple-300" />
              <div className="text-[9px] sm:text-[10px] font-bold text-white truncate">FastAPI</div>
              <div className="text-[7px] sm:text-[8px] text-slate-400 truncate">Memory &amp; Auth</div>
            </div>
            <div className="p-2 sm:p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 space-y-1 min-w-0">
              <Bot size={13} className="mx-auto text-cyan-300" />
              <div className="text-[9px] sm:text-[10px] font-bold text-white truncate">Supervisor</div>
              <div className="text-[7px] sm:text-[8px] text-slate-400 truncate">Router Graph</div>
            </div>
            <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-1 min-w-0">
              <ShieldCheck size={13} className="mx-auto text-emerald-300" />
              <div className="text-[9px] sm:text-[10px] font-bold text-white truncate">Bedrock</div>
              <div className="text-[7px] sm:text-[8px] text-slate-400 truncate">S3 + IAM</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-[8px] sm:text-[9px]">
            {[
              { name: 'HR Agent', store: 'FAISS Top-K', color: 'border-pink-500/30 bg-pink-500/10 text-pink-300' },
              { name: 'Finance', store: 'ChromaDB', color: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
              { name: 'Ops Agent', store: 'Tool Calling', color: 'border-sky-500/30 bg-sky-500/10 text-sky-300' },
            ].map((node) => (
              <div key={node.name} className={`p-1.5 sm:p-2 rounded-lg border text-center min-w-0 ${node.color}`}>
                <div className="font-bold truncate">{node.name}</div>
                <div className="text-[7px] sm:text-[8px] text-slate-300 mt-0.5 truncate">{node.store}</div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[8px] sm:text-[9px] text-slate-400">
            <span className="flex items-center gap-1"><Database size={10} className="text-cyan-400 shrink-0" /> Tuned Top-K RAG</span>
            <span className="flex items-center gap-1"><Lock size={10} className="text-emerald-400 shrink-0" /> Dockerized</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-3.5 sm:p-5 flex flex-col justify-between gap-2 font-mono ${className}`}>
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[9px] sm:text-[10px]">
          <div className="flex items-center gap-1.5 text-white font-bold min-w-0 truncate">
            <Bot size={13} className="text-purple-400 shrink-0" />
            <span className="truncate">Multi-Agent Assistant</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[8px] font-bold shrink-0">
            3 AGENTS
          </span>
        </div>

        <div className="space-y-2 flex-1 flex flex-col justify-center">
          <div className="self-end max-w-[90%] px-3 py-2 rounded-xl rounded-tr-sm bg-purple-600/25 border border-purple-400/30 text-[10px] text-slate-100 font-sans">
            Check leave carry-forward policy and Q4 vendor approval SLA.
          </div>

          <div className="flex items-center gap-1.5 text-[8px] text-cyan-300">
            <Sparkles size={10} className="shrink-0" />
            <span className="truncate">LangGraph Router → HR &amp; Finance → FAISS / ChromaDB</span>
          </div>

          <div className="max-w-[95%] px-3 py-2 rounded-xl rounded-tl-sm bg-white/[0.04] border border-white/10 text-[10px] text-slate-200 font-sans space-y-1.5">
            <p className="leading-snug">
              Retrieved grounded excerpts from <span className="text-cyan-300 font-mono text-[9px]">HR_Policy</span> and <span className="text-amber-300 font-mono text-[9px]">Finance_SOP</span> via Top-K RAG.
            </p>
            <div className="flex flex-wrap gap-1 font-mono text-[8px]">
              <span className="px-1.5 py-0.5 rounded bg-pink-500/15 text-pink-300 border border-pink-500/30">HR Tool</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">Finance Tool</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">IAM Verified</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-2 border-t border-white/10 text-[8px] text-slate-400">
          <div className="px-2 py-1 rounded bg-white/[0.03] border border-white/5 text-center text-slate-200 truncate">HR</div>
          <div className="px-2 py-1 rounded bg-white/[0.03] border border-white/5 text-center text-slate-200 truncate">Finance</div>
          <div className="px-2 py-1 rounded bg-white/[0.03] border border-white/5 text-center text-slate-200 truncate">Operations</div>
        </div>
      </div>
    );
  }

  if (variant === 'support-chatbot') {
    if (mode === 'architecture') {
      return (
        <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-3.5 sm:p-5 flex flex-col justify-between gap-2 font-mono ${className}`}>
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[9px] sm:text-[10px]">
            <span className="text-cyan-300 font-bold flex items-center gap-1.5 min-w-0 truncate">
              <Database size={12} className="shrink-0" /> AZURE OPENAI RAG
            </span>
            <span className="text-sky-300 shrink-0">FASTAPI · DOCKER</span>
          </div>

          <div className="space-y-2 my-1">
            {[
              { step: '01', label: 'Document Cleaning & Chunking', detail: 'Tuned chunk size, overlap & metadata', icon: FileText, color: 'text-sky-300' },
              { step: '02', label: 'Embeddings & Vector Index', detail: 'Top-K semantic retrieval over KB', icon: Search, color: 'text-cyan-300' },
              { step: '03', label: 'Grounded Prompt Template', detail: 'Out-of-scope guardrails & Azure OpenAI', icon: ShieldCheck, color: 'text-emerald-300' },
              { step: '04', label: 'FastAPI REST Service', detail: 'Memory, validation, logs & Docker', icon: Cpu, color: 'text-purple-300' },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.step} className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.03] border border-white/10 min-w-0">
                  <span className={`text-[9px] font-bold shrink-0 ${row.color}`}>{row.step}</span>
                  <Icon size={13} className={`${row.color} shrink-0`} />
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] font-bold text-white truncate">{row.label}</div>
                    <div className="text-[8px] text-slate-400 truncate">{row.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[8px] sm:text-[9px] text-slate-400">
            <span>Validation · Error Handling</span>
            <span className="text-emerald-400">Azure Container Ready</span>
          </div>
        </div>
      );
    }

    return (
      <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-3.5 sm:p-5 flex flex-col justify-between gap-2 font-mono ${className}`}>
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[9px] sm:text-[10px]">
          <div className="flex items-center gap-1.5 text-white font-bold min-w-0 truncate">
            <MessageSquare size={13} className="text-cyan-400 shrink-0" />
            <span className="truncate">GenAI Support Chatbot</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300 text-[8px] font-bold shrink-0">
            AZURE OPENAI
          </span>
        </div>

        <div className="space-y-2 flex-1 flex flex-col justify-center">
          <div className="self-end max-w-[90%] px-3 py-2 rounded-xl rounded-tr-sm bg-sky-600/25 border border-sky-400/30 text-[10px] text-slate-100 font-sans">
            How do I reset my account credentials securely?
          </div>

          <div className="max-w-[95%] px-3 py-2 rounded-xl rounded-tl-sm bg-white/[0.04] border border-white/10 text-[10px] text-slate-200 font-sans space-y-1.5">
            <p className="leading-snug">
              Grounded answer retrieved strictly from your company knowledge base with conversation memory enabled.
            </p>
            <div className="flex items-center gap-1.5 text-[8px] font-mono text-emerald-300">
              <CheckCircle2 size={10} className="shrink-0" />
              <span>KB Grounded · Guardrail active</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[8px] text-slate-400 bg-white/[0.02] border border-white/5 rounded-lg px-2.5 py-1.5">
            <Search size={10} className="text-cyan-400 shrink-0" />
            <span className="truncate">Top-K Vector Search → FastAPI → Logs</span>
          </div>
        </div>

        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[8px] text-slate-400">
          <span>LangChain + RAG</span>
          <span className="text-cyan-300 flex items-center gap-1">Docker on Azure <ArrowRight size={9} /></span>
        </div>
      </div>
    );
  }

  // knowledge-assistant
  if (mode === 'architecture') {
    return (
      <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-3.5 sm:p-5 flex flex-col justify-between gap-2 font-mono ${className}`}>
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[9px] sm:text-[10px]">
          <span className="text-emerald-300 font-bold flex items-center gap-1.5 min-w-0 truncate">
            <Cpu size={12} className="shrink-0" /> PYTHON RAG WORKFLOW
          </span>
          <span className="text-rose-300 shrink-0">STREAMLIT UI</span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-2.5 my-1">
          {[
            { title: 'Document Loader', desc: 'Reusable ingestion', color: 'border-emerald-500/30 bg-emerald-500/10' },
            { title: 'Text Cleaner', desc: 'Noise removal', color: 'border-cyan-500/30 bg-cyan-500/10' },
            { title: 'Chunking Module', desc: 'KB preparation', color: 'border-purple-500/30 bg-purple-500/10' },
            { title: 'Semantic Search', desc: 'Vector context', color: 'border-amber-500/30 bg-amber-500/10' },
          ].map((m) => (
            <div key={m.title} className={`p-2.5 sm:p-3 rounded-xl border min-w-0 ${m.color}`}>
              <div className="text-[9px] sm:text-[10px] font-bold text-white truncate">{m.title}</div>
              <div className="text-[8px] text-slate-300 mt-1 truncate">{m.desc}</div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[8px] sm:text-[9px] text-slate-400">
          <span>Queries · Retrieval · QA</span>
          <span className="text-emerald-400">Python · NLP · RAG</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full bg-[#090d1a] text-slate-100 p-3.5 sm:p-5 flex flex-col justify-between gap-2 font-mono ${className}`}>
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[9px] sm:text-[10px]">
        <div className="flex items-center gap-1.5 text-white font-bold min-w-0 truncate">
          <Sparkles size={13} className="text-emerald-400 shrink-0" />
          <span className="truncate">Knowledge Assistant</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[8px] font-bold shrink-0">
          STREAMLIT
        </span>
      </div>

      <div className="grid grid-cols-12 gap-2 my-1 flex-1 items-stretch">
        <div className="col-span-5 sm:col-span-4 rounded-xl bg-white/[0.03] border border-white/10 p-2 flex flex-col justify-between text-[8px] min-w-0">
          <div className="space-y-1.5">
            <div className="text-slate-400 font-bold uppercase truncate">KB Pipeline</div>
            <div className="flex items-center gap-1 text-emerald-300"><CheckCircle2 size={9} className="shrink-0" /> Loaded</div>
            <div className="flex items-center gap-1 text-emerald-300"><CheckCircle2 size={9} className="shrink-0" /> Cleaned</div>
            <div className="flex items-center gap-1 text-emerald-300"><CheckCircle2 size={9} className="shrink-0" /> Chunked</div>
            <div className="flex items-center gap-1 text-cyan-300"><CheckCircle2 size={9} className="shrink-0" /> Embedded</div>
          </div>
          <div className="text-[7px] text-slate-500 pt-1.5 border-t border-white/5 truncate">Vector DB</div>
        </div>

        <div className="col-span-7 sm:col-span-8 rounded-xl bg-white/[0.03] border border-white/10 p-2 flex flex-col justify-between gap-2 min-w-0">
          <div className="space-y-1.5 font-sans text-[9px]">
            <div className="px-2 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/25 text-slate-100 leading-snug">
              What context matches this support query?
            </div>
            <div className="px-2 py-1.5 rounded-lg bg-black/40 border border-white/10 text-slate-300 leading-snug">
              Semantic search retrieved relevant chunks for a grounded reply.
            </div>
          </div>
          <div className="text-[7px] sm:text-[8px] text-slate-400 flex items-center justify-between gap-1 pt-1 border-t border-white/5">
            <span className="truncate">Error cases tested</span>
            <span className="text-emerald-400 shrink-0">RAG</span>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[8px] text-slate-400">
        <span>Reusable Python Modules</span>
        <span className="text-emerald-300">NLP · Embeddings</span>
      </div>
    </div>
  );
}
