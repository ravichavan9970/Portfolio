import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { Reveal, TimelineProgressLine } from '../components/MotionPrimitives';
import {
  SPRING_SMOOTH,
  VIEWPORT_ONCE,
  alternatingSide,
} from '../components/motionConfig';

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
  const timelineRef = useRef<HTMLDivElement>(null);

  const journeySteps: TimelineStep[] = [
    {
      step: "2021 – 2024",
      title: "Bachelor of Computer Science (B.Sc. CS)",
      subtitle: "Academic Foundation",
      desc: "New Arts Commerce & Science College, Shevgaon. Built strong foundational knowledge in Object-Oriented Programming, Data Structures, SQL Database Management, and Core Java.",
      tech: ["Java", "C/C++", "Data Structures", "SQL", "OOP Fundamentals"]
    },
    {
      step: "2024 – 2026",
      title: "Master of Computer Science (M.Sc. CS)",
      subtitle: "Advanced Computer Science",
      desc: "New Arts Commerce & Science College, Shevgaon. Focused on advanced software engineering principles, distributed computing, database optimization, and web application architecture.",
      tech: ["Advanced Java", "Distributed Systems", "Database Design", "Software Engineering"]
    },
    {
      step: "June 2026",
      title: "Java Full Stack Development Trainee",
      subtitle: "Naresh i Technologies, Hyderabad",
      desc: "Completed an intensive, practical full-stack Java training program focusing on enterprise backend systems, REST API architecture, microservices, containerization, and modern frontend integration.",
      tech: ["Java 21", "Spring Boot 3", "Spring Security JWT", "MySQL 8.0", "Docker", "React"]
    },
    {
      step: "2026",
      title: "Shivchhatra Trekkers – Sahyadri Expeditions & Heritage Hub",
      subtitle: "🚩 DUAL-CLOUD DR & EXPEDITION HUB",
      desc: "Architected a full-stack expedition booking platform with Spring Boot 3.3.3 & React 19 featuring 1-click dual-cloud Render replication, dynamic UPI QR generation, 12-digit UTR payment auditor, live boarding pass tracker (/track), and an encyclopedic Maratha fort guide.",
      tech: ["Java 21", "Spring Boot 3.3.3", "React 19", "Spring Data JPA", "H2 Disk DB", "Docker", "Tailwind CSS"],
      badge: "🚩 DUAL-CLOUD DR & EXPEDITION HUB",
      highlight: true
    },
    {
      step: "2026",
      title: "MultiVendor Marketplace & Service Booking",
      subtitle: "🔥 FLAGSHIP PROJECT",
      desc: "Designed and built a high-concurrency multi-vendor platform with 10-minute hold reservation daemons (@Scheduled), dual-identifier 6-digit OTP auth, pessimistic database locking, and vendor earnings analytics.",
      tech: ["Java 21", "Spring Boot 3.2.5", "Spring Security", "Spring Data JPA", "MySQL", "React"],
      badge: "🔥 FLAGSHIP PROJECT",
      highlight: true
    },
    {
      step: "2026",
      title: "StudySync – Student Productivity App",
      subtitle: "🚀 ENTERPRISE PRODUCTIVITY",
      desc: "Engineered 30+ RESTful APIs across 7 modules (Auth, Tasks, Pomodoro Timer, Focus Room, Analytics) documented with Swagger and containerized via Docker Compose.",
      tech: ["Java 21", "Spring Boot", "React", "Docker Compose", "MySQL", "Chart.js"],
      badge: "🚀 ENTERPRISE PRODUCTIVITY"
    },
    {
      step: "Current Goal",
      title: "Associate Software Engineer Role",
      subtitle: "💼 CAREER OBJECTIVE",
      desc: "Seeking Full-Stack Java Software Engineer opportunities in Pune/India to build scalable enterprise solutions and high-concurrency backend services.",
      bullets: ["Enterprise Backend Microservices", "High-Concurrency REST API Design", "Cloud Containerization & Security", "Agile Full-Stack Development"],
      tech: ["Java 21", "Spring Boot", "Docker", "MySQL", "React"],
      badge: "💼 CAREER OBJECTIVE"
    }
  ];

  return (
    <div className="py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[128px]">
      {/* Background blur orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-purple-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10 space-y-24">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <Reveal immediate direction="down" distance={22} delay={0.05}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
              Full Stack Developer Journey
            </span>
          </Reveal>
          <Reveal immediate direction="left" distance={36} delay={0.14}>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
              2026 — Full Stack Development Journey
            </h2>
          </Reveal>
          <Reveal immediate direction="right" distance={36} delay={0.24}>
            <p className="text-text-muted mt-4 max-w-lg mx-auto text-xs md:text-sm leading-relaxed">
              A vertical roadmap showing the academic progression from B.Sc. & M.Sc. CS, Java Full-Stack training at Naresh i Technologies, to building enterprise systems.
            </p>
          </Reveal>
        </div>

        {/* Alternating Vertical Timeline (center spine on desktop, left spine on mobile) */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto py-8">
          <TimelineProgressLine
            containerRef={timelineRef}
            className="absolute left-[17px] md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-0.5"
          />
          
          <div className="space-y-8 md:space-y-10">
            {journeySteps.map((step, idx) => {
              const isHighlight = step.highlight;
              const isLeftDesktop = idx % 2 === 0;
              const enterDir = alternatingSide(idx);

              return (
                <div
                  key={idx}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center"
                >
                  {/* Node pinned on timeline rail */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ ...SPRING_SMOOTH, delay: 0.08 }}
                    className="absolute left-[3px] md:left-1/2 md:-translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 flex items-center justify-center w-8 h-8 z-10"
                  >
                    <div className={`w-4 h-4 rounded-full bg-bg-darkest border-2 ${isHighlight ? 'border-primary shadow-[0_0_14px_rgba(139,92,246,0.7)]' : 'border-primary/55'} flex items-center justify-center relative`}>
                      <span className={`absolute inset-0 rounded-full bg-primary/25 ${isHighlight ? 'animate-ping' : 'animate-pulse'}`} />
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-light" />
                    </div>
                  </motion.div>

                  {/* Content Card positioned left or right on desktop */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeftDesktop
                        ? 'md:col-start-1 md:pr-12'
                        : 'md:col-start-2 md:pl-12'
                    }`}
                  >
                    <Reveal
                      direction={enterDir}
                      distance={56}
                      delay={0.08}
                      duration={0.76}
                      whileHover={{ y: -4, transition: SPRING_SMOOTH }}
                      className={`w-full p-5 sm:p-6 rounded-2xl border transition-colors duration-300 text-left ${
                        isHighlight 
                          ? 'bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent border-primary/40 shadow-[0_0_24px_rgba(139,92,246,0.12)]'
                          : 'bg-white dark:bg-white/[0.01] border-neutral-200 dark:border-white/5 hover:border-primary/40 shadow-sm'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className="text-[9px] font-mono font-extrabold text-primary bg-primary/10 border border-primary/25 px-2 py-0.5 rounded">
                          {step.step}
                        </span>
                        {step.badge && (
                          <span className="text-[9px] font-mono font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded">
                            {step.badge}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-base font-bold text-text-title font-display mb-1">
                        {step.title}
                      </h3>
                      {step.subtitle && !step.badge && (
                        <h4 className="text-[10px] font-bold text-secondary-hover dark:text-secondary-light font-mono mb-2 uppercase tracking-wide">
                          {step.subtitle}
                        </h4>
                      )}
                      
                      {step.desc && step.desc !== "" && (
                        <p className="text-xs text-text-muted leading-relaxed mb-3">
                          {step.desc}
                        </p>
                      )}

                      {step.bullets && (
                        <ul className="list-disc list-inside text-xs text-text-muted space-y-1 mb-3 pl-1 font-mono">
                          {step.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}

                      {step.tech && step.tech.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {step.tech.map((t) => (
                            <span key={t} className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 text-[9px] text-neutral-800 dark:text-text-muted font-mono font-bold">{t}</span>
                          ))}
                        </div>
                      )}
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* GitHub Profile Link */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-16">
          <div className="max-w-4xl mx-auto">
            <Reveal
              direction="up"
              distance={36}
              duration={0.72}
              className="p-6 rounded-2xl border border-neutral-300 dark:border-white/5 bg-white dark:bg-white/[0.02] text-left shadow-sm"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
                <Reveal direction="left" distance={24} delay={0.1} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 flex items-center justify-center flex-shrink-0">
                    <FaGithub size={24} className="text-text-title" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-text-title block font-display">@ravichavan9970</span>
                    <span className="text-[10px] text-text-muted font-mono block mt-0.5">github.com/ravichavan9970</span>
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono block mt-1 font-bold">View real repositories and contributions on GitHub ↗</span>
                  </div>
                </Reveal>
                <Reveal direction="right" distance={24} delay={0.18}>
                  <motion.a
                    href="https://github.com/ravichavan9970"
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2, scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    transition={SPRING_SMOOTH}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold shadow-md flex-shrink-0"
                  >
                    <FaGithub size={14} />
                    View GitHub Profile
                  </motion.a>
                </Reveal>
              </div>
            </Reveal>
          </div>
        </div>

      </div>
    </div>
  );
}
