import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Shield, Database, Server, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import ProjectVisual from './ProjectVisual';
import { PROFILE, type PortfolioProject } from '../data/profileData';

export type ProjectModalData = PortfolioProject;

interface ProjectModalProps {
  project: ProjectModalData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#0F172A] border border-neutral-200 dark:border-white/15 rounded-[28px] shadow-2xl overflow-y-auto z-10 text-left my-auto text-neutral-900 dark:text-slate-100"
          style={{
            boxShadow: '0 25px 80px rgba(0, 0, 0, 0.25), 0 0 40px rgba(139, 92, 246, 0.15)'
          }}
        >
          {/* Sticky Header */}
          <div className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-[#0F172A]/90 backdrop-blur-xl border-b border-neutral-200 dark:border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                {project.status}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 dark:bg-white/5 dark:hover:bg-white/15 dark:text-white transition-all duration-200 cursor-pointer border border-neutral-300 dark:border-white/10 hover:rotate-90"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
            {/* Visual Showcase */}
            <div className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 bg-[#090d1a] shadow-2xl">
              <div className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-slate-900 border-b border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                <div className="ml-2 sm:ml-3 px-2.5 py-0.5 rounded bg-black/40 text-[9px] sm:text-[10px] font-mono text-slate-300 border border-white/5 truncate max-w-xs font-semibold">
                  {project.shortTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')} // preview
                </div>
              </div>
              <div className="w-full min-h-[250px] sm:h-[300px]">
                <ProjectVisual variant={project.id} mode="preview" />
              </div>
            </div>

            {/* Title & Tagline */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold font-display text-neutral-900 dark:text-text-title tracking-tight leading-tight">
                {project.title}
              </h2>
              <p className="text-xs md:text-sm font-mono font-bold text-cyan-700 dark:text-primary-light mt-1.5">
                {project.tagline}
              </p>
            </div>

            {/* Tech Stack Chips */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-mono uppercase font-bold text-neutral-600 dark:text-text-muted tracking-widest">
                Technologies &amp; Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-xl bg-neutral-100 dark:bg-primary/10 border border-neutral-300 dark:border-primary/25 text-neutral-800 dark:text-primary-light text-xs font-mono font-bold shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Engineering Overview */}
            <div className="space-y-3 bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 p-5 md:p-6 rounded-2xl">
              <h4 className="text-sm font-bold font-display text-neutral-900 dark:text-text-title flex items-center gap-2">
                <Server size={16} className="text-primary" />
                Implementation Highlights
              </h4>
              <ul className="space-y-2 text-xs md:text-sm text-neutral-700 dark:text-text-muted leading-relaxed">
                {project.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture View */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold font-display text-neutral-900 dark:text-text-title flex items-center gap-2">
                <Database size={16} className="text-secondary" />
                Architecture Flow
              </h4>
              <div className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-xl h-[270px] sm:h-[290px]">
                <ProjectVisual variant={project.id} mode="architecture" />
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-rose-600 dark:text-rose-400">
                  Challenge
                </span>
                <p className="text-xs text-neutral-700 dark:text-text-muted leading-relaxed">{project.problem}</p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-emerald-600 dark:text-emerald-400">
                  Solution
                </span>
                <p className="text-xs text-neutral-700 dark:text-text-muted leading-relaxed">{project.solution}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-neutral-200 dark:border-white/10">
              <a
                href={`${PROFILE.gmailComposeUrl}&su=${encodeURIComponent(`Inquiry about ${project.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-gradient-to-r dark:from-primary dark:to-secondary text-xs font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Mail size={14} />
                Discuss This Project
              </a>
              <a
                href={`${PROFILE.whatsappUrl}?text=${encodeURIComponent(`Hi Ravindra, I'd like to discuss your project: ${project.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold active:scale-95 transition-all cursor-pointer"
              >
                <FaWhatsapp size={14} />
                Chat on WhatsApp
              </a>
              <div className="ml-auto hidden sm:flex items-center gap-1.5 text-[10px] font-mono text-neutral-500 dark:text-text-muted">
                <Shield size={12} className="text-emerald-500" />
                <span>Resume-verified architecture</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
