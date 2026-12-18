import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/resumeData';

const EXPO_EASE = [0.16, 1, 0.3, 1];
const CATEGORIES = ['All', 'Web', 'Python', 'Java', 'Game Dev'];

const LEAD_LANG_LOGOS = {
  Web: {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    alt: 'React.js logo',
  },
  Python: {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    alt: 'Python logo',
  },
  Java: {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
    alt: 'Java logo',
  },
  'Game Dev': {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg',
    alt: 'Unity logo',
  },
};

function ProjectRow({ project, index, onSelect }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: EXPO_EASE }}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Inspect ${project.title} details`}
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '2.1rem 0 2.4rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.12)',
        cursor: 'pointer',
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '1rem',
        transition: 'padding-left 0.25s var(--ease-expo)',
      }}
      className="project-row"
      whileHover={{ x: 8 }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.25rem', flexWrap: 'wrap' }}>
          <span
            className="font-mono"
            style={{
              fontSize: '0.84rem',
              fontWeight: 700,
              color: '#ff4d4d',
            }}
          >
            0{index + 1}
          </span>
          <h3
            style={{
              fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
              fontWeight: 800,
              color: '#FFFFFF',
            }}
          >
            {project.title}
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <span
            className="font-mono"
            style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.6)' }}
          >
            {project.category} · {project.year}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.9rem',
              fontWeight: 700,
              color: '#ff4d4d',
            }}
          >
            Details
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', paddingRight: '7.5rem' }}>
        <p
          style={{
            fontSize: '0.98rem',
            color: 'rgba(255, 255, 255, 0.78)',
            margin: 0,
            maxWidth: '72ch',
            lineHeight: 1.65,
          }}
        >
          {project.summary}
        </p>

        <div
          className="font-mono"
          style={{
            fontSize: '0.8rem',
            color: 'rgba(255, 255, 255, 0.55)',
          }}
        >
          {project.stack.join(' · ')}
        </div>
      </div>

      {LEAD_LANG_LOGOS[project.category] && (
        <motion.img
          src={LEAD_LANG_LOGOS[project.category].src}
          alt={LEAD_LANG_LOGOS[project.category].alt}
          loading="lazy"
          initial={{ rotate: 12 }}
          whileHover={{ scale: 1.12, rotate: 18 }}
          transition={{ duration: 0.25, ease: EXPO_EASE }}
          style={{
            position: 'absolute',
            right: '0',
            bottom: '-14px',
            width: 'clamp(82px, 8.5vw, 108px)',
            height: 'clamp(82px, 8.5vw, 108px)',
            objectFit: 'contain',
            opacity: 1,
            filter:
              project.category === 'Game Dev'
                ? 'invert(1) drop-shadow(0 10px 20px rgba(0, 0, 0, 0.4))'
                : 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.4))',
            zIndex: 2,
          }}
        />
      )}
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const headerY = useTransform(scrollYProgress, [0, 1], [24, -18]);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-pad"
      style={{
        background: 'var(--bg-obsidian)',
        color: '#FFFFFF',
      }}
    >
      <div className="container">
        <motion.div
          style={{ y: headerY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: EXPO_EASE }}
          className="section-header section-header-row"
        >
          <div>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>
              Selected Projects
            </h2>
          </div>

          {/* Clean Underline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              gap: '0.5rem 1.25rem',
            }}
          >
            {CATEGORIES.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat)}
                  style={{
                    position: 'relative',
                    padding: '0.45rem 0.1rem',
                    border: 'none',
                    background: 'transparent',
                    color: active ? '#ff4d4d' : 'rgba(255, 255, 255, 0.72)',
                    fontWeight: 700,
                    fontSize: '0.94rem',
                    transition: 'color 0.2s ease',
                  }}
                >
                  <span>{cat}</span>
                  {active && (
                    <motion.span
                      layoutId="activeFilterUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: '2px',
                        backgroundColor: '#ff4d4d',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div layout style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.12)' }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectRow
                key={project.id}
                project={project}
                index={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              backgroundColor: 'rgba(17, 17, 20, 0.58)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: EXPO_EASE }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '580px',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-strong)',
                borderRadius: '16px',
                padding: '2.25rem',
                boxShadow: 'var(--shadow-card)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '1.25rem',
                  width: '2.25rem',
                  height: '2.25rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-ground)',
                  color: 'var(--ink-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>

              <span
                className="font-mono"
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--red-primary)',
                  display: 'inline-block',
                  marginBottom: '0.6rem',
                }}
              >
                {selectedProject.category.toUpperCase()} · {selectedProject.year}
              </span>

              <h3
                id="modal-project-title"
                style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '0.85rem' }}
              >
                {selectedProject.title}
              </h3>

              <p
                style={{
                  color: 'var(--ink-secondary)',
                  fontSize: '1rem',
                  lineHeight: 1.65,
                  marginBottom: '1.5rem',
                }}
              >
                {selectedProject.summary}
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                <div
                  style={{
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: 'var(--ink-primary)',
                    marginBottom: '0.65rem',
                  }}
                >
                  Implementation Highlights
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.2rem',
                    color: 'var(--ink-secondary)',
                    fontSize: '0.94rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  {selectedProject.architecture.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div
                className="font-mono"
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--ink-secondary)',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                Stack: {selectedProject.stack.join(' · ')}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
