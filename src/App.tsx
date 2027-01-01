import { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import SEO from './components/SEO';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';

import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import JourneyPage from './pages/JourneyPage';
import ContactPage from './pages/ContactPage';

function RouteScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
}

function AppContent() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showSplash, setShowSplash] = useState(() => {
    try {
      const hasShown = sessionStorage.getItem('portfolioIntroShown');
      return hasShown !== 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMouse, { passive: true });
    return () => window.removeEventListener('mousemove', updateMouse);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {showSplash ? (
        <SplashScreen
          key="splash"
          onComplete={() => {
            sessionStorage.setItem('portfolioIntroShown', 'true');
            setShowSplash(false);
          }}
        />
      ) : (
        <motion.div
          key="main-layout"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="min-h-screen w-full bg-bg-darkest text-text-main selection:bg-cyan-500/30 selection:text-cyan-200 flex flex-col justify-between overflow-x-clip"
        >
          <SEO />

          {/* Subtle Desktop Cursor Glow */}
          <div
            className="pointer-events-none fixed inset-0 z-30 transition duration-200 opacity-50 hidden md:block"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.11) 0%, rgba(6, 182, 212, 0.05) 35%, rgba(236, 72, 153, 0.02) 65%, transparent 80%)`
            }}
          />

          <Navbar />

          <main className="flex-grow w-full">
            <RouteScrollManager />
            <AnimatedRoutes />
          </main>

          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  useEffect(() => {
    const syncTheme = () => {
      const savedMode = localStorage.getItem('portfolio-theme');
      const isDark = savedMode !== 'light';
      document.documentElement.classList.toggle('dark', isDark);
    };

    syncTheme();
    window.addEventListener('themechange', syncTheme);

    const isLight = localStorage.getItem('portfolio-theme') === 'light';
    const root = document.documentElement;
    root.style.setProperty('--color-primary', '#8B5CF6');
    root.style.setProperty('--color-primary-hover', '#7C3AED');
    root.style.setProperty('--color-primary-light', isLight ? '#7C3AED' : '#A78BFA');
    root.style.setProperty('--color-secondary', '#EC4899');
    root.style.setProperty('--color-secondary-hover', '#DB2777');
    root.style.setProperty('--color-secondary-light', isLight ? '#DB2777' : '#F472B6');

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
