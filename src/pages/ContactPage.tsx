import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, MapPin, Phone,
  AlertTriangle, ArrowRight, ShieldCheck, FileText
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Reveal, EASE_SMOOTH, PAGE_TRANSITION } from '../components/MotionPrimitives';
import { PROFILE } from '../data/profileData';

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

    const { name, email, message } = formData;
    setLastSubmitted({ name, email, message });

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message, channel })
    }).catch(() => null);

    if (channel === 'whatsapp') {
      const waUrl = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(`Hi Ravindra,\n\nMy name is ${name} (${email}).\n\nMessage:\n${message}`)}`;
      window.open(waUrl, '_blank');
    } else {
      const subject = encodeURIComponent(`Portfolio Message from ${name}`);
      const body = encodeURIComponent(`Sender Name: ${name}\nSender Email: ${email}\n\nMessage:\n${message}`);
      const gmailUrl = `${PROFILE.gmailComposeUrl}&su=${subject}&body=${body}`;
      window.open(gmailUrl, '_blank');
    }

    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    { icon: <Mail size={16} className="text-primary-light" />, label: "Direct Email", value: PROFILE.email, href: PROFILE.emailHref },
    { icon: <Phone size={16} className="text-secondary-light" />, label: "Phone / WhatsApp", value: PROFILE.phoneDisplay, href: PROFILE.whatsappUrl },
    { icon: <MapPin size={16} className="text-emerald-500" />, label: "Current Location", value: PROFILE.locationNote, href: "https://maps.google.com/?q=Pune,Maharashtra" }
  ];

  return (
    <motion.div
      className="py-16 sm:py-24 relative overflow-x-clip bg-bg-darkest min-h-screen text-text-main pt-[96px] sm:pt-[118px]"
      {...PAGE_TRANSITION}
    >
      <div className="absolute top-[20%] right-[10%] w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[320px] sm:w-[450px] h-[320px] sm:h-[450px] bg-secondary/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 space-y-12 sm:space-y-16">

        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] sm:text-xs font-mono font-bold text-primary-light uppercase tracking-wider">
            Connection
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-title tracking-tight mt-4">
            Get In Touch
          </h2>
          <p className="text-text-muted mt-4 max-w-lg mx-auto text-xs md:text-sm leading-relaxed">
            Have a Generative AI, LLM, RAG, or Agentic AI role or project in mind? Send me a message and I&apos;ll get back to you promptly.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 max-w-5xl mx-auto items-stretch">

          {/* LEFT */}
          <motion.div
            className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-8 rounded-2xl sm:rounded-[32px] border border-neutral-300 dark:border-white/10 bg-white dark:bg-[#0b0f19] shadow-xl relative overflow-hidden min-w-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.48, ease: EASE_SMOOTH }}
          >
            <div className="space-y-6 sm:space-y-8 text-left">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3 shadow-sm">
                <div className="relative flex h-3.5 w-3.5 shrink-0 mt-0.5 select-none">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-display">Career Availability Status</h4>
                  <p className="text-[11px] text-text-muted mt-1 leading-normal font-medium">
                    Open to Generative AI Engineer, LLM Engineer, RAG Developer, Agentic AI, and Python Developer roles in Pune or Remote.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h5 className="text-[10px] font-bold text-text-muted uppercase tracking-widest font-mono">Direct Channels</h5>

                <div className="space-y-3">
                  {contactInfo.map((info, idx) => (
                    <motion.a
                      key={idx}
                      href={info.href}
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="flex gap-3 sm:gap-4 p-3 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-300 dark:border-white/10 hover:border-primary/50 hover:bg-neutral-100 dark:hover:bg-white/[0.04] transition-colors group shadow-sm min-w-0"
                    >
                      <div className="p-2.5 rounded-lg bg-white dark:bg-white/[0.05] border border-neutral-300 dark:border-white/10 shrink-0 shadow-sm text-neutral-800 dark:text-white h-fit">
                        {info.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[9px] font-bold text-text-muted font-mono uppercase block">{info.label}</span>
                        <span className="text-xs font-bold text-text-title break-all sm:break-normal block mt-0.5 group-hover:text-primary transition-colors">{info.value}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-neutral-300 dark:border-white/10 text-left">
              <span className="text-[9px] font-bold text-text-muted font-mono uppercase block mb-3">Quick Actions</span>
              <div className="flex flex-wrap items-center gap-2.5">
                <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.94 }} href={PROFILE.gmailComposeUrl} target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-white/[0.03] dark:hover:bg-white/10 border border-neutral-300 dark:border-white/10 text-neutral-700 hover:text-cyan-600 dark:text-text-muted dark:hover:text-cyan-400 transition-colors" title="Email via Gmail">
                  <Mail size={16} />
                </motion.a>
                <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.94 }} href={PROFILE.whatsappUrl} target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-white/[0.03] dark:hover:bg-white/10 border border-neutral-300 dark:border-white/10 text-neutral-700 hover:text-emerald-600 dark:text-text-muted dark:hover:text-emerald-400 transition-colors" title="WhatsApp">
                  <FaWhatsapp size={16} />
                </motion.a>
                <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.94 }} href={PROFILE.phoneHref} className="p-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-white/[0.03] dark:hover:bg-white/10 border border-neutral-300 dark:border-white/10 text-neutral-700 hover:text-purple-600 dark:text-text-muted dark:hover:text-purple-400 transition-colors" title="Call">
                  <Phone size={16} />
                </motion.a>
                <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.94 }} href={PROFILE.resumePath} target="_blank" rel="noreferrer" className="px-3.5 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-white/[0.03] dark:hover:bg-white/10 border border-neutral-300 dark:border-white/10 text-neutral-800 dark:text-text-muted dark:hover:text-white transition-colors flex items-center gap-1.5 text-xs font-mono font-bold" title="Resume (PDF)">
                  <FileText size={14} />
                  <span>Resume</span>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            className="lg:col-span-7 p-5 sm:p-8 rounded-2xl sm:rounded-[32px] border border-neutral-300 dark:border-white/10 bg-white dark:bg-[#0b0f19] shadow-xl relative overflow-hidden min-w-0"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.48, delay: 0.08, ease: EASE_SMOOTH }}
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  className="flex flex-col items-center justify-center text-center h-full space-y-4 py-12"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                >
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full">
                    <ShieldCheck size={36} />
                  </div>
                  <h3 className="text-lg font-bold text-text-title font-display">
                    {lastSubmittedChannel === 'whatsapp' ? 'Message Prepared & WhatsApp Opened!' : 'Message Prepared & Gmail Opened!'}
                  </h3>
                  <p className="text-xs text-text-muted max-w-sm leading-relaxed font-semibold break-words">
                    {lastSubmittedChannel === 'whatsapp'
                      ? <>WhatsApp has been opened in a new tab pre-filled with your message to <span className="text-emerald-600 dark:text-emerald-400 font-bold">{PROFILE.phoneDisplay}</span>.</>
                      : <>Gmail Web Composer has been opened in a new tab pre-filled with your message to <span className="text-primary font-bold break-all">{PROFILE.email}</span>.</>
                    }
                  </p>
                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 pt-2 w-full sm:w-auto">
                    <a
                      href={`${PROFILE.whatsappUrl}?text=${encodeURIComponent(`Hi Ravindra, My name is ${lastSubmitted.name || 'a visitor'} (${lastSubmitted.email || ''}). Message: ${lastSubmitted.message || ''}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-colors shadow-md justify-center"
                    >
                      <FaWhatsapp size={14} />
                      Send on WhatsApp
                    </a>
                    <a
                      href={`${PROFILE.gmailComposeUrl}&su=${encodeURIComponent(`Portfolio Message from ${lastSubmitted.name || 'a visitor'}`)}&body=${encodeURIComponent(`Sender Name: ${lastSubmitted.name || ''}\nSender Email: ${lastSubmitted.email || ''}\n\nMessage:\n${lastSubmitted.message || ''}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-md justify-center"
                    >
                      <Mail size={14} />
                      Re-open Gmail
                    </a>
                    <button
                      type="button"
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
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={(e) => handleSubmit(e, 'email')}
                  className="space-y-5 text-left"
                >
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-[10px] font-bold text-neutral-700 dark:text-text-muted uppercase tracking-[0.08em] font-mono">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-2xl bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 focus:border-primary focus:bg-white dark:focus:bg-white/[0.07] focus:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-200 outline-none text-sm text-neutral-900 dark:text-text-title placeholder:text-neutral-400 dark:placeholder:text-text-muted/60 shadow-sm"
                    />
                    {errors.name && (
                      <span className="text-[10px] font-bold font-mono text-red-500 flex items-center gap-1">
                        <AlertTriangle size={10} />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[10px] font-bold text-neutral-700 dark:text-text-muted uppercase tracking-[0.08em] font-mono">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email address"
                      className="w-full px-4 py-3 rounded-2xl bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 focus:border-primary focus:bg-white dark:focus:bg-white/[0.07] focus:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-200 outline-none text-sm text-neutral-900 dark:text-text-title placeholder:text-neutral-400 dark:placeholder:text-text-muted/60 shadow-sm"
                    />
                    {errors.email && (
                      <span className="text-[10px] font-bold font-mono text-red-500 flex items-center gap-1">
                        <AlertTriangle size={10} />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-[10px] font-bold text-neutral-700 dark:text-text-muted uppercase tracking-[0.08em] font-mono">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-2xl bg-neutral-50 dark:bg-white/[0.04] border border-neutral-300 dark:border-white/10 focus:border-primary focus:bg-white dark:focus:bg-white/[0.07] focus:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-200 outline-none text-sm text-neutral-900 dark:text-text-title placeholder:text-neutral-400 dark:placeholder:text-text-muted/60 resize-none min-h-[150px] sm:min-h-[180px] shadow-sm"
                    />
                    {errors.message && (
                      <span className="text-[10px] font-bold font-mono text-red-500 flex items-center gap-1">
                        <AlertTriangle size={10} />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {submitError && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-[10px] font-bold font-mono flex items-center gap-2">
                      <AlertTriangle size={12} />
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={(e) => handleSubmit(e, 'email')}
                      disabled={status === 'submitting'}
                      className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white text-xs font-bold transition-colors disabled:opacity-60 shadow-md shadow-primary/10 cursor-pointer"
                    >
                      <Mail size={15} />
                      <span>{status === 'submitting' && lastSubmittedChannel === 'email' ? "Sending..." : "Send via Email"}</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={(e) => handleSubmit(e, 'whatsapp')}
                      disabled={status === 'submitting'}
                      className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-teal-600 hover:to-emerald-500 text-white text-xs font-bold transition-colors disabled:opacity-60 shadow-md shadow-emerald-500/10 cursor-pointer"
                    >
                      <FaWhatsapp size={16} />
                      <span>{status === 'submitting' && lastSubmittedChannel === 'whatsapp' ? "Sending..." : "Send via WhatsApp"}</span>
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>

      </div>
    </motion.div>
  );
}
