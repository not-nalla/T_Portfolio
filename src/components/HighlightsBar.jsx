import { motion } from 'framer-motion';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const HIGHLIGHTS = [
  { label: 'Education', value: 'Diploma in IT (2nd Year)', sub: 'Vidyalankar Polytechnic' },
  { label: 'Academic Result', value: '81.56%', sub: '1st Year & SSC Distinction' },
  { label: 'Projects Shipped', value: '05 Projects', sub: 'React, Python, Java & Unity' },
  { label: 'Competitions', value: '2× Hackathons', sub: 'SIH 2025 & Industrial 2026' },
];

export default function HighlightsBar() {
  return (
    <section
      aria-label="Key Highlights"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '2.25rem 0',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '1.75rem 2.5rem',
          }}
        >
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EXPO_EASE }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  color: 'var(--red-primary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: '0.35rem',
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.28rem',
                  fontWeight: 800,
                  color: 'var(--ink-primary)',
                  lineHeight: 1.2,
                  marginBottom: '0.2rem',
                }}
              >
                {item.value}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {item.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
