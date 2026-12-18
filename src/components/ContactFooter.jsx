import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight, ArrowUp, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { RuixenGradientFooter } from './ui/RuixenGradientFooter';
import { PROFILE } from '../data/resumeData';

const EXPO_EASE = [0.16, 1, 0.3, 1];
const CURRENT_YEAR = new Date().getFullYear();

function useMumbaiTime() {
  const [time, setTime] = useState(() =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date())
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      );
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function ContactFooter() {
  const [copiedField, setCopiedField] = useState(null);
  const [focusedInput, setFocusedInput] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const mumbaiTime = useMumbaiTime();

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    const subject = encodeURIComponent(`Internship / Project Inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <RuixenGradientFooter
      id="contact"
      gradientHeight="28vh"
      minReveal={0.05}
      style={{
        backgroundColor: 'var(--bg-ground)',
        color: 'var(--ink-primary)',
        paddingTop: '4.75rem',
      }}
    >
      <div className="container">
        {/* Balanced Editorial Opener */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EXPO_EASE }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid var(--border-strong)',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 5.4vw, 4.25rem)',
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: '-0.035em',
              color: 'var(--ink-primary)',
              margin: 0,
            }}
          >
            Let’s build something
            <br />
            <span style={{ color: 'var(--red-primary)' }}>remarkable.</span>
          </h2>

          <div style={{ textAlign: 'right' }}>
            <div
              className="font-mono"
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--red-primary)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.25rem',
              }}
            >
              Mumbai · {mumbaiTime} IST
            </div>
            <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
              Open for IT Internships
            </div>
          </div>
        </motion.div>

        {/* Balanced 2-Column Split */}
        <div className="contact-split" style={{ paddingTop: '2.75rem' }}>
          {/* Left: 2x2 Direct Channels Grid with Crisp Icons + Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.06, ease: EXPO_EASE }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div className="channels-grid">
              {/* Email */}
              <div style={channelCellStyle}>
                <div style={channelLabelRow}>
                  <Mail size={14} color="var(--red-primary)" />
                  <span>Email</span>
                </div>
                <div style={channelRowInner}>
                  <a href={`mailto:${PROFILE.email}`} style={channelValueStyle}>
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="icon-btn"
                    style={iconActionStyle}
                  >
                    {copiedField === 'email' ? (
                      <Check size={14} color="#16a34a" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div style={channelCellStyle}>
                <div style={channelLabelRow}>
                  <Phone size={14} color="var(--red-primary)" />
                  <span>Phone</span>
                </div>
                <div style={channelRowInner}>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="font-mono"
                    style={channelValueStyle}
                  >
                    {PROFILE.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="icon-btn"
                    style={iconActionStyle}
                  >
                    {copiedField === 'phone' ? (
                      <Check size={14} color="#16a34a" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>
              </div>

              {/* GitHub */}
              <div style={channelCellStyle}>
                <div style={channelLabelRow}>
                  <GithubIcon size={14} color="var(--red-primary)" />
                  <span>GitHub</span>
                </div>
                <div style={channelRowInner}>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={channelValueStyle}
                  >
                    github.com/tanishagre
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub"
                    className="icon-btn"
                    style={iconActionStyle}
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div style={channelCellStyle}>
                <div style={channelLabelRow}>
                  <LinkedinIcon size={14} color="var(--red-primary)" />
                  <span>LinkedIn</span>
                </div>
                <div style={channelRowInner}>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={channelValueStyle}
                  >
                    linkedin.com/in/tanishagre
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LinkedIn"
                    className="icon-btn"
                    style={iconActionStyle}
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.6rem',
                fontSize: '0.9rem',
                color: 'var(--ink-secondary)',
              }}
            >
              <MapPin
                size={16}
                color="var(--red-primary)"
                style={{ flexShrink: 0, marginTop: '3px' }}
              />
              <span>
                <strong style={{ color: 'var(--ink-primary)' }}>Location:</strong> {PROFILE.address}
              </span>
            </div>
          </motion.div>

          {/* Right: Underline Inquiry Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: EXPO_EASE }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.35rem',
            }}
          >
            <div className="form-row-2">
              <div>
                <label htmlFor="contact-name" style={formLabelStyle}>
                  01 / Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onFocus={() => setFocusedInput('name')}
                  onBlur={() => setFocusedInput(null)}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={{
                    ...underlineInputStyle,
                    borderBottomColor:
                      focusedInput === 'name' ? 'var(--red-primary)' : 'var(--border-strong)',
                  }}
                />
              </div>

              <div>
                <label htmlFor="contact-email" style={formLabelStyle}>
                  02 / Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onFocus={() => setFocusedInput('email')}
                  onBlur={() => setFocusedInput(null)}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={{
                    ...underlineInputStyle,
                    borderBottomColor:
                      focusedInput === 'email' ? 'var(--red-primary)' : 'var(--border-strong)',
                  }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" style={formLabelStyle}>
                03 / Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                placeholder="Tell me about the internship role or project..."
                value={form.message}
                onFocus={() => setFocusedInput('message')}
                onBlur={() => setFocusedInput(null)}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{
                  ...underlineInputStyle,
                  resize: 'vertical',
                  borderBottomColor:
                    focusedInput === 'message' ? 'var(--red-primary)' : 'var(--border-strong)',
                }}
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                padding: '0.92rem 1.75rem',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: 'var(--ink-primary)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.96rem',
                alignSelf: 'flex-start',
                transition: 'background-color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--red-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--ink-primary)')}
            >
              <Send size={16} />
              <span>{submitted ? 'Opening Mail Client...' : 'Send Inquiry'}</span>
            </motion.button>
          </motion.form>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          style={{
            marginTop: '3.25rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.88rem',
            color: 'var(--ink-secondary)',
          }}
        >
          <span>© {CURRENT_YEAR} Tanish Agre · Built in React</span>
          <a
            href="#top"
            className="icon-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.45rem 0.85rem',
              borderRadius: '8px',
              border: '1px solid var(--border-strong)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
              fontWeight: 700,
              fontSize: '0.84rem',
            }}
          >
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </div>

      <style>{`
        .contact-split {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: start;
        }
        .channels-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.15rem 1.75rem;
        }
        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }
        @media (min-width: 600px) {
          .channels-grid {
            grid-template-columns: 1fr 1fr;
          }
          .form-row-2 {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (min-width: 900px) {
          .contact-split {
            grid-template-columns: 1.08fr 1fr;
            gap: 4rem;
          }
        }
      `}</style>
    </RuixenGradientFooter>
  );
}

const channelCellStyle = {
  paddingBottom: '0.95rem',
  borderBottom: '1px solid var(--border-subtle)',
};

const channelLabelRow = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  fontSize: '0.76rem',
  fontWeight: 700,
  color: 'var(--ink-muted)',
  marginBottom: '0.3rem',
};

const channelRowInner = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.6rem',
};

const channelValueStyle = {
  fontWeight: 700,
  fontSize: '0.94rem',
  color: 'var(--ink-primary)',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
};

const actionPillSize = '2rem';
const iconActionStyle = {
  width: actionPillSize,
  height: actionPillSize,
  borderRadius: '8px',
  border: '1px solid var(--border-strong)',
  backgroundColor: 'var(--bg-surface)',
  color: 'var(--ink-primary)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
};

const formLabelStyle = {
  display: 'block',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.76rem',
  fontWeight: 700,
  color: 'var(--ink-secondary)',
  marginBottom: '0.35rem',
};

const underlineInputStyle = {
  width: '100%',
  padding: '0.6rem 0',
  border: 'none',
  borderBottom: '2px solid var(--border-strong)',
  backgroundColor: 'transparent',
  color: 'var(--ink-primary)',
  fontSize: '1rem',
  fontWeight: 500,
  fontFamily: 'inherit',
  outline: 'none',
  transition: 'border-color 0.25s ease',
};
