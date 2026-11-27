import { motion } from 'framer-motion'

export default function TechStack({ technologies }) {
  return (
    <div style={{ marginBottom: '1.75rem' }}>
      <h4
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.85rem',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'var(--color-accent)',
          marginBottom: '0.85rem',
        }}
      >
        Technology Stack
      </h4>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        {technologies.map((tech) => (
          <motion.span
            key={tech}
            whileHover={{ y: -2, backgroundColor: 'rgba(145, 166, 143, 0.22)' }}
            transition={{ duration: 0.18 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              fontWeight: 500,
              color: 'var(--color-text)',
              background: 'rgba(145, 166, 143, 0.12)',
              padding: '6px 13px',
              borderRadius: '8px',
              border: '1px solid rgba(145, 166, 143, 0.28)',
              cursor: 'default',
            }}
          >
            {tech}
          </motion.span>
        ))}
      </div>
    </div>
  )
}
