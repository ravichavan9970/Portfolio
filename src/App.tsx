import { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from 'framer-motion';
import SEO from './components/SEO';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { EASE_SMOOTH } from './components/motionConfig';

// Page Imports
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import JourneyPage from './pages/JourneyPage';
import ContactPage from './pages/ContactPage';

/**
 * Isolated GPU-smooth cursor aura using motion values so mouse moves
 * never trigger React re-renders across the rest of the app.
 */
function CursorGlow() {
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.4 });

  const background = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(139, 92, 246, 0.12) 0%, rgba(6, 182, 212, 0.06) 35%, rgba(236, 72, 153, 0.02) 65%, transparent 80%)`;

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', updateMouse, { passive: true });
    return () => window.removeEventListener('mousemove', updateMouse);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-60 hidden md:block"
      style={{ background }}
    />
  );
}

// Smooth page route transitions + scroll to top on navigation
function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.32, ease: EASE_SMOOTH }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/journey" element={<JourneyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

// Inner App wrapper managing splash intro and main layout
function AppContent() {
  const [showSplash, setShowSplash] = useState(() => {
    try {
      const hasShown = sessionStorage.getItem('portfolioIntroShown');
      return hasShown !== 'true';
    } catch {
      return false;
    }
  });

  return (
    <AnimatePresence mode="wait">
      {showSplash ? (
        <SplashScreen
          key="splash"
          onComplete={() => {
            try {
              sessionStorage.setItem('portfolioIntroShown', 'true');
            } catch {
              // ignore storage restrictions
            }
            setShowSplash(false);
          }}
        />
      ) : (
        <motion.div
          key="main-layout"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          className="min-h-screen w-full bg-bg-darkest text-text-main selection:bg-cyan-500/30 selection:text-cyan-200 flex flex-col justify-between"
        >
          {/* Dynamic SEO Tag & JSON-LD Manager */}
          <SEO />

          {/* Smooth Scroll Reading Progress Hairline */}
          <ScrollProgressBar />

          {/* Isolated Cursor Glow Overlay - Aurora Palette */}
          <CursorGlow />

          {/* Main Navigation */}
          <Navbar />

          {/* Page Routing with smooth crossfade + glide */}
          <main className="flex-grow overflow-x-clip">
            <AnimatedRoutes />
          </main>

          {/* Footer Branding */}
          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  // Sync the theme variable and accent colors directly on load and listen to themechange
  useEffect(() => {
    const syncTheme = () => {
      const savedMode = localStorage.getItem('portfolio-theme');
      let isDark = true;
      if (savedMode === 'light') {
        isDark = false;
      } else if (savedMode === 'dark') {
        isDark = true;
      }
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    syncTheme();
    window.addEventListener('themechange', syncTheme);

    // Set accent colors
    const savedColor = localStorage.getItem('theme-color') || 'purple';
    const themes = {
      cobalt: { primary: '#0284C7', primaryHover: '#0369A1', primaryLight: '#38BDF8', secondary: '#06B6D4', secondaryHover: '#0891B2', secondaryLight: '#67E8F9' },
      atelier: { primary: '#D97706', primaryHover: '#B45309', primaryLight: '#FBBF24', secondary: '#E11D48', secondaryHover: '#BE123C', secondaryLight: '#FB7185' },
      obsidian: { primary: '#10B981', primaryHover: '#059669', primaryLight: '#34D399', secondary: '#06B6D4', secondaryHover: '#0891B2', secondaryLight: '#67E8F9' },
      purple: { primary: '#8B5CF6', primaryHover: '#7C3AED', primaryLight: '#A78BFA', secondary: '#EC4899', secondaryHover: '#DB2777', secondaryLight: '#F472B6' },
      blue: { primary: '#3B82F6', primaryHover: '#2563EB', primaryLight: '#60A5FA', secondary: '#06B6D4', secondaryHover: '#0891B2', secondaryLight: '#67E8F9' },
      emerald: { primary: '#10B981', primaryHover: '#059669', primaryLight: '#34D399', secondary: '#3B82F6', secondaryHover: '#2563EB', secondaryLight: '#60A5FA' },
      orange: { primary: '#F97316', primaryHover: '#EA580C', primaryLight: '#FB923C', secondary: '#EF4444', secondaryHover: '#DC2626', secondaryLight: '#F87171' },
      cyan: { primary: '#06B6D4', primaryHover: '#0891B2', primaryLight: '#67E8F9', secondary: '#8B5CF6', secondaryHover: '#7C3AED', secondaryLight: '#A78BFA' },
      rose: { primary: '#F43F5E', primaryHover: '#E11D48', primaryLight: '#FB7185', secondary: '#8B5CF6', secondaryHover: '#7C3AED', secondaryLight: '#A78BFA' },
      slate: { primary: '#64748B', primaryHover: '#475569', primaryLight: '#94A3B8', secondary: '#334155', secondaryHover: '#1E293B', secondaryLight: '#64748B' },
    };
    const savedMode = localStorage.getItem('portfolio-theme');
    const isLight = savedMode === 'light';
    const activeObj = themes[savedColor as keyof typeof themes] || themes.purple;
    const root = document.documentElement;
    root.style.setProperty('--color-primary', activeObj.primary);
    root.style.setProperty('--color-primary-hover', activeObj.primaryHover);
    root.style.setProperty('--color-primary-light', isLight ? activeObj.primaryHover : activeObj.primaryLight);
    root.style.setProperty('--color-secondary', activeObj.secondary);
    root.style.setProperty('--color-secondary-hover', activeObj.secondaryHover);
    root.style.setProperty('--color-secondary-light', isLight ? activeObj.secondaryHover : activeObj.secondaryLight);

    return () => window.removeEventListener('themechange', syncTheme);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <AppContent />
      </Router>
    </MotionConfig>
  );
}
