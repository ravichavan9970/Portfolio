import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaDocker, FaAws } from 'react-icons/fa';
import { SiFastapi, SiLangchain } from 'react-icons/si';
import { MapPin, Mail, Phone, Briefcase, GraduationCap, CheckCircle2, Bot, Database, Cloud, Cpu, Sparkles } from 'lucide-react';
import AnimatedRole from '../components/AnimatedRole';
import {
  Reveal, StaggerGrid, StaggerItem, EASE_SMOOTH, PAGE_TRANSITION
} from '../components/MotionPrimitives';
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
    { title: "Experience", desc: "3+ Years · GenAI & LLMs", icon: "⚡", color: "hover:border-primary-light/40" },
    { title: "Current Role", desc: "Pentagram Infotech, Pune", icon: "🏢", color: "hover:border-secondary-light/40" },
    { title: "Industries", desc: "Banking & Healthcare AI", icon: "🛡️", color: "hover:border-emerald-500/40" },
    { title: "Location", desc: "Pune, IN (Open to Remote)", icon: "📍", color: "hover:border-cyan-500/40" }
  ];

  // Kept inside container bounds on mobile so nothing ever clips horizontally
  const floatingBadges = [
    { name: "Python", icon: <FaPython className="text-[#3776AB]" />, pos: { top: '4%', left: '2%' }, x: [0, 6, -4, 0], y: [0, -8, 6, 0], duration: 6, delay: 0 },
    { name: "FastAPI", icon: <SiFastapi className="text-[#009688]" />, pos: { top: '4%', right: '2%' }, x: [0, -6, 4, 0], y: [0, -6, 8, 0], duration: 7, delay: 0.4 },
    { name: "LangChain", icon: <SiLangchain className="text-[#1C3C3C] dark:text-emerald-300" />, pos: { bottom: '4%', left: '0%' }, x: [0, 5, -5, 0], y: [0, 6, -6, 0], duration: 7.5, delay: 0.2 },
    { name: "LLMs", icon: <Sparkles size={13} className="text-purple-500 dark:text-purple-300" />, pos: { bottom: '4%', right: '2%' }, x: [0, -6, 4, 0], y: [0, 6, -6, 0], duration: 6.5, delay: 0.8 },
    { name: "AWS", icon: <FaAws className="text-[#FF9900]" />, pos: { top: '46%', left: '0%' }, x: [0, 5, -4, 0], y: [0, -5, 6, 0], duration: 7.2, delay: 0.6 },
    { name: "Docker", icon: <FaDocker className="text-[#2496ED]" />, pos: { top: '46%', right: '0%' }, x: [0, -5, 5, 0], y: [0, 7, -5, 0], duration: 8, delay: 1.0 },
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
      className="py-16 sm:py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[96px] sm:pt-[118px]"
      {...PAGE_TRANSITION}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-10] select-none">
        <div className="absolute top-[10%] left-[5%] w-[360px] sm:w-[500px] h-[360px] sm:h-[500px] rounded-full orb-purple blur-[140px] opacity-70" />
        <div className="absolute bottom-[20%] right-[5%] w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] rounded-full orb-cyan blur-[130px] opacity-75" />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10 space-y-16 sm:space-y-24">

        {/* Section 1: Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <Reveal direction="left" distance={20} className="lg:col-span-6 text-left space-y-5 sm:space-y-6 flex flex-col justify-center min-w-0">
            <div className="w-fit">
              <span className="px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] sm:text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
                About the Engineer
              </span>
            </div>

            <div className="relative pb-3 sm:pb-4">
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_SMOOTH }}
                className="text-4xl sm:text-6xl lg:text-[68px] font-black font-display leading-[0.98] tracking-[-0.04em] bg-gradient-to-r from-primary via-purple-400 to-secondary bg-clip-text text-transparent select-none flex flex-wrap gap-x-3 pb-1"
              >
                <span>Ravindra</span>
                <span>Chavan</span>
              </motion.h1>
              <motion.div
                className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-primary to-secondary rounded"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.9, delay: 0.3, ease: EASE_SMOOTH }}
              />
            </div>

            <div className="space-y-1.5 text-left pb-1 min-w-0">
              <div className="min-h-[28px] md:min-h-[32px] w-full flex items-center">
                <AnimatedRole className="text-base sm:text-lg md:text-xl" />
              </div>

              <p className="text-[10px] sm:text-xs font-mono font-bold text-secondary-hover dark:text-secondary-light/80 tracking-wider uppercase min-h-[20px] flex items-center flex-wrap">
                <span>{typewriterText}</span>
                <span className="w-[2px] h-3.5 bg-primary-light ml-1 animate-pulse inline-block shrink-0" />
              </p>
            </div>

            <p className="text-xs sm:text-sm md:text-base text-text-muted leading-relaxed">
              {PROFILE.summary}
            </p>

            <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1 text-[11px] sm:text-xs font-mono text-text-muted">
              <div className="flex items-center gap-2 bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 px-3 py-2 rounded-xl text-neutral-800 dark:text-text-muted font-medium">
                <MapPin size={14} className="text-secondary shrink-0" />
                <span>{PROFILE.locationNote}</span>
              </div>
              <div className="flex items-center gap-2 bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 px-3 py-2 rounded-xl text-neutral-800 dark:text-text-muted font-medium max-w-full min-w-0">
                <Mail size={14} className="text-primary shrink-0" />
                <a href={PROFILE.emailHref} className="hover:text-text-title transition-colors break-all">
                  {PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-2 bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 px-3 py-2 rounded-xl text-neutral-800 dark:text-text-muted font-medium">
                <Phone size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                <a href={PROFILE.phoneHref} className="hover:text-text-title transition-colors">
                  {PROFILE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <motion.a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
              >
                View Resume (PDF)
              </motion.a>
              <motion.a
                href={PROFILE.resumePath}
                download="Ravindra_Chavan_Resume.pdf"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 dark:bg-white/[0.03] dark:hover:bg-white/5 dark:text-text-title dark:border-white/10 text-xs font-bold transition-colors cursor-pointer shadow-sm"
              >
                Download Resume
              </motion.a>
            </div>
          </Reveal>

          {/* Right Panel: Portrait with Floating AI Badges (Mobile-safe bounds) */}
          <Reveal direction="right" distance={20} delay={0.1} className="lg:col-span-6 flex justify-center relative py-4">
            <div className="relative w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] md:w-[410px] md:h-[410px] max-w-full flex items-center justify-center">
              <div className="relative flex items-center justify-center z-10">
                <motion.div
                  animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.6, 0.35] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full blur-[40px] bg-gradient-to-r from-primary via-secondary to-accent-cyan opacity-50 z-0"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-[4px] rounded-full z-0 p-[2px] opacity-90"
                  style={{
                    background: 'conic-gradient(from 0deg, #8B5CF6, #EC4899, #06B6D4, #10B981, #8B5CF6)',
                    filter: 'drop-shadow(0 0 18px rgba(139,92,246,0.4))'
                  }}
                />
                <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full p-[3px] bg-gradient-to-tr from-primary via-secondary to-primary-light shadow-[0_0_45px_rgba(139,92,246,0.35)] shrink-0 z-10">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-bg-darkest relative bg-bg-dark flex items-center justify-center shadow-inner">
                    <img
                      src={profileImg}
                      alt={`${PROFILE.name} Profile`}
                      className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 hover:scale-110"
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
                    whileHover={{ scale: 1.08 }}
                    className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-neutral-300 dark:border-white/15 shadow-lg flex items-center gap-1.5 cursor-default hover:border-primary/50 transition-colors"
                  >
                    <span className="text-xs sm:text-sm flex items-center justify-center">{badge.icon}</span>
                    <span className="text-[9px] font-bold font-mono text-neutral-800 dark:text-slate-200">{badge.name}</span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Section 2: Snapshot Cards */}
        <div className="border-t border-neutral-200 dark:border-white/10 pt-14 sm:pt-16 space-y-8">
          <Reveal className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-title tracking-tight">
              Profile Snapshot
            </h2>
            <p className="text-xs text-text-muted mt-2">
              Production experience delivering secure Generative AI systems end to end.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {infoCards.map((card) => (
              <StaggerItem key={card.title}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  className={`p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 shadow-sm text-left flex flex-col justify-between h-36 sm:h-40 transition-colors ${card.color}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-text-muted font-mono uppercase tracking-wider">
                      {card.title}
                    </span>
                    <span className="text-xl select-none">{card.icon}</span>
                  </div>
                  <div className="text-base font-extrabold text-text-title font-display mt-3">
                    {card.desc}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Section 3: Primary Tools */}
        <div className="border-t border-neutral-200 dark:border-white/10 pt-14 sm:pt-16 space-y-8">
          <Reveal className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono font-bold text-primary uppercase tracking-widest">CORE TOOLKIT</span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-title tracking-tight mt-2">
              Primary GenAI &amp; Cloud Technologies
            </h2>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 max-w-5xl mx-auto">
            {primaryTools.map((tech) => (
              <StaggerItem key={tech.name}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="h-full p-4 rounded-xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 flex items-center gap-3 hover:border-primary/40 transition-colors text-left shadow-sm dark:shadow-none"
                >
                  <span className="text-2xl shrink-0">{tech.icon}</span>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-text-title">{tech.name}</h4>
                    <p className="text-[10px] text-text-muted leading-snug mt-0.5">{tech.desc}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Section 4: Experience & Education */}
        <div className="border-t border-neutral-200 dark:border-white/10 pt-14 sm:pt-16 pb-8 space-y-8">
          <Reveal className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest">BACKGROUND</span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-title tracking-tight mt-2">
              Experience &amp; Education
            </h2>
          </Reveal>

          <div className="max-w-3xl mx-auto space-y-6 text-left">
            <Reveal className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 dark:border-white/10 pb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Briefcase size={18} className="text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-text-title font-display">{PROFILE.experience.role}</h3>
                    <p className="text-xs font-mono text-primary-light font-semibold">{PROFILE.experience.company}</p>
                  </div>
                </div>
                <span className="w-fit text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 shrink-0">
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
            </Reveal>

            <Reveal delay={0.08} className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0b0f19] border border-neutral-300 dark:border-white/10 shadow-sm flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/25 text-purple-600 dark:text-purple-400 shrink-0">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold text-text-title font-display">{PROFILE.education.degree}</h3>
                <p className="text-xs font-mono text-primary-light font-semibold mt-0.5">{PROFILE.education.university}</p>
                <p className="text-xs text-text-muted mt-1.5 leading-relaxed">{PROFILE.education.summary}</p>
              </div>
            </Reveal>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
