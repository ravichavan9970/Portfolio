import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaDocker, FaAws } from 'react-icons/fa';
import { SiFastapi, SiLangchain } from 'react-icons/si';
import { MapPin, Mail, Phone, Briefcase, GraduationCap, CheckCircle2, Bot, Database, Cloud, Cpu, Sparkles } from 'lucide-react';
import AnimatedRole from '../components/AnimatedRole';
import { PROFILE } from '../data/profileData';
import profileImg from '../assets/profile.jpg';
import ravindraChavanImg from '../assets/Ravindra_Chavan.png';

export default function AboutPage() {
  const typewriterTexts = useMemo(() => [
    "Large Language Model (LLM) Applications",
    "Retrieval-Augmented Generation (RAG) Pipelines",
    "Agentic AI & Multi-Agent Workflows",
    "Secure AWS Bedrock & FastAPI Backends"
  ], []);
  const [typewriterText, setTypewriterText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(80);

  useEffect(() => {
    const handleType = () => {
      const currentFullText = typewriterTexts[textIndex];
      if (!isDeleting) {
        setTypewriterText(currentFullText.slice(0, typewriterText.length + 1));
        setTypingSpeed(55);
        if (typewriterText === currentFullText) {
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        setTypewriterText(currentFullText.slice(0, typewriterText.length - 1));
        setTypingSpeed(30);
        if (typewriterText === "") {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % typewriterTexts.length);
          setTypingSpeed(400);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typewriterText, isDeleting, textIndex, typingSpeed, typewriterTexts]);

  const infoCards = [
    {
      title: "Experience",
      desc: "3+ Years · GenAI & LLMs",
      icon: "⚡",
      color: "hover:border-primary-light/35 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
    },
    {
      title: "Current Role",
      desc: "Pentagram Infotech, Pune",
      icon: "🏢",
      color: "hover:border-secondary-light/35 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]"
    },
    {
      title: "Industries",
      desc: "Banking & Healthcare AI",
      icon: "🛡️",
      color: "hover:border-emerald-500/35 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]"
    },
    {
      title: "Location",
      desc: "Pune, IN (Open to Remote)",
      icon: "📍",
      color: "hover:border-cyan-500/35 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
    }
  ];

  const floatingBadges = [
    { name: "Python", icon: <FaPython className="text-[#3776AB]" />, pos: { top: '8%', left: '6%' }, x: [0, 8, -6, 0], y: [0, -12, 10, 0], duration: 6, delay: 0, glow: "rgba(55,118,171,0.25)" },
    { name: "FastAPI", icon: <SiFastapi className="text-[#009688]" />, pos: { top: '8%', right: '6%' }, x: [0, -10, 8, 0], y: [0, -8, 12, 0], duration: 7, delay: 0.5, glow: "rgba(0,150,136,0.25)" },
    { name: "LangChain", icon: <SiLangchain className="text-[#1C3C3C] dark:text-emerald-300" />, pos: { bottom: '10%', left: '4%' }, x: [0, 6, -8, 0], y: [0, 10, -12, 0], duration: 8, delay: 0.2, glow: "rgba(16,185,129,0.25)" },
    { name: "LLMs", icon: <Sparkles size={14} className="text-purple-500 dark:text-purple-300" />, pos: { bottom: '10%', right: '6%' }, x: [0, -8, 6, 0], y: [0, 8, -10, 0], duration: 6.5, delay: 1.0, glow: "rgba(139,92,246,0.25)" },
    { name: "AWS", icon: <FaAws className="text-[#FF9900]" />, pos: { top: '48%', left: '-8%' }, x: [0, 10, -8, 0], y: [0, -6, 8, 0], duration: 7.5, delay: 0.8, glow: "rgba(255,153,0,0.25)" },
    { name: "Docker", icon: <FaDocker className="text-[#2496ED]" />, pos: { top: '48%', right: '-8%' }, x: [0, -6, 10, 0], y: [0, 12, -8, 0], duration: 8.5, delay: 1.2, glow: "rgba(36,150,237,0.25)" },
  ];

  const primaryTools = [
    { name: "Python & FastAPI", icon: <FaPython className="text-[#3776AB]" />, desc: "Async REST APIs, microservices & production backends" },
    { name: "LangChain & LangGraph", icon: <Bot className="text-purple-500" />, desc: "Agentic workflows, orchestration & tool calling" },
    { name: "Amazon Bedrock", icon: <FaAws className="text-[#FF9900]" />, desc: "Enterprise LLMs with IAM, Cognito SSO & CloudWatch" },
    { name: "OpenSearch & Vectors", icon: <Database className="text-emerald-500" />, desc: "Hybrid search, reranking, FAISS, ChromaDB & Pinecone" },
    { name: "Foundation Models", icon: <Sparkles size={22} className="text-purple-500 dark:text-purple-300" />, desc: "OpenAI GPT, Azure OpenAI, Claude & Google Gemini" },
    { name: "RAGAS & LangSmith", icon: <Cpu className="text-cyan-500" />, desc: "RAG evaluation, tracing, token & latency tracking" },
    { name: "Docker & CI/CD", icon: <FaDocker className="text-[#2496ED]" />, desc: "Containers, GitHub Actions, ECS, ECR & MLflow" },
    { name: "Azure & Serverless", icon: <Cloud className="text-sky-500" />, desc: "AWS Lambda, API Gateway, S3 & Azure deployments" },
  ];

  return (
    <motion.div
      className="py-24 relative overflow-x-hidden bg-bg-darkest min-h-screen text-text-main pt-[110px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-10] select-none">
        <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full orb-purple blur-[140px] opacity-70" />
        <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] rounded-full orb-cyan blur-[130px] opacity-75" />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 relative z-10 space-y-24">

        {/* Section 1: Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <motion.div
            className="lg:col-span-6 text-left space-y-6 flex flex-col justify-center"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-fit">
              <span className="px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
                About the Engineer
              </span>
            </div>

            <div className="relative pb-4">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl md:text-7xl lg:text-[72px] font-black font-display leading-[0.95] tracking-[-0.04em] bg-gradient-to-r from-primary via-primary-light to-secondary bg-clip-text text-transparent select-none flex flex-col lg:flex-row lg:flex-nowrap lg:gap-x-4 pb-1"
              >
                <span className="whitespace-nowrap">Ravindra</span>
                <span className="whitespace-nowrap">Chavan</span>
              </motion.h1>
              <motion.div
                className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-primary to-secondary rounded"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              />
            </div>

            <div className="space-y-1.5 text-left pb-1">
              <div className="relative h-[28px] md:h-[32px] overflow-hidden w-full">
                <AnimatedRole className="text-lg md:text-xl absolute left-0 top-0" />
              </div>

              <p className="text-[10px] md:text-xs font-mono font-bold text-secondary-hover dark:text-secondary-light/80 tracking-widest uppercase h-5 flex items-center">
                {typewriterText}
                <span className="w-[2px] h-3.5 bg-primary-light ml-1 animate-pulse inline-block" />
              </p>
            </div>

            <p className="text-sm md:text-base text-text-muted leading-relaxed">
              {PROFILE.summary}
            </p>

            {/* Quick Contact Details */}
            <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono text-text-muted">
              <div className="flex items-center gap-2 bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 px-3.5 py-2 rounded-xl text-neutral-800 dark:text-text-muted font-medium">
                <MapPin size={14} className="text-secondary" />
                <span>{PROFILE.locationNote}</span>
              </div>
              <div className="flex items-center gap-2 bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 px-3.5 py-2 rounded-xl text-neutral-800 dark:text-text-muted font-medium">
                <Mail size={14} className="text-primary" />
                <a href={PROFILE.emailHref} className="hover:text-text-title transition-colors">
                  {PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-2 bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 px-3.5 py-2 rounded-xl text-neutral-800 dark:text-text-muted font-medium">
                <Phone size={14} className="text-emerald-600 dark:text-emerald-400" />
                <a href={PROFILE.phoneHref} className="hover:text-text-title transition-colors">
                  {PROFILE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white text-xs font-bold shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                View Resume (PDF)
              </a>
              <a
                href={PROFILE.resumePath}
                download="Ravindra_Chavan_Resume.pdf"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 dark:bg-white/[0.03] dark:hover:bg-white/5 dark:text-text-title dark:border-white/10 text-xs font-bold active:scale-95 transition-all duration-300 cursor-pointer shadow-sm"
              >
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right Panel: Portrait with Floating AI Badges */}
          <motion.div
            className="lg:col-span-6 flex justify-center relative min-h-[420px]"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="relative w-80 h-80 md:w-[400px] md:h-[400px] flex items-center justify-center">
              <div className="relative flex items-center justify-center z-10">
                <motion.div
                  animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.65, 0.35] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full blur-[45px] bg-gradient-to-r from-primary via-secondary to-accent-cyan opacity-50 z-0"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-[4px] rounded-full z-0 p-[2px] opacity-90"
                  style={{
                    background: 'conic-gradient(from 0deg, var(--color-primary, #8B5CF6), var(--color-secondary, #EC4899), #06B6D4, #10B981, var(--color-primary, #8B5CF6))',
                    filter: 'drop-shadow(0 0 18px rgba(139,92,246,0.45))'
                  }}
                />
                <div className="relative w-52 h-52 md:w-72 md:h-72 rounded-full p-[3px] bg-gradient-to-tr from-primary via-secondary to-primary-light shadow-[0_0_45px_rgba(139,92,246,0.35)] flex-shrink-0 z-10">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-bg-darkest relative bg-bg-dark flex items-center justify-center shadow-inner">
                    <img
                      src={profileImg}
                      alt={`${PROFILE.name} Profile`}
                      className="w-full h-full object-cover object-[center_38%] transition-transform duration-700 hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.src = ravindraChavanImg;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent pointer-events-none rounded-full" />
                  </div>
                </div>
              </div>

              {floatingBadges.map((badge) => (
                <motion.div
                  key={badge.name}
                  className="absolute z-20"
                  style={badge.pos}
                  animate={{ x: badge.x, y: badge.y }}
                  transition={{ duration: badge.duration, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: badge.delay }}
                >
                  <motion.div
                    className="p-2 px-3 rounded-xl bg-white dark:bg-bg-card backdrop-blur-md border border-neutral-300 dark:border-white/10 shadow-xl flex items-center gap-1.5 cursor-default hover:border-primary/50 transition-colors"
                    whileHover={{ scale: 1.1, boxShadow: `0 0 20px ${badge.glow}` }}
                  >
                    <span className="text-sm flex items-center justify-center">{badge.icon}</span>
                    <span className="text-[9px] font-bold font-mono text-neutral-800 dark:text-text-muted">{badge.name}</span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Section 2: Overview Cards */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-16 space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-title tracking-tight">
              Profile Snapshot
            </h2>
            <p className="text-xs text-text-muted mt-2">
              Production experience delivering secure Generative AI systems end to end.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {infoCards.map((card, idx) => (
              <motion.div
                key={card.title}
                className={`p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 shadow-sm text-left flex flex-col justify-between h-40 transition-all duration-300 ${card.color}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-text-muted font-mono uppercase tracking-wider">
                    {card.title}
                  </span>
                  <span className="text-xl select-none">{card.icon}</span>
                </div>
                <div className="text-base font-extrabold text-text-title font-display mt-4">
                  {card.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 3: Primary Tools */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-16 space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono font-bold text-primary uppercase tracking-widest">CORE TOOLKIT</span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-title tracking-tight mt-2">
              Primary GenAI &amp; Cloud Technologies
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {primaryTools.map((tech) => (
              <div key={tech.name} className="p-4 rounded-xl bg-white dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 flex items-center gap-3 hover:border-primary/40 transition-all duration-300 text-left shadow-sm dark:shadow-none">
                <span className="text-2xl shrink-0">{tech.icon}</span>
                <div>
                  <h4 className="text-xs font-bold text-text-title">{tech.name}</h4>
                  <p className="text-[10px] text-text-muted leading-snug mt-0.5">{tech.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Experience & Education */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-16 pb-12 space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest">BACKGROUND</span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-title tracking-tight mt-2">
              Experience &amp; Education
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6 text-left">
            <div className="p-6 md:p-7 rounded-2xl bg-white dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 dark:border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <Briefcase size={18} className="text-cyan-600 dark:text-cyan-400" />
                  <div>
                    <h3 className="text-base font-bold text-text-title font-display">{PROFILE.experience.role}</h3>
                    <p className="text-xs font-mono text-primary-light font-semibold">{PROFILE.experience.company}</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400">
                  {PROFILE.experience.period}
                </span>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                {PROFILE.experience.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400 mt-1 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 shadow-sm flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/25 text-purple-600 dark:text-purple-400 shrink-0">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-text-title font-display">{PROFILE.education.degree}</h3>
                <p className="text-xs font-mono text-primary-light font-semibold mt-0.5">{PROFILE.education.university}</p>
                <p className="text-xs text-text-muted mt-1.5 leading-relaxed">{PROFILE.education.summary}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
