import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { Mail, MapPin, ShieldCheck } from 'lucide-react';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  AnimatedDivider,
} from './MotionPrimitives';
import { EASE_SMOOTH, SPRING_SMOOTH, threeWaySide } from './motionConfig';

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
    <footer className="w-full bg-neutral-100/90 dark:bg-[#0b0f19] border-t border-neutral-200 dark:border-white/10 relative overflow-hidden pt-10 sm:pt-16 pb-6 sm:pb-8 z-10">
      {/* Traveling luminous beam along the top edge */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[1.5px] overflow-hidden pointer-events-none z-20">
        <motion.div
          className="h-full w-1/2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80"
          animate={{ x: ['-100%', '220%'] }}
          transition={{ duration: 4.6, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
        />
      </div>

      {/* Subtle ambient drifting background auras */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-cyan-500/[0.06] dark:bg-cyan-500/[0.08] blur-3xl"
          animate={{ x: [0, 28, -12, 0], y: [0, -20, 12, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -top-20 -right-24 w-72 h-72 rounded-full bg-purple-500/[0.06] dark:bg-purple-500/[0.09] blur-3xl"
          animate={{ x: [0, -26, 14, 0], y: [0, 18, -14, 0], scale: [1, 1.08, 0.95, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-12 relative z-10">
        
        {/* TOP SECTION: Engineering CTA Banner (step-by-step opposing glides + sheen sweep) */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 'some' }}
          transition={{ duration: 0.72, ease: EASE_SMOOTH }}
          className="relative p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white dark:bg-white/[0.02] border border-neutral-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 shadow-sm dark:shadow-xl text-center md:text-left overflow-hidden"
        >
          {/* Ambient diagonal specular sheen across CTA banner */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 dark:via-white/[0.05] to-transparent -skew-x-12"
              animate={{ x: ['-150%', '380%'] }}
              transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 3.2, ease: 'easeInOut' }}
            />
          </div>

          <StaggerGroup once={false} stagger={0.09} delayChildren={0.08} className="space-y-2 max-w-xl relative z-10">
            <StaggerItem direction="down" distance={16} duration={0.55}>
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light font-bold block">
                // RECRUITER & CLIENT ACCESS //
              </span>
            </StaggerItem>
            <StaggerItem direction="left" distance={28} duration={0.68}>
              <h3 className="text-xl sm:text-3xl font-bold font-display text-neutral-900 dark:text-white tracking-tight">
                Ready to Build High-Concurrency Systems?
              </h3>
            </StaggerItem>
            <StaggerItem direction="up" distance={18} duration={0.62}>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-sans">
                Open to Java Full-Stack roles, distributed backend architectures, and mission-critical microservice contracts. Available for immediate onboarding.
              </p>
            </StaggerItem>
          </StaggerGroup>
          
          <div className="w-full md:w-auto grid grid-cols-2 md:flex gap-2.5 sm:gap-3 shrink-0 relative z-10">
            <Reveal once={false} direction="left" distance={28} delay={0.18} duration={0.65}>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_SMOOTH}
                onClick={() => navigate('/contact')}
                className="relative w-full overflow-hidden px-4 sm:px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs cursor-pointer shadow-md flex items-center justify-center whitespace-nowrap"
              >
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 dark:via-black/10 to-transparent -skew-x-12 pointer-events-none"
                  animate={{ x: ['-160%', '220%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3.0, ease: 'easeInOut' }}
                />
                <span className="relative z-10">Initiate Contact</span>
              </motion.button>
            </Reveal>
            <Reveal once={false} direction="right" distance={28} delay={0.26} duration={0.65}>
              <motion.a
                href="/resume/Ravindra_Chavan_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                transition={SPRING_SMOOTH}
                className="w-full px-4 sm:px-5 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:text-white dark:border-white/10 text-xs font-mono font-bold cursor-pointer shadow-sm flex items-center justify-center whitespace-nowrap"
              >
                Resume (PDF)
              </motion.a>
            </Reveal>
          </div>
        </motion.div>

        {/* MIDDLE SECTION: Balanced centered stack on mobile, 12-col grid on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 text-center sm:text-left items-start">
          
          {/* Column 1: Profile Description (step-by-step from left/right/up + cascading social icons) */}
          <div className="lg:col-span-5 space-y-3">
            <StaggerGroup once={false} stagger={0.08} delayChildren={0.06} className="space-y-3">
              <div>
                <StaggerItem direction="left" distance={26} duration={0.62}>
                  <h4 className="font-bold text-base font-display text-neutral-900 dark:text-white">
                    Ravindra Chavan
                  </h4>
                </StaggerItem>
                <StaggerItem direction="right" distance={26} duration={0.62}>
                  <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 font-semibold block mt-0.5">
                    Associate Software Engineer · Java Full-Stack
                  </span>
                </StaggerItem>
              </div>
              <StaggerItem direction="up" distance={18} duration={0.62}>
                <p className="text-xs text-text-muted leading-relaxed max-w-sm mx-auto sm:mx-0 font-sans">
                  Specialized in high-concurrency systems, Spring Boot 3.3, dual-cloud disaster recovery, and pessimistic database locking.
                </p>
              </StaggerItem>
            </StaggerGroup>

            <StaggerGroup once={false} stagger={0.075} delayChildren={0.14} className="flex items-center justify-center sm:justify-start gap-2 pt-1">
              {socialLinks.map((social, idx) => (
                <StaggerItem key={social.label} direction={threeWaySide(idx)} distance={20} duration={0.56}>
                  <motion.a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    transition={SPRING_SMOOTH}
                    className={`p-2.5 sm:p-2 rounded-lg bg-neutral-200/60 dark:bg-white/[0.03] border border-neutral-300 dark:border-white/10 text-neutral-600 dark:text-text-muted flex items-center justify-center transition-colors ${social.color}`}
                    title={social.label}
                  >
                    {social.icon}
                  </motion.a>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Mobile Hairline Divider */}
          <AnimatedDivider once={false} className="sm:hidden -my-2" />

          {/* Column 2: Navigation (heading down + 6 nav pills gliding in step-by-step from alternating sides) */}
          <div className="lg:col-span-3 space-y-3 font-mono text-xs">
            <Reveal once={false} direction="down" distance={16} duration={0.56}>
              <h5 className="text-neutral-900 dark:text-white font-bold text-xs uppercase tracking-wider">
                Navigation
              </h5>
            </Reveal>
            <StaggerGroup once={false} stagger={0.07} delayChildren={0.08} className="grid grid-cols-3 sm:grid-cols-1 gap-x-3 gap-y-2 sm:gap-y-1.5 text-text-muted">
              {quickLinks.map((link, idx) => (
                <StaggerItem key={link.label} direction={threeWaySide(idx)} distance={24} duration={0.58}>
                  <motion.button
                    type="button"
                    whileHover={{ y: -1, scale: 1.03 }}
                    whileTap={{ scale: 0.93 }}
                    transition={SPRING_SMOOTH}
                    onClick={() => navigate(link.path)}
                    className="w-full sm:w-auto py-1.5 sm:py-0 rounded-lg bg-neutral-200/40 dark:bg-white/[0.02] sm:bg-transparent sm:dark:bg-transparent border border-neutral-200/80 dark:border-white/[0.06] sm:border-0 hover:text-neutral-900 dark:hover:text-white hover:border-cyan-500/40 sm:hover:translate-x-1 transition-colors cursor-pointer text-center sm:text-left font-medium"
                  >
                    {link.label}
                  </motion.button>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Mobile Hairline Divider */}
          <AnimatedDivider once={false} className="sm:hidden -my-2" />

          {/* Column 3: Stack Badges (heading down + 7 badges waving in step-by-step + opposing contact rows) */}
          <div className="lg:col-span-4 space-y-3 font-mono text-xs">
            <Reveal once={false} direction="down" distance={16} duration={0.56}>
              <h5 className="text-neutral-900 dark:text-white font-bold text-xs uppercase tracking-wider">
                Engineering Foundations
              </h5>
            </Reveal>
            <StaggerGroup once={false} stagger={0.06} delayChildren={0.08} className="flex flex-wrap justify-center sm:justify-start gap-1.5">
              {techStack.map((tech, idx) => (
                <StaggerItem key={tech} direction={threeWaySide(idx)} distance={20} duration={0.55}>
                  <motion.span
                    whileHover={{ y: -2, scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    transition={SPRING_SMOOTH}
                    className="inline-block px-2.5 py-1 sm:px-2 sm:py-0.5 rounded-md sm:rounded bg-neutral-200/70 dark:bg-white/[0.03] border border-neutral-300 dark:border-white/[0.08] hover:border-cyan-500/40 text-[10px] text-neutral-800 dark:text-text-muted font-medium transition-colors"
                  >
                    {tech}
                  </motion.span>
                </StaggerItem>
              ))}
            </StaggerGroup>
            <div className="text-[11px] text-text-muted space-y-1.5 pt-2">
              <Reveal once={false} direction="left" distance={24} delay={0.18} duration={0.58} className="flex items-center justify-center sm:justify-start gap-2">
                <MapPin size={12} className="text-purple-600 dark:text-purple-400 shrink-0" />
                <span className="text-neutral-700 dark:text-text-muted">Pune, Maharashtra, India</span>
              </Reveal>
              <Reveal once={false} direction="right" distance={24} delay={0.26} duration={0.58} className="flex items-center justify-center sm:justify-start gap-2">
                <Mail size={12} className="text-cyan-700 dark:text-cyan-400 shrink-0" />
                <span className="text-neutral-700 dark:text-text-muted break-all sm:break-normal">ravindrachavan265125@gmail.com</span>
              </Reveal>
            </div>
          </div>

        </div>

        {/* BOTTOM BAR: drawn divider + opposing copyright & shimmering compliance badge */}
        <div className="space-y-5 sm:space-y-6">
          <AnimatedDivider once={false} />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-text-muted text-center sm:text-left">
            <Reveal once={false} direction="left" distance={26} delay={0.08} duration={0.62}>
              © 2026 Ravindra Chavan. All rights reserved.
            </Reveal>
            
            <Reveal
              once={false}
              direction="right"
              distance={26}
              delay={0.16}
              duration={0.64}
              className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-3.5 py-2 sm:py-1 rounded-2xl sm:rounded-full bg-neutral-200/60 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/[0.08] text-[10px] max-w-full leading-snug"
            >
              {/* Soft traveling shimmer across the compliance badge */}
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/15 to-transparent -skew-x-12 pointer-events-none"
                animate={{ x: ['-150%', '220%'] }}
                transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }}
              />
              <motion.span
                className="relative z-10 shrink-0 flex items-center"
                animate={{ scale: [1, 1.18, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ShieldCheck size={13} className="text-emerald-600 dark:text-emerald-400" />
              </motion.span>
              <span className="relative z-10 text-neutral-700 dark:text-text-muted text-center">
                Built with Hallmark Anti-Slop Standards · Verified Enterprise Specs
              </span>
            </Reveal>
          </div>
        </div>

      </div>
    </footer>
  );
}
