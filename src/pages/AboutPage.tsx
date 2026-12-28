import { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  FaReact, FaDocker, FaJava 
} from 'react-icons/fa';
import { 
  SiTypescript, SiSpringboot, SiMysql, SiTailwindcss 
} from 'react-icons/si';
import { MapPin, Mail } from 'lucide-react';
import AnimatedRole from '../components/AnimatedRole';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  TimelineProgressLine,
} from '../components/MotionPrimitives';
import {
  EASE_SMOOTH,
  SPRING_SMOOTH,
  fourWaySide,
  alternatingSide,
} from '../components/motionConfig';
import ravindraChavanImg from '../assets/Ravindra_Chavan.png';

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);

  // Typewriter effect
  const typewriterTexts = useMemo(() => [
    "Enterprise Java Applications",
    "Spring Boot & Microservices",
    "High-Concurrency Systems",
    "REST API Architectures"
  ], []);
  const [typewriterText, setTypewriterText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const handleType = () => {
      const currentFullText = typewriterTexts[textIndex];
      if (!isDeleting) {
        setTypewriterText(currentFullText.slice(0, typewriterText.length + 1));
        setTypingSpeed(60);
        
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

  // 4 True recruiter-friendly developer cards
  const infoCards = [
    {
      title: "Current Focus",
      desc: "Shivchhatra Trekkers & MultiVendor",
      icon: "🚀",
      color: "hover:border-primary-light/35 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
    },
    {
      title: "Deep Dive Learning",
      desc: "Microservices & Spring Security",
      icon: "🌱",
      color: "hover:border-secondary-light/35 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]"
    },
    {
      title: "Recent Activity",
      desc: "Java 21 & MySQL Schemas",
      icon: "💻",
      color: "hover:border-emerald-500/35 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]"
    },
    {
      title: "Location",
      desc: "Pune, Maharashtra, India",
      icon: "📍",
      color: "hover:border-secondary/35 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
    }
  ];

  // Floating tech stack around avatar
  const floatingBadges = [
    { name: "Java 21", icon: <FaJava className="text-[#007396]" />, pos: { top: '8%', left: '8%' }, x: [0, 8, -6, 0], y: [0, -12, 10, 0], duration: 6, delay: 0, glow: "rgba(0,115,150,0.25)", enterDir: 'left' as const },
    { name: "Spring Boot", icon: <SiSpringboot className="text-[#6DB33F]" />, pos: { top: '8%', right: '8%' }, x: [0, -10, 8, 0], y: [0, -8, 12, 0], duration: 7, delay: 0.5, glow: "rgba(109,179,63,0.25)", enterDir: 'right' as const },
    { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" />, pos: { bottom: '10%', left: '8%' }, x: [0, 6, -8, 0], y: [0, 10, -12, 0], duration: 8, delay: 0.2, glow: "rgba(68,121,161,0.25)", enterDir: 'left' as const },
    { name: "React", icon: <FaReact className="text-[#61DAFB]" />, pos: { bottom: '10%', right: '8%' }, x: [0, -8, 6, 0], y: [0, 8, -10, 0], duration: 6.5, delay: 1.0, glow: "rgba(97,218,251,0.25)", enterDir: 'right' as const },
    { name: "Docker", icon: <FaDocker className="text-[#2496ED]" />, pos: { top: '48%', left: '-12%' }, x: [0, 10, -8, 0], y: [0, -6, 8, 0], duration: 7.5, delay: 0.8, glow: "rgba(36,150,237,0.25)", enterDir: 'left' as const },
    { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" />, pos: { top: '48%', right: '-12%' }, x: [0, -6, 10, 0], y: [0, 12, -8, 0], duration: 8.5, delay: 1.2, glow: "rgba(49,120,198,0.25)", enterDir: 'right' as const },
  ];

  const techTools = [
    { name: "Java 21", icon: <FaJava className="text-[#007396]" />, desc: "Core Java, OOP, Streams & Concurrency" },
    { name: "Spring Boot 3", icon: <SiSpringboot className="text-[#6DB33F]" />, desc: "MVC, REST APIs & Auto-configuration" },
    { name: "Spring Security", icon: <SiSpringboot className="text-[#6DB33F]" />, desc: "JWT Auth, OTP Enforcements & RBAC" },
    { name: "MySQL 8.0", icon: <SiMysql className="text-[#4479A1]" />, desc: "Relational Schemas, Indexing & JPA" },
    { name: "React", icon: <FaReact className="text-[#61DAFB]" />, desc: "Dynamic UIs & State Management" },
    { name: "Docker", icon: <FaDocker className="text-[#2496ED]" />, desc: "Docker Compose One-Command Setup" },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#38BDF8]" />, desc: "Responsive Modern Utility Styling" },
    { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" />, desc: "Type-safe Client Application Logic" }
  ];

  const timelineSteps = [
    { year: "2021 – 2024", title: "Bachelor of Computer Science (B.Sc.)", desc: "New Arts Commerce & Science College, Shevgaon. Foundational computer science, algorithms, database systems, and object-oriented programming." },
    { year: "2024 – 2026", title: "Master of Computer Science (M.Sc.)", desc: "New Arts Commerce & Science College, Shevgaon. Advanced computer science curriculum, distributed systems, and software engineering concepts." },
    { year: "June 2026", title: "Java Full Stack Development Trainee", desc: "Naresh i Technologies, Hyderabad. Intensive practical training in Java 21, Spring Boot 3, Spring Security JWT, Microservices, Hibernate/JPA, MySQL, and React." }
  ];

  return (
    <div className="py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[108px]">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-10] select-none">
        <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full orb-purple blur-[140px] opacity-70" />
        <div className="absolute bottom-[20%] right-[5%] w-[450px] h-[450px] rounded-full orb-cyan blur-[130px] opacity-75" />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 relative z-10 space-y-24">
        
        {/* Section 1: Hero split (step-by-step from left & right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Panel: Branding & Profile Copy */}
          <StaggerGroup
            immediate
            stagger={0.09}
            delayChildren={0.05}
            className="lg:col-span-6 text-left space-y-6 flex flex-col justify-center"
          >
            <StaggerItem direction="left" distance={34} className="w-fit">
              <span className="px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono font-bold text-primary-light uppercase tracking-wider inline-block">
                About the Developer
              </span>
            </StaggerItem>
            
            {/* Massive Heading with Reveal and Underline */}
            <StaggerItem direction="up" distance={26} className="relative pb-4">
              <h1 className="text-5xl md:text-7xl lg:text-[72px] font-black font-display leading-[0.9] tracking-[-0.04em] bg-gradient-to-r from-primary via-primary-light to-secondary bg-clip-text text-transparent bg-300% animate-gradient-flow relative select-none cursor-default flex flex-col lg:flex-row lg:flex-nowrap lg:gap-x-4 lg:whitespace-nowrap glow-pulse pb-1">
                <span className="whitespace-nowrap">Ravindra</span>
                <span className="whitespace-nowrap">Chavan</span>
              </h1>
              <motion.div 
                className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-primary to-secondary rounded"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ originX: 0 }}
                transition={{ duration: 1.0, delay: 0.45, ease: EASE_SMOOTH }}
              />
            </StaggerItem>

            {/* Subtitle/Role with rotating professional titles and typewriter */}
            <StaggerItem direction="left" distance={24} className="space-y-1.5 text-left pb-1">
              <div className="relative h-[24px] md:h-[30px] overflow-hidden w-full">
                <AnimatedRole className="text-lg md:text-xl absolute left-0 top-0" />
              </div>
              <p className="text-[10px] md:text-xs font-mono font-bold text-secondary-light/80 tracking-widest uppercase h-5 flex items-center">
                {typewriterText}
                <span className="w-[2px] h-3.5 bg-primary-light ml-1 animate-pulse inline-block" />
              </p>
            </StaggerItem>
            
            {/* Authentic Copy Block */}
            <StaggerItem direction="up" distance={22} className="space-y-4 text-sm md:text-base text-text-muted leading-relaxed">
              <p>
                Results-driven Full-Stack Java Software Engineer with hands-on experience building scalable, secure enterprise applications using Java 21, Spring Boot 3, Spring Security (JWT), and MySQL. Skilled in REST API design, high-concurrency systems with pessimistic locking, containerized deployments (Docker), and test-driven development (JUnit 5/Mockito). Experienced building responsive frontend UIs in React and collaborating in Agile teams to deliver features from design through production.
              </p>
            </StaggerItem>

            {/* Quick Contact & Details */}
            <StaggerItem direction="left" distance={28} className="flex flex-wrap gap-4 pt-2 text-xs font-mono text-text-muted">
              <div className="flex items-center gap-2 bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 px-3.5 py-2 rounded-xl text-neutral-800 dark:text-text-muted font-medium">
                <MapPin size={14} className="text-secondary" />
                <span>Pune, Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-2 bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 px-3.5 py-2 rounded-xl text-neutral-800 dark:text-text-muted font-medium">
                <Mail size={14} className="text-primary" />
                <a href="mailto:ravindrachavan265125@gmail.com" className="hover:text-text-title transition-colors">
                  ravindrachavan265125@gmail.com
                </a>
              </div>
            </StaggerItem>

            {/* Action buttons (opposing glide) */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Reveal immediate direction="left" distance={24} delay={0.55}>
                <motion.a
                  href="/resume/Ravindra_Chavan_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SMOOTH}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  📄 View Resume
                </motion.a>
              </Reveal>
              <Reveal immediate direction="right" distance={24} delay={0.62}>
                <motion.a
                  href="/resume/Ravindra_Chavan_Resume.pdf"
                  download="Ravindra_Chavan_Resume.pdf"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SMOOTH}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 dark:bg-white/[0.03] dark:hover:bg-white/5 dark:text-text-title dark:border-white/5 text-xs font-bold cursor-pointer shadow-sm"
                >
                  📥 Download Resume
                </motion.a>
              </Reveal>
            </div>

          </StaggerGroup>

          {/* Right Panel: Styled profile with staggered floating badges */}
          <Reveal 
            immediate
            direction="right"
            distance={52}
            delay={0.16}
            duration={0.82}
            className="lg:col-span-6 flex justify-center relative min-h-[420px]"
          >
            <div className="relative w-80 h-80 md:w-[400px] md:h-[400px] flex items-center justify-center">
              
              <div className="relative flex items-center justify-center z-10">
                <motion.div
                  animate={{
                    scale: [1, 1.12, 1],
                    opacity: [0.35, 0.65, 0.35]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 rounded-full blur-[45px] bg-gradient-to-r from-primary via-secondary to-accent-cyan opacity-50 z-0"
                />

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute -inset-[4px] rounded-full z-0 p-[2px] opacity-90"
                  style={{
                    background: 'conic-gradient(from 0deg, var(--color-primary, #8B5CF6), var(--color-secondary, #EC4899), #06B6D4, #10B981, var(--color-primary, #8B5CF6))',
                    filter: 'drop-shadow(0 0 18px rgba(139,92,246,0.45))'
                  }}
                />

                <motion.div
                  initial={{ scale: 0.88, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.78, delay: 0.25, ease: EASE_SMOOTH }}
                  className="relative w-52 h-52 md:w-72 md:h-72 rounded-full p-[3px] bg-gradient-to-tr from-primary via-secondary to-primary-light shadow-[0_0_45px_rgba(139,92,246,0.35)] flex-shrink-0 z-10"
                >
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-bg-darkest relative bg-white flex items-center justify-center shadow-inner">
                    <img 
                      src={ravindraChavanImg} 
                      alt="Ravindra Chavan Profile" 
                      className="w-full h-full object-cover object-[center_8%] transition-transform duration-700 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent pointer-events-none rounded-full" />
                  </div>
                </motion.div>
              </div>

              {/* Floating Tech Badges - Pop in from their respective sides, then drift smoothly */}
              {floatingBadges.map((badge, bIdx) => (
                <motion.div
                  key={badge.name}
                  className="absolute z-20"
                  style={badge.pos}
                  initial={{ opacity: 0, scale: 0.7, x: badge.enterDir === 'left' ? -30 : 30 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.65, delay: 0.36 + bIdx * 0.08, ease: EASE_SMOOTH }}
                >
                  <motion.div
                    animate={{
                      x: badge.x,
                      y: badge.y
                    }}
                    transition={{
                      duration: badge.duration,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: badge.delay
                    }}
                  >
                    <motion.div
                      className="p-2 px-3 rounded-xl bg-white dark:bg-bg-card backdrop-blur-md border border-neutral-300 dark:border-white/10 shadow-xl flex items-center gap-1.5 cursor-default hover:border-primary/50 transition-colors"
                      whileHover={{
                        scale: 1.1,
                        boxShadow: `0 0 20px ${badge.glow}`,
                      }}
                    >
                      <span className="text-sm flex items-center justify-center">{badge.icon}</span>
                      <span className="text-[9px] font-bold font-mono text-text-muted">{badge.name}</span>
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}

            </div>
          </Reveal>
        </div>

        {/* Section 2: Real Developer Stats & Current Status Cards (4-way directional entry) */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-16 space-y-8">
          <Reveal direction="up" distance={30} className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-title tracking-tight">
              Developer Overview
            </h2>
            <p className="text-xs text-text-muted mt-2">
              Real metrics and status details describing my technical focus.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {infoCards.map((card, idx) => (
              <Reveal
                key={card.title}
                direction={fourWaySide(idx)}
                distance={42}
                delay={idx * 0.1}
                duration={0.72}
                whileHover={{ y: -6, transition: SPRING_SMOOTH }}
                className={`p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 shadow-sm text-left flex flex-col justify-between h-40 transition-colors duration-300 ${card.color}`}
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
              </Reveal>
            ))}
          </div>
        </div>

        {/* Section 3: Tech Stack Grid (step-by-step from alternating sides) */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-16 space-y-8">
          <Reveal direction="down" distance={26} className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono font-bold text-primary uppercase tracking-widest">TECH STACK</span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-title tracking-tight mt-2">
              Primary Development Tools
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {techTools.map((tech, idx) => (
              <Reveal
                key={tech.name}
                direction={fourWaySide(idx)}
                distance={36}
                delay={(idx % 4) * 0.08 + Math.floor(idx / 4) * 0.12}
                duration={0.66}
                whileHover={{ y: -4, scale: 1.02, transition: SPRING_SMOOTH }}
                className="p-4 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 flex items-center gap-3 hover:border-primary/30 transition-colors duration-300 text-left"
              >
                <span className="text-2xl shrink-0">{tech.icon}</span>
                <div>
                  <h4 className="text-xs font-bold text-text-title">{tech.name}</h4>
                  <p className="text-[9px] text-text-muted">{tech.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Section 4: Animated Learning Timeline (scroll-drawn rail + alternating card slides) */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-16 pb-12 space-y-8">
          <Reveal direction="up" distance={28} className="text-center max-w-xl mx-auto">
            <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest">TIMELINE</span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-text-title tracking-tight mt-2">
              My Academic & Professional Journey
            </h2>
          </Reveal>
          <div ref={timelineRef} className="relative max-w-2xl mx-auto py-8">
            <TimelineProgressLine containerRef={timelineRef} className="absolute left-[15px] top-2 bottom-2 w-0.5" />
            <div className="space-y-8 text-left">
              {timelineSteps.map((step, sidx) => (
                <div key={sidx} className="relative pl-10">
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ ...SPRING_SMOOTH, delay: sidx * 0.1 }}
                    className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-bg-darkest border border-neutral-300 dark:border-white/10 flex items-center justify-center text-[10px] font-bold text-text-title shadow-lg z-10"
                  >
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
                  </motion.div>
                  <Reveal
                    direction={alternatingSide(sidx)}
                    distance={44}
                    delay={sidx * 0.12}
                    duration={0.72}
                    whileHover={{ y: -3, transition: SPRING_SMOOTH }}
                    className="p-5 rounded-2xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 hover:border-primary/20 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-primary-light uppercase tracking-wider">{step.year}</span>
                      <span className="text-text-muted">•</span>
                      <h4 className="text-xs font-bold text-text-title font-display">{step.title}</h4>
                    </div>
                    <p className="text-xs text-text-muted mt-2 leading-relaxed">{step.desc}</p>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
