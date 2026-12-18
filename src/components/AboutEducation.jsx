import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROFILE, EDUCATION } from '../data/resumeData';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export default function AboutEducation() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const colY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-pad"
      style={{
        backgroundColor: 'var(--bg-ground)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: EXPO_EASE }}
          className="section-header section-header-row"
        >
          <div>
            <h2 className="section-title">About &amp; Education</h2>
          </div>
          <p className="section-lead">
            Grounded in computer science fundamentals, practical software engineering, and
            collaborative hackathon sprints.
          </p>
        </motion.div>

        <div className="about-grid">
          {/* Left: Open Editorial Summary + Languages (No White Box) */}
          <motion.div
            style={{ y: colY }}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: EXPO_EASE }}
          >
            <h3
              style={{
                fontSize: '1.15rem',
                fontWeight: 800,
                color: 'var(--red-primary)',
                marginBottom: '1rem',
              }}
            >
              Profile Summary
            </h3>
            <p
              style={{
                fontSize: '1.12rem',
                lineHeight: 1.75,
                color: 'var(--ink-primary)',
                margin: '0 0 2.25rem 0',
              }}
            >
              {PROFILE.summary}
            </p>

            <div
              style={{
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: 'var(--ink-secondary)',
                  marginBottom: '0.8rem',
                }}
              >
                Languages
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                {PROFILE.languages.map((lang) => (
                  <div key={lang.name} style={{ fontSize: '0.98rem' }}>
                    <strong style={{ color: 'var(--ink-primary)' }}>{lang.name}</strong>
                    <span style={{ color: 'var(--ink-muted)', marginLeft: '0.35rem' }}>
                      ({lang.note})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Clean Hairline-Separated Education Timeline (No White Box) */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {EDUCATION.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, delay: 0.14 + index * 0.1, ease: EXPO_EASE }}
                style={{
                  padding: index === 0 ? '0 0 2rem 0' : '2rem 0 0 0',
                  borderBottom: index === 0 ? '1px solid var(--border-subtle)' : 'none',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '0.6rem',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      color: 'var(--red-primary)',
                    }}
                  >
                    {edu.period}
                  </span>

                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {edu.scoreLabel}: {edu.score}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.42rem',
                    fontWeight: 800,
                    marginBottom: '0.25rem',
                  }}
                >
                  {edu.institution}
                </h3>

                <div
                  style={{
                    fontSize: '0.98rem',
                    fontWeight: 600,
                    color: 'var(--ink-secondary)',
                    marginBottom: '0.85rem',
                  }}
                >
                  {edu.degree} · {edu.status}
                </div>

                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.15rem',
                    color: 'var(--ink-secondary)',
                    fontSize: '0.95rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem',
                  }}
                >
                  {edu.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }
        @media (min-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr 1.1fr;
            gap: 4rem;
          }
        }
      `}</style>
    </section>
  );
}
