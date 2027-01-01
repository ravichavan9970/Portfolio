import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers, Database, CheckSquare, Cloud, ArrowRight, Search,
  ShieldCheck, CheckCircle2, Cpu
} from 'lucide-react';
import ProjectModal, { type ProjectModalData } from '../components/ProjectModal';
import ProjectVisual from '../components/ProjectVisual';
import { Reveal, EASE_SMOOTH, PAGE_TRANSITION } from '../components/MotionPrimitives';
import { PROJECTS, type PortfolioProject } from '../data/profileData';

type ProjectTab = 'preview' | 'architecture' | 'details' | 'roadmap';

const accentStyles = [
  {
    border: 'border-purple-500',
    label: 'text-purple-600 dark:text-purple-400',
    button: 'bg-gradient-to-r from-purple-600 to-indigo-600 shadow-purple-500/20',
    tabActive: 'bg-purple-500/15 border-purple-500/40 text-purple-700 dark:text-purple-300',
    dot: 'bg-purple-400',
  },
  {
    border: 'border-cyan-500',
    label: 'text-cyan-700 dark:text-cyan-400',
    button: 'bg-gradient-to-r from-cyan-600 to-blue-600 shadow-cyan-500/20',
    tabActive: 'bg-cyan-500/15 border-cyan-500/40 text-cyan-800 dark:text-cyan-300',
    dot: 'bg-cyan-400',
  },
  {
    border: 'border-emerald-500',
    label: 'text-emerald-700 dark:text-emerald-400',
    button: 'bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-500/20',
    tabActive: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-300',
    dot: 'bg-emerald-400',
  }
];

function ProjectSpotlight({
  project,
  index,
  onOpenModal
}: {
  project: PortfolioProject;
  index: number;
  onOpenModal: (p: PortfolioProject) => void;
}) {
  const [activeTab, setActiveTab] = useState<ProjectTab>('preview');
  const style = accentStyles[index % accentStyles.length];

  return (
    <Reveal
      delay={index * 0.05}
      className="space-y-6 sm:space-y-8 max-w-6xl mx-auto border-b border-neutral-200 dark:border-white/10 pb-14 sm:pb-16 last:border-b-0 last:pb-0"
    >
      <div className={`text-left border-l-4 ${style.border} pl-3.5 sm:pl-4`}>
        <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${style.label}`}>
          Project Spotlight 0{index + 1} · {project.status}
        </span>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-display text-text-title mt-1 leading-snug">
          {project.title}
        </h3>
        <p className="text-[11px] sm:text-xs font-mono text-text-muted mt-1">{project.tagline}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        <div className="lg:col-span-5 space-y-4 sm:space-y-5 text-left min-w-0">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.03] border border-neutral-300 dark:border-white/10 text-neutral-800 dark:text-slate-200 text-[10px] font-bold font-mono"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
            {project.desc}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.highlights.map((feat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="p-3.5 rounded-xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 space-y-1 shadow-sm"
              >
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <h5 className="text-[11px] font-bold text-text-title font-display leading-tight">
                    {feat.title}
                  </h5>
                </div>
                <p className="text-[10px] text-text-muted leading-snug">{feat.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenModal(project)}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-bold shadow-md transition-colors cursor-pointer ${style.button}`}
            >
              View Case Study Details
              <ArrowRight size={13} />
            </motion.button>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-4 border-b border-neutral-200 dark:border-white/10 pb-2">
            {[
              { id: 'preview' as const, label: 'Preview', icon: <Layers size={12} /> },
              { id: 'architecture' as const, label: 'Architecture', icon: <Database size={12} /> },
              { id: 'details' as const, label: 'Implementation', icon: <CheckSquare size={12} /> },
              { id: 'roadmap' as const, label: 'Pipeline', icon: <Cloud size={12} /> },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-bold rounded-lg transition-colors border cursor-pointer ${
                  activeTab === tab.id
                    ? `${style.tabActive} shadow-sm`
                    : 'text-text-muted border-transparent hover:text-text-title'
                }`}
              >
                {tab.icon}
                {tab.label}
              </motion.button>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden border border-neutral-300 dark:border-white/10 bg-white dark:bg-[#0b0f19] min-h-[290px] sm:min-h-[340px] shadow-xl">
            <AnimatePresence mode="wait">
              {activeTab === 'preview' && (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  className="flex flex-col min-h-[290px] sm:h-[340px] bg-[#090d1a]"
                >
                  <div className="flex items-center justify-between gap-2 bg-slate-900 border-b border-slate-800 py-2 px-3 sm:px-4 shrink-0">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <span className="text-[9px] bg-slate-950 border border-slate-800 rounded px-2.5 py-0.5 text-slate-400 font-mono truncate">
                      {project.shortTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')} // preview
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-mono font-bold text-emerald-400 uppercase shrink-0">
                      AI SYSTEM
                    </span>
                  </div>
                  <div className="flex-1 min-h-0 cursor-pointer" onClick={() => onOpenModal(project)}>
                    <ProjectVisual variant={project.id} mode="preview" />
                  </div>
                </motion.div>
              )}

              {activeTab === 'architecture' && (
                <motion.div
                  key="architecture"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  className="flex flex-col min-h-[290px] sm:h-[340px] bg-[#090d1a]"
                >
                  <div className="flex items-center justify-between gap-2 bg-slate-900 border-b border-slate-800 py-2 px-3 sm:px-4 shrink-0">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <span className="text-[9px] bg-slate-950 border border-slate-800 rounded px-2.5 py-0.5 text-slate-400 font-mono truncate">
                      architecture-diagram
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-mono font-bold text-cyan-400 uppercase shrink-0">
                      TOPOLOGY
                    </span>
                  </div>
                  <div className="flex-1 min-h-0">
                    <ProjectVisual variant={project.id} mode="architecture" />
                  </div>
                </motion.div>
              )}

              {activeTab === 'details' && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  className="p-4 sm:p-6 text-left space-y-4 min-h-[290px] sm:min-h-[340px]"
                >
                  <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-white/10 pb-2">
                    <ShieldCheck size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <h5 className="text-xs font-bold font-mono uppercase tracking-wider text-text-title">
                      Key Implementation Bullets
                    </h5>
                  </div>
                  <ul className="space-y-2.5 text-xs text-text-muted leading-relaxed">
                    {project.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-neutral-200 dark:border-white/10">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="p-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/10 text-center">
                        <span className="text-[9px] font-mono uppercase text-text-muted block">{m.label}</span>
                        <span className="text-[11px] font-mono font-bold text-text-title block mt-0.5">{m.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'roadmap' && (
                <motion.div
                  key="roadmap"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  className="p-4 sm:p-6 text-left space-y-5 min-h-[290px] sm:min-h-[340px]"
                >
                  <h5 className="text-xs font-bold font-mono uppercase tracking-wider text-text-title flex items-center gap-2 border-b border-neutral-200 dark:border-white/10 pb-2">
                    <Cpu size={14} className="text-primary-light shrink-0" />
                    End-to-End Pipeline Stages
                  </h5>
                  <div className="relative border-l border-neutral-300 dark:border-white/10 pl-5 sm:pl-6 space-y-4">
                    {project.roadmap.map((item, idx) => (
                      <div key={idx} className="relative">
                        <span className={`absolute -left-[25px] sm:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ${style.dot} border-2 border-bg-darkest`} />
                        <h6 className="text-xs font-bold text-text-title">{item.title}</h6>
                        <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Agentic AI' | 'RAG' | 'Chatbots'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModalProject, setSelectedModalProject] = useState<ProjectModalData | null>(null);

  const filtered = PROJECTS.filter((project) => {
    const matchesCategory = activeFilter === 'All' || project.categories.includes(activeFilter);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.tagline.toLowerCase().includes(q) ||
      project.desc.toLowerCase().includes(q) ||
      project.tech.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <motion.div
      className="py-16 sm:py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[96px] sm:pt-[118px]"
      {...PAGE_TRANSITION}
    >
      <div className="absolute top-1/4 left-10 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 space-y-12 sm:space-y-16">

        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] sm:text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
            GenAI Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
            LLM, RAG &amp; Agentic AI Projects
          </h2>
          <p className="text-text-muted mt-4 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
            Production-oriented AI assistants and RAG pipelines built with Python, LangGraph, AutoGen, LangChain, Azure OpenAI, AWS Bedrock, FAISS, ChromaDB, FastAPI, Docker, and Streamlit.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="max-w-4xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Agentic AI', 'RAG', 'Chatbots'] as const).map((cat) => (
              <motion.button
                key={cat}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer border ${
                  activeFilter === cat
                    ? 'bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-black dark:border-white'
                    : 'bg-white text-neutral-700 border-neutral-300 hover:border-primary dark:bg-white/[0.03] dark:text-text-muted dark:border-white/10 dark:hover:text-white'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by tech or title..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 text-xs text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-primary font-mono"
            />
          </div>
        </Reveal>

        <div className="space-y-12 sm:space-y-16">
          {filtered.length > 0 ? (
            filtered.map((project, idx) => (
              <ProjectSpotlight
                key={project.id}
                project={project}
                index={idx}
                onOpenModal={setSelectedModalProject}
              />
            ))
          ) : (
            <div className="text-center py-16 text-sm text-text-muted font-mono">
              No projects match your current filter.
            </div>
          )}
        </div>

      </div>

      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </motion.div>
  );
}
