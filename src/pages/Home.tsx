import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Mail, Layers, Server, Database, 
  Cpu, Smartphone, CheckCircle2, Compass, AlertTriangle,
  ExternalLink, Terminal
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import AnimatedRole from '../components/AnimatedRole';
import ProjectModal, { type ProjectModalData } from '../components/ProjectModal';
import ArchitectureModal from '../components/ArchitectureModal';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  ScrollParallax,
} from '../components/MotionPrimitives';
import {
  EASE_SMOOTH,
  SPRING_SMOOTH,
  VIEWPORT_ONCE,
  fourWaySide,
  threeWaySide,
} from '../components/motionConfig';
import multiVendorAsset from '../assets/MultiVendor.png';
import studySyncAsset from '../assets/StudySync (1).png';
import shivchhatraAsset from '../assets/shivchhatra-1.png';
import profileAsset from '../assets/Ravindra_Chavan.png';

export default function Home() {
  const [activeProjectFilter, setActiveProjectFilter] = useState<'All' | 'Full Stack' | 'React'>('All');
  const [selectedModalProject, setSelectedModalProject] = useState<ProjectModalData | null>(null);
  const [architectureModalOpen, setArchitectureModalOpen] = useState(false);
  const [architectureDefaultTab, setArchitectureDefaultTab] = useState<'dual-cloud' | 'pessimistic-lock'>('dual-cloud');

  useEffect(() => {
    const handleOpenArch = (e: Event) => {
      const customEvent = e as CustomEvent<{ tab?: 'dual-cloud' | 'pessimistic-lock' }>;
      if (customEvent.detail?.tab) setArchitectureDefaultTab(customEvent.detail.tab);
      setArchitectureModalOpen(true);
    };
    window.addEventListener('open-architecture-modal', handleOpenArch);
    return () => window.removeEventListener('open-architecture-modal', handleOpenArch);
  }, []);

  // Form submission states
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
    const name = formState.name;
    const email = formState.email;
    const message = formState.message;

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message, channel })
    }).catch(() => null);

    if (channel === 'whatsapp') {
      const waUrl = `https://wa.me/917447661921?text=${encodeURIComponent(`Hi Ravindra,\n\nMy name is ${name} (${email}).\n\nMessage:\n${message}`)}`;
      window.open(waUrl, '_blank');
    } else {
      const subject = encodeURIComponent(`Portfolio Message from ${name}`);
      const body = encodeURIComponent(`Sender Name: ${name}\nSender Email: ${email}\n\nMessage:\n${message}`);
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=ravindrachavan265125@gmail.com&su=${subject}&body=${body}`, '_blank');
    }

    setIsSubmitting(false);
    setSubmitSuccess(true);
  };

  // Flagship Projects Catalog with Hallmark Job-Driven Specs
  const projectsList = [
    {
      title: "Shivchhatra Trekkers – Sahyadri Expeditions & Heritage Hub",
      tagline: "Enterprise Fort Expeditions, UTR Auditor & Dual-Cloud Disaster Recovery",
      desc: "Architected a full-stack expedition booking and fortress heritage platform using Java 21, Spring Boot 3.3.3, React 19, and Vite. Features dual-cloud disaster recovery replication across Render web services, dynamic UPI QR instant bookings with 12-digit UTR bank payment auditor, real-time boarding pass tracker (/track), and an encyclopedic Maratha fort guide.",
      tech: ["Java 21 LTS", "Spring Boot 3.3.3", "React 19", "Spring Data JPA", "H2 Persistent DB", "Render Cloud", "Docker"],
      categories: ["Full Stack", "React"],
      link: "https://shivchhatra-trekkers.vercel.app",
      repo: "https://github.com/ravichavan9970/SHIVCHHATRA_TREKKERS.git",
      status: "Production Ready · 99.98% SLA",
      image: shivchhatraAsset,
      isSpotlight: true,
      archTab: 'dual-cloud' as const,
      metrics: {
        sla: "99.98% Uptime",
        concurrency: "600 req/min Throttled",
        dataLoss: "0% on Cloud Outage"
      },
      problem: "Weekend registration spikes caused single-cloud outages and booking duplicate race conditions.",
      solution: "Engineered dual active-standby Render replication with cryptographic delta stream signing and dynamic slot locks."
    },
    {
      title: "MultiVendor – Marketplace & Service Booking Engine",
      tagline: "High-Concurrency Java 21 Enterprise Marketplace with Pessimistic Locking",
      desc: "Architected a full-stack multi-vendor marketplace using Java 21, Spring Boot 3.2.5, Spring Security JWT, Spring Data JPA, and MySQL. Features real-time slot booking with 10-minute hold reservation daemons, pessimistic database locking to prevent overbooking, dual-identifier 6-digit OTP auth, and vendor earnings analytics.",
      tech: ["Java 21", "Spring Boot 3", "Spring Security JWT", "MySQL 8", "React 19", "Tailwind CSS"],
      categories: ["Full Stack", "React"],
      link: "https://github.com/ravichavan9970/MultiVendor.git",
      repo: "https://github.com/ravichavan9970/MultiVendor.git",
      status: "Production Ready · Zero-Collision",
      image: multiVendorAsset,
      isSpotlight: true,
      archTab: 'pessimistic-lock' as const,
      metrics: {
        sla: "100% Stock Accuracy",
        concurrency: "PESSIMISTIC_WRITE Lock",
        holdDuration: "10-Min Auto Sweeper"
      },
      problem: "Concurrent checkouts on final inventory items caused negative stock race conditions in flash sales.",
      solution: "Implemented JPA row-level exclusive locks (SELECT ... FOR UPDATE) paired with an automated @Scheduled hold expiration daemon."
    },
    {
      title: "StudySync – Student Productivity & Analytics Suite",
      tagline: "Student Productivity Platform & Focus Command Center",
      desc: "Developed 30+ RESTful APIs across 7 modules (Authentication, Tasks, Notes, Planner, Focus Room, Analytics) using controller-service-repository architecture and JWT security. Built a Pomodoro focus timer with Chart.js analytics and containerized the application using Docker Compose.",
      tech: ["Java 21", "Spring Boot 3", "React 19", "Chart.js", "Docker Compose", "MySQL 8"],
      categories: ["Full Stack", "React"],
      link: "https://github.com/ravichavan9970/StudySync.git",
      repo: "https://github.com/ravichavan9970/StudySync.git",
      status: "Production Ready · Containerized",
      image: studySyncAsset,
      isSpotlight: false,
      archTab: 'dual-cloud' as const,
      metrics: {
        apis: "30+ REST Endpoints",
        schema: "7 Normalized Tables",
        deploy: "1-Command Docker Compose"
      },
      problem: "Fragmented student workflows lacking structured focus metrics and persistent Pomodoro session telemetry.",
      solution: "Built unified modular REST APIs with real-time Chart.js study analytics and session state synchronization."
    }
  ];

  const filteredProjects = projectsList.filter(project => {
    if (activeProjectFilter === 'All') return true;
    return project.categories.includes(activeProjectFilter);
  });

  // Technical specification strip items with directional sequence
  const specItems = [
    { label: 'Runtime', value: 'Java 21 LTS', colorClass: 'text-neutral-900 dark:text-white', dir: 'left' as const },
    { label: 'Framework', value: 'Spring Boot 3.3', colorClass: 'text-neutral-900 dark:text-white', dir: 'down' as const },
    { label: 'Concurrency', value: 'Pessimistic Lock', colorClass: 'text-emerald-600 dark:text-emerald-400', dir: 'up' as const },
    { label: 'Topology', value: 'Dual-Cloud DR', colorClass: 'text-cyan-700 dark:text-cyan-400', dir: 'right' as const },
  ];

  // Skill cards data (4-way directional entry)
  const skillCards = [
    {
      title: 'Backend & Concurrency',
      icon: <Server size={18} className="text-primary-light" />,
      dot: 'bg-cyan-400',
      items: [
        { name: 'Java 21 (LTS)', note: 'Virtual Threads' },
        { name: 'Spring Boot 3.3.3', note: 'Microservices' },
        { name: 'Spring Data JPA', note: 'Hibernate' },
        { name: 'Spring Security', note: 'JWT Stateless' },
      ],
    },
    {
      title: 'Persistence & Locking',
      icon: <Database size={18} className="text-emerald-400" />,
      dot: 'bg-emerald-400',
      items: [
        { name: 'MySQL 8.0', note: 'Query Optimization' },
        { name: 'Pessimistic Locking', note: 'Row-Level' },
        { name: 'H2 Disk DB', note: 'Persistent Journal' },
        { name: 'HikariCP', note: 'Pool Tuning' },
      ],
    },
    {
      title: 'Modern Reactive UI',
      icon: <Smartphone size={18} className="text-purple-400" />,
      dot: 'bg-purple-400',
      items: [
        { name: 'React 19', note: 'Vite Single Page' },
        { name: 'TypeScript', note: 'Type Safe' },
        { name: 'Tailwind CSS 4', note: 'OKLCH Colors' },
        { name: 'Framer Motion', note: 'Kinetic Flow' },
      ],
    },
    {
      title: 'Cloud & Reliability',
      icon: <Cpu size={18} className="text-amber-400" />,
      dot: 'bg-amber-400',
      items: [
        { name: 'Dual-Cloud Failover', note: 'Render' },
        { name: 'Docker & Compose', note: 'Isolated' },
        { name: 'JUnit 5 / Mockito', note: 'Test Suites' },
        { name: 'Swagger / OpenAPI', note: 'Contracts' },
      ],
    },
  ];

  // Social links in hero dossier
  const heroSocials = [
    { href: 'https://github.com/ravichavan9970', title: 'GitHub', hover: 'hover:text-white', icon: <FaGithub size={13} /> },
    { href: 'https://www.linkedin.com/in/ravindra-chavan-4ba744250/', title: 'LinkedIn', hover: 'hover:text-blue-400', icon: <FaLinkedin size={13} /> },
    { href: 'https://wa.me/917447661921', title: 'WhatsApp', hover: 'hover:text-emerald-400', icon: <FaWhatsapp size={13} /> },
    { href: 'https://www.instagram.com/ravi_chavan_2002?igsh=MTBsd2dnN2N0bjlyOA==', title: 'Instagram', hover: 'hover:text-pink-400', icon: <FaInstagram size={13} /> },
    { href: 'https://mail.google.com/mail/?view=cm&fs=1&to=ravindrachavan265125@gmail.com', title: 'Email via Gmail', hover: 'hover:text-cyan-400', icon: <Mail size={13} /> },
  ];

  // Timeline journey
  const milestones = [
    {
      step: "2024 – 2026",
      title: "Master of Computer Science (M.Sc. CS)",
      subtitle: "New Arts Commerce & Science College, Shevgaon · 8.5 CGPA",
      desc: "Advanced distributed computing, database management architectures, algorithm design, and transaction isolation levels.",
      tech: ["Distributed Systems", "Advanced Java", "DBMS", "Software Architecture"]
    },
    {
      step: "2021 – 2024",
      title: "Bachelor of Computer Science (B.Sc. CS)",
      subtitle: "New Arts Commerce & Science College, Shevgaon · 8.4 CGPA",
      desc: "Distinction academic foundation in data structures, relational SQL schemas, operating systems, and OOP principles.",
      tech: ["Core Java", "C/C++", "Data Structures", "SQL", "OOP"]
    },
    {
      step: "2024 – 2026",
      title: "Associate Software Engineer & Enterprise Development",
      subtitle: "Full-Stack Java 21 & Distributed Services",
      desc: "Architected high-concurrency systems (Shivchhatra Trekkers, MultiVendor Marketplace), dual-cloud disaster recovery, and pessimistic row locking pipelines.",
      tech: ["Java 21 LTS", "Spring Boot 3.3.3", "Spring Security JWT", "Docker", "React 19"]
    }
  ];

  return (
    <div className="relative bg-bg-darkest min-h-screen text-text-main overflow-x-clip pt-[80px] hallmark-grid">
      {/* ── 1. HALLMARK HERO: TECHNICAL BLUEPRINT MACROSTRUCTURE ───────── */}
      <section id="hero" className="relative min-h-[calc(100vh-80px)] lg:h-[calc(100vh-80px)] flex items-center justify-center py-6 lg:py-0 overflow-x-clip z-10 border-b border-neutral-200 dark:border-white/[0.08]">
        <div className="max-w-[1280px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT SIDE: Architectural Specimen & Positioning (steps in smoothly from left/up/down) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-3.5 sm:space-y-4">
            
            {/* Step 1: Specimen Status Line (from left) */}
            <Reveal immediate direction="left" distance={36} delay={0.04} duration={0.65} className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 font-mono text-[10px] text-cyan-700 dark:text-primary-light uppercase tracking-wider font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>SPECIMEN: RC-2026 // SYSTEM ARCHITECT</span>
              </span>
              <span className="text-[10px] font-mono text-neutral-600 dark:text-text-muted hidden sm:inline-block">
                PUNE, IN · AVAILABLE FOR HIRE
              </span>
            </Reveal>

            {/* Step 2: Authoritative Headline (up) + role line (left) */}
            <div>
              <Reveal immediate direction="up" distance={28} delay={0.12} duration={0.72}>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight text-neutral-900 dark:text-white leading-none">
                  Ravindra Chavan
                </h1>
              </Reveal>
              <Reveal immediate direction="left" distance={26} delay={0.22} duration={0.65} className="mt-2 flex items-center gap-2">
                <span className="text-sm sm:text-base font-mono text-cyan-700 dark:text-cyan-300 font-semibold">
                  Full-Stack Java Engineer
                </span>
                <span className="text-neutral-400 dark:text-text-muted">·</span>
                <AnimatedRole className="text-xs sm:text-sm font-mono text-neutral-700 dark:text-text-muted" />
              </Reveal>
            </div>

            {/* Step 3: Substantive Engineering Statement (from up) */}
            <Reveal immediate direction="up" distance={22} delay={0.3} duration={0.68}>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-text-muted leading-relaxed max-w-xl font-sans">
                Architecting high-concurrency enterprise services with <strong className="text-neutral-900 dark:text-white font-semibold">Java 21 LTS</strong>, <strong className="text-neutral-900 dark:text-white font-semibold">Spring Boot 3.3</strong>, and <strong className="text-neutral-900 dark:text-white font-semibold">React 19</strong>. Specialized in dual-cloud disaster recovery failovers, pessimistic database locking, and zero-downtime ledger synchronization.
              </p>
            </Reveal>

            {/* Step 4: 4-Column Spec Strip (step-by-step from 4 different sides) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-0.5">
              {specItems.map((spec, idx) => (
                <Reveal
                  key={spec.label}
                  immediate
                  direction={spec.dir}
                  distance={28}
                  delay={0.36 + idx * 0.08}
                  duration={0.62}
                  whileHover={{ y: -3, transition: SPRING_SMOOTH }}
                  className="p-2.5 rounded-xl bg-neutral-100/90 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/[0.08] text-left shadow-sm dark:shadow-none hover:border-cyan-500/40"
                >
                  <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-600 dark:text-text-muted block font-semibold">{spec.label}</span>
                  <strong className={`text-xs font-mono mt-0.5 block ${spec.colorClass}`}>{spec.value}</strong>
                </Reveal>
              ))}
            </div>

            {/* Step 5: Action Controls (stepping in from left, up, right) */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Reveal immediate direction="left" distance={26} delay={0.56} duration={0.6}>
                <motion.a
                  href="#projects"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_SMOOTH}
                  className="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Explore Flagship Work</span>
                  <ArrowRight size={14} />
                </motion.a>
              </Reveal>

              <Reveal immediate direction="up" distance={22} delay={0.64} duration={0.6}>
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_SMOOTH}
                  onClick={() => {
                    setArchitectureDefaultTab('dual-cloud');
                    setArchitectureModalOpen(true);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-300 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:text-white dark:border-white/10 hover:border-cyan-500/50 text-xs font-bold font-mono flex items-center gap-2 cursor-pointer shadow-sm dark:shadow-none"
                >
                  <Layers size={14} className="text-cyan-600 dark:text-cyan-400" />
                  <span>Inspect Architecture</span>
                </motion.button>
              </Reveal>

              <Reveal immediate direction="right" distance={26} delay={0.72} duration={0.6}>
                <motion.a
                  href="/resume/Ravindra_Chavan_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_SMOOTH}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-300 dark:bg-white/[0.02] dark:hover:bg-white/[0.06] dark:text-text-muted dark:hover:text-white dark:border-white/[0.08] text-xs font-bold font-mono flex items-center gap-2 cursor-pointer shadow-sm dark:shadow-none"
                >
                  <span>Resume (PDF)</span>
                </motion.a>
              </Reveal>
            </div>
          </div>

          {/* RIGHT SIDE: Engineering Dossier Card (glides in from right with subtle parallax) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <ScrollParallax offset={16} className="w-full flex justify-center">
              <Reveal
                immediate
                direction="right"
                distance={56}
                delay={0.18}
                duration={0.82}
                className="relative w-full max-w-[330px] xl:max-w-[350px] rounded-2xl p-3.5 bg-[#0b0f19] border border-neutral-400 dark:border-white/10 shadow-2xl space-y-2.5"
              >
                {/* Dossier Header Tag (from down) */}
                <Reveal immediate direction="down" distance={14} delay={0.32} duration={0.55} className="flex items-center justify-between gap-2 text-[9px] sm:text-[10px] font-mono text-text-muted border-b border-neutral-200 dark:border-white/[0.08] pb-2">
                  <span className="flex items-center gap-1.5 text-white font-semibold shrink-0">
                    <Terminal size={12} className="text-primary-light" />
                    RC_DOSSIER.json
                  </span>
                  <span className="truncate text-right">18.5204° N, 73.8567° E</span>
                </Reveal>

                {/* Framed Portrait (scale settle) */}
                <Reveal immediate direction="scale" delay={0.38} duration={0.72} className="relative w-full h-[270px] sm:h-[285px] rounded-xl overflow-hidden border border-white/10 bg-white group shadow-lg">
                  <motion.img 
                    src={profileAsset} 
                    alt="Ravindra Chavan" 
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.05, delay: 0.35, ease: EASE_SMOOTH }}
                    className="w-full h-full object-cover object-[center_14%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/85 via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono z-10">
                    <span className="px-2 py-0.5 rounded-md bg-black/80 border border-white/15 text-white backdrop-blur-md shadow-md">
                      Ravindra Chavan, M.Sc.
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-black/80 border border-emerald-400/50 text-emerald-300 font-bold backdrop-blur-md shadow-md">
                      8.5 CGPA
                    </span>
                  </div>
                </Reveal>

                {/* Live Telemetry Card (left & right split reveal) */}
                <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-black/50 border border-white/[0.08] text-[10px] font-mono overflow-hidden">
                  <Reveal immediate direction="left" distance={18} delay={0.5} duration={0.55}>
                    <span className="text-text-muted block text-[8px] uppercase">SLA Uptime</span>
                    <span className="text-emerald-400 font-bold">99.98% Guaranteed</span>
                  </Reveal>
                  <Reveal immediate direction="right" distance={18} delay={0.56} duration={0.55}>
                    <span className="text-text-muted block text-[8px] uppercase">Topology</span>
                    <span className="text-cyan-300 font-bold">Dual-Cloud DR</span>
                  </Reveal>
                </div>

                {/* Compact Social Dock (staggered step-by-step rise) */}
                <StaggerGroup immediate stagger={0.055} delayChildren={0.58} className="flex items-center justify-center gap-2 pt-0.5">
                  {heroSocials.map((social) => (
                    <StaggerItem key={social.title} direction="up" distance={14} duration={0.48}>
                      <motion.a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -2, scale: 1.12 }}
                        whileTap={{ scale: 0.92 }}
                        transition={SPRING_SMOOTH}
                        className={`p-1.5 rounded-lg bg-white/[0.03] hover:bg-white/10 text-text-muted border border-white/5 flex items-center justify-center cursor-pointer ${social.hover}`}
                        title={social.title}
                      >
                        {social.icon}
                      </motion.a>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </Reveal>
            </ScrollParallax>
          </div>

        </div>
      </section>

      {/* ── 2. FLAGSHIP PROJECTS: JOB-DRIVEN ARCHITECTURAL CASE STUDIES ── */}
      <section id="projects" className="py-20 md:py-28 relative z-10 max-w-[1280px] mx-auto px-6 border-b border-neutral-200 dark:border-white/[0.08] overflow-x-clip">
        <div className="space-y-12">
          
          {/* Section Header (Title from left, filters from right) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left border-b border-neutral-200 dark:border-white/[0.08] pb-6">
            <Reveal direction="left" distance={44}>
              <span className="font-mono text-xs uppercase tracking-wider text-primary-light font-bold">
                // ARCHITECTURAL DOSSIER //
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white mt-1">
                Flagship Enterprise Projects
              </h2>
            </Reveal>
            <Reveal direction="right" distance={44} delay={0.1} className="flex items-center gap-2">
              {([
                { id: 'All', label: 'All (3)' },
                { id: 'Full Stack', label: 'Full Stack' },
              ] as const).map((tab) => {
                const isActive = activeProjectFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveProjectFilter(tab.id)}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                      isActive
                        ? 'text-white dark:text-black font-bold'
                        : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 border border-neutral-300 dark:bg-white/[0.04] dark:text-text-muted dark:hover:text-white dark:border-white/[0.08]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="homeProjectFilterPill"
                        transition={SPRING_SMOOTH}
                        className="absolute inset-0 rounded-lg bg-neutral-900 dark:bg-white -z-0"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </Reveal>
          </div>

          {/* Project Cards (Alternating left/right step-by-step choreography) */}
          <div className="space-y-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const isEven = idx % 2 === 0;
                const infoDir = isEven ? 'left' : 'right';
                const mediaDir = isEven ? 'right' : 'left';

                return (
                  <motion.div
                    key={project.title}
                    layout
                    initial={{ opacity: 0, x: isEven ? -46 : 46, y: 12 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.78, delay: 0.04, ease: EASE_SMOOTH }}
                    className="rounded-3xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0f19] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 hover:border-neutral-300 dark:hover:border-white/20 shadow-sm dark:shadow-2xl transition-colors duration-300"
                  >
                    {/* Details Column (steps in sequentially from infoDir) */}
                    <div className={`lg:col-span-7 flex flex-col justify-between text-left space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <StaggerGroup stagger={0.075} delayChildren={0.12} className="space-y-3">
                        <StaggerItem direction="down" distance={18} className="flex items-center gap-2.5">
                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 font-bold">
                            {project.status}
                          </span>
                          <span className="text-xs font-mono text-text-muted">
                            CASE STUDY 0{idx + 1}
                          </span>
                        </StaggerItem>

                        <StaggerItem direction={infoDir} distance={28}>
                          <h3 className="text-xl sm:text-2xl font-bold font-display text-neutral-900 dark:text-white">
                            {project.title}
                          </h3>
                        </StaggerItem>

                        <StaggerItem direction="up" distance={18}>
                          <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-sans">
                            {project.desc}
                          </p>
                        </StaggerItem>
                      </StaggerGroup>

                      {/* Problem vs Solution Box (opposing left & right glide) */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4 rounded-2xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/[0.06] text-xs font-sans overflow-hidden">
                        <Reveal direction="left" distance={26} delay={0.22} duration={0.62} className="space-y-1">
                          <span className="text-[10px] font-mono uppercase text-rose-600 dark:text-rose-400 font-bold block">
                            Problem Statement:
                          </span>
                          <p className="text-text-muted text-[11px] leading-relaxed">
                            {project.problem}
                          </p>
                        </Reveal>
                        <Reveal direction="right" distance={26} delay={0.3} duration={0.62} className="space-y-1">
                          <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400 font-bold block">
                            Engineering Solution:
                          </span>
                          <p className="text-text-muted text-[11px] leading-relaxed">
                            {project.solution}
                          </p>
                        </Reveal>
                      </div>

                      {/* Tech Stack Pills (rapid step-by-step cascade) */}
                      <StaggerGroup stagger={0.04} delayChildren={0.26} className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <StaggerItem key={t} direction="scale" distance={12} duration={0.44}>
                            <span className="inline-block px-2.5 py-1 rounded bg-neutral-100 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.08] text-[10px] font-mono text-neutral-700 dark:text-text-muted">
                              {t}
                            </span>
                          </StaggerItem>
                        ))}
                      </StaggerGroup>

                      {/* Action Bar */}
                      <Reveal direction="up" distance={20} delay={0.34} duration={0.6} className="flex flex-wrap items-center gap-3 pt-2">
                        {project.link.startsWith('http') && !project.link.includes('github') && (
                          <motion.a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            transition={SPRING_SMOOTH}
                            className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm"
                          >
                            <span>Live Application</span>
                            <ExternalLink size={13} />
                          </motion.a>
                        )}
                        <motion.a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          transition={SPRING_SMOOTH}
                          className="px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-neutral-300 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] dark:text-white dark:border-white/10 text-xs font-mono font-bold flex items-center gap-2 cursor-pointer shadow-sm"
                        >
                          <FaGithub size={14} />
                          <span>Source Code</span>
                        </motion.a>
                        <motion.button
                          type="button"
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          transition={SPRING_SMOOTH}
                          onClick={() => {
                            setArchitectureDefaultTab(project.archTab);
                            setArchitectureModalOpen(true);
                          }}
                          className="px-4 py-2.5 rounded-xl bg-cyan-100/70 hover:bg-cyan-200/80 text-cyan-800 border border-cyan-300 dark:bg-primary/10 dark:hover:bg-primary/20 dark:text-primary-light dark:border-primary/30 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer shadow-sm dark:shadow-none"
                        >
                          <Layers size={13} />
                          <span>View Blueprint</span>
                        </motion.button>
                      </Reveal>
                    </div>

                    {/* Preview Column (glides in from opposite side) */}
                    <Reveal
                      direction={mediaDir}
                      distance={50}
                      delay={0.18}
                      duration={0.82}
                      className={`lg:col-span-5 flex flex-col justify-center ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={SPRING_SMOOTH}
                        className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 group relative aspect-[16/10] shadow-lg"
                      >
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                        
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-white/80">
                          <span>VERIFIED ARTIFACT</span>
                          <span>1-CLICK DEMO</span>
                        </div>
                      </motion.div>
                    </Reveal>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ── 3. SKILLS & ARCHITECTURAL STACK ───────────────────────────── */}
      <section id="skills" className="py-20 max-w-[1280px] mx-auto px-6 border-b border-neutral-200 dark:border-white/[0.08] overflow-x-clip">
        <div className="space-y-10 text-left">
          
          <Reveal direction="left" distance={44} className="border-b border-neutral-200 dark:border-white/[0.08] pb-6">
            <span className="font-mono text-xs uppercase tracking-wider text-primary-light font-bold">
              // ARCHITECTURAL CAPABILITIES //
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white mt-1">
              Core Tech Stack & Engineering Discipline
            </h2>
          </Reveal>

          {/* 4 cards entering step-by-step from left, down, up, and right */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillCards.map((card, idx) => (
              <Reveal
                key={card.title}
                direction={fourWaySide(idx)}
                distance={42}
                delay={idx * 0.1}
                duration={0.72}
                whileHover={{ y: -6, transition: SPRING_SMOOTH }}
                className="p-5 rounded-2xl bg-white dark:bg-[#0b0f19] border border-neutral-200 dark:border-white/10 shadow-sm dark:shadow-none hover:border-cyan-500/40 space-y-4 transition-colors duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-900 dark:text-white text-sm">{card.title}</span>
                  {card.icon}
                </div>
                <StaggerGroup stagger={0.06} delayChildren={0.14 + idx * 0.08} className="space-y-2 text-xs text-text-muted font-mono">
                  {card.items.map((item) => (
                    <StaggerItem key={item.name} direction="left" distance={16} duration={0.48} className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${card.dot}`} />
                      <span>
                        <strong className="text-neutral-900 dark:text-white">{item.name}</strong> · {item.note}
                      </span>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* ── 4. CHRONOLOGICAL MILESTONES (HALLMARK DOSSIER TIMELINE) ─────── */}
      <section id="journey" className="py-20 max-w-[1280px] mx-auto px-6 border-b border-neutral-200 dark:border-white/[0.08] overflow-x-clip">
        <div className="space-y-10 text-left">
          
          <Reveal direction="right" distance={44} className="border-b border-neutral-200 dark:border-white/[0.08] pb-6">
            <span className="font-mono text-xs uppercase tracking-wider text-primary-light font-bold">
              // CHRONOLOGY //
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white mt-1">
              Education & Engineering Milestones
            </h2>
          </Reveal>

          {/* 3 milestone cards entering from left, up, and right */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {milestones.map((m, idx) => (
              <Reveal
                key={idx}
                direction={threeWaySide(idx)}
                distance={46}
                delay={idx * 0.12}
                duration={0.74}
                whileHover={{ y: -6, transition: SPRING_SMOOTH }}
                className="p-6 rounded-2xl bg-white dark:bg-[#0b0f19] border border-neutral-200 dark:border-white/10 shadow-sm dark:shadow-none hover:border-primary/40 space-y-3 flex flex-col justify-between transition-colors duration-300"
              >
                <div className="space-y-2">
                  <span className="text-xs font-mono text-cyan-400 font-bold block">
                    {m.step}
                  </span>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white font-display">
                    {m.title}
                  </h3>
                  <p className="text-[11px] font-mono text-amber-300">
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
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* ── 5. CONTACT & HIRE ME (DIRECT CHANNELS) ────────────────────── */}
      <section id="contact" className="py-20 max-w-[1280px] mx-auto px-6 overflow-x-clip">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Left column glides from left with staggered channel rows */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal direction="left" distance={44}>
              <span className="font-mono text-xs uppercase tracking-wider text-primary-light font-bold">
                // GET IN TOUCH //
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white mt-1">
                Initiate Conversation
              </h2>
            </Reveal>

            <Reveal direction="up" distance={24} delay={0.12}>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                Open to Java Full-Stack roles, distributed backend engineering, and high-concurrency cloud projects. Available for immediate onboarding.
              </p>
            </Reveal>

            <StaggerGroup stagger={0.1} delayChildren={0.18} className="space-y-3 text-xs font-mono">
              <StaggerItem direction="left" distance={34}>
                <motion.div
                  whileHover={{ x: 4, transition: SPRING_SMOOTH }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.02] border border-neutral-200 dark:border-white/10 hover:border-cyan-500/40 shadow-sm dark:shadow-none transition-colors"
                >
                  <Mail size={16} className="text-cyan-400 shrink-0" />
                  <span className="text-neutral-900 dark:text-white select-all font-semibold">ravindrachavan265125@gmail.com</span>
                </motion.div>
              </StaggerItem>
              <StaggerItem direction="left" distance={34}>
                <motion.div
                  whileHover={{ x: 4, transition: SPRING_SMOOTH }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.02] border border-neutral-200 dark:border-white/10 hover:border-emerald-500/40 shadow-sm dark:shadow-none transition-colors"
                >
                  <FaWhatsapp size={16} className="text-emerald-400 shrink-0" />
                  <span className="text-neutral-900 dark:text-white select-all font-semibold">+91 74476 61921 (WhatsApp Direct)</span>
                </motion.div>
              </StaggerItem>
              <StaggerItem direction="left" distance={34}>
                <motion.div
                  whileHover={{ x: 4, transition: SPRING_SMOOTH }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.02] border border-neutral-200 dark:border-white/10 hover:border-purple-500/40 shadow-sm dark:shadow-none transition-colors"
                >
                  <Compass size={16} className="text-purple-400 shrink-0" />
                  <span className="text-text-muted">Pune, Maharashtra, India (Open to Relocation & Remote)</span>
                </motion.div>
              </StaggerItem>
            </StaggerGroup>
          </div>

          {/* Right form card glides from right with stepped inner fields */}
          <Reveal direction="right" distance={54} delay={0.12} duration={0.78} className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0b0f19] border border-neutral-200 dark:border-white/10 shadow-lg dark:shadow-2xl">
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                    onSubmit={(e) => handleContactSubmit(e, 'email')}
                    className="space-y-4"
                  >
                    <StaggerGroup stagger={0.08} delayChildren={0.12} className="space-y-4">
                      <StaggerItem direction="up" distance={18}>
                        <label htmlFor="name" className="text-xs font-mono uppercase text-text-muted block mb-1.5">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          placeholder="e.g. John Doe / Engineering Manager"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-black/50 border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-text-muted/50 text-xs focus:outline-none focus:border-cyan-500 font-sans"
                        />
                      </StaggerItem>

                      <StaggerItem direction="up" distance={18}>
                        <label htmlFor="email" className="text-xs font-mono uppercase text-text-muted block mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="e.g. john@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-black/50 border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-text-muted/50 text-xs focus:outline-none focus:border-cyan-500 font-sans"
                        />
                      </StaggerItem>

                      <StaggerItem direction="up" distance={18}>
                        <label htmlFor="message" className="text-xs font-mono uppercase text-text-muted block mb-1.5">
                          Project Brief or Message
                        </label>
                        <textarea
                          id="message"
                          required
                          rows={4}
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          placeholder="Discuss role opportunity, architecture question, or project inquiry..."
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-black/50 border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-text-muted/50 text-xs focus:outline-none focus:border-cyan-500 font-sans resize-none"
                        />
                      </StaggerItem>
                    </StaggerGroup>

                    {submitError && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono flex items-center gap-2 rounded-lg"
                      >
                        <AlertTriangle size={14} />
                        <span>{submitError}</span>
                      </motion.div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 overflow-hidden">
                      <Reveal direction="left" distance={22} delay={0.34} duration={0.55}>
                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={{ y: -2, scale: 1.01 }}
                          whileTap={{ scale: 0.97 }}
                          transition={SPRING_SMOOTH}
                          className="w-full py-3 px-5 rounded-xl bg-white text-black font-bold text-xs hover:bg-neutral-200 cursor-pointer flex items-center justify-center gap-2 border border-neutral-300 dark:border-transparent"
                        >
                          <Mail size={14} />
                          <span>Send via Email</span>
                        </motion.button>
                      </Reveal>

                      <Reveal direction="right" distance={22} delay={0.4} duration={0.55}>
                        <motion.button
                          type="button"
                          onClick={(e) => handleContactSubmit(e, 'whatsapp')}
                          disabled={isSubmitting}
                          whileHover={{ y: -2, scale: 1.01 }}
                          whileTap={{ scale: 0.97 }}
                          transition={SPRING_SMOOTH}
                          className="w-full py-3 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs cursor-pointer flex items-center justify-center gap-2"
                        >
                          <FaWhatsapp size={15} />
                          <span>Send via WhatsApp</span>
                        </motion.button>
                      </Reveal>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.94, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: -12 }}
                    transition={{ duration: 0.42, ease: EASE_SMOOTH }}
                    className="py-8 text-center space-y-4 font-mono"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ ...SPRING_SMOOTH, delay: 0.12 }}
                      className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto"
                    >
                      <CheckCircle2 size={24} />
                    </motion.div>
                    <h3 className="text-base font-bold text-neutral-900 dark:text-white">Message Prepared Successfully</h3>
                    <p className="text-xs text-text-muted">
                      Your message has been initiated. You can re-open or send another message anytime.
                    </p>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSubmitSuccess(false)}
                      className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-white/10 text-xs text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-white/5 transition cursor-pointer"
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

        </div>
      </section>

      {/* Modals */}
      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />

      <ArchitectureModal
        isOpen={architectureModalOpen}
        onClose={() => setArchitectureModalOpen(false)}
        defaultTab={architectureDefaultTab}
      />
    </div>
  );
}
