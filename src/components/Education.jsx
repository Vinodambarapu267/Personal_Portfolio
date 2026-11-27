import { motion } from 'framer-motion'

const education = {
  degree: 'Bachelor of Technology – Electronics & Communication Engineering',
  institution: 'Annamacharya Institute of Technology and Sciences, Kadapa',
  period: 'December 2021 – April 2025',
  cgpa: '7.7 / 10',
  leadership: {
    role: 'Student Coordinator – ECE Club',
    period: 'January 2021 – April 2025',
    achievements: [
      'Organised 10+ technical events and workshops on emerging topics',
      'Coordinated events with 200+ attendees per event',
      'Mentored a five-member team in event planning and execution',
      'Managed event budgets and resource allocation',
    ],
  },
}

export default function Education() {
  return (
    <section id="education" style={{ background: 'var(--color-background)' }}><div className="section-inner"><motion.div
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
            marginBottom: '2.5rem',
            color: 'var(--color-text)',
          }}
        >
          Education & Leadership
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            style={{
              background: 'rgba(247, 248, 246, 0.6)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--card-padding)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1rem',
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    color: 'var(--color-text)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {education.degree}
                </h3>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    fontWeight: 500,
                    color: 'var(--color-accent)',
                    letterSpacing: '0.02em',
                  }}
                >
                  {education.institution}
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: 'var(--color-text)',
                    opacity: 0.7,
                    background: 'rgba(145, 166, 143, 0.1)',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: '1px solid rgba(145, 166, 143, 0.2)',
                  }}
                >
                  {education.period}
                </span>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    marginTop: '0.5rem',
                  }}
                >
                  CGPA: {education.cgpa}
                </div>
              </div>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.95rem',
                lineHeight: 1.7,
                color: 'var(--color-text)',
                opacity: 0.8,
                marginTop: '1rem',
              }}
            >
              Four-year engineering program with coursework in digital systems, communication networks, embedded systems, and software engineering fundamentals that provided the analytical foundation for transitioning into full‑stack software development.
            </p>
          </motion.div>

          {/* Leadership */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              background: 'rgba(247, 248, 246, 0.6)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--card-padding)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1rem',
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    color: 'var(--color-text)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {education.leadership.role}
                </h3>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    fontWeight: 500,
                    color: 'var(--color-accent)',
                    letterSpacing: '0.02em',
                  }}
                >
                  ECE Department
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: 'var(--color-text)',
                  opacity: 0.7,
                  background: 'rgba(145, 166, 143, 0.1)',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(145, 166, 143, 0.2)',
                }}
              >
                {education.leadership.period}
              </span>
            </div>

            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.85rem',
                fontWeight: 600,
                letterSpacing: '0.02em',
                color: 'var(--color-text)',
                marginBottom: '1rem',
                opacity: 0.9,
              }}
            >
              Contributions
            </h4>
            <ul
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              {education.leadership.achievements.map((achievement, idx) => (
                <li
                  key={idx}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    color: 'var(--color-text)',
                    opacity: 0.85,
                    paddingLeft: '1.25rem',
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '0.5em',
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'var(--color-accent)',
                    }}
                  />
                  {achievement}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </div></section>
  )
}

