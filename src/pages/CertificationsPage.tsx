import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2, GraduationCap, Briefcase } from 'lucide-react';
import { Reveal, StaggerGrid, StaggerItem, PAGE_TRANSITION } from '../components/MotionPrimitives';
import { PROFILE } from '../data/profileData';

export default function CertificationsPage() {
  const credentials = [
    {
      title: PROFILE.education.degree,
      issuer: PROFILE.education.university,
      subtitle: "Undergraduate Degree",
      icon: <GraduationCap size={18} className="text-purple-500" />,
      skillsGained: ["Computer Science", "Algorithms & Data Structures", "Databases & SQL", "Software Engineering"]
    },
    {
      title: PROFILE.experience.role,
      issuer: PROFILE.experience.company,
      subtitle: PROFILE.experience.period,
      icon: <Briefcase size={18} className="text-cyan-500" />,
      skillsGained: ["Amazon Bedrock", "Amazon OpenSearch", "LangChain & LangGraph", "RAGAS & LangSmith", "Cognito SSO & IAM", "FastAPI & Docker"]
    }
  ];

  return (
    <motion.div
      className="py-16 sm:py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[96px] sm:pt-[118px]"
      {...PAGE_TRANSITION}
    >
      <div className="absolute top-[15%] left-[10%] w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] bg-secondary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[10%] w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 space-y-12 sm:space-y-16">

        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] sm:text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
            Credentials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
            Education &amp; Experience Summary
          </h2>
          <p className="text-text-muted mt-4 max-w-lg mx-auto text-xs md:text-sm leading-relaxed">
            Verified academic degree and current industry experience from the resume.
          </p>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {credentials.map((item, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                className="h-full p-6 sm:p-7 rounded-2xl sm:rounded-[28px] border border-neutral-300 dark:border-white/10 bg-white dark:bg-[#0b0f19] flex flex-col justify-between shadow-xl relative hover:border-primary/40 text-left group transition-colors"
                whileHover={{ y: -4 }}
              >
              <div className="absolute top-6 right-6 p-2 rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck size={18} />
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  {item.icon}
                  <span className="text-[10px] text-text-muted font-mono font-bold uppercase tracking-wider">{item.issuer}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-text-title font-display tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  <span className="text-[11px] font-mono font-semibold text-primary-light block mt-1">
                    {item.subtitle}
                  </span>
                </div>

                <div className="border-t border-neutral-200 dark:border-white/10 pt-4 space-y-2.5">
                  <span className="text-[9px] font-mono font-bold text-text-muted uppercase tracking-wider block">Core Focus Areas:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.skillsGained.map((skill) => (
                      <div key={skill} className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-white/[0.03] border border-neutral-300 dark:border-white/10 text-neutral-800 dark:text-slate-200 text-[10px] font-bold font-mono">
                        <CheckCircle2 size={10} className="text-emerald-500 shrink-0" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>

      </div>
    </motion.div>
  );
}
