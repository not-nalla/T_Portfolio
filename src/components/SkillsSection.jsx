import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const SKILL_GROUPS = [
  {
    group: 'Programming & OOP',
    items: [
      {
        name: 'OOP Concepts in C++',
        level: 'Core',
        tag: 'C++',
        href: 'https://isocpp.org/',
        imgSrc:
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
        imgAlt: 'C++ logo',
      },
      {
        name: 'Java Programming',
        level: 'Desktop & OOP',
        tag: 'AWT / Swing',
        href: 'https://www.java.com/',
        imgSrc:
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
        imgAlt: 'Java logo',
      },
      {
        name: 'Python Programming',
        level: 'Systems & Scripting',
        tag: 'Python 3',
        href: 'https://www.python.org/',
        imgSrc:
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
        imgAlt: 'Python logo',
      },
      {
        name: 'C Programming',
        level: 'Foundations',
        tag: 'Procedural',
        href: 'https://en.cppreference.com/w/c',
        imgSrc:
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg',
        imgAlt: 'C logo',
      },
    ],
  },
  {
    group: 'Web, Game & Data',
    items: [
      {
        name: 'React.js & Web Dev',
        level: 'Frontend UI',
        tag: 'React / JS',
        href: 'https://react.dev/',
        imgSrc:
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
        imgAlt: 'React logo',
      },
      {
        name: 'Node.js Basics',
        level: 'Workshop Trained',
        tag: 'Runtime',
        href: 'https://nodejs.org/',
        imgSrc:
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
        imgAlt: 'Node.js logo',
      },
      {
        name: 'Game Development (Unity)',
        level: 'Interactive 3D/2D',
        tag: 'Unity',
        href: 'https://unity.com/',
        imgSrc:
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg',
        imgAlt: 'Unity logo',
      },
      {
        name: 'Database Management',
        level: 'SQL & Schema',
        tag: 'DBMS',
        href: 'https://www.mysql.com/',
        imgSrc:
          'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
        imgAlt: 'MySQL logo',
      },
    ],
  },
];

const rowVariants = {
  rest: { x: 0 },
  hover: {
    x: 6,
    transition: { duration: 0.25, ease: EXPO_EASE },
  },
};

const logoVariants = {
  rest: { scale: 1, rotate: 0, x: 0, y: 0 },
  hover: {
    scale: 1.24,
    rotate: 6,
    x: 4,
    y: -2,
    transition: { duration: 0.35, ease: 'easeInOut' },
  },
};

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-pad"
      style={{
        backgroundColor: 'var(--bg-stone)',
        color: '#111114',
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
            <h2 className="section-title" style={{ color: '#111114' }}>
              Technical Toolkit
            </h2>
          </div>
          <p className="section-lead" style={{ color: '#4a4a55' }}>
            Languages, frameworks, and engines practiced across polytechnic coursework,
            workshops, and personal builds.
          </p>
        </motion.div>

        <motion.div style={{ y: gridY }} className="skills-grid">
          {SKILL_GROUPS.map((group, gIdx) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: gIdx * 0.1, ease: EXPO_EASE }}
            >
              <h3
                style={{
                  fontSize: '1.22rem',
                  fontWeight: 800,
                  marginBottom: '1.25rem',
                  color: 'var(--red-primary)',
                  paddingBottom: '0.75rem',
                  borderBottom: '1px solid var(--border-strong)',
                }}
              >
                {group.group}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {group.items.map((skill, sIdx) => (
                  <motion.a
                    key={skill.name}
                    href={skill.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${skill.name} official website`}
                    initial="rest"
                    whileHover="hover"
                    animate="rest"
                    variants={rowVariants}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '1.05rem 0',
                      borderBottom: '1px solid var(--border-subtle)',
                      color: '#111114',
                      textDecoration: 'none',
                    }}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: 0.08 + sIdx * 0.05,
                        ease: EXPO_EASE,
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '1.04rem', color: '#111114' }}>
                        {skill.name}
                      </div>
                      <div style={{ fontSize: '0.86rem', color: '#4a4a55' }}>
                        {skill.level}
                      </div>
                    </motion.div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                      }}
                    >
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: 'var(--red-primary)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {skill.tag}
                      </span>
                      <motion.img
                        src={skill.imgSrc}
                        alt={skill.imgAlt}
                        loading="lazy"
                        variants={logoVariants}
                        style={{
                          width: '36px',
                          height: '36px',
                          objectFit: 'contain',
                          flexShrink: 0,
                          filter: 'drop-shadow(0 4px 10px rgba(17, 17, 20, 0.14))',
                        }}
                      />
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }
        @media (min-width: 860px) {
          .skills-grid {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
          }
        }
      `}</style>
    </section>
  );
}
