import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, CheckSquare, BarChart3, 
  ExternalLink, Layers, Database, Cloud, Search, Globe, Award, CheckCircle2,
  Compass, ShieldCheck, CreditCard
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import ProjectModal, { type ProjectModalData } from '../components/ProjectModal';
import { Reveal } from '../components/MotionPrimitives';
import {
  EASE_SMOOTH,
  SPRING_SMOOTH,
  VIEWPORT_ONCE,
  alternatingSide,
  threeWaySide,
} from '../components/motionConfig';

import shivchhatraImg1 from '../assets/shivchhatra-1.png';
import shivchhatraImg2 from '../assets/shivchhatra-2.png';
import multiVendorImg1 from '../assets/multivendor-1.png';
import multiVendorImg2 from '../assets/multivendor-2.png';
import studySyncImg1 from '../assets/studysync-1.png';
import studySyncImg2 from '../assets/studysync-2.png';

// Verified enterprise projects with complete codebases and live deployments
const projectsList = [
  {
    title: "Shivchhatra Trekkers – Sahyadri Expeditions & Heritage Hub",
    tagline: "Enterprise Fort Expeditions, UTR Auditor & Dual-Cloud Disaster Recovery",
    desc: "Architected a full-stack expedition booking and fortress heritage platform using Java 21, Spring Boot 3.3.3, React 19, and Vite. Features dual-cloud disaster recovery replication across Render web services, dynamic UPI QR instant bookings with 12-digit UTR bank payment auditor, real-time boarding pass tracker (/track), and an encyclopedic Maratha fort guide.",
    tech: ["Java 21", "Spring Boot 3.3.3", "React 19", "Spring Data JPA", "H2 Disk DB", "Vite", "Docker", "Tailwind CSS"],
    categories: ["Full Stack"],
    github: "https://github.com/ravichavan9970/SHIVCHHATRA_TREKKERS.git",
    demo: "https://shivchhatra-trekkers.vercel.app",
    link: "https://shivchhatra-trekkers.vercel.app",
    repo: "https://github.com/ravichavan9970/SHIVCHHATRA_TREKKERS.git",
    image: shivchhatraImg1,
    image2: shivchhatraImg2,
    features: [
      "Enterprise Dual-Cloud Disaster Recovery (1-Click Replicas)",
      "Direct UPI QR Dynamic Booking & 12-Digit UTR Bank Auditor",
      "Live Boarding Pass & Expedition Tracker (/track)",
      "Shivkalin Sacred Forts Encyclopedic Heritage Guide",
      "Multi-Passenger Squad Registration & WhatsApp Lead Link",
      "CLOB-Supported Base64 Image Vault (Up to 50MB Storage)"
    ],
    status: "Production Ready",
    isFlagship: true
  },
  {
    title: "MultiVendor – Marketplace & Service Booking Platform",
    tagline: "High-Concurrency Java 21 Enterprise Marketplace",
    desc: "Architected a full-stack multi-vendor marketplace using Java 21, Spring Boot 3.2.5, Spring Security JWT, Spring Data JPA, and MySQL. Features real-time slot booking with 10-minute hold reservation daemons, pessimistic database locking to prevent overbooking, dual-identifier 6-digit OTP auth, and vendor earnings analytics.",
    tech: ["Java 21", "Spring Boot 3.2.5", "Spring Security", "JWT", "Spring Data JPA", "MySQL", "React"],
    categories: ["Full Stack"],
    github: "https://github.com/ravichavan9970/MultiVendor.git",
    demo: "https://github.com/ravichavan9970/MultiVendor.git",
    link: "https://github.com/ravichavan9970/MultiVendor.git",
    repo: "https://github.com/ravichavan9970/MultiVendor.git",
    image: multiVendorImg1,
    image2: multiVendorImg2,
    features: [
      "Dual-Identifier 6-Digit OTP Auth (Email & SMS)",
      "10-Min Hold Reservation (@Scheduled Tasks)",
      "Pessimistic Database Locking Protection",
      "Google Meet Link & Mailto Dispatch Integration"
    ],
    status: "Production Ready",
    isFlagship: true
  },
  {
    title: "StudySync – Student Productivity Web Application",
    tagline: "Student Productivity Platform & Focus Command Center",
    desc: "Developed 30+ RESTful APIs across 7 modules (Authentication, Tasks, Notes, Planner, Focus Room, Analytics) using controller-service-repository architecture and JWT security. Built a Pomodoro focus timer with Chart.js analytics and containerized the application using Docker Compose.",
    tech: ["Java 21", "Spring Boot", "React", "Docker Compose", "MySQL", "Chart.js", "OpenAPI/Swagger"],
    categories: ["Full Stack"],
    github: "https://github.com/ravichavan9970/StudySync.git",
    demo: "https://github.com/ravichavan9970/StudySync.git",
    link: "https://github.com/ravichavan9970/StudySync.git",
    repo: "https://github.com/ravichavan9970/StudySync.git",
    image: studySyncImg1,
    image2: studySyncImg2,
    features: [
      "30+ RESTful APIs across 7 Core Modules",
      "Pomodoro Timer with Chart.js Analytics",
      "Normalized 7-Table MySQL Schema",
      "One-Command Docker Compose Deployment"
    ],
    status: "Production Ready",
    isFlagship: false
  }
];

export default function ProjectsPage() {
  const [activeProjectFilter, setActiveProjectFilter] = useState<'All' | 'Full Stack'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Flagship project tabs
  const [shivchhatraTab, setShivchhatraTab] = useState<'preview' | 'architecture' | 'features' | 'roadmap'>('preview');
  const [multiVendorTab, setMultiVendorTab] = useState<'preview' | 'architecture' | 'features' | 'roadmap'>('preview');
  const [studySyncTab, setStudySyncTab] = useState<'preview' | 'architecture' | 'features' | 'roadmap'>('preview');
  const [selectedModalProject, setSelectedModalProject] = useState<ProjectModalData | null>(null);

  // Filter projects by category and search query
  const filteredProjects = projectsList.filter((project) => {
    const matchesCategory = activeProjectFilter === 'All' || project.categories.includes(activeProjectFilter);
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tech.some(tVal => tVal.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const shivchhatra = projectsList[0];
  const multiVendor = projectsList[1];
  const studySync = projectsList[2];

  const shivchhatraFeatures = [
    { icon: <Cloud size={16} className="text-amber-400" />, title: "Dual-Cloud Disaster Recovery", desc: "1-click full system push/pull replication between Primary and Replica Render instances." },
    { icon: <CreditCard size={16} className="text-emerald-400" />, title: "Dynamic UPI & 12-Digit UTR", desc: "Merchant scanner generator with UTR receipt auditing and instant verification workflow." },
    { icon: <Compass size={16} className="text-cyan-400" />, title: "Live Boarding Pass (/track)", desc: "Real-time expedition status polling, printable boarding passes, and WhatsApp lead integration." },
    { icon: <ShieldCheck size={16} className="text-amber-400" />, title: "Sacred Forts Heritage Guide", desc: "Encyclopedic Maratha fortress directory with Marathi titles, lore, and high-res summit media." }
  ];

  const multiVendorFeatures = [
    { icon: <Users size={16} className="text-primary-light" />, title: "Dual OTP Auth & RBAC", desc: "Dual-identifier 6-digit OTP auth (Email & SMS) with BCrypt password hashing & role authorization." },
    { icon: <CheckSquare size={16} className="text-secondary-light" />, title: "10-Min Hold Daemons", desc: "High-concurrency booking engine featuring 10-minute hold daemons (@Scheduled background tasks)." },
    { icon: <Award size={16} className="text-emerald-400" />, title: "Pessimistic DB Locks", desc: "Pessimistic database locking to prevent overbooking and double-reservations under load." },
    { icon: <BarChart3 size={16} className="text-yellow-400" />, title: "Vendor Hub Analytics", desc: "Real-time earnings analytics, batch recurring slot generator, and instant receipt modals." }
  ];

  const studySyncFeatures = [
    { icon: <Layers size={16} className="text-primary-light" />, title: "30+ REST APIs & 7 Modules", desc: "Authentication, Tasks, Notes, Planner, Focus Room, Analytics modules with JWT security." },
    { icon: <BarChart3 size={16} className="text-secondary-light" />, title: "Pomodoro Focus Timer", desc: "Real-time focus timer with Chart.js productivity tracking & streak analytics." },
    { icon: <Database size={16} className="text-emerald-400" />, title: "7-Table MySQL Schema", desc: "Normalized relational schema with indexed lookups for fast retrieval." },
    { icon: <Cloud size={16} className="text-yellow-400" />, title: "One-Command Docker Setup", desc: "Containerized multi-container setup with Docker Compose & Swagger UI docs." }
  ];

  return (
    <div className="py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[128px]">
      <div className="absolute top-1/4 left-10 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1450px] mx-auto px-6 relative z-10 space-y-24">
        
        {/* Section Header (stepped from down, left, right) */}
        <div className="text-center max-w-3xl mx-auto">
          <Reveal immediate direction="down" distance={22} delay={0.05}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
              Featured Projects Spotlight
            </span>
          </Reveal>
          <Reveal immediate direction="left" distance={36} delay={0.14}>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
              Engineering Projects Case Studies
            </h2>
          </Reveal>
          <Reveal immediate direction="right" distance={36} delay={0.24}>
            <p className="text-text-muted mt-4 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
              Projects I have built from scratch — each with a real codebase, enterprise Java stack, and complete UI.
            </p>
          </Reveal>
        </div>

        {/* ======================================================== */}
        {/* SPOTLIGHT 1: SHIVCHHATRA TREKKERS                         */}
        {/* ======================================================== */}
        <div className="space-y-10 max-w-6xl mx-auto border-b border-neutral-200 dark:border-white/10 pb-20">
          <Reveal direction="left" distance={44} className="text-left border-l-4 border-amber-500 pl-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">Flagship Project Spotlight 01</span>
            <h3 className="text-2xl md:text-3xl font-bold font-display text-text-title mt-1">{shivchhatra.title}</h3>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Details */}
            <Reveal direction="left" distance={48} delay={0.08} duration={0.76} className="lg:col-span-5 space-y-6 text-left">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {shivchhatra.tech.map((tech) => (
                    <span key={tech} className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 text-neutral-800 dark:text-text-muted text-[10px] font-bold font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {shivchhatra.desc}
                </p>
              </div>

              {/* Features list (alternating sides step-by-step) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {shivchhatraFeatures.map((feat, idx) => (
                  <Reveal
                    key={idx}
                    direction={alternatingSide(idx)}
                    distance={24}
                    delay={0.14 + idx * 0.07}
                    duration={0.58}
                    whileHover={{ y: -3, transition: SPRING_SMOOTH }}
                    className="p-4 rounded-xl bg-neutral-50 dark:bg-white/[0.01] border border-neutral-200 dark:border-white/5 flex gap-3 shadow-sm hover:border-amber-500/40 transition-colors"
                  >
                    <div className="p-2 h-fit rounded-lg bg-white dark:bg-bg-dark border border-neutral-300 dark:border-white/5 shrink-0 text-neutral-800 dark:text-white">
                      {feat.icon}
                    </div>
                    <div>
                      <h5 className="text-[11px] font-bold text-text-title mb-1 font-display leading-tight">{feat.title}</h5>
                      <p className="text-[9px] text-text-muted leading-normal">{feat.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setSelectedModalProject(shivchhatra as any)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold shadow-md shadow-orange-500/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  View Case Study Details
                  <ExternalLink size={12} />
                </button>
                <a
                  href={shivchhatra.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold border border-amber-300 dark:bg-amber-500/10 dark:hover:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/30 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <Globe size={12} />
                  Live Website
                </a>
                <a
                  href={shivchhatra.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-bold border border-neutral-300 dark:bg-white/[0.02] dark:hover:bg-white/5 dark:text-text-title dark:border-white/5 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <FaGithub size={12} />
                  Code Repository
                </a>
              </div>
            </Reveal>

            {/* Right Interactive panel */}
            <Reveal direction="right" distance={50} delay={0.18} duration={0.8} className="lg:col-span-7">
              {/* Tab Selector */}
              <div className="flex flex-wrap items-center gap-1.5 mb-5 border-b border-neutral-200 dark:border-white/5 pb-2">
                {[
                  { id: 'preview', label: 'Trekker Public Portal', icon: <Layers size={12} /> },
                  { id: 'architecture', label: 'Operations Command Hub', icon: <Database size={12} /> },
                  { id: 'features', label: 'Challenges & DR Engine', icon: <CheckSquare size={12} /> },
                  { id: 'roadmap', label: 'Architecture Roadmap', icon: <Cloud size={12} /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setShivchhatraTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-lg transition-all border cursor-pointer ${
                      shivchhatraTab === tab.id 
                        ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-amber-500/40 text-amber-300 shadow-sm' 
                        : 'text-text-muted border-transparent hover:text-text-title'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Content box */}
              <div className="glass-aurora rounded-2xl overflow-hidden border border-neutral-300 dark:border-white/5 min-h-[350px] shadow-2xl shadow-orange-950/20">
                <AnimatePresence mode="wait">
                  
                  {/* 1. Public Portal UI */}
                  {shivchhatraTab === 'preview' && (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="flex flex-col justify-between h-full min-h-[350px] bg-[#0F172A] text-slate-200 select-none overflow-hidden"
                    >
                      <div className="flex items-center justify-between bg-slate-900 border-b border-slate-800 py-2.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block shadow-sm" />
                        </div>
                        <span className="text-[9px] bg-slate-950 border border-slate-800 rounded px-6 py-0.5 text-slate-400 font-mono truncate w-[45%] text-center shadow-inner">
                          shivchhatra-trekkers.vercel.app
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-900/50 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono font-bold uppercase shadow-sm">
                          LIVE PRODUCTION
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedModalProject(shivchhatra as any)}
                        className="relative w-full h-[320px] overflow-hidden group cursor-pointer"
                        title="Click to view full project details"
                      >
                        <img 
                          src={shivchhatraImg1} 
                          alt="Shivchhatra Trekkers Public App Screen" 
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* 2. Operations Command Hub */}
                  {shivchhatraTab === 'architecture' && (
                    <motion.div
                      key="architecture"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="flex flex-col justify-between h-full min-h-[350px] bg-[#0F172A] text-slate-200 select-none overflow-hidden"
                    >
                      <div className="flex items-center justify-between bg-slate-900 border-b border-slate-800 py-2.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block shadow-sm" />
                        </div>
                        <span className="text-[9px] bg-slate-950 border border-slate-800 rounded px-6 py-0.5 text-slate-400 font-mono truncate w-[45%] text-center shadow-inner">
                          operations-hub/production-master
                        </span>
                        <span className="px-2 py-0.5 rounded bg-amber-900/50 text-amber-300 border border-amber-500/30 text-[9px] font-mono font-bold uppercase shadow-sm">
                          COMMAND CENTER
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedModalProject(shivchhatra as any)}
                        className="relative w-full h-[320px] overflow-hidden group cursor-pointer"
                        title="Click to view full project details"
                      >
                        <img 
                          src={shivchhatraImg2} 
                          alt="Shivchhatra Operations Hub Command Center" 
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* 3. Challenges & DR Engine */}
                  {shivchhatraTab === 'features' && (
                    <motion.div
                      key="features"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="p-6 text-left space-y-6"
                    >
                      <h5 className="text-sm font-bold text-text-title uppercase tracking-widest border-b border-neutral-200 dark:border-white/5 pb-2">
                        DISASTER RECOVERY & ARCHITECTURE RESOLUTIONS
                      </h5>
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <span className="text-[11px] font-bold text-amber-400 block">Dual-Cloud Replication & Failover</span>
                          <p className="text-[11px] text-text-muted leading-relaxed">
                            Built atomic bulk-sync endpoints for 1-click cloud-to-cloud replication between Primary and Secondary Render instances plus offline JSON vault backups.
                          </p>
                          <span className="text-[10px] font-mono font-bold text-emerald-400 block">1-Click Full Replication Engine</span>
                        </div>
                        
                        <div className="space-y-1 pt-2 border-t border-neutral-200 dark:border-white/5">
                          <span className="text-[11px] font-bold text-amber-400 block">Dynamic UPI QR & 12-Digit UTR Bank Auditor</span>
                          <p className="text-[11px] text-text-muted leading-relaxed">
                            Engineered dynamic UPI merchant scanner generation with automated 12-digit UTR validation, receipt base64 storage, and live boarding pass polling.
                          </p>
                          <span className="text-[10px] font-mono font-bold text-emerald-400 block">Automated Payment Auditor</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 4. Roadmap */}
                  {shivchhatraTab === 'roadmap' && (
                    <motion.div
                      key="roadmap"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="p-6 space-y-5 text-left"
                    >
                      <h5 className="text-sm font-bold text-text-title mb-1.5 flex items-center gap-2">
                        <Cloud size={14} className="text-amber-400" />
                        Shivchhatra Architecture Roadmap
                      </h5>
                      <div className="relative border-l border-neutral-300 dark:border-white/5 pl-6 space-y-4 text-left">
                        {[
                          { title: "Spring Boot 3.3.3 & Java 21 LTS REST API", desc: "Persistent disk H2 JPA backend with atomic bulk sync endpoints and 600 req/min cellular rate limits." },
                          { title: "Live Boarding Pass & Expedition Polling (/track)", desc: "Real-time ticket status polling, printable boarding passes, and WhatsApp expedition lead routing." },
                          { title: "Enterprise Dual-Cloud Disaster Recovery Engine", desc: "Zero-downtime replication across Render services, browser vault snapshots, and timestamped JSON exports." }
                        ].map((item, index) => (
                          <div key={index} className="relative">
                            <span className="absolute -left-[30px] top-1.5 w-2 h-2 rounded-full bg-amber-400 border border-bg-card" />
                            <h6 className="text-xs font-bold text-text-title leading-tight">{item.title}</h6>
                            <p className="text-[9px] text-text-muted mt-0.5 leading-normal">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SPOTLIGHT 2: MULTIVENDOR MARKETPLACE                     */}
        {/* ======================================================== */}
        <div className="space-y-10 max-w-6xl mx-auto border-b border-neutral-200 dark:border-white/10 pb-20">
          <Reveal direction="right" distance={44} className="text-left lg:text-right border-l-4 lg:border-l-0 lg:border-r-4 border-primary pl-4 lg:pl-0 lg:pr-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary">Flagship Project Spotlight 02</span>
            <h3 className="text-2xl md:text-3xl font-bold font-display text-text-title mt-1">{multiVendor.title}</h3>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Details (positioned right on desktop to alternate flow) */}
            <Reveal direction="right" distance={48} delay={0.12} duration={0.76} className="lg:col-span-5 lg:order-2 space-y-6 text-left">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {multiVendor.tech.map((tech) => (
                    <span key={tech} className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 text-neutral-800 dark:text-text-muted text-[10px] font-bold font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {multiVendor.desc}
                </p>
              </div>

              {/* Features list (alternating sides step-by-step) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {multiVendorFeatures.map((feat, idx) => (
                  <Reveal
                    key={idx}
                    direction={alternatingSide(idx)}
                    distance={24}
                    delay={0.14 + idx * 0.07}
                    duration={0.58}
                    whileHover={{ y: -3, transition: SPRING_SMOOTH }}
                    className="p-4 rounded-xl bg-white/[0.01] border border-neutral-300 dark:border-white/5 flex gap-3 shadow-sm hover:border-primary/30 transition-colors"
                  >
                    <div className="p-2 h-fit rounded-lg bg-white dark:bg-bg-dark border border-neutral-300 dark:border-white/5 shrink-0 text-neutral-800 dark:text-white">
                      {feat.icon}
                    </div>
                    <div>
                      <h5 className="text-[11px] font-bold text-text-title mb-1 font-display leading-tight">{feat.title}</h5>
                      <p className="text-[9px] text-text-muted leading-normal">{feat.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setSelectedModalProject(multiVendor as any)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold shadow-md shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  View Case Study Details
                  <ExternalLink size={12} />
                </button>
                <a
                  href={multiVendor.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-bold border border-neutral-300 dark:bg-white/[0.02] dark:hover:bg-white/5 dark:text-text-title dark:border-white/5 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <FaGithub size={12} />
                  Code Repository
                </a>
              </div>
            </Reveal>

            {/* Interactive panel (positioned left on desktop to alternate flow) */}
            <Reveal direction="left" distance={50} delay={0.18} duration={0.8} className="lg:col-span-7 lg:order-1">
              {/* Tab Selector */}
              <div className="flex flex-wrap items-center gap-1.5 mb-5 border-b border-neutral-200 dark:border-white/5 pb-2">
                {[
                  { id: 'preview', label: 'Marketplace UI', icon: <Layers size={12} /> },
                  { id: 'architecture', label: 'Vendor Hub UI', icon: <Database size={12} /> },
                  { id: 'features', label: 'Challenges Solved', icon: <CheckSquare size={12} /> },
                  { id: 'roadmap', label: 'Architecture Roadmap', icon: <Cloud size={12} /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setMultiVendorTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-lg transition-all border cursor-pointer ${
                      multiVendorTab === tab.id 
                        ? 'bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/30 text-text-title shadow-sm' 
                        : 'text-text-muted border-transparent hover:text-text-title'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Content box */}
              <div className="glass-aurora rounded-2xl overflow-hidden border border-neutral-300 dark:border-white/5 min-h-[350px] shadow-2xl shadow-indigo-950/20">
                <AnimatePresence mode="wait">
                  
                  {/* 1. Marketplace UI */}
                  {multiVendorTab === 'preview' && (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="flex flex-col justify-between h-full min-h-[350px] bg-[#0F172A] text-slate-200 select-none overflow-hidden"
                    >
                      <div className="flex items-center justify-between bg-slate-900 border-b border-slate-800 py-2.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block shadow-sm" />
                        </div>
                        <span className="text-[9px] bg-slate-950 border border-slate-800 rounded px-6 py-0.5 text-slate-400 font-mono truncate w-[45%] text-center shadow-inner">
                          multivendor.app/marketplace
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-900/50 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono font-bold uppercase shadow-sm">
                          PRODUCTION
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedModalProject(multiVendor as any)}
                        className="relative w-full h-[320px] overflow-hidden group cursor-pointer"
                        title="Click to view full project details"
                      >
                        <img 
                          src={multiVendorImg1} 
                          alt="MultiVendor Marketplace Screen" 
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* 2. Vendor Hub UI */}
                  {multiVendorTab === 'architecture' && (
                    <motion.div
                      key="architecture"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="flex flex-col justify-between h-full min-h-[350px] bg-[#0F172A] text-slate-200 select-none overflow-hidden"
                    >
                      <div className="flex items-center justify-between bg-slate-900 border-b border-slate-800 py-2.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block shadow-sm" />
                        </div>
                        <span className="text-[9px] bg-slate-950 border border-slate-800 rounded px-6 py-0.5 text-slate-400 font-mono truncate w-[45%] text-center shadow-inner">
                          multivendor.app/vendor-hub
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-900/50 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono font-bold uppercase shadow-sm">
                          VENDOR HUB
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedModalProject(multiVendor as any)}
                        className="relative w-full h-[320px] overflow-hidden group cursor-pointer"
                        title="Click to view full project details"
                      >
                        <img 
                          src={multiVendorImg2} 
                          alt="MultiVendor Vendor Hub Screen" 
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* 3. Challenges */}
                  {multiVendorTab === 'features' && (
                    <motion.div
                      key="features"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="p-6 text-left space-y-6"
                    >
                      <h5 className="text-sm font-bold text-text-title uppercase tracking-widest border-b border-neutral-200 dark:border-white/5 pb-2">
                        ENGINEERING RESOLUTIONS
                      </h5>
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <span className="text-[11px] font-bold text-primary-light block">Concurrency & Read Speeds</span>
                          <p className="text-[11px] text-text-muted leading-relaxed">
                            Optimized student lookups by creating index structures on relational columns.
                          </p>
                          <span className="text-[10px] font-mono font-bold text-emerald-400 block">Relational Indexes</span>
                        </div>
                        
                        <div className="space-y-1 pt-2 border-t border-neutral-200 dark:border-white/5">
                          <span className="text-[11px] font-bold text-primary-light block">Granular Role Enforcements</span>
                          <p className="text-[11px] text-text-muted leading-relaxed">
                            Implemented robust auth middleware checks via JWT claims on every endpoint.
                          </p>
                          <span className="text-[10px] font-mono font-bold text-emerald-400 block">JWT Middleware</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 4. Roadmap */}
                  {multiVendorTab === 'roadmap' && (
                    <motion.div
                      key="roadmap"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="p-6 space-y-5 text-left"
                    >
                      <h5 className="text-sm font-bold text-text-title mb-1.5 flex items-center gap-2">
                        <Cloud size={14} className="text-primary-light" />
                        Architecture Roadmap
                      </h5>
                      <div className="relative border-l border-neutral-300 dark:border-white/5 pl-6 space-y-4 text-left">
                        {[
                          { title: "Spring Boot 3 REST Controllers & DTOs", desc: "Clean controller-service-repository architecture with validation annotations." },
                          { title: "Pessimistic DB Locks & Reservation Daemons", desc: "Pessimistic locking to protect booking slots with 10-minute hold daemons." },
                          { title: "Dual OTP Auth & JWT Security", desc: "Dual-identifier 6-digit OTP verification with JWT stateless session security." }
                        ].map((item, index) => (
                          <div key={index} className="relative">
                            <span className="absolute -left-[30px] top-1.5 w-2 h-2 rounded-full bg-cyan-400 border border-bg-card" />
                            <h6 className="text-xs font-bold text-text-title leading-tight">{item.title}</h6>
                            <p className="text-[9px] text-text-muted mt-0.5 leading-normal">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SPOTLIGHT 3: STUDYSYNC STUDENT PRODUCTIVITY APP           */}
        {/* ======================================================== */}
        <div className="space-y-10 max-w-6xl mx-auto">
          <Reveal direction="left" distance={44} className="text-left border-l-4 border-secondary pl-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-secondary">Flagship Project Spotlight 03</span>
            <h3 className="text-2xl md:text-3xl font-bold font-display text-text-title mt-1">{studySync.title}</h3>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Details */}
            <Reveal direction="left" distance={48} delay={0.08} duration={0.76} className="lg:col-span-5 space-y-6 text-left">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {studySync.tech.map((tech) => (
                    <span key={tech} className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 text-neutral-800 dark:text-text-muted text-[10px] font-bold font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {studySync.desc}
                </p>
              </div>

              {/* Features list (alternating sides step-by-step) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {studySyncFeatures.map((feat, idx) => (
                  <Reveal
                    key={idx}
                    direction={alternatingSide(idx)}
                    distance={24}
                    delay={0.14 + idx * 0.07}
                    duration={0.58}
                    whileHover={{ y: -3, transition: SPRING_SMOOTH }}
                    className="p-4 rounded-xl bg-white/[0.01] border border-neutral-300 dark:border-white/5 flex gap-3 shadow-sm hover:border-secondary/30 transition-colors"
                  >
                    <div className="p-2 h-fit rounded-lg bg-white dark:bg-bg-dark border border-neutral-300 dark:border-white/5 shrink-0 text-neutral-800 dark:text-white">
                      {feat.icon}
                    </div>
                    <div>
                      <h5 className="text-[11px] font-bold text-text-title mb-1 font-display leading-tight">{feat.title}</h5>
                      <p className="text-[9px] text-text-muted leading-normal">{feat.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setSelectedModalProject(studySync as any)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-secondary to-primary text-white text-xs font-bold shadow-md shadow-secondary/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  View Case Study Details
                  <ExternalLink size={12} />
                </button>
                <a
                  href={studySync.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-bold border border-neutral-300 dark:bg-white/[0.02] dark:hover:bg-white/5 dark:text-text-title dark:border-white/5 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <FaGithub size={12} />
                  Code Repository
                </a>
              </div>
            </Reveal>

            {/* Right Interactive panel */}
            <Reveal direction="right" distance={50} delay={0.18} duration={0.8} className="lg:col-span-7">
              {/* Tab Selector */}
              <div className="flex flex-wrap items-center gap-1.5 mb-5 border-b border-neutral-200 dark:border-white/5 pb-2">
                {[
                  { id: 'preview', label: 'Student Workspace UI', icon: <Layers size={12} /> },
                  { id: 'architecture', label: 'Pomodoro Focus UI', icon: <Database size={12} /> },
                  { id: 'features', label: 'Challenges Solved', icon: <CheckSquare size={12} /> },
                  { id: 'roadmap', label: 'Architecture Roadmap', icon: <Cloud size={12} /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setStudySyncTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-lg transition-all border cursor-pointer ${
                      studySyncTab === tab.id 
                        ? 'bg-gradient-to-r from-secondary/20 to-primary/20 border-secondary/30 text-text-title shadow-sm' 
                        : 'text-text-muted border-transparent hover:text-text-title'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Content box */}
              <div className="glass-aurora rounded-2xl overflow-hidden border border-neutral-300 dark:border-white/5 min-h-[350px] shadow-2xl shadow-indigo-950/20">
                <AnimatePresence mode="wait">
                  
                  {/* 1. Student Workspace UI */}
                  {studySyncTab === 'preview' && (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="flex flex-col justify-between h-full min-h-[350px] bg-[#0F172A] text-slate-200 select-none overflow-hidden"
                    >
                      <div className="flex items-center justify-between bg-slate-900 border-b border-slate-800 py-2.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block shadow-sm" />
                        </div>
                        <span className="text-[9px] bg-slate-950 border border-slate-800 rounded px-6 py-0.5 text-slate-400 font-mono truncate w-[45%] text-center shadow-inner">
                          studysync.app/student-dashboard
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-900/50 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono font-bold uppercase shadow-sm">
                          PRODUCTION
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedModalProject(studySync as any)}
                        className="relative w-full h-[320px] overflow-hidden group cursor-pointer"
                        title="Click to view full project details"
                      >
                        <img 
                          src={studySyncImg1} 
                          alt="StudySync Student Dashboard Screen" 
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* 2. Pomodoro Focus UI */}
                  {studySyncTab === 'architecture' && (
                    <motion.div
                      key="architecture"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="flex flex-col justify-between h-full min-h-[350px] bg-[#0F172A] text-slate-200 select-none overflow-hidden"
                    >
                      <div className="flex items-center justify-between bg-slate-900 border-b border-slate-800 py-2.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block shadow-sm" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block shadow-sm" />
                        </div>
                        <span className="text-[9px] bg-slate-950 border border-slate-800 rounded px-6 py-0.5 text-slate-400 font-mono truncate w-[45%] text-center shadow-inner">
                          studysync.app/focus-room
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-900/50 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono font-bold uppercase shadow-sm">
                          FOCUS ROOM
                        </span>
                      </div>

                      <div 
                        onClick={() => setSelectedModalProject(studySync as any)}
                        className="relative w-full h-[320px] overflow-hidden group cursor-pointer"
                        title="Click to view full project details"
                      >
                        <img 
                          src={studySyncImg2} 
                          alt="StudySync Focus Room Screen" 
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* 3. Challenges */}
                  {studySyncTab === 'features' && (
                    <motion.div
                      key="features"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="p-6 text-left space-y-6"
                    >
                      <h5 className="text-sm font-bold text-text-title uppercase tracking-widest border-b border-neutral-200 dark:border-white/5 pb-2">
                        ENGINEERING RESOLUTIONS
                      </h5>
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <span className="text-[11px] font-bold text-secondary-light block">Pomodoro Timer State Sync</span>
                          <p className="text-[11px] text-text-muted leading-relaxed">
                            Synced background focus timer intervals across tab switches using Web Workers & React Custom Hooks.
                          </p>
                          <span className="text-[10px] font-mono font-bold text-emerald-400 block">Web Workers & Hooks</span>
                        </div>
                        
                        <div className="space-y-1 pt-2 border-t border-neutral-200 dark:border-white/5">
                          <span className="text-[11px] font-bold text-secondary-light block">Aggregated Productivity Metrics</span>
                          <p className="text-[11px] text-text-muted leading-relaxed">
                            Optimized MySQL queries and Chart.js datasets to calculate weekly focus time & completion trends.
                          </p>
                          <span className="text-[10px] font-mono font-bold text-emerald-400 block">Chart.js Analytics</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 4. Roadmap */}
                  {studySyncTab === 'roadmap' && (
                    <motion.div
                      key="roadmap"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className="p-6 space-y-5 text-left"
                    >
                      <h5 className="text-sm font-bold text-text-title mb-1.5 flex items-center gap-2">
                        <Cloud size={14} className="text-secondary-light" />
                        Architecture Roadmap
                      </h5>
                      <div className="relative border-l border-neutral-300 dark:border-white/5 pl-6 space-y-4 text-left">
                        {[
                          { title: "30+ RESTful APIs across 7 Modules", desc: "Clean controller-service-repository architecture covering Tasks, Notes, Planner & Analytics." },
                          { title: "Pomodoro Timer & Chart.js Integration", desc: "Interactive timer with Chart.js analytics for focus sessions and study streaks." },
                          { title: "Docker Compose & OpenAPI/Swagger Docs", desc: "Containerized deployment with full OpenAPI Swagger documentation." }
                        ].map((item, index) => (
                          <div key={index} className="relative">
                            <span className="absolute -left-[30px] top-1.5 w-2 h-2 rounded-full bg-emerald-400 border border-bg-card" />
                            <h6 className="text-xs font-bold text-text-title leading-tight">{item.title}</h6>
                            <p className="text-[9px] text-text-muted mt-0.5 leading-normal">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ======================================================== */}
        {/* PROJECT GRID WITH SEARCH AND FILTERS                     */}
        {/* ======================================================== */}
        <div className="border-t border-neutral-200 dark:border-white/5 pt-16 space-y-12">
          
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-6xl mx-auto">
            
            {/* Filter Tabs */}
            <Reveal direction="left" distance={34} className="flex flex-wrap items-center gap-2">
              {[
                { id: 'All', label: 'All' },
                { id: 'Full Stack', label: 'Full Stack' }
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveProjectFilter(filter.id as any)}
                  className={`px-4.5 py-2 text-xs font-bold rounded-full transition-all duration-300 border cursor-pointer ${
                    activeProjectFilter === filter.id 
                      ? 'bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/30 text-text-title shadow-sm font-extrabold'
                      : 'border-neutral-300 dark:border-white/5 text-text-muted hover:text-text-title hover:bg-neutral-100 dark:hover:bg-white/5'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </Reveal>

            {/* Live Search Input */}
            <Reveal direction="right" distance={34} delay={0.08} className="relative w-full md:w-80">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                <Search size={14} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by technology, name, or keywords..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 focus:border-primary/50 outline-none text-xs text-text-title transition-all duration-300 shadow-inner"
              />
            </Reveal>

          </div>

          {/* Grid display (3 cards entering step-by-step from left, up, right) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const side = threeWaySide(idx);
                const initX = side === 'left' ? -42 : side === 'right' ? 42 : 0;
                const initY = side === 'up' ? 36 : 8;
                return (
                <motion.div
                  key={project.title}
                  layout
                  className="p-6 rounded-[24px] bg-white dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 flex flex-col justify-between shadow-md hover:shadow-[0_20px_40px_rgba(0,0,0,0.45)] hover:shadow-primary/5 hover:border-primary/40 text-left h-full group transition-colors duration-300"
                  initial={{ opacity: 0, x: initX, y: initY, scale: 0.97 }}
                  whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.68, delay: idx * 0.1, ease: EASE_SMOOTH }}
                  whileHover={{ y: -8, scale: 1.015, transition: SPRING_SMOOTH }}
                >
                  {/* Visual mockup block */}
                  <div className="w-full rounded-xl border border-slate-200/10 bg-slate-50 shadow-lg shadow-black/20 overflow-hidden relative mb-4 select-none">
                    <div className="bg-slate-100 border-b border-slate-200 py-2 px-3 flex items-center justify-between">
                      <div className="flex gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block" />
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block shadow-sm" />
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block shadow-sm" />
                      </div>
                      <span className="text-[8px] font-mono text-slate-400 truncate w-[60%] text-center">
                        {project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.ravindra.dev
                      </span>
                      <div className="w-3" />
                    </div>
                    
                    {project.image ? (
                      <div 
                        onClick={() => setSelectedModalProject(project as any)}
                        className="w-full h-[180px] relative overflow-hidden bg-slate-900 group cursor-pointer"
                        title="Click to view full project details"
                      >
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="p-6 min-h-[90px] bg-[#070b1e]/90 flex flex-col justify-center items-center relative overflow-hidden">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
                        <span className="text-[10px] font-bold text-text-title font-display relative z-10">{project.title}</span>
                        <span className="text-[8px] text-text-muted block mt-0.5 relative z-10">{project.tagline}</span>
                      </div>
                    )}
                  </div>

                  {/* Text Details */}
                  <div className="space-y-4 flex-grow">
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/[0.01] border border-neutral-300 dark:border-white/5 text-neutral-800 dark:text-text-muted text-[8px] font-bold font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div>
                      <h4 className="text-base font-bold text-text-title font-display group-hover:text-primary-light transition-colors duration-200">
                        {project.title}
                      </h4>
                      <p className="text-[11px] text-text-muted mt-2 leading-relaxed">
                        {project.desc}
                      </p>
                    </div>

                    <div className="space-y-1.5 border-t border-neutral-200 dark:border-white/5 pt-3">
                      {project.features.slice(0, 2).map((feat, fidx) => (
                        <div key={fidx} className="flex items-center gap-1.5 text-[9px] text-text-muted font-bold font-mono">
                          <CheckCircle2 size={10} className="text-emerald-400" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="flex items-center justify-between border-t border-neutral-200 dark:border-white/5 pt-4 mt-5 text-[9px] font-bold font-mono">
                    <div className="flex gap-2">
                      <a href={project.demo} target="_blank" rel="noreferrer" className="text-primary-light hover:text-primary transition-colors flex items-center gap-1">
                        Explore Live Demo
                        <ExternalLink size={10} />
                      </a>
                      <a href={project.github} target="_blank" rel="noreferrer" className="text-text-muted hover:text-text-title transition-colors flex items-center gap-1">
                        Repository
                        <FaGithub size={10} />
                      </a>
                    </div>
                    <span className="text-text-muted">{project.status}</span>
                  </div>

                </motion.div>
                );
              })}
              
              {filteredProjects.length === 0 && (
                <div className="col-span-full py-16 text-center text-text-muted space-y-2">
                  <Globe className="mx-auto text-text-muted/40" size={36} />
                  <p className="text-sm font-bold text-text-title">No Projects Found</p>
                  <p className="text-xs">Try searching with another term or keyword.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </div>
  );
}
