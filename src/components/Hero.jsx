import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Atmospheric background canvas — anime-inspired scenery, low contrast, DPR-aware,
// pauses when offscreen and respects prefers-reduced-motion.
function AtmosphericBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let dpr = 1
    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let isVisible = true
    let raf = 0
    let t = 0

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
    }, { threshold: 0 })
    observer.observe(canvas)

    // Pre-computed cloud/particle layouts so the loop stays cheap
    const clouds = Array.from({ length: 5 }, (_, i) => ({
      x: 0.1 + i * 0.18,
      y: 0.12 + (i % 3) * 0.07,
      w: 140 + i * 45,
      h: 34 + i * 8,
      speed: 0.00004 + i * 0.000015,
    }))
    const particles = Array.from({ length: 12 }, (_, i) => ({
      x: Math.random(),
      y: 0.2 + Math.random() * 0.6,
      r: 1 + Math.random() * 1.4,
      speed: 0.00008 + Math.random() * 0.00008,
      phase: Math.random() * Math.PI * 2,
    }))

    const draw = () => {
      if (isVisible && !prefersReducedMotion) t += 1

      const w = canvas.width / dpr
      const h = canvas.height / dpr

      ctx.save()
      ctx.scale(dpr, dpr)

      // Porcelain sky
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.75)
      sky.addColorStop(0, '#F7F8F6')
      sky.addColorStop(0.5, '#F9FAF8')
      sky.addColorStop(1, '#F4F5F3')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, w, h)

      // Slowly drifting clouds (very low contrast)
      clouds.forEach((c, i) => {
        const cx = ((c.x + t * c.speed * 60) % 1.3 - 0.15) * w
        const cy = c.y * h
        ctx.fillStyle = 'rgba(145, 166, 143, 0.06)'
        ctx.beginPath()
        ctx.ellipse(cx, cy, c.w, c.h, 0, 0, Math.PI * 2)
        ctx.fill()
      })

      // Distant landscape silhouettes — two soft layers
      ctx.fillStyle = 'rgba(145, 166, 143, 0.10)'
      ctx.beginPath()
      ctx.moveTo(0, h * 0.78)
      for (let i = 0; i <= w; i += 48) {
        const mh = Math.sin(i * 0.0035 + 1.2) * 34 + Math.sin(i * 0.009) * 18 + 48
        ctx.lineTo(i, h * 0.78 - mh)
      }
      ctx.lineTo(w, h)
      ctx.lineTo(0, h)
      ctx.closePath()
      ctx.fill()

      ctx.fillStyle = 'rgba(145, 166, 143, 0.06)'
      ctx.beginPath()
      ctx.moveTo(0, h * 0.84)
      for (let i = 0; i <= w; i += 40) {
        const mh = Math.sin(i * 0.005 + 3) * 24 + Math.cos(i * 0.012) * 12 + 34
        ctx.lineTo(i, h * 0.84 - mh)
      }
      ctx.lineTo(w, h)
      ctx.lineTo(0, h)
      ctx.closePath()
      ctx.fill()

      // Subtle floating dust particles
      particles.forEach((p) => {
        const px = ((p.x + t * p.speed * 60) % 1) * w
        const py = p.y * h + Math.sin(t * 0.001 + p.phase) * 14
        ctx.fillStyle = 'rgba(145, 166, 143, 0.14)'
        ctx.beginPath()
        ctx.arc(px, py, p.r, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.restore()

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  )
}

// Sage-green geometric composition behind the portrait
function GeometricBackdrop() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: '-40px',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Large soft sage circle */}
      <div
        style={{
          position: 'absolute',
          width: '115%',
          aspectRatio: '1',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(145,166,143,0.28) 0%, rgba(145,166,143,0.08) 55%, rgba(145,166,143,0) 75%)',
          top: '-8%',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      />
      {/* Offset outlined square, rotated */}
      <div
        style={{
          position: 'absolute',
          width: '78%',
          aspectRatio: '1',
          border: '1.5px solid rgba(145,166,143,0.45)',
          borderRadius: '24px',
          top: '9%',
          left: '4%',
          transform: 'rotate(-6deg)',
        }}
      />
      {/* Small charcoal ring */}
      <div
        style={{
          position: 'absolute',
          width: '18%',
          aspectRatio: '1',
          borderRadius: '50%',
          border: '1.5px solid rgba(25,29,26,0.18)',
          bottom: '8%',
          right: '12%',
        }}
      />
      {/* Dot grid */}
      <div
        style={{
          position: 'absolute',
          top: '4%',
          right: '2%',
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '10px',
        }}
      >
        {Array.from({ length: 25 }).map((_, i) => (
          <span
            key={i}
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              background: i % 6 === 0 ? 'rgba(145,166,143,0.65)' : 'rgba(25,29,26,0.12)',
            }}
          />
        ))}
      </div>
      {/* Thin vertical accent line */}
      <div
        style={{
          position: 'absolute',
          left: '0%',
          bottom: '0%',
          width: '1.5px',
          height: '34%',
          background: 'linear-gradient(to top, rgba(145,166,143,0.6), transparent)',
        }}
      />
    </div>
  )
}

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false)
  const [isTouch, setIsTouch] = useState(false)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const heroRef = useRef(null)

  const { scrollY } = useScroll()
  const contentOpacity = useTransform(scrollY, [0, 420], [1, 0])

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 860)
    onResize()
    window.addEventListener('resize', onResize)
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Gentle pointer-responsive movement (desktop, non-touch only)
  const handlePointerMove = (e) => {
    if (isTouch) return
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setPointer({ x, y })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.25 },
    },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
  }

  const pillBase = {
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    fontWeight: 600,
    letterSpacing: '0.02em',
    padding: '14px 32px',
    borderRadius: '100px',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    border: '2px solid var(--color-text)',
  }

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handlePointerMove}
      style={{
        position: 'relative',
        minHeight: 'calc(100dvh - var(--nav-height))',
        marginTop: 'var(--nav-height)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <AtmosphericBackground />

      {/* Faint radial light for cinematic depth */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 70% 55% at 68% 38%, rgba(247,248,246,0.9) 0%, rgba(247,248,246,0) 60%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      <motion.div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '1240px',
          margin: '0 auto',
          padding: 'clamp(40px, 7vh, 80px) var(--page-gutter)',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.05fr 0.95fr',
          gap: isMobile ? '3rem' : 'clamp(3rem, 6vw, 6rem)',
          alignItems: 'center',
        }}
      >
        {/* Left: introduction */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
        >
          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
          >
            <span style={{ width: '36px', height: '2px', background: 'var(--color-accent)' }} />
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                color: 'var(--color-accent)',
                textTransform: 'uppercase',
              }}
            >
              Hello, I&apos;m
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.75rem, 6.5vw, 4.5rem)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: 'var(--color-text)',
            }}
          >
            Ambarapu Vinod
          </motion.h1>

          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1rem, 2.4vw, 1.35rem)',
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: 'var(--color-text)',
              textTransform: 'uppercase',
            }}
          >
            Full Stack Developer
          </motion.p>

          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.95rem, 1.6vw, 1.05rem)',
              lineHeight: 1.7,
              color: 'var(--color-text)',
              opacity: 0.72,
              maxWidth: '46ch',
            }}
          >
            I build modern, scalable, and meaningful digital experiences by combining
            clean code with creative thinking.
          </motion.p>

          <motion.div
            variants={itemVariants}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.75rem' }}
          >
            <a
              href="#projects"
              style={{ ...pillBase, background: 'var(--color-text)', color: 'var(--color-background)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-accent)'
                e.currentTarget.style.borderColor = 'var(--color-accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--color-text)'
                e.currentTarget.style.borderColor = 'var(--color-text)'
              }}
            >
              Explore My Work
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z" />
              </svg>
            </a>
            <a
              href="#contact"
              style={{ ...pillBase, background: 'transparent', color: 'var(--color-text)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-text)'
                e.currentTarget.style.color = 'var(--color-background)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'var(--color-text)'
              }}
            >
              Let&apos;s Connect
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              marginTop: '0.5rem',
              alignSelf: 'flex-start',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '9px',
                height: '9px',
                borderRadius: '50%',
                background: 'var(--color-accent)',
                boxShadow: '0 0 0 4px rgba(145,166,143,0.2)',
                animation: 'pulseDot 2.4s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--color-text)',
                opacity: 0.75,
              }}
            >
              Available for Opportunities
            </span>
          </motion.div>
        </motion.div>

        {/* Right: portrait */}
        <motion.div
          variants={itemVariants}
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: isMobile ? 'center' : 'flex-end',
            transform: isTouch ? undefined : `translate(${pointer.x * 8}px, ${pointer.y * 8}px)`,
            transition: 'transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)',
            willChange: 'transform',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 'min(520px, 88vw)',
            }}
          >
            <GeometricBackdrop />

            {/* Anime-inspired portrait — original aspect ratio preserved */}
            <motion.img
              src="/images/profile/anime-portrait.jpg"
              alt="Ambarapu Vinod — Professional Portrait"
              style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: '28px',
                border: '1px solid rgba(25,29,26,0.10)',
                boxShadow: '0 32px 80px rgba(25,29,26,0.14)',
              }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          opacity: contentOpacity,
        }}
      >
        <motion.div
          animate={isTouch ? { y: [0, 8, 0] } : { y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '24px',
            height: '40px',
            border: '2px solid rgba(145,166,143,0.8)',
            borderRadius: '12px',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '6px',
          }}
        >
          <div style={{ width: '3px', height: '8px', borderRadius: '2px', background: 'var(--color-accent)' }} />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes pulseDot {
          0%, 100% { box-shadow: 0 0 0 4px rgba(145,166,143,0.2); }
          50% { box-shadow: 0 0 0 9px rgba(145,166,143,0.05); }
        }
      `}</style>
    </section>
  )
}


