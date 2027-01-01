import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import Avatar from './Avatar';
import { PROFILE } from '../data/profileData';
import { EASE_SMOOTH } from './MotionPrimitives';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Journey', path: '/journey' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const isDark = themeMode === 'dark';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change or desktop resize
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Sync dark class & accent vars
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.style.setProperty('--color-primary', '#8B5CF6');
    root.style.setProperty('--color-primary-hover', '#7C3AED');
    root.style.setProperty('--color-primary-light', isDark ? '#A78BFA' : '#7C3AED');
    root.style.setProperty('--color-secondary', '#EC4899');
    root.style.setProperty('--color-secondary-hover', '#DB2777');
    root.style.setProperty('--color-secondary-light', isDark ? '#F472B6' : '#DB2777');
    localStorage.setItem('portfolio-theme', themeMode);
    window.dispatchEvent(new Event('themechange'));
  }, [themeMode, isDark]);

  const toggleTheme = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const activePillGradient = 'linear-gradient(135deg, #8B5CF6, #7C3AED)';
  const activePillShadow = '0 6px 18px rgba(139, 92, 246, 0.35)';

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: EASE_SMOOTH }}
      className={`fixed top-0 left-0 right-0 w-full z-[9999] h-[68px] sm:h-[78px] transition-all duration-300 border-b ${
        isDark
          ? `bg-[#0B0F19]/95 backdrop-blur-xl ${scrolled ? 'border-slate-700/80 shadow-[0_8px_28px_rgba(0,0,0,0.45)]' : 'border-slate-800/70'}`
          : `bg-white/95 backdrop-blur-xl ${scrolled ? 'border-slate-300 shadow-[0_4px_20px_rgba(15,23,42,0.08)]' : 'border-slate-200'}`
      }`}
    >
      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-2 sm:gap-4">

        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2 sm:gap-2.5 group shrink-0 min-w-0"
        >
          <div className="relative shrink-0 select-none">
            <Avatar
              size="sm"
              className="w-9 h-9 sm:w-10 sm:h-10 border-2 border-primary/25 group-hover:border-primary transition-all duration-300"
            />
            <span className="absolute bottom-0 right-0 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-2 ring-white dark:ring-[#0B0F19]" />
            </span>
          </div>
          <div className="flex flex-col items-start min-w-0">
            <span className="font-extrabold text-[14px] sm:text-[15px] leading-tight tracking-tight font-display bg-gradient-to-r from-primary via-purple-400 to-secondary bg-clip-text text-transparent truncate">
              {PROFILE.name}
            </span>
            <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 truncate max-w-[140px] sm:max-w-none">
              GenAI Engineer
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Capsule */}
        <div className="hidden lg:flex flex-1 justify-center">
          <nav
            aria-label="Primary Navigation"
            className={`flex items-center gap-1.5 px-2.5 h-[50px] rounded-full border transition-all duration-300 ${
              isDark
                ? 'bg-[#111827] border-slate-800 shadow-[0_4px_18px_rgba(0,0,0,0.35)]'
                : 'bg-white border-slate-200 shadow-[0_4px_16px_rgba(15,23,42,0.06)]'
            }`}
          >
            {navLinks.map((link) => (
              <NavItem
                key={link.path}
                link={link}
                active={isActive(link.path)}
                isDark={isDark}
                activePillGradient={activePillGradient}
                activePillShadow={activePillShadow}
              />
            ))}
          </nav>
        </div>

        {/* Desktop Utilities */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
            className={`h-[40px] px-3.5 rounded-full cursor-pointer flex items-center gap-2 border transition-colors shadow-sm ${
              isDark
                ? 'bg-slate-800/90 border-white/10 text-slate-100 hover:bg-slate-800'
                : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                className="flex items-center justify-center"
              >
                {isDark ? (
                  <Sun size={15} className="text-amber-400" />
                ) : (
                  <Moon size={15} className="text-violet-600" />
                )}
              </motion.span>
            </AnimatePresence>
            <span className="text-[10px] font-mono font-bold tracking-widest uppercase">
              {isDark ? 'Dark' : 'Light'}
            </span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => navigate('/contact')}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.95 }}
            className="h-[40px] px-5 rounded-[14px] text-white text-xs font-bold cursor-pointer"
            style={{ background: activePillGradient, boxShadow: activePillShadow }}
          >
            Hire Me
          </motion.button>
        </div>

        {/* Mobile Utilities */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileTap={{ scale: 0.92 }}
            aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
            className={`h-9 px-2.5 sm:px-3 rounded-full cursor-pointer flex items-center gap-1.5 border transition-colors ${
              isDark
                ? 'bg-slate-800/90 border-white/10 text-slate-100'
                : 'bg-slate-100 border-slate-300 text-slate-800'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'm-sun' : 'm-moon'}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-center"
              >
                {isDark ? (
                  <Sun size={14} className="text-amber-400" />
                ) : (
                  <Moon size={14} className="text-violet-600" />
                )}
              </motion.span>
            </AnimatePresence>
            <span className="hidden xs:inline sm:inline text-[10px] font-mono font-bold uppercase tracking-wider">
              {isDark ? 'Dark' : 'Light'}
            </span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => setIsOpen((o) => !o)}
            whileTap={{ scale: 0.92 }}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className={`h-9 w-9 rounded-xl cursor-pointer flex items-center justify-center border transition-colors ${
              isDark
                ? 'bg-slate-800/90 border-white/10 text-slate-100'
                : 'bg-slate-100 border-slate-300 text-slate-800'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {isOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 top-[68px] sm:top-[78px] z-30 bg-black/55 backdrop-blur-xs lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              className={`absolute top-full left-0 right-0 w-full p-4 z-40 lg:hidden border-b max-h-[calc(100vh-70px)] overflow-y-auto ${
                isDark
                  ? 'bg-[#0B0F19] border-slate-800 shadow-[0_16px_40px_rgba(0,0,0,0.5)]'
                  : 'bg-white border-slate-200 shadow-[0_16px_40px_rgba(15,23,42,0.12)]'
              }`}
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
                {navLinks.map((link, i) => {
                  const active = isActive(link.path);
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.035, duration: 0.2, ease: EASE_SMOOTH }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between text-sm font-semibold py-3 px-4 rounded-xl transition-all ${
                          active
                            ? 'text-white'
                            : isDark
                              ? 'text-slate-200 hover:bg-slate-800/70'
                              : 'text-slate-700 hover:bg-slate-100'
                        }`}
                        style={active ? { background: activePillGradient, boxShadow: activePillShadow } : undefined}
                      >
                        <span>{link.name}</span>
                        {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className={`mt-4 pt-3.5 border-t grid grid-cols-2 gap-2.5 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className={`h-11 rounded-xl font-mono font-bold text-xs flex items-center justify-center border transition-colors ${
                    isDark
                      ? 'bg-white/[0.04] border-white/10 text-white hover:bg-white/10'
                      : 'bg-slate-100 border-slate-300 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  Resume PDF
                </a>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setIsOpen(false);
                    navigate('/contact');
                  }}
                  className="h-11 rounded-xl text-white font-bold text-xs flex items-center justify-center cursor-pointer"
                  style={{ background: activePillGradient, boxShadow: activePillShadow }}
                >
                  Hire Me
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavItem({
  link,
  active,
  isDark,
  activePillGradient,
  activePillShadow,
}: {
  link: { name: string; path: string };
  active: boolean;
  isDark: boolean;
  activePillGradient: string;
  activePillShadow: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative select-none"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{ y: !active && hovered ? -1.5 : 0 }}
      transition={{ duration: 0.2, ease: EASE_SMOOTH }}
    >
      {active && (
        <motion.span
          layoutId="activeNavPill"
          className="absolute inset-0 rounded-full"
          style={{ background: activePillGradient, boxShadow: activePillShadow }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        />
      )}

      {!active && (
        <motion.span
          className={`absolute inset-0 rounded-full pointer-events-none ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.18 }}
        />
      )}

      <Link
        to={link.path}
        className={`relative z-10 flex items-center justify-center text-[13.5px] font-semibold px-[18px] py-2 rounded-full transition-colors ${
          active
            ? 'text-white'
            : isDark
              ? 'text-slate-300 hover:text-white'
              : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        {link.name}
      </Link>
    </motion.div>
  );
}
