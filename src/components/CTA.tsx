'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: isMobile ? '100px 24px' : '160px 48px',
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: isMobile ? '400px' : '800px',
          height: isMobile ? '200px' : '400px',
          background: 'radial-gradient(ellipse, rgba(201,168,76,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: isMobile ? '32px' : '48px',
        }}
      >
        <div style={{ width: '32px', height: '1px', backgroundColor: 'var(--accent-gold)' }} />
        <span
          style={{
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--accent-gold)',
          }}
        >
          Start a Project
        </span>
        <div style={{ width: '32px', height: '1px', backgroundColor: 'var(--accent-gold)' }} />
      </motion.div>

      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: isMobile ? 'clamp(40px, 12vw, 64px)' : 'clamp(48px, 7vw, 100px)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          lineHeight: 1.0,
          color: 'var(--text-primary)',
          marginBottom: '24px',
        }}
      >
        Let's Create<br />
        <span style={{ color: 'var(--accent-gold)', fontStyle: 'italic' }}>Something</span>
        <br />
        Unforgettable.
      </motion.h2>

      {/* Subline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        style={{
          fontSize: isMobile ? '16px' : '18px',
          color: 'var(--text-secondary)',
          fontWeight: 300,
          maxWidth: '480px',
          margin: '0 auto',
          marginBottom: isMobile ? '48px' : '64px',
          lineHeight: 1.7,
        }}
      >
        Currently accepting select projects for Q2 2025.
        Limited availability — reach out early.
      </motion.p>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.45 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        <a
          href="mailto:hello@alexreeves.com"
          style={{
            display: 'inline-block',
            background: 'var(--accent-gold)',
            border: 'none',
            color: '#0A0A0A',
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            padding: isMobile ? '16px 40px' : '20px 56px',
            cursor: 'none',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
            width: isMobile ? '100%' : 'auto',
            maxWidth: isMobile ? '320px' : 'none',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = 'var(--accent-gold-light)'
            e.currentTarget.style.letterSpacing = '0.18em'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = 'var(--accent-gold)'
            e.currentTarget.style.letterSpacing = '0.12em'
          }}
        >
          Start a Project
        </a>

        <a
          href="mailto:hello@alexreeves.com"
          style={{
            fontSize: '14px',
            color: 'var(--text-muted)',
            textDecoration: 'none',
            letterSpacing: '0.02em',
            cursor: 'none',
            transition: 'color 0.3s ease',
            borderBottom: '1px solid transparent',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'var(--accent-gold)'
            e.currentTarget.style.borderBottomColor = 'var(--border-gold)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'var(--text-muted)'
            e.currentTarget.style.borderBottomColor = 'transparent'
          }}
        >
          hello@alexreeves.com
        </a>
      </motion.div>

      {/* Availability badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: isMobile ? '48px' : '64px',
          padding: '10px 20px',
          border: '1px solid rgba(74,222,128,0.2)',
          backgroundColor: 'rgba(74,222,128,0.04)',
        }}
      >
        <motion.div
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ width: '6px', height: '6px', backgroundColor: '#4ADE80', borderRadius: '50%' }}
        />
        <span style={{ fontSize: '12px', color: '#4ADE80', letterSpacing: '0.08em' }}>
          Available for new projects
        </span>
      </motion.div>
    </section>
  )
}
