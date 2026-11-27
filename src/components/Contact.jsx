import { useState } from 'react'
import { motion } from 'framer-motion'

const contactInfo = {
  name: 'Ambarapu Vinod',
  location: 'Bengaluru, India',
  email: 'ambarapuvinod@gmail.com',
  phone: '+91 9573508320',
  linkedin: 'https://linkedin.com/in/vinod-amarapuv',
  github: 'https://github.com/Vinodambarapu267',
}

const ContactCard = ({ title, children }) => (
  <motion.div
    whileHover={{ y: -5 }}
    style={{
      background: 'var(--color-glass)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-card)',
      padding: 'var(--card-padding)',
      backdropFilter: 'blur(12px)',
    }}
  >
    <h4
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.85rem',
        fontWeight: 600,
        letterSpacing: '0.02em',
        color: 'var(--color-text)',
        marginBottom: '1rem',
        opacity: 0.7,
        textTransform: 'uppercase',
      }}
    >
      {title}
    </h4>
    {children}
  </motion.div>
)

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" style={{ background: "var(--color-background)" }}><div className="section-inner">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            marginBottom: '3rem',
            color: 'var(--color-text)',
            textAlign: 'center',
          }}
        >
          Contact
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem',
          }}
        >
          {/* Basic Info */}
          <ContactCard title="Personal">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-accent)">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)' }}>
                  {contactInfo.name}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-accent)">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)' }}>
                  {contactInfo.location}
                </span>
              </div>
            </div>
          </ContactCard>

          {/* Email */}
          <ContactCard title="Email">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-accent)">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)' }}>
                  {contactInfo.email}
                </span>
              </div>
              <button
                onClick={() => copyToClipboard(contactInfo.email)}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: copied ? 'var(--color-accent)' : 'var(--color-text)',
                  background: 'rgba(145, 166, 143, 0.12)',
                  border: '1px solid rgba(145, 166, 143, 0.25)',
                  borderRadius: '6px',
                  padding: '5px 10px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </ContactCard>

          {/* Phone */}
          <ContactCard title="Phone">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-accent)">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)' }}>
                {contactInfo.phone}
              </span>
            </div>
          </ContactCard>

          {/* LinkedIn */}
          <ContactCard title="LinkedIn">
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                textDecoration: 'none',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-accent)">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)', textDecoration: 'underline' }}>
                linkedin.com/in/vinod-amarapuv
              </span>
            </a>
          </ContactCard>

          {/* GitHub */}
          <ContactCard title="GitHub">
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                textDecoration: 'none',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-accent)">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)', textDecoration: 'underline' }}>
                github.com/Vinodambarapu267
              </span>
            </a>
          </ContactCard>

          {/* Resume Download */}
          <ContactCard title="Resume">
            <a
              href="/Ambarapu_Vinod_Resume.pdf"
              download
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                textDecoration: 'none',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-accent)">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
              </svg>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)' }}>
                Download Resume (PDF)
              </span>
            </a>
          </ContactCard>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.1rem',
              lineHeight: 1.7,
              color: 'var(--color-text)',
              opacity: 0.8,
              maxWidth: '600px',
              margin: '0 auto 2rem',
            }}
          >
            Open to backend engineering roles, internships, and collaborative projects. Feel free to reach out for opportunities, technical discussions, or open-source contributions.
          </p>
          <a
            href={`mailto:${contactInfo.email}`}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              fontWeight: 600,
              letterSpacing: '0.03em',
              padding: '14px 36px',
              borderRadius: '100px',
              background: 'var(--color-text)',
              color: 'var(--color-background)',
              border: '2px solid var(--color-text)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.target.style.background = 'var(--color-accent)'
              e.target.style.borderColor = 'var(--color-accent)'
            }}
            onMouseLeave={e => {
              e.target.style.background = 'var(--color-text)'
              e.target.style.borderColor = 'var(--color-text)'
            }}
          >
            Send Email
          </a>
        </motion.div>
      </motion.div>
    </div></section>
  )
}

