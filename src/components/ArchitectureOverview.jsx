import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ArchitectureOverview({ architecture }) {
  const [selectedService, setSelectedService] = useState(null)

  if (!architecture?.services?.length) return null

  const diagramHeight = architecture.services.length > 5 ? 300 : 200

  const positions = architecture.services.map((_, index) => {
    const total = architecture.services.length
    const rows = total > 5 ? 2 : 1
    const itemsPerRow = Math.ceil(total / rows)
    const row = Math.floor(index / itemsPerRow)
    const col = index % itemsPerRow
    const rowItems = row === rows - 1 ? total - row * itemsPerRow : itemsPerRow
    const x = ((col + 0.5) / rowItems) * 100
    const y = rows === 1 ? 50 : row === 0 ? 28 : 72
    return { x, y }
  })

  const nameIndex = Object.fromEntries(architecture.services.map((s, i) => [s.name, i]))

  const connectedNames = selectedService
    ? new Set(
        architecture.connections
          .filter(([a, b]) => a === selectedService || b === selectedService)
          .flat()
      )
    : null

  return (
    <div
      style={{
        background: 'rgba(145, 166, 143, 0.05)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: 'clamp(1.25rem, 3vw, 2rem)',
        marginTop: '1.5rem',
      }}
    >
      <h4
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.85rem',
          fontWeight: 600,
          letterSpacing: '0.08em',
          color: 'var(--color-accent)',
          marginBottom: '1.25rem',
          textTransform: 'uppercase',
        }}
      >
        Architecture Overview
      </h4>

      <div style={{ position: 'relative', height: `${diagramHeight}px`, minWidth: 0 }}>
        {/* Connection lines */}
        <svg
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {architecture.connections.map(([from, to], i) => {
            const a = positions[nameIndex[from]]
            const b = positions[nameIndex[to]]
            if (!a || !b) return null
            const highlighted = !selectedService || from === selectedService || to === selectedService
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#91A68F"
                strokeWidth="0.45"
                strokeOpacity={highlighted ? 0.75 : 0.15}
                strokeDasharray="2 1.5"
                vectorEffect="non-scaling-stroke"
              />
            )
          })}
        </svg>

        {/* Service nodes */}
        {architecture.services.map((service, index) => {
          const pos = positions[index]
          const isSelected = selectedService === service.name
          const dimmed = selectedService && !isSelected && connectedNames && !connectedNames.has(service.name)

          return (
            <motion.button
              key={service.name}
              type="button"
              onClick={() => setSelectedService(isSelected ? null : service.name)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.98 }}
              aria-pressed={isSelected}
              style={{
                position: 'absolute',
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translate(-50%, -50%)',
                background: isSelected ? 'var(--color-accent)' : 'var(--color-glass-strong)',
                border: `1px solid ${isSelected ? 'var(--color-accent)' : 'var(--color-border)'}`,
                borderRadius: '10px',
                padding: 'clamp(6px, 1vw, 10px) clamp(8px, 1.4vw, 14px)',
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.68rem, 1.1vw, 0.8rem)',
                fontWeight: 500,
                color: isSelected ? 'var(--color-background)' : 'var(--color-text)',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                whiteSpace: 'nowrap',
                opacity: dimmed ? 0.35 : 1,
                transition: 'opacity 0.2s',
                zIndex: 1,
              }}
            >
              {service.name}
            </motion.button>
          )
        })}
      </div>

      {/* Selected service description */}
      <AnimatePresence mode="wait">
        {selectedService && (
          <motion.div
            key={selectedService}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              marginTop: '1.25rem',
              padding: '1rem 1.25rem',
              background: 'rgba(145, 166, 143, 0.1)',
              borderRadius: '10px',
              border: '1px solid rgba(145, 166, 143, 0.22)',
            }}
          >
            <strong style={{ fontFamily: 'var(--font-display)', color: 'var(--color-accent)' }}>
              {selectedService}:
            </strong>
            <span style={{ fontFamily: 'var(--font-body)', marginLeft: '0.5rem', color: 'var(--color-text)' }}>
              {architecture.services.find((s) => s.name === selectedService)?.description}
            </span>
            {connectedNames && (
              <div style={{ marginTop: '0.45rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--color-text)', opacity: 0.75 }}>
                Connects with:{' '}
                {[...connectedNames].filter((n) => n !== selectedService).join(', ') || 'none'}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.78rem',
          color: 'var(--color-text)',
          opacity: 0.6,
          marginTop: '1.25rem',
          textAlign: 'center',
        }}
      >
        Click a service to highlight its connections and responsibility
      </p>
    </div>
  )
}
