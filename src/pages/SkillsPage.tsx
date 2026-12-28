import { motion } from 'framer-motion';
import { FaJava, FaReact, FaDocker, FaGithub } from 'react-icons/fa';
import { 
  SiSpringboot, SiMysql, SiTypescript, SiTailwindcss, SiPostman, SiSwagger 
} from 'react-icons/si';
import { Database, Server, Cpu, Globe, Sparkles, Layers, AlertCircle } from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import {
  EASE_SMOOTH,
  SPRING_SMOOTH,
  VIEWPORT_ONCE,
  fourWaySide,
  alternatingSide,
} from '../components/motionConfig';

interface Skill {
  name: string;
  icon: React.ReactNode;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  bgColor: string;
  glowColor: string;
}

export default function SkillsPage() {

  const categories: SkillCategory[] = [
    {
      title: "Backend Core",
      icon: <Server size={20} className="text-green-500" />,
      bgColor: "bg-green-500/5",
      glowColor: "group-hover:border-green-500/20",
      skills: [
        { name: "Java 21", level: 92, icon: <FaJava className="text-[#007396]" /> },
        { name: "Spring Boot 3", level: 90, icon: <SiSpringboot className="text-[#6DB33F]" /> },
        { name: "Spring Security (JWT)", level: 88, icon: <SiSpringboot className="text-[#6DB33F]" /> },
        { name: "Spring Data JPA", level: 88, icon: <Layers className="text-purple-400" /> },
        { name: "RESTful APIs", level: 95, icon: <Globe className="text-blue-400" /> },
      ]
    },
    {
      title: "Databases & ORM",
      icon: <Database size={20} className="text-[#4479A1]" />,
      bgColor: "bg-blue-600/5",
      glowColor: "group-hover:border-blue-600/20",
      skills: [
        { name: "MySQL 8.0", level: 90, icon: <SiMysql className="text-[#4479A1]" /> },
        { name: "Hibernate / JPA", level: 88, icon: <Database className="text-indigo-400" /> },
        { name: "Pessimistic Locking", level: 85, icon: <Cpu className="text-emerald-400" /> },
        { name: "Schema Normalization", level: 90, icon: <Layers className="text-cyan-400" /> },
      ]
    },
    {
      title: "Frontend Stack",
      icon: <Globe size={20} className="text-blue-500" />,
      bgColor: "bg-blue-500/5",
      glowColor: "group-hover:border-blue-500/20",
      skills: [
        { name: "React", level: 88, icon: <FaReact className="text-[#61DAFB]" /> },
        { name: "TypeScript", level: 85, icon: <SiTypescript className="text-[#3178C6]" /> },
        { name: "Tailwind CSS", level: 90, icon: <SiTailwindcss className="text-[#38BDF8]" /> },
        { name: "JavaScript (ES6+)", level: 90, icon: <Sparkles className="text-yellow-400" /> },
      ]
    },
    {
      title: "DevOps & Testing",
      icon: <Cpu size={20} className="text-teal-500" />,
      bgColor: "bg-teal-500/5",
      glowColor: "group-hover:border-teal-500/20",
      skills: [
        { name: "Docker & Compose", level: 85, icon: <FaDocker className="text-[#2496ED]" /> },
        { name: "JUnit 5 & Mockito", level: 88, icon: <Sparkles className="text-red-400" /> },
        { name: "OpenAPI / Swagger", level: 90, icon: <SiSwagger className="text-[#85EA2D]" /> },
        { name: "Postman", level: 92, icon: <SiPostman className="text-[#FF6C37]" /> },
        { name: "Git & GitHub", level: 90, icon: <FaGithub className="text-neutral-900 dark:text-white" /> },
      ]
    }
  ];

  const projectUsage = [
    { tech: "Java 21 & Spring Boot 3.3.3", project: "Shivchhatra Trekkers", usage: "Engineered dual-cloud disaster recovery sync across Render instances, dynamic UPI QR instant booking engine, and CLOB base64 storage for fortress heritage media." },
    { tech: "Java 21 & Spring Boot 3", project: "MultiVendor Marketplace", usage: "Engineered dual-identifier 6-digit OTP auth, pessimistic locking booking daemons (@Scheduled), and vendor earnings REST APIs." },
    { tech: "Spring Security (JWT)", project: "MultiVendor & StudySync", usage: "Configured BCrypt password hashing, stateless JWT token authentication, and fine-grained Role-Based Access Control (RBAC)." },
    { tech: "MySQL 8.0 & Spring Data JPA", project: "StudySync Productivity App", usage: "Designed normalized 7-table schema, Pomodoro focus analytics queries, and task transaction boundaries." },
    { tech: "Docker & Docker Compose", project: "StudySync Productivity App", usage: "Containerized Java backend and MySQL database services for one-command local and cloud deployment." }
  ];

  return (
    <div className="py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[128px]">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1450px] mx-auto px-6 relative z-10 space-y-24">
        
        {/* Header (stepped from down, left, right) */}
        <div className="text-center max-w-3xl mx-auto">
          <Reveal immediate direction="down" distance={22} delay={0.05}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
              My Tech Stack
            </span>
          </Reveal>
          <Reveal immediate direction="left" distance={36} delay={0.14}>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
              Full-Stack Tooling & Expertise
            </h2>
          </Reveal>
          <Reveal immediate direction="right" distance={36} delay={0.24}>
            <p className="text-text-muted mt-4 max-w-lg mx-auto text-xs md:text-sm leading-relaxed">
              A curated list of languages, frameworks, databases, and deployment platforms I use to build scalable products.
            </p>
          </Reveal>
        </div>

        {/* Dashboard Grid (4 cards entering step-by-step from left, down, up, right) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {categories.map((category, idx) => (
            <Reveal
              key={idx}
              direction={fourWaySide(idx)}
              distance={44}
              delay={idx * 0.1}
              duration={0.72}
              whileHover={{ y: -8, transition: SPRING_SMOOTH }}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 text-left shadow-sm transition-colors duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:border-primary/40"
            >
              {/* Upper Content Wrapper */}
              <div className="flex flex-col gap-5 w-full">
                {/* Category Header */}
                <div className="flex items-center gap-2.5 pb-3.5 border-b border-white/5">
                  <div className="p-2 rounded-lg bg-neutral-100 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 text-primary-hover dark:text-primary-light">
                    {category.icon}
                  </div>
                  <h4 className="text-xs font-bold text-text-title font-display uppercase tracking-wider">
                    {category.title}
                  </h4>
                </div>

                {/* Skills Progress Bars (GPU-accelerated scaleX with sequential stagger) */}
                <div className="flex flex-col gap-3.5">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div
                      key={sIdx}
                      className="space-y-1.5"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.48, delay: 0.14 + idx * 0.08 + sIdx * 0.06, ease: EASE_SMOOTH }}
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold text-text-muted font-mono">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm shrink-0">{skill.icon}</span>
                          <span>{skill.name}</span>
                        </div>
                        <span className="text-[10px] text-primary-light">{skill.level}%</span>
                      </div>
                      {/* Bar container */}
                      <div className="w-full h-1 bg-neutral-200 dark:bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full w-full origin-left bg-gradient-to-r from-primary to-secondary rounded-full"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: skill.level / 100 }}
                          viewport={VIEWPORT_ONCE}
                          transition={{ duration: 0.9, delay: 0.22 + idx * 0.08 + sIdx * 0.06, ease: EASE_SMOOTH }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Footer Badge - Pushed to bottom */}
              <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-white/5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-mono font-bold text-primary-light uppercase tracking-wider">
                  ✓ Verified Stack
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Real Project Usage (alternating left/right step-by-step) */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-16">
          <div className="max-w-4xl mx-auto space-y-10">
            <Reveal direction="up" distance={26} className="text-center max-w-xl mx-auto">
              <h3 className="text-xl font-bold font-display text-text-title flex items-center justify-center gap-2">
                <AlertCircle className="text-primary-light" size={20} />
                Real-World Project Integrations
              </h3>
              <p className="text-xs text-text-muted mt-2">
                How these specific technologies have been deployed to solve production challenges in my work.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projectUsage.map((item, idx) => (
                <Reveal
                  key={idx}
                  direction={alternatingSide(idx)}
                  distance={42}
                  delay={idx * 0.09}
                  duration={0.7}
                  whileHover={{ y: -4, transition: SPRING_SMOOTH }}
                  className="p-5.5 rounded-2xl bg-white dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 text-left shadow-sm space-y-3 hover:border-primary/25 transition-colors"
                >
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-xs font-bold text-neutral-900 dark:text-text-title font-mono bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 px-2.5 py-0.5 rounded">
                      {item.tech}
                    </span>
                    <span className="text-[10px] text-primary-light font-mono font-bold">{item.project}</span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {item.usage}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
