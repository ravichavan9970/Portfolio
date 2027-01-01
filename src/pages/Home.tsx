import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, Mail, Layers, Server, Database,
  Cpu, Bot, CheckCircle2, Compass, AlertTriangle,
  Terminal, Phone, FileText, Briefcase, GraduationCap
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import AnimatedRole from '../components/AnimatedRole';
import ProjectModal, { type ProjectModalData } from '../components/ProjectModal';
import ArchitectureModal from '../components/ArchitectureModal';
import ProjectVisual from '../components/ProjectVisual';
import {
  Reveal, StaggerGrid, StaggerItem, FloatingWrapper, EASE_SMOOTH, PAGE_TRANSITION
} from '../components/MotionPrimitives';
import { PROFILE, PROJECTS } from '../data/profileData';
import profileAsset from '../assets/profile.jpg';

export default function Home() {
  const [activeProjectFilter, setActiveProjectFilter] = useState<'All' | 'Agentic AI' | 'RAG' | 'Chatbots'>('All');
  const [selectedModalProject, setSelectedModalProject] = useState<ProjectModalData | null>(null);
  const [architectureModalOpen, setArchitectureModalOpen] = useState(false);
  const [architectureDefaultTab, setArchitectureDefaultTab] = useState<'rag-pipeline' | 'multi-agent'>('rag-pipeline');

  useEffect(() => {
    const handleOpenArch = (e: Event) => {
      const customEvent = e as CustomEvent<{ tab?: 'rag-pipeline' | 'multi-agent' }>;
      if (customEvent.detail?.tab) setArchitectureDefaultTab(customEvent.detail.tab);
      setArchitectureModalOpen(true);
    };
    window.addEventListener('open-architecture-modal', handleOpenArch);
    return () => window.removeEventListener('open-architecture-modal', handleOpenArch);
  }, []);

  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleContactSubmit = async (e: React.FormEvent | React.MouseEvent, channel: 'email' | 'whatsapp' = 'email') => {
    e.preventDefault();

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setSubmitError("Please fill in all fields before sending.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    const { name, email, message } = formState;

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message, channel })
    }).catch(() => null);

    if (channel === 'whatsapp') {
      const waUrl = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(`Hi Ravindra,\n\nMy name is ${name} (${email}).\n\nMessage:\n${message}`)}`;
      window.open(waUrl, '_blank');
    } else {
      const subject = encodeURIComponent(`Portfolio Message from ${name}`);
      const body = encodeURIComponent(`Sender Name: ${name}\nSender Email: ${email}\n\nMessage:\n${message}`);
      window.open(`${PROFILE.gmailComposeUrl}&su=${subject}&body=${body}`, '_blank');
    }

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormState({ name: '', email: '', message: '' });
  };

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeProjectFilter === 'All') return true;
    return project.categories.includes(activeProjectFilter);
  });

  const milestones = [
    {
      step: PROFILE.experience.period,
      icon: <Briefcase size={15} className="text-cyan-500 shrink-0" />,
      title: PROFILE.experience.role,
      subtitle: PROFILE.experience.company,
      desc: "Building and deploying enterprise Generative AI chatbots on Microsoft Teams using Amazon Bedrock, RAG, LangChain, and Amazon OpenSearch, serverless AWS Lambda/API Gateway layers, Agentic AI tool-calling workflows, Cognito/IAM RBAC, RAGAS evaluation, and LangSmith observability.",
      tech: ["Amazon Bedrock", "OpenSearch", "LangChain", "LangGraph", "FastAPI", "RAGAS", "LangSmith"]
    },
    {
      step: "Education",
      icon: <GraduationCap size={15} className="text-purple-500 shrink-0" />,
      title: PROFILE.education.degree,
      subtitle: PROFILE.education.university,
      desc: PROFILE.education.summary,
      tech: ["Computer Science", "Algorithms", "Databases", "Software Engineering"]
    },
    {
      step: "Specialization",
      icon: <Bot size={15} className="text-emerald-500 shrink-0" />,
      title: "Banking & Healthcare GenAI Systems",
      subtitle: "End-to-End Ownership · Production Support",
      desc: "Experienced taking LLM applications, RAG pipelines, and multi-agent backends from requirement gathering through Docker containerization, AWS deployment, CloudWatch monitoring, and production support.",
      tech: ["OpenAI GPT", "Google Gemini", "Anthropic Claude", "Docker", "CloudWatch", "pytest"]
    }
  ];

  return (
    <motion.div
      className="relative bg-bg-darkest min-h-screen text-text-main overflow-x-clip pt-[68px] sm:pt-[78px] hallmark-grid"
      {...PAGE_TRANSITION}
    >
      {/* ── 1. HERO ──────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-[calc(100svh-68px)] sm:min-h-[calc(100svh-78px)] flex items-center justify-center py-10 sm:py-12 lg:py-6 z-10 border-b border-neutral-200 dark:border-white/[0.08]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* LEFT SIDE */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-4 sm:space-y-5 min-w-0">

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_SMOOTH }}
              className="flex items-center gap-2 flex-wrap"
            >
              <span className="px-2.5 py-1 rounded bg-neutral-100 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 font-mono text-[10px] text-cyan-700 dark:text-primary-light uppercase tracking-wider font-semibold inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>{PROFILE.experienceYears} EXP // GENAI &amp; LLM ENGINEER</span>
              </span>
              <span className="text-[10px] font-mono text-neutral-600 dark:text-text-muted">
                PUNE, IN · OPEN TO REMOTE
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: EASE_SMOOTH }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight text-neutral-900 dark:text-white leading-[1.05]">
                {PROFILE.name}
              </h1>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-sm sm:text-base font-mono text-cyan-700 dark:text-cyan-300 font-semibold">
                  Generative AI Engineer
                </span>
                <span className="text-neutral-400 dark:text-text-muted hidden xs:inline">·</span>
                <AnimatedRole className="text-xs sm:text-sm font-mono text-neutral-700 dark:text-text-muted" />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: EASE_SMOOTH }}
              className="text-xs sm:text-sm text-neutral-600 dark:text-text-muted leading-relaxed max-w-xl font-sans"
            >
              Building, deploying, and supporting production <strong className="text-neutral-900 dark:text-white font-semibold">LLM applications</strong>, <strong className="text-neutral-900 dark:text-white font-semibold">RAG pipelines</strong>, and <strong className="text-neutral-900 dark:text-white font-semibold">AI chatbots on AWS</strong> for banking and healthcare clients using Python, FastAPI, LangChain, LangGraph, Amazon Bedrock, and Amazon OpenSearch.
            </motion.p>

            {/* 4-Column Spec Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: EASE_SMOOTH }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-0.5"
            >
              {PROFILE.coreSpecs.map((spec) => (
                <motion.div
                  key={spec.label}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="p-2.5 sm:p-3 rounded-xl bg-neutral-100/90 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/[0.08] text-left shadow-sm dark:shadow-none"
                >
                  <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-600 dark:text-text-muted block font-semibold">
                    {spec.label}
                  </span>
                  <strong
                    className={`text-xs font-mono mt-0.5 block truncate ${
                      spec.accent === 'emerald'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : spec.accent === 'cyan'
                          ? 'text-cyan-700 dark:text-cyan-400'
                          : spec.accent === 'purple'
                            ? 'text-purple-700 dark:text-purple-300'
                            : 'text-neutral-900 dark:text-white'
                    }`}
                  >
                    {spec.value}
                  </strong>
                </motion.div>
              ))}
            </motion.div>

            {/* Action Controls */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24, ease: EASE_SMOOTH }}
              className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3 pt-1"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Explore AI Projects</span>
                <ArrowRight size={14} />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setArchitectureDefaultTab('rag-pipeline');
                  setArchitectureModalOpen(true);
                }}
                className="w-full sm:w-auto px-4 py-3 rounded-xl bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-300 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:text-white dark:border-white/10 hover:border-cyan-500/50 text-xs font-bold font-mono transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm dark:shadow-none"
              >
                <Layers size={14} className="text-cyan-600 dark:text-cyan-400" />
                <span>Inspect Architecture</span>
              </motion.button>

              <motion.a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto px-4 py-3 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-300 dark:bg-white/[0.02] dark:hover:bg-white/[0.06] dark:text-text-muted dark:hover:text-white dark:border-white/[0.08] text-xs font-bold font-mono transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm dark:shadow-none"
              >
                <FileText size={13} />
                <span>Resume (PDF)</span>
              </motion.a>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Engineering Dossier Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_SMOOTH }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative w-full"
          >
            <FloatingWrapper amplitude={5} duration={6} className="w-full max-w-[330px] xl:max-w-[350px]">
              <div className="relative w-full rounded-2xl p-3.5 bg-[#0b0f19] border border-neutral-400 dark:border-white/10 shadow-2xl space-y-2.5">

                <div className="flex items-center justify-between gap-2 text-[9px] sm:text-[10px] font-mono text-slate-300 border-b border-white/[0.08] pb-2">
                  <span className="flex items-center gap-1.5 text-white font-semibold truncate">
                    <Terminal size={12} className="text-primary-light shrink-0" />
                    RC_PROFILE.json
                  </span>
                  <span className="truncate text-slate-400">GEO: {PROFILE.geo}</span>
                </div>

                <div className="relative w-full aspect-[4/3.6] sm:aspect-auto sm:h-[280px] rounded-xl overflow-hidden border border-white/10 bg-black/40 group shadow-lg">
                  <img
                    src={profileAsset}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/85 via-transparent to-transparent opacity-60" />

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 text-[10px] font-mono z-10">
                    <span className="px-2 py-0.5 rounded-md bg-black/80 border border-white/15 text-white backdrop-blur-md shadow-md truncate">
                      {PROFILE.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold backdrop-blur-md shadow-md shrink-0">
                      3+ YRS EXP
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-black/50 border border-white/[0.08] text-[10px] font-mono">
                  <div className="min-w-0">
                    <span className="text-slate-400 block text-[8px] uppercase">Education</span>
                    <span className="text-emerald-400 font-bold block truncate">B.Sc. CS · Pune</span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-slate-400 block text-[8px] uppercase">Focus</span>
                    <span className="text-cyan-300 font-bold block truncate">RAG &amp; Agents</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 pt-0.5">
                  <motion.a whileHover={{ y: -2, scale: 1.08 }} whileTap={{ scale: 0.92 }} href={PROFILE.gmailComposeUrl} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-slate-300 hover:text-cyan-400 border border-white/5 transition-colors cursor-pointer" title="Email via Gmail">
                    <Mail size={14} />
                  </motion.a>
                  <motion.a whileHover={{ y: -2, scale: 1.08 }} whileTap={{ scale: 0.92 }} href={PROFILE.whatsappUrl} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-slate-300 hover:text-emerald-400 border border-white/5 transition-colors cursor-pointer" title="WhatsApp">
                    <FaWhatsapp size={14} />
                  </motion.a>
                  <motion.a whileHover={{ y: -2, scale: 1.08 }} whileTap={{ scale: 0.92 }} href={PROFILE.phoneHref} className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-slate-300 hover:text-purple-400 border border-white/5 transition-colors cursor-pointer" title="Call">
                    <Phone size={14} />
                  </motion.a>
                  <motion.a whileHover={{ y: -2, scale: 1.08 }} whileTap={{ scale: 0.92 }} href={PROFILE.resumePath} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-slate-300 hover:text-amber-400 border border-white/5 transition-colors cursor-pointer" title="Resume (PDF)">
                    <FileText size={14} />
                  </motion.a>
                </div>
              </div>
            </FloatingWrapper>
          </motion.div>

        </div>
      </section>

      {/* ── 2. FEATURED AI PROJECTS ──────────────────────────────────── */}
      <section id="projects" className="py-16 sm:py-20 md:py-28 relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 border-b border-neutral-200 dark:border-white/[0.08]">
        <div className="space-y-10 sm:space-y-12">

          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left border-b border-neutral-200 dark:border-white/[0.08] pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-primary-light font-bold">
                // SELECTED AI SYSTEMS //
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white mt-1">
                Featured GenAI &amp; RAG Projects
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Agentic AI', 'RAG', 'Chatbots'] as const).map((filter) => (
                <motion.button
                  key={filter}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveProjectFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                    activeProjectFilter === filter
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-bold'
                      : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 border border-neutral-300 dark:bg-white/[0.04] dark:text-text-muted dark:hover:text-white dark:border-white/[0.08]'
                  }`}
                >
                  {filter === 'All' ? `All (${PROJECTS.length})` : filter}
                </motion.button>
              ))}
            </div>
          </Reveal>

          <AnimatePresence mode="popLayout">
            <div className="space-y-8 sm:space-y-10">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_SMOOTH }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl sm:rounded-3xl border border-neutral-300 dark:border-white/10 bg-white dark:bg-[#0b0f19] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-6 md:p-8 hover:border-primary/40 shadow-sm dark:shadow-2xl transition-colors duration-300"
                >
                  <div className="lg:col-span-7 flex flex-col justify-between text-left space-y-4 sm:space-y-5 min-w-0">
                    <div className="space-y-2.5 sm:space-y-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 font-bold">
                          {project.status}
                        </span>
                        <span className="text-xs font-mono text-text-muted">
                          PROJECT 0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-2xl font-bold font-display text-neutral-900 dark:text-white leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-sans">
                        {project.desc}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 sm:p-4 rounded-2xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/[0.06] text-xs font-sans">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase text-rose-600 dark:text-rose-400 font-bold block">
                          Problem Statement:
                        </span>
                        <p className="text-text-muted text-[11px] leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400 font-bold block">
                          AI Engineering Solution:
                        </span>
                        <p className="text-text-muted text-[11px] leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-neutral-100 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.08] text-[10px] font-mono text-neutral-700 dark:text-text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col xs:flex-row sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 pt-1">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setSelectedModalProject(project)}
                        className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                      >
                        <span>View Case Study</span>
                        <ArrowRight size={13} />
                      </motion.button>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          setArchitectureDefaultTab(project.archTab);
                          setArchitectureModalOpen(true);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-cyan-100/70 hover:bg-cyan-200/80 text-cyan-800 border border-cyan-300 dark:bg-primary/10 dark:hover:bg-primary/20 dark:text-primary-light dark:border-primary/30 text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm dark:shadow-none"
                      >
                        <Layers size={13} />
                        <span>View Blueprint</span>
                      </motion.button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-center min-w-0">
                    <motion.div
                      whileHover={{ scale: 1.015 }}
                      transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                      onClick={() => setSelectedModalProject(project)}
                      className="rounded-2xl overflow-hidden border border-neutral-300 dark:border-white/10 bg-[#090d1a] cursor-pointer hover:border-primary/50 transition-colors shadow-lg min-h-[250px] sm:h-[280px]"
                    >
                      <ProjectVisual variant={project.id} mode="preview" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>

        </div>
      </section>

      {/* ── 3. CORE AI STACK ─────────────────────────────────────────── */}
      <section id="skills" className="py-16 sm:py-20 max-w-[1280px] mx-auto px-4 sm:px-6 border-b border-neutral-200 dark:border-white/[0.08]">
        <div className="space-y-8 sm:space-y-10 text-left">

          <Reveal className="border-b border-neutral-200 dark:border-white/[0.08] pb-6">
            <span className="font-mono text-xs uppercase tracking-wider text-primary-light font-bold">
              // TECHNICAL CAPABILITIES //
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white mt-1">
              Core GenAI, RAG &amp; Cloud Stack
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'GenAI & Agentic AI',
                icon: <Bot size={18} className="text-purple-500" />,
                dot: 'bg-purple-400',
                items: ['LangGraph & AutoGen', 'LangChain & LlamaIndex', 'Tool / Function Calling', 'Prompt Eng. & LoRA/PEFT'],
              },
              {
                title: 'RAG & Vector Search',
                icon: <Database size={18} className="text-emerald-500" />,
                dot: 'bg-emerald-400',
                items: ['Amazon OpenSearch', 'FAISS & ChromaDB', 'Pinecone & Embeddings', 'Hybrid Search & Rerank'],
              },
              {
                title: 'Backend & LLMs',
                icon: <Server size={18} className="text-cyan-500" />,
                dot: 'bg-cyan-400',
                items: ['Python & FastAPI', 'OpenAI & Azure OpenAI', 'Claude & Google Gemini', 'Flask, DRF & Streamlit'],
              },
              {
                title: 'AWS, LLMOps & QA',
                icon: <Cpu size={18} className="text-amber-500" />,
                dot: 'bg-amber-400',
                items: ['Bedrock, Lambda, Cognito', 'RAGAS & LangSmith', 'Docker, ECS & CloudWatch', 'CI/CD, MLflow & pytest'],
              },
            ].map((card) => (
              <StaggerItem key={card.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  className="h-full p-5 rounded-2xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 hover:border-primary/40 shadow-sm dark:shadow-none space-y-4 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-neutral-900 dark:text-white text-sm">{card.title}</span>
                    {card.icon}
                  </div>
                  <ul className="space-y-2 text-xs text-text-muted font-mono">
                    {card.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${card.dot}`} />
                        <strong className="text-neutral-900 dark:text-white">{item}</strong>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>

        </div>
      </section>

      {/* ── 4. EXPERIENCE & EDUCATION ────────────────────────────────── */}
      <section id="journey" className="py-16 sm:py-20 max-w-[1280px] mx-auto px-4 sm:px-6 border-b border-neutral-200 dark:border-white/[0.08]">
        <div className="space-y-8 sm:space-y-10 text-left">

          <Reveal className="border-b border-neutral-200 dark:border-white/[0.08] pb-6">
            <span className="font-mono text-xs uppercase tracking-wider text-primary-light font-bold">
              // EXPERIENCE &amp; EDUCATION //
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white mt-1">
              Professional Background
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {milestones.map((m, idx) => (
              <StaggerItem key={idx}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  className="h-full p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 hover:border-primary/40 shadow-sm dark:shadow-none space-y-3 flex flex-col justify-between transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {m.icon}
                      <span className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-bold">
                        {m.step}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-neutral-900 dark:text-white font-display">
                      {m.title}
                    </h3>
                    <p className="text-[11px] font-mono text-amber-700 dark:text-amber-300 font-semibold">
                      {m.subtitle}
                    </p>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {m.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {m.tech.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.06] text-[10px] font-mono text-neutral-700 dark:text-text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>

        </div>
      </section>

      {/* ── 5. CONTACT ───────────────────────────────────────────────── */}
      <section id="contact" className="py-16 sm:py-20 max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">

          <Reveal direction="left" distance={16} className="lg:col-span-5 space-y-5 sm:space-y-6 min-w-0">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-primary-light font-bold">
                // GET IN TOUCH //
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white mt-1">
                Let&apos;s Connect
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              Open to Generative AI Engineer, LLM Engineer, RAG Developer, and Agentic AI opportunities. Able to own features from requirement to AWS deployment and production support.
            </p>

            <div className="space-y-3 text-xs font-mono">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 shadow-sm dark:shadow-none min-w-0">
                <Mail size={16} className="text-cyan-600 dark:text-cyan-400 shrink-0" />
                <a href={PROFILE.emailHref} className="text-neutral-900 dark:text-white select-all font-semibold hover:text-primary transition-colors break-all">
                  {PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 shadow-sm dark:shadow-none min-w-0">
                <FaWhatsapp size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                <a href={PROFILE.whatsappUrl} target="_blank" rel="noreferrer" className="text-neutral-900 dark:text-white select-all font-semibold hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  {PROFILE.phoneDisplay} (Phone / WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 shadow-sm dark:shadow-none min-w-0">
                <Compass size={16} className="text-purple-600 dark:text-purple-400 shrink-0" />
                <span className="text-neutral-700 dark:text-text-muted">{PROFILE.locationNote}</span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" distance={16} delay={0.08} className="lg:col-span-7 min-w-0">
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 shadow-lg dark:shadow-2xl">
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={(e) => handleContactSubmit(e, 'email')}
                    className="space-y-4"
                  >
                    <div>
                      <label htmlFor="name" className="text-xs font-mono uppercase text-text-muted block mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. Hiring Manager / Engineering Lead"
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-black/50 border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-text-muted/50 text-xs sm:text-sm focus:outline-none focus:border-cyan-500 font-sans"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="text-xs font-mono uppercase text-text-muted block mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="e.g. name@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-black/50 border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-text-muted/50 text-xs sm:text-sm focus:outline-none focus:border-cyan-500 font-sans"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="text-xs font-mono uppercase text-text-muted block mb-1.5">
                        Project Brief or Message
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={4}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Discuss a GenAI role, RAG architecture, or multi-agent project..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-black/50 border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-text-muted/50 text-xs sm:text-sm focus:outline-none focus:border-cyan-500 font-sans resize-none"
                      />
                    </div>

                    {submitError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-mono flex items-center gap-2 rounded-lg">
                        <AlertTriangle size={14} />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.97 }}
                        className="py-3 px-5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Mail size={14} />
                        <span>Send via Email</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={(e) => handleContactSubmit(e, 'whatsapp')}
                        disabled={isSubmitting}
                        className="py-3 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                      >
                        <FaWhatsapp size={15} />
                        <span>Send via WhatsApp</span>
                      </motion.button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-8 text-center space-y-4 font-mono"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={24} />
                    </div>
                    <h3 className="text-base font-bold text-neutral-900 dark:text-white">Message Prepared Successfully</h3>
                    <p className="text-xs text-text-muted">
                      Your message has been initiated. You can re-open or send another message anytime.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitSuccess(false)}
                      className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-white/10 text-xs text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-white/5 transition cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

        </div>
      </section>

      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />

      <ArchitectureModal
        isOpen={architectureModalOpen}
        onClose={() => setArchitectureModalOpen(false)}
        defaultTab={architectureDefaultTab}
      />
    </motion.div>
  );
}
