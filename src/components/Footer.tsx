import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { Mail, MapPin, Phone, ShieldCheck, FileText } from 'lucide-react';
import { Reveal, StaggerGrid, StaggerItem, EASE_SMOOTH } from '../components/MotionPrimitives';
import { PROFILE } from '../data/profileData';

export default function Footer() {
  const navigate = useNavigate();

  const contactLinks = [
    { icon: <Mail size={15} />, url: PROFILE.gmailComposeUrl, label: "Email via Gmail", color: "hover:text-cyan-600 dark:hover:text-cyan-400" },
    { icon: <FaWhatsapp size={15} />, url: PROFILE.whatsappUrl, label: "WhatsApp", color: "hover:text-emerald-600 dark:hover:text-emerald-400" },
    { icon: <Phone size={15} />, url: PROFILE.phoneHref, label: "Call", color: "hover:text-purple-600 dark:hover:text-purple-400" },
    { icon: <FileText size={15} />, url: PROFILE.resumePath, label: "Resume (PDF)", color: "hover:text-amber-600 dark:hover:text-amber-400" },
  ];

  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Skills", path: "/skills" },
    { label: "Projects", path: "/projects" },
    { label: "Journey", path: "/journey" },
    { label: "Contact", path: "/contact" }
  ];

  const techStack = [
    "Python & FastAPI",
    "LangChain & LangGraph",
    "Amazon Bedrock",
    "Amazon OpenSearch",
    "RAG & Vector DBs",
    "Agentic AI",
    "RAGAS & LangSmith",
    "Docker & AWS"
  ];

  return (
    <footer className="w-full bg-neutral-100/90 dark:bg-[#0b0f19] border-t border-neutral-200 dark:border-white/10 relative overflow-hidden pt-12 sm:pt-16 pb-8 z-10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">

        {/* Top CTA Banner */}
        <Reveal className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm dark:shadow-xl text-left">
          <div className="space-y-2 max-w-xl">
            <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light font-bold">
              // RECRUITER &amp; CLIENT ACCESS //
            </span>
            <h3 className="text-xl sm:text-3xl font-bold font-display text-neutral-900 dark:text-white tracking-tight">
              Ready to Build Production GenAI Systems?
            </h3>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-sans">
              Open to Generative AI Engineer, LLM Engineer, RAG Developer, and Agentic AI roles. Based in Pune, Maharashtra (Open to Remote).
            </p>
          </div>

          <div className="flex flex-col xs:flex-row sm:flex-row gap-2.5 sm:gap-3 shrink-0 w-full md:w-auto">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/contact')}
              className="w-full md:w-auto px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs transition-colors cursor-pointer shadow-md"
            >
              Initiate Contact
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-5 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:text-white dark:border-white/10 text-xs font-mono font-bold transition-colors cursor-pointer shadow-sm text-center"
            >
              Resume (PDF)
            </motion.a>
          </div>
        </Reveal>

        {/* Middle Columns */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 text-left items-start">

          <StaggerItem className="lg:col-span-5 space-y-3 min-w-0">
            <div>
              <h4 className="font-bold text-base font-display text-neutral-900 dark:text-white">
                {PROFILE.name}
              </h4>
              <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 font-semibold block mt-0.5 leading-snug">
                {PROFILE.headline}
              </span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed max-w-sm font-sans">
              3+ years of experience building, deploying, and supporting LLM applications, RAG pipelines, and Agentic AI chatbots on AWS for banking and healthcare clients.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {contactLinks.map((item) => (
                <motion.a
                  key={item.label}
                  whileHover={{ y: -2, scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                  href={item.url}
                  target={item.url.startsWith('http') || item.url.endsWith('.pdf') ? '_blank' : undefined}
                  rel={item.url.startsWith('http') || item.url.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                  className={`p-2.5 rounded-lg bg-neutral-200/70 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 text-neutral-700 dark:text-text-muted transition-colors ${item.color}`}
                  title={item.label}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </StaggerItem>

          <StaggerItem className="lg:col-span-3 space-y-3 font-mono text-xs">
            <h5 className="text-neutral-900 dark:text-white font-bold text-xs uppercase tracking-wider">
              Navigation
            </h5>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 text-text-muted">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigate(link.path)}
                    className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer text-left font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem className="lg:col-span-4 space-y-3 font-mono text-xs min-w-0">
            <h5 className="text-neutral-900 dark:text-white font-bold text-xs uppercase tracking-wider">
              Core AI Stack
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded bg-neutral-200/70 dark:bg-white/[0.03] border border-neutral-300 dark:border-white/[0.08] text-[10px] text-neutral-800 dark:text-text-muted font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="text-[11px] text-text-muted space-y-1.5 pt-2">
              <div className="flex items-center gap-2">
                <MapPin size={12} className="text-purple-600 dark:text-purple-400 shrink-0" />
                <span className="text-neutral-700 dark:text-text-muted">{PROFILE.locationNote}</span>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <Mail size={12} className="text-cyan-700 dark:text-cyan-400 shrink-0" />
                <a href={PROFILE.emailHref} className="text-neutral-700 dark:text-text-muted hover:text-neutral-900 dark:hover:text-white transition-colors break-all">
                  {PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={12} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                <a href={PROFILE.phoneHref} className="text-neutral-700 dark:text-text-muted hover:text-neutral-900 dark:hover:text-white transition-colors">
                  {PROFILE.phoneDisplay}
                </a>
              </div>
            </div>
          </StaggerItem>

        </StaggerGrid>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-neutral-200 dark:border-white/[0.08] text-[11px] font-mono text-text-muted text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/[0.08] text-[10px]">
            <ShieldCheck size={12} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-neutral-700 dark:text-text-muted">Generative AI · LLM Engineering · Production RAG</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
