import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { CrowdCanvas } from './ui/CrowdCanvas';
import { PROFILE } from '../data/resumeData';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const bottomY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        background: 'var(--bg-red)',
        color: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(2rem, 4vw, 3rem) 0',
        overflow: 'hidden',
      }}
    >
      {/* Midground: Animated Walking Crowd Canvas (Full Height, No Clipping) */}
      <CrowdCanvas
        style={{
          opacity: 0.82,
          zIndex: 1,
        }}
      />

      {/* Top Editorial Masthead */}
      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EXPO_EASE }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            alignItems: 'center',
            gap: '0.75rem 1.5rem',
            paddingBottom: '1.25rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontWeight: 700, fontSize: '0.96rem', color: '#FFFFFF' }}>
              {PROFILE.role}
            </div>
            <div style={{ fontSize: '0.84rem', color: 'rgba(255, 255, 255, 0.8)' }}>
              Vidyalankar Polytechnic · 2nd Year
            </div>
          </div>

          <div
            className="font-mono"
            style={{
              textAlign: 'center',
              fontSize: '0.82rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(255, 255, 255, 0.9)',
            }}
          >
            Selected Works · 2026
          </div>

          <div style={{ textAlign: 'right' }}>
            <div
              className="font-mono"
              style={{ fontWeight: 700, fontSize: '0.9rem', color: '#FFFFFF' }}
            >
              Mumbai, India
            </div>
            <div style={{ fontSize: '0.84rem', color: 'rgba(255, 255, 255, 0.8)' }}>
              Open for IT Internships
            </div>
          </div>
        </motion.div>
      </div>

      {/* Centerpiece: Giant "portfolio" + Overlapping "Tanish Agre" */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          padding: '1rem 0 4.5rem',
        }}
      >
        <motion.div style={{ y: wordmarkY, scale: wordmarkScale }}>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EXPO_EASE }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(5.4rem, 20.5vw, 16.5rem)',
              fontWeight: 800,
              lineHeight: 0.85,
              letterSpacing: '-0.055em',
              color: '#FFFFFF',
              userSelect: 'none',
            }}
          >
            portfolio
          </motion.h1>
        </motion.div>

        <motion.div
          style={{
            y: nameY,
            position: 'relative',
            marginTop: 'clamp(-3.1rem, -7vw, -6.2rem)',
            zIndex: 3,
          }}
        >
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.14, ease: EXPO_EASE }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.8rem, 7vw, 5.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: '#111114',
              margin: 0,
              textShadow: '0 4px 24px rgba(255, 255, 255, 0.28)',
            }}
          >
            Tanish Agre
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom Row: Essential Contact Links */}
      <motion.div
        style={{ y: bottomY, position: 'relative', zIndex: 2 }}
        className="container"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: EXPO_EASE }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem 2.5rem',
            paddingTop: '1rem',
          }}
        >
          <button
            type="button"
            onClick={copyEmail}
            style={linkRowStyle}
            title="Click to copy email"
          >
            {copied ? <Check size={16} /> : <Mail size={16} />}
            <span>{copied ? 'Email Copied' : PROFILE.email}</span>
          </button>

          <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} style={linkRowStyle}>
            <Phone size={16} />
            <span className="font-mono">{PROFILE.phone}</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            style={linkRowStyle}
          >
            <GithubIcon size={16} />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={linkRowStyle}
          >
            <LinkedinIcon size={16} />
            <span>LinkedIn</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

const linkRowStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  background: 'transparent',
  border: 'none',
  padding: '0.25rem 0',
  color: '#FFFFFF',
  fontSize: '0.94rem',
  fontWeight: 600,
};
