import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, MapPin, Phone, 
  AlertTriangle, ArrowRight, ShieldCheck 
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { EASE_SMOOTH, SPRING_SMOOTH } from '../components/motionConfig';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<typeof formData>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const [lastSubmitted, setLastSubmitted] = useState({ name: '', email: '', message: '' });
  const [lastSubmittedChannel, setLastSubmittedChannel] = useState<'email' | 'whatsapp'>('email');

  const validate = () => {
    const tempErrors: Partial<typeof formData> = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }
    if (!formData.message.trim()) tempErrors.message = "Message is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof formData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent | React.MouseEvent, channel: 'email' | 'whatsapp' = 'email') => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setSubmitError(null);
    setLastSubmittedChannel(channel);

    const name = formData.name;
    const email = formData.email;
    const message = formData.message;

    setLastSubmitted({ name, email, message });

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
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ravindrachavan265125@gmail.com&su=${subject}&body=${body}`;
      window.open(gmailUrl, '_blank');
    }

    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    { icon: <Mail size={16} className="text-primary-light" />, label: "Direct Email", value: "ravindrachavan265125@gmail.com", href: "mailto:ravindrachavan265125@gmail.com" },
    { icon: <Phone size={16} className="text-secondary-light" />, label: "WhatsApp Direct", value: "+91 74476 61921", href: "https://wa.me/917447661921" },
    { icon: <MapPin size={16} className="text-emerald-400" />, label: "Current Location", value: "Pune, Maharashtra, India", href: "https://maps.google.com/?q=Pune,Maharashtra" }
  ];

  const socialProfiles = [
    { href: 'https://github.com/ravichavan9970', title: 'GitHub', icon: <FaGithub size={16} />, hover: 'hover:text-neutral-900 dark:hover:text-white' },
    { href: 'https://www.linkedin.com/in/ravindra-chavan-4ba744250/', title: 'LinkedIn', icon: <FaLinkedin size={16} />, hover: 'hover:text-blue-600 dark:hover:text-[#3B82F6]' },
    { href: 'https://www.instagram.com/ravi_chavan_2002?igsh=MTBsd2dnN2N0bjlyOA==', title: 'Instagram', icon: <FaInstagram size={16} />, hover: 'hover:text-pink-600 dark:hover:text-[#EC4899]' },
    { href: 'https://wa.me/917447661921', title: 'WhatsApp', icon: <FaWhatsapp size={16} />, hover: 'hover:text-emerald-600 dark:hover:text-emerald-400' },
  ];

  return (
    <div className="py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[128px]">
      <div className="absolute top-[20%] right-[10%] w-[450px] h-[450px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[450px] h-[450px] bg-secondary/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1450px] mx-auto px-6 relative z-10 space-y-24">
        
        {/* Header (stepped from down, left, right) */}
        <div className="text-center max-w-3xl mx-auto">
          <Reveal immediate direction="down" distance={22} delay={0.05}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
              Connection
            </span>
          </Reveal>
          <Reveal immediate direction="left" distance={36} delay={0.14}>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
              Get In Touch
            </h2>
          </Reveal>
          <Reveal immediate direction="right" distance={36} delay={0.24}>
            <p className="text-text-muted mt-4 max-w-lg mx-auto text-xs md:text-sm leading-relaxed">
              Have an engineering role, want to collaborate on enterprise projects, or looking to hire a full-stack Java developer? Shoot me a message.
            </p>
          </Reveal>
        </div>

        {/* Main Content Layout (opposing left & right cards with stepped interiors) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* LEFT: Metadata & Availability status */}
          <Reveal 
            immediate
            direction="left"
            distance={52}
            delay={0.16}
            duration={0.78}
            className="lg:col-span-5 flex flex-col justify-between p-8 rounded-[32px] border border-neutral-300 dark:border-white/10 bg-white dark:bg-[#0b0f19] shadow-xl relative overflow-hidden backdrop-blur-md"
          >
            <div className="space-y-8 text-left">
              <Reveal immediate direction="down" distance={18} delay={0.28} className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3.5 shadow-sm">
                <div className="relative flex h-3.5 w-3.5 shrink-0 mt-0.5 select-none">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-display">Career Availability Status</h4>
                  <p className="text-[10px] text-text-muted mt-1 leading-normal font-medium">
                    Open to Associate Software Engineer, Java Full-Stack, and Spring Boot backend engineering roles in Pune and across India.
                  </p>
                </div>
              </Reveal>

              <div className="space-y-6">
                <h5 className="text-[10px] font-bold text-text-muted uppercase tracking-widest font-mono">Direct Channels</h5>
                
                <StaggerGroup immediate stagger={0.09} delayChildren={0.34} className="space-y-4">
                  {contactInfo.map((info, idx) => (
                    <StaggerItem key={idx} direction="left" distance={28}>
                      <motion.a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noreferrer' : undefined}
                        whileHover={{ x: 4, transition: SPRING_SMOOTH }}
                        className="flex gap-4 p-3 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/5 hover:border-primary/50 hover:bg-neutral-100 dark:hover:bg-white/[0.04] transition-colors group shadow-sm"
                      >
                        <div className="p-2.5 rounded-lg bg-white dark:bg-white/[0.05] border border-neutral-300 dark:border-white/10 shrink-0 shadow-sm text-neutral-800 dark:text-white">
                          {info.icon}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[9px] font-bold text-text-muted font-mono uppercase block">{info.label}</span>
                          <span className="text-xs font-bold text-text-title truncate block mt-0.5 group-hover:text-primary transition-colors">{info.value}</span>
                        </div>
                      </motion.a>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </div>

            <div className="pt-8 border-t border-neutral-300 dark:border-white/10 text-left">
              <span className="text-[9px] font-bold text-text-muted font-mono uppercase block mb-3">Social Profiles</span>
              <StaggerGroup immediate stagger={0.06} delayChildren={0.56} className="flex items-center gap-2.5">
                {socialProfiles.map((profile) => (
                  <StaggerItem key={profile.title} direction="up" distance={14}>
                    <motion.a
                      href={profile.href}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ y: -3, scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      transition={SPRING_SMOOTH}
                      className={`p-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-white/[0.03] dark:hover:bg-white/10 border border-neutral-300 dark:border-white/10 text-neutral-700 dark:text-text-muted flex items-center justify-center transition-colors ${profile.hover}`}
                      title={profile.title}
                    >
                      {profile.icon}
                    </motion.a>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </Reveal>

          {/* RIGHT: Validated Form Center */}
          <Reveal 
            immediate
            direction="right"
            distance={52}
            delay={0.22}
            duration={0.78}
            className="lg:col-span-7 p-8 rounded-[32px] border border-neutral-300 dark:border-white/10 bg-white dark:bg-[#0b0f19] shadow-xl relative overflow-hidden backdrop-blur-md"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success-card"
                  className="flex flex-col items-center justify-center text-center h-full space-y-4 py-16"
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE_SMOOTH }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ ...SPRING_SMOOTH, delay: 0.1 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full"
                  >
                    <ShieldCheck size={36} />
                  </motion.div>
                  <h3 className="text-lg font-bold text-text-title font-display">
                    {lastSubmittedChannel === 'whatsapp' ? 'Message Prepared & WhatsApp Opened!' : 'Message Prepared & Gmail Opened!'}
                  </h3>
                  <p className="text-xs text-text-muted max-w-sm leading-relaxed font-semibold">
                    {lastSubmittedChannel === 'whatsapp' 
                      ? <>WhatsApp has been opened in a new tab pre-filled with your message to <span className="text-emerald-400 font-bold">+91 74476 61921</span>.</>
                      : <>Gmail Web Composer has been opened in a new tab pre-filled with your message to <span className="text-primary font-bold">ravindrachavan265125@gmail.com</span>.</>
                    }
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/917447661921?text=${encodeURIComponent(`Hi Ravindra, My name is ${lastSubmitted.name || 'a visitor'} (${lastSubmitted.email || ''}). Message: ${lastSubmitted.message || ''}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all duration-300 shadow-md cursor-pointer hover:scale-[1.02] justify-center"
                    >
                      <FaWhatsapp size={14} />
                      Send on WhatsApp
                    </a>
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=ravindrachavan265125@gmail.com&su=${encodeURIComponent(`Portfolio Message from ${lastSubmitted.name || 'a visitor'}`)}&body=${encodeURIComponent(`Sender Name: ${lastSubmitted.name || ''}\nSender Email: ${lastSubmitted.email || ''}\n\nMessage:\n${lastSubmitted.message || ''}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all duration-300 shadow-md cursor-pointer hover:scale-[1.02] justify-center"
                    >
                      <Mail size={14} />
                      Re-open Gmail
                    </a>
                    <button
                      onClick={() => setStatus('idle')}
                      className="flex items-center justify-center gap-1.5 text-xs font-bold text-primary hover:text-primary-hover transition-colors cursor-pointer px-5 py-2.5 rounded-xl border border-primary/20 hover:bg-primary/5"
                    >
                      Send another message
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                  onSubmit={(e) => handleSubmit(e, 'email')}
                  className="space-y-6 text-left"
                >
                  <StaggerGroup immediate stagger={0.08} delayChildren={0.28} className="space-y-6">
                    <StaggerItem direction="up" distance={20} className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-[10px] font-bold text-neutral-700 dark:text-text-muted uppercase tracking-[0.08em] font-mono">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className="w-full px-4.5 py-3 rounded-2xl bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 focus:border-primary focus:bg-white dark:focus:bg-white/[0.07] focus:shadow-[0_0_20px_rgba(139,92,246,0.25)] transition-all duration-200 outline-none text-sm text-neutral-900 dark:text-text-title placeholder:text-neutral-400 dark:placeholder:text-text-muted/60 shadow-sm"
                      />
                      {errors.name && (
                        <span className="text-[10px] font-bold font-mono text-red-500 flex items-center gap-1">
                          <AlertTriangle size={10} />
                          {errors.name}
                        </span>
                      )}
                    </StaggerItem>

                    <StaggerItem direction="up" distance={20} className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-[10px] font-bold text-neutral-700 dark:text-text-muted uppercase tracking-[0.08em] font-mono">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        className="w-full px-4.5 py-3 rounded-2xl bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 focus:border-primary focus:bg-white dark:focus:bg-white/[0.07] focus:shadow-[0_0_20px_rgba(139,92,246,0.25)] transition-all duration-200 outline-none text-sm text-neutral-900 dark:text-text-title placeholder:text-neutral-400 dark:placeholder:text-text-muted/60 shadow-sm"
                      />
                      {errors.email && (
                        <span className="text-[10px] font-bold font-mono text-red-500 flex items-center gap-1">
                          <AlertTriangle size={10} />
                          {errors.email}
                        </span>
                      )}
                    </StaggerItem>

                    <StaggerItem direction="up" distance={20} className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-[10px] font-bold text-neutral-700 dark:text-text-muted uppercase tracking-[0.08em] font-mono">Your Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Write your message here..."
                        className="w-full px-4.5 py-3 rounded-2xl bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 focus:border-primary focus:bg-white dark:focus:bg-white/[0.07] focus:shadow-[0_0_20px_rgba(139,92,246,0.25)] transition-all duration-200 outline-none text-sm text-neutral-900 dark:text-text-title placeholder:text-neutral-400 dark:placeholder:text-text-muted/60 resize-none min-h-[180px] shadow-sm"
                      />
                      {errors.message && (
                        <span className="text-[10px] font-bold font-mono text-red-500 flex items-center gap-1">
                          <AlertTriangle size={10} />
                          {errors.message}
                        </span>
                      )}
                    </StaggerItem>
                  </StaggerGroup>

                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-[10px] font-bold font-mono flex items-center gap-2"
                    >
                      <AlertTriangle size={12} />
                      {submitError}
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 overflow-hidden">
                    <Reveal immediate direction="left" distance={24} delay={0.54}>
                      <motion.button
                        type="button"
                        onClick={(e) => handleSubmit(e, 'email')}
                        disabled={status === 'submitting'}
                        whileHover={{ y: -2, scale: 1.01 }}
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_SMOOTH}
                        className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white text-xs font-bold disabled:opacity-60 shadow-md shadow-primary/10 cursor-pointer"
                      >
                        <Mail size={15} />
                        <span>{status === 'submitting' && lastSubmittedChannel === 'email' ? "Sending..." : "Send via Email"}</span>
                      </motion.button>
                    </Reveal>

                    <Reveal immediate direction="right" distance={24} delay={0.6}>
                      <motion.button
                        type="button"
                        onClick={(e) => handleSubmit(e, 'whatsapp')}
                        disabled={status === 'submitting'}
                        whileHover={{ y: -2, scale: 1.01 }}
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_SMOOTH}
                        className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-teal-600 hover:to-emerald-500 text-white text-xs font-bold disabled:opacity-60 shadow-md shadow-emerald-500/10 cursor-pointer"
                      >
                        <FaWhatsapp size={16} />
                        <span>{status === 'submitting' && lastSubmittedChannel === 'whatsapp' ? "Sending..." : "Send via WhatsApp"}</span>
                      </motion.button>
                    </Reveal>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

        </div>

      </div>
    </div>
  );
}
