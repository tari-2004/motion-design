'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const clients = [
  'Nike', 'Apple', 'Netflix', 'Spotify', 'Google',
  'Adidas', 'Amazon', 'Mercedes', 'Sony', 'Airbnb',
  'Nike', 'Apple', 'Netflix', 'Spotify', 'Google',
  'Adidas', 'Amazon', 'Mercedes', 'Sony', 'Airbnb',
]

export default function Clients() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <section
      ref={ref}
      style={{
        padding: isMobile ? '60px 0' : '80px 0',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        overflow: 'hidden',
      }}
    >
      {/* Label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: isMobile ? '32px' : '48px' }}
      >
        <span
          style={{
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          Trusted by world-class brands
        </span>
      </motion.div>

      {/* Marquee */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Left fade */}
        <div
          style={{
            position: 'absolute',
            left: 0, top: 0, bottom: 0,
            width: isMobile ? '60px' : '200px',
            background: 'linear-gradient(to right, var(--bg-primary), transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
        {/* Right fade */}
        <div
          style={{
            position: 'absolute',
            right: 0, top: 0, bottom: 0,
            width: isMobile ? '60px' : '200px',
            background: 'linear-gradient(to left, var(--bg-primary), transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: isMobile ? 18 : 25, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: '0px', whiteSpace: 'nowrap' }}
        >
          {clients.map((client, i) => (
            <div
              key={`${client}-${i}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: isMobile ? '0 32px' : '0 56px',
                borderRight: '1px solid var(--border-subtle)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: isMobile ? '16px' : '20px',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.12)',
                  letterSpacing: '-0.02em',
                  transition: 'color 0.3s ease',
                  userSelect: 'none',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(201,168,76,0.5)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.12)')}
              >
                {client}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
