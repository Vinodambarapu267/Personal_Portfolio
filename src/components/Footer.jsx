import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--color-background)',
        borderTop: '1px solid var(--color-border)',
        padding: '3rem var(--page-gutter) 2rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: 'var(--content-width)',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.5rem',
            letterSpacing: '-0.02em',
            color: 'var(--color-text)',
            marginBottom: '1.5rem',
            display: 'inline-block',
            textDecoration: 'none',
          }}
        >
          AV<span style={{ color: 'var(--color-accent)' }}>.</span>
        </a>

        {/* Description */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.95rem',
            lineHeight: 1.7,
            color: 'var(--color-text)',
            opacity: 0.6,
            maxWidth: '400px',
            margin: '0 auto 2rem',
          }}
        >
          Java Full Stack Developer focused on backend engineering, microservices, and database-driven applications.
        </p>

        {/* Social Links */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem',
            marginBottom: '2rem',
          }}
        >
          <a
            href="https://github.com/Vinodambarapu267"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(145, 166, 143, 0.1)',
              border: '1px solid rgba(145, 166, 143, 0.2)',
              color: 'var(--color-text)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.target.style.background = 'var(--color-accent)'
              e.target.style.color = 'var(--color-background)'
              e.target.style.borderColor = 'var(--color-accent)'
            }}
            onMouseLeave={e => {
              e.target.style.background = 'rgba(145, 166, 143, 0.1)'
              e.target.style.color = 'var(--color-text)'
              e.target.style.borderColor = 'rgba(145, 166, 143, 0.2)'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>

          <a
            href="https://linkedin.com/in/vinod-amarapuv"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(145, 166, 143, 0.1)',
              border: '1px solid rgba(145, 166, 143, 0.2)',
              color: 'var(--color-text)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.target.style.background = 'var(--color-accent)'
              e.target.style.color = 'var(--color-background)'
              e.target.style.borderColor = 'var(--color-accent)'
            }}
            onMouseLeave={e => {
              e.target.style.background = 'rgba(145, 166, 143, 0.1)'
              e.target.style.color = 'var(--color-text)'
              e.target.style.borderColor = 'rgba(145, 166, 143, 0.2)'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>

          <a
            href="mailto:ambarapuvinod@gmail.com"
            aria-label="Email"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(145, 166, 143, 0.1)',
              border: '1px solid rgba(145, 166, 143, 0.2)',
              color: 'var(--color-text)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.target.style.background = 'var(--color-accent)'
              e.target.style.color = 'var(--color-background)'
              e.target.style.borderColor = 'var(--color-accent)'
            }}
            onMouseLeave={e => {
              e.target.style.background = 'rgba(145, 166, 143, 0.1)'
              e.target.style.color = 'var(--color-text)'
              e.target.style.borderColor = 'rgba(145, 166, 143, 0.2)'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            color: 'var(--color-text)',
            opacity: 0.5,
            letterSpacing: '0.02em',
          }}
        >
          © 2026 Ambarapu Vinod. Portfolio designed according to White Cinematic specification.
        </p>

        {/* Credits */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            color: 'var(--color-text)',
            opacity: 0.4,
            marginTop: '0.5rem',
            letterSpacing: '0.02em',
          }}
        >
          Typography: Space Grotesk + Inter. Colour palette: Porcelain, Charcoal, Sage.
        </p>

        {/* Back to top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'var(--color-glass-strong)',
            border: '1px solid var(--color-border)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 8px 32px var(--color-shadow)',
            color: 'var(--color-text)',
            fontSize: '1.2rem',
            cursor: 'pointer',
            zIndex: 90,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => {
            e.target.style.background = 'var(--color-accent)'
            e.target.style.color = 'var(--color-background)'
          }}
          onMouseLeave={e => {
            e.target.style.background = 'var(--color-glass-strong)'
            e.target.style.color = 'var(--color-text)'
          }}
        >
          ↑
        </motion.button>
      </motion.div>
    </footer>
  )
}

