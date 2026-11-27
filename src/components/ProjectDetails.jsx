export default function ProjectDetails({ problem, approach, features }) {
  return (
    <>
      {/* Problem & Approach */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
          marginBottom: '1.75rem',
        }}
      >
        <div
          style={{
            padding: '1.25rem',
            borderRadius: '14px',
            background: 'rgba(145, 166, 143, 0.06)',
            border: '1px solid rgba(25, 29, 26, 0.07)',
          }}
        >
          <h4
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              marginBottom: '0.5rem',
            }}
          >
            Problem
          </h4>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              lineHeight: 1.68,
              color: 'var(--color-text)',
              opacity: 0.85,
            }}
          >
            {problem}
          </p>
        </div>

        <div
          style={{
            padding: '1.25rem',
            borderRadius: '14px',
            background: 'rgba(145, 166, 143, 0.06)',
            border: '1px solid rgba(25, 29, 26, 0.07)',
          }}
        >
          <h4
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              marginBottom: '0.5rem',
            }}
          >
            Approach
          </h4>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              lineHeight: 1.68,
              color: 'var(--color-text)',
              opacity: 0.85,
            }}
          >
            {approach}
          </p>
        </div>
      </div>

      {/* Key Features */}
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
          Key Features
        </h4>
        <ul
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '0.6rem 1.25rem',
          }}
        >
          {features.map((feature) => (
            <li
              key={feature}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.92rem',
                color: 'var(--color-text)',
                opacity: 0.84,
                paddingLeft: '1.25rem',
                position: 'relative',
                lineHeight: 1.55,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 0,
                  top: '0.52em',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--color-accent)',
                }}
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
