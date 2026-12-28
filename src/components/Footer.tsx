import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { Mail, MapPin, ShieldCheck } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { SPRING_SMOOTH } from './motionConfig';

export default function Footer() {
  const navigate = useNavigate();

  const socialLinks = [
    { icon: <FaGithub size={15} />, url: "https://github.com/ravichavan9970", label: "GitHub", color: "hover:text-neutral-900 dark:hover:text-white" },
    { icon: <FaLinkedin size={15} />, url: "https://www.linkedin.com/in/ravindra-chavan-4ba744250/", label: "LinkedIn", color: "hover:text-blue-600 dark:hover:text-blue-400" },
    { icon: <FaWhatsapp size={15} />, url: "https://wa.me/917447661921", label: "WhatsApp", color: "hover:text-emerald-600 dark:hover:text-emerald-400" },
    { icon: <FaInstagram size={15} />, url: "https://www.instagram.com/ravi_chavan_2002?igsh=MTBsd2dnN2N0bjlyOA==", label: "Instagram", color: "hover:text-pink-600 dark:hover:text-pink-400" },
    { icon: <Mail size={15} />, url: "https://mail.google.com/mail/?view=cm&fs=1&to=ravindrachavan265125@gmail.com", label: "Email via Gmail", color: "hover:text-cyan-600 dark:hover:text-cyan-400" },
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
    "Java 21 LTS",
    "Spring Boot 3.3.3",
    "Spring Security JWT",
    "MySQL 8.0",
    "Pessimistic Locking",
    "Docker & Render",
    "React 19"
  ];

  return (
    <footer className="w-full bg-neutral-100/90 dark:bg-[#0b0f19] border-t border-neutral-200 dark:border-white/10 relative overflow-x-clip pt-10 sm:pt-16 pb-6 sm:pb-8 z-10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-12">
        
        {/* TOP SECTION: Engineering CTA Banner (centered on mobile, split on desktop) */}
        <Reveal
          direction="up"
          distance={30}
          duration={0.72}
          className="p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white dark:bg-white/[0.02] border border-neutral-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 shadow-sm dark:shadow-xl text-center md:text-left overflow-hidden"
        >
          <Reveal direction="left" distance={32} delay={0.12} className="space-y-2 max-w-xl">
            <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light font-bold block">
              // RECRUITER & CLIENT ACCESS //
            </span>
            <h3 className="text-xl sm:text-3xl font-bold font-display text-neutral-900 dark:text-white tracking-tight">
              Ready to Build High-Concurrency Systems?
            </h3>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-sans">
              Open to Java Full-Stack roles, distributed backend architectures, and mission-critical microservice contracts. Available for immediate onboarding.
            </p>
          </Reveal>
          
          <Reveal direction="right" distance={32} delay={0.2} className="w-full md:w-auto grid grid-cols-2 md:flex gap-2.5 sm:gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SMOOTH}
              onClick={() => navigate('/contact')}
              className="px-4 sm:px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs cursor-pointer shadow-md flex items-center justify-center whitespace-nowrap"
            >
              Initiate Contact
            </motion.button>
            <motion.a
              href="/resume/Ravindra_Chavan_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SMOOTH}
              className="px-4 sm:px-5 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:text-white dark:border-white/10 text-xs font-mono font-bold cursor-pointer shadow-sm flex items-center justify-center whitespace-nowrap"
            >
              Resume (PDF)
            </motion.a>
          </Reveal>
        </Reveal>

        {/* MIDDLE SECTION: Balanced centered stack on mobile, 12-col grid on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 text-center sm:text-left items-start">
          
          {/* Column 1: Profile Description */}
          <Reveal direction="left" distance={36} delay={0.05} className="lg:col-span-5 space-y-3">
            <div>
              <h4 className="font-bold text-base font-display text-neutral-900 dark:text-white">
                Ravindra Chavan
              </h4>
              <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 font-semibold block mt-0.5">
                Associate Software Engineer · Java Full-Stack
              </span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed max-w-sm mx-auto sm:mx-0 font-sans">
              Specialized in high-concurrency systems, Spring Boot 3.3, dual-cloud disaster recovery, and pessimistic database locking.
            </p>
            <StaggerGroup stagger={0.05} delayChildren={0.14} className="flex items-center justify-center sm:justify-start gap-2 pt-1">
              {socialLinks.map((social) => (
                <StaggerItem key={social.label} direction="up" distance={12}>
                  <motion.a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2, scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                    transition={SPRING_SMOOTH}
                    className={`p-2.5 sm:p-2 rounded-lg bg-neutral-200/60 dark:bg-white/[0.03] border border-neutral-300 dark:border-white/10 text-neutral-600 dark:text-text-muted flex items-center justify-center transition-colors ${social.color}`}
                    title={social.label}
                  >
                    {social.icon}
                  </motion.a>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>

          {/* Column 2: Navigation (compact 3x2 grid on mobile, vertical list on sm+) */}
          <Reveal direction="up" distance={28} delay={0.14} className="lg:col-span-3 space-y-3 font-mono text-xs pt-6 border-t border-neutral-200 dark:border-white/[0.06] sm:pt-0 sm:border-t-0">
            <h5 className="text-neutral-900 dark:text-white font-bold text-xs uppercase tracking-wider">
              Navigation
            </h5>
            <ul className="grid grid-cols-3 sm:grid-cols-1 gap-x-3 gap-y-2 sm:gap-y-1.5 text-text-muted">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigate(link.path)}
                    className="w-full sm:w-auto py-1 sm:py-0 rounded-lg bg-neutral-200/40 dark:bg-white/[0.02] sm:bg-transparent sm:dark:bg-transparent border border-neutral-200/80 dark:border-white/[0.06] sm:border-0 hover:text-neutral-900 dark:hover:text-white sm:hover:translate-x-1 transition-all cursor-pointer text-center sm:text-left font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Column 3: Stack Badges */}
          <Reveal direction="right" distance={36} delay={0.22} className="lg:col-span-4 space-y-3 font-mono text-xs pt-6 border-t border-neutral-200 dark:border-white/[0.06] sm:pt-0 sm:border-t-0">
            <h5 className="text-neutral-900 dark:text-white font-bold text-xs uppercase tracking-wider">
              Engineering Foundations
            </h5>
            <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 sm:px-2 sm:py-0.5 rounded-md sm:rounded bg-neutral-200/70 dark:bg-white/[0.03] border border-neutral-300 dark:border-white/[0.08] text-[10px] text-neutral-800 dark:text-text-muted font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="text-[11px] text-text-muted space-y-1.5 pt-2">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <MapPin size={12} className="text-purple-600 dark:text-purple-400 shrink-0" />
                <span className="text-neutral-700 dark:text-text-muted">Pune, Maharashtra, India</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Mail size={12} className="text-cyan-700 dark:text-cyan-400 shrink-0" />
                <span className="text-neutral-700 dark:text-text-muted break-all sm:break-normal">ravindrachavan265125@gmail.com</span>
              </div>
            </div>
          </Reveal>

        </div>

        {/* BOTTOM BAR: clean centered wrap on mobile, split bar on desktop */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 sm:pt-6 border-t border-neutral-200 dark:border-white/[0.08] text-[11px] font-mono text-text-muted overflow-hidden text-center sm:text-left">
          <Reveal direction="left" distance={24} delay={0.1}>
            © 2026 Ravindra Chavan. All rights reserved.
          </Reveal>
          
          <Reveal direction="right" distance={24} delay={0.16} className="inline-flex items-center justify-center gap-2 px-3.5 py-2 sm:py-1 rounded-2xl sm:rounded-full bg-neutral-200/60 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/[0.08] text-[10px] max-w-full leading-snug">
            <ShieldCheck size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-neutral-700 dark:text-text-muted text-center">Built with Hallmark Anti-Slop Standards · Verified Enterprise Specs</span>
          </Reveal>
        </div>

      </div>
    </footer>
  );
}
