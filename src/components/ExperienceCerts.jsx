import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Award } from 'lucide-react';
import { PARTICIPATION, CERTIFICATES } from '../data/resumeData';

const EXPO_EASE = [0.16, 1, 0.3, 1];
const SPRING_TIMELINE = { type: 'spring', stiffness: 320, damping: 28 };

export default function ExperienceCerts() {
  const [tab, setTab] = useState('participation');
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredCert, setHoveredCert] = useState(0);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const listY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const activeItem = PARTICIPATION[activeIndex] || PARTICIPATION[0];

  return (
    <section
      id="credentials"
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
            <h2 className="section-title">Hackathons &amp; Certificates</h2>
          </div>

          <div
            role="tablist"
            aria-label="Credentials view"
            style={{
              display: 'inline-flex',
              gap: '1.5rem',
            }}
          >
            {[
              { id: 'participation', label: 'Hackathons & Workshops' },
              { id: 'certificates', label: 'Certificates (5)' },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  style={{
                    position: 'relative',
                    padding: '0.45rem 0.1rem',
                    border: 'none',
                    background: 'transparent',
                    color: active ? 'var(--red-primary)' : 'var(--ink-secondary)',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    transition: 'color 0.25s ease',
                  }}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="credentialsTabUnderline"
                      transition={SPRING_TIMELINE}
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: '2px',
                        backgroundColor: 'var(--red-primary)',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div style={{ y: listY }}>
          <AnimatePresence mode="wait">
            {tab === 'participation' ? (
              <motion.div
                key="participation"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EXPO_EASE }}
                className="credentials-split"
              >
                {/* Left: Smooth Spring-Animated Vertical Timeline */}
                <div
                  style={{
                    position: 'relative',
                    paddingLeft: '1.85rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem',
                  }}
                >
                  {/* Continuous Smooth Spine */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '0',
                      top: '1.25rem',
                      bottom: '1.25rem',
                      width: '2px',
                      backgroundColor: 'var(--border-subtle)',
                      borderRadius: '999px',
                    }}
                  />

                  {PARTICIPATION.map((item, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={`${item.title}-${item.year}`}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        style={{
                          position: 'relative',
                          textAlign: 'left',
                          background: 'transparent',
                          border: 'none',
                          padding: '1.15rem 1.25rem',
                          borderRadius: '10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '1rem',
                        }}
                      >
                        {/* Smooth Sliding Highlight Background */}
                        {isActive && (
                          <motion.span
                            layoutId="timelineActiveBg"
                            transition={SPRING_TIMELINE}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              borderRadius: '10px',
                              backgroundColor: 'rgba(217, 35, 35, 0.065)',
                              zIndex: 0,
                            }}
                          />
                        )}

                        {/* Smooth Gliding Crimson Spine Indicator + Dot */}
                        {isActive && (
                          <motion.span
                            layoutId="timelineActiveSpine"
                            transition={SPRING_TIMELINE}
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              left: '-1.85rem',
                              top: '0.65rem',
                              bottom: '0.65rem',
                              width: '2px',
                              backgroundColor: 'var(--red-primary)',
                              borderRadius: '999px',
                            }}
                          >
                            <span
                              style={{
                                position: 'absolute',
                                left: '-4px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                width: '10px',
                                height: '10px',
                                borderRadius: '999px',
                                backgroundColor: 'var(--red-primary)',
                                boxShadow: '0 0 0 4px rgba(217, 35, 35, 0.16)',
                              }}
                            />
                          </motion.span>
                        )}

                        <div style={{ position: 'relative', zIndex: 1 }}>
                          <div
                            className="font-mono"
                            style={{
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              color: isActive ? 'var(--red-primary)' : 'var(--ink-muted)',
                              marginBottom: '0.2rem',
                              transition: 'color 0.25s ease',
                            }}
                          >
                            {item.year} · {item.type}
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: '1.22rem',
                              fontWeight: 800,
                              color: 'var(--ink-primary)',
                            }}
                          >
                            {item.title}
                          </div>
                        </div>

                        <ArrowUpRight
                          size={18}
                          color={isActive ? 'var(--red-primary)' : 'var(--ink-muted)'}
                          style={{
                            position: 'relative',
                            zIndex: 1,
                            opacity: isActive ? 1 : 0.35,
                            transition: 'opacity 0.25s ease, transform 0.25s ease',
                            transform: isActive ? 'translate(2px, -2px)' : 'none',
                          }}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Right: Obsidian Editorial Spotlight Panel */}
                <div
                  style={{
                    position: 'relative',
                    background: 'var(--bg-obsidian)',
                    color: '#FFFFFF',
                    borderRadius: '16px',
                    padding: 'clamp(2rem, 4vw, 3rem)',
                    minHeight: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      right: '-0.5rem',
                      bottom: '-2rem',
                      fontFamily: 'var(--font-display)',
                      fontSize: '9.5rem',
                      fontWeight: 800,
                      lineHeight: 0.85,
                      color: 'rgba(255, 255, 255, 0.05)',
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                  >
                    {activeItem.year}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeItem.title}-${activeItem.year}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: EXPO_EASE }}
                      style={{ position: 'relative', zIndex: 2 }}
                    >
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: '#ff4d4d',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          marginBottom: '1rem',
                        }}
                      >
                        {activeItem.year} · {activeItem.type}
                      </div>

                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(1.65rem, 3vw, 2.25rem)',
                          fontWeight: 800,
                          lineHeight: 1.12,
                          color: '#FFFFFF',
                          marginBottom: '1.15rem',
                        }}
                      >
                        {activeItem.title}
                      </h3>

                      <p
                        style={{
                          fontSize: '1.05rem',
                          lineHeight: 1.68,
                          color: 'rgba(255, 255, 255, 0.82)',
                          margin: 0,
                          maxWidth: '46ch',
                        }}
                      >
                        {activeItem.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div
                    className="font-mono"
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      paddingTop: '1.75rem',
                      fontSize: '0.78rem',
                      color: 'rgba(255, 255, 255, 0.5)',
                    }}
                  >
                    0{activeIndex + 1} / 0{PARTICIPATION.length}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="certificates"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EXPO_EASE }}
                className="certs-split"
              >
                {/* Left: Clean Editorial Summary Column */}
                <div
                  style={{
                    backgroundColor: 'var(--bg-stone)',
                    borderRadius: '16px',
                    padding: '2.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '2.5rem',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: 'var(--red-primary)',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        marginBottom: '1rem',
                      }}
                    >
                      <Award size={18} />
                      <span>Verified Credentials</span>
                    </div>
                    <div
                      className="font-display"
                      style={{
                        fontSize: '4.5rem',
                        fontWeight: 800,
                        lineHeight: 0.9,
                        color: 'var(--ink-primary)',
                        marginBottom: '0.85rem',
                      }}
                    >
                      0{CERTIFICATES.length}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.98rem',
                        color: 'var(--ink-secondary)',
                        lineHeight: 1.65,
                      }}
                    >
                      Completed technical workshops and coursework covering full-stack
                      React &amp; Node.js, cybersecurity, relational databases, and Unity game
                      development.
                    </p>
                  </div>

                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--ink-muted)',
                      paddingTop: '1.25rem',
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                  >
                    Web · Security · DBMS · Game Dev
                  </div>
                </div>

                {/* Right: Sleek Hairline-Separated Certificate Ledger */}
                <div style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  {CERTIFICATES.map((cert, idx) => {
                    const isFocused = hoveredCert === idx;
                    return (
                      <motion.div
                        key={cert.title}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: idx * 0.05, ease: EXPO_EASE }}
                        onMouseEnter={() => setHoveredCert(idx)}
                        style={{
                          position: 'relative',
                          padding: '1.45rem 1rem',
                          borderBottom: '1px solid var(--border-subtle)',
                          display: 'grid',
                          gridTemplateColumns: '2.5rem 1fr auto',
                          alignItems: 'baseline',
                          gap: '1rem',
                          cursor: 'default',
                          transition: 'padding-left 0.25s var(--ease-expo)',
                          paddingLeft: isFocused ? '1.5rem' : '1rem',
                        }}
                      >
                        {isFocused && (
                          <motion.span
                            layoutId="certActiveStripe"
                            transition={SPRING_TIMELINE}
                            style={{
                              position: 'absolute',
                              left: 0,
                              top: '0.6rem',
                              bottom: '0.6rem',
                              width: '3px',
                              borderRadius: '999px',
                              backgroundColor: 'var(--red-primary)',
                            }}
                          />
                        )}

                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            color: isFocused ? 'var(--red-primary)' : 'var(--ink-muted)',
                          }}
                        >
                          0{idx + 1}
                        </span>

                        <div>
                          <h3
                            style={{
                              fontSize: '1.16rem',
                              fontWeight: 800,
                              marginBottom: '0.25rem',
                              color: 'var(--ink-primary)',
                            }}
                          >
                            {cert.title}
                          </h3>
                          <p
                            style={{
                              margin: 0,
                              fontSize: '0.92rem',
                              color: 'var(--ink-secondary)',
                              lineHeight: 1.55,
                            }}
                          >
                            {cert.focus}
                          </p>
                        </div>

                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            color: 'var(--ink-muted)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {cert.issuer}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        .credentials-split {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.25rem;
          align-items: center;
        }
        .certs-split {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          align-items: stretch;
        }
        @media (min-width: 900px) {
          .credentials-split {
            grid-template-columns: 1fr 1.15fr;
            gap: 3.5rem;
          }
          .certs-split {
            grid-template-columns: 0.78fr 1.35fr;
            gap: 3rem;
          }
        }
      `}</style>
    </section>
  );
}
