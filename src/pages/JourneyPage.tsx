import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Bot, Mail, FileText } from 'lucide-react';
import { Reveal, EASE_SMOOTH, PAGE_TRANSITION } from '../components/MotionPrimitives';
import { PROFILE, PROJECTS } from '../data/profileData';

interface TimelineStep {
  step: string;
  title: string;
  subtitle: string;
  desc: string;
  tech?: string[];
  bullets?: string[];
  badge?: string;
  highlight?: boolean;
}

export default function JourneyPage() {
  const journeySteps: TimelineStep[] = [
    {
      step: "Education",
      title: PROFILE.education.degree,
      subtitle: PROFILE.education.university,
      desc: PROFILE.education.summary,
      tech: ["Computer Science", "Data Structures", "Algorithms", "Databases", "Python"]
    },
    {
      step: PROFILE.experience.period,
      title: PROFILE.experience.role,
      subtitle: PROFILE.experience.company,
      badge: "CURRENT ROLE",
      highlight: true,
      desc: "Building, deploying, and supporting enterprise LLM applications, RAG pipelines, and AI chatbots on AWS for banking and healthcare clients.",
      bullets: PROFILE.experience.highlights,
      tech: ["Python", "FastAPI", "LangChain", "LangGraph", "Amazon Bedrock", "Amazon OpenSearch", "AWS Lambda", "Cognito", "RAGAS", "LangSmith", "Docker", "CloudWatch"]
    },
    ...PROJECTS.map((project, idx) => ({
      step: `Project 0${idx + 1}`,
      title: project.title,
      subtitle: project.tagline,
      badge: project.status.toUpperCase(),
      desc: project.desc,
      tech: project.tech.slice(0, 8)
    })),
    {
      step: "Open to Opportunities",
      title: "Senior / Production Generative AI Engineering",
      subtitle: "Pune, Maharashtra, India (Open to Remote)",
      badge: "CAREER FOCUS",
      desc: "Owning end-to-end GenAI features from requirements and retrieval design through evaluation, secure AWS/Azure deployment, observability, and production support.",
      bullets: [
        "Enterprise RAG & Hybrid Vector Search Systems",
        "Agentic AI & Multi-Agent Orchestration (LangGraph / AutoGen)",
        "Secure LLM Backends (FastAPI, Cognito SSO, IAM RBAC)",
        "RAGAS Evaluation, LangSmith Tracing & LLMOps"
      ],
      tech: ["Generative AI", "LLMs", "RAG", "Agentic AI", "AWS", "Azure"]
    }
  ];

  return (
    <motion.div
      className="py-16 sm:py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[96px] sm:pt-[122px]"
      {...PAGE_TRANSITION}
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[360px] sm:w-[550px] h-[360px] sm:h-[550px] bg-purple-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10 space-y-14 sm:space-y-20">

        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] sm:text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
            Experience &amp; Education
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
            Generative AI Engineering Journey
          </h2>
          <p className="text-text-muted mt-4 max-w-lg mx-auto text-xs md:text-sm leading-relaxed">
            From Computer Science foundations at Pune University to 3+ years delivering production LLM, RAG, and Agentic AI systems at Pentagram Infotech.
          </p>
        </Reveal>

        <div className="relative max-w-3xl mx-auto py-2 sm:py-4">
          <div className="absolute left-[13px] sm:left-[17px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-secondary to-transparent" />

          <div className="space-y-5 sm:space-y-6">
            {journeySteps.map((step, idx) => {
              const isHighlight = step.highlight;
              return (
                <div key={idx} className="relative flex gap-3 sm:gap-6 pl-0.5 sm:pl-1.5 items-stretch">
                  <div className="flex flex-col items-center justify-start pt-5 shrink-0 w-6 sm:w-8">
                    <div className={`w-3.5 h-3.5 rounded-full bg-bg-darkest border-2 ${isHighlight ? 'border-primary shadow-[0_0_12px_rgba(139,92,246,0.6)]' : 'border-primary/45'} flex items-center justify-center relative z-10`}>
                      <span className={`absolute inset-0 rounded-full bg-primary/20 ${isHighlight ? 'animate-ping' : 'animate-pulse'}`} />
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-light" />
                    </div>
                  </div>

                  <motion.div
                    className={`w-full min-w-0 p-4 sm:p-6 rounded-2xl border transition-colors duration-300 text-left ${
                      isHighlight
                        ? 'bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent border-primary/40 shadow-[0_0_20px_rgba(139,92,246,0.1)]'
                        : 'bg-white dark:bg-[#0b0f19] border-neutral-300 dark:border-white/10 hover:border-primary/40 shadow-sm'
                    }`}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_SMOOTH }}
                    whileHover={{ y: -2 }}
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-[10px] font-mono font-extrabold text-primary bg-primary/10 border border-primary/25 px-2 py-0.5 rounded inline-flex items-center gap-1">
                        {idx === 0 ? <GraduationCap size={11} /> : idx === 1 ? <Briefcase size={11} /> : <Bot size={11} />}
                        {step.step}
                      </span>
                      {step.badge && (
                        <span className="text-[9px] font-mono font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded">
                          {step.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-text-title font-display mb-1">
                      {step.title}
                    </h3>
                    <h4 className="text-[10px] sm:text-[11px] font-bold text-secondary-hover dark:text-secondary-light font-mono mb-2 uppercase tracking-wide">
                      {step.subtitle}
                    </h4>

                    <p className="text-xs text-text-muted leading-relaxed mb-3">
                      {step.desc}
                    </p>

                    {step.bullets && (
                      <ul className="list-disc list-inside text-xs text-text-muted space-y-1.5 mb-3 pl-0.5">
                        {step.bullets.map((bullet) => (
                          <li key={bullet} className="leading-relaxed">{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {step.tech && step.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {step.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.03] border border-neutral-300 dark:border-white/10 text-[9px] text-neutral-800 dark:text-slate-200 font-mono font-bold"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        <Reveal className="border-t border-neutral-200 dark:border-white/10 pt-12 sm:pt-14">
          <div className="max-w-3xl mx-auto p-5 sm:p-6 rounded-2xl border border-neutral-300 dark:border-white/10 bg-white dark:bg-[#0b0f19] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 text-left">
            <div className="min-w-0 w-full sm:w-auto">
              <span className="text-sm font-bold text-text-title block font-display">{PROFILE.name}</span>
              <span className="text-xs text-text-muted font-mono block mt-0.5 break-all">{PROFILE.email} · {PROFILE.phoneDisplay}</span>
              <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-mono block mt-1 font-bold">{PROFILE.locationNote}</span>
            </div>
            <div className="flex flex-col xs:flex-row sm:flex-row w-full sm:w-auto gap-2.5 shrink-0">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                href={PROFILE.gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold shadow-md transition-all"
              >
                <Mail size={14} />
                Email Me
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                href={PROFILE.resumePath}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-white/[0.04] dark:hover:bg-white/10 border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white text-xs font-bold transition-all"
              >
                <FileText size={14} />
                Resume PDF
              </motion.a>
            </div>
          </div>
        </Reveal>

      </div>
    </motion.div>
  );
}
