import { useEffect } from 'react';
import Lenis from 'lenis';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Hero from './components/Hero';
import HighlightsBar from './components/HighlightsBar';
import AboutEducation from './components/AboutEducation';
import Projects from './components/Projects';
import SkillsSection from './components/SkillsSection';
import ExperienceCerts from './components/ExperienceCerts';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smooth anchor navigation with Lenis
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { offset: 0 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        {/* Thin fixed scroll progress hairline */}
        <motion.div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            backgroundColor: '#111114',
            transformOrigin: '0%',
            scaleX,
            zIndex: 60,
          }}
        />
        <main>
          <Hero />
          <HighlightsBar />
          <AboutEducation />
          <Projects />
          <SkillsSection />
          <ExperienceCerts />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
