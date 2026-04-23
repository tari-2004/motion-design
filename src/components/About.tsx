'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640)
      setIsTablet(window.innerWidth >= 640 && window.innerWidth < 1024)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isSmall = isMobile || isTablet

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: isMobile ? '80px 24px' : isTablet ? '100px 32px' : '120px 48px',
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isSmall ? '1fr' : '1fr 1fr',
          gap: isSmall ? '64px' : '120px',
          alignItems: 'center',
        }}
      >
        {/* Left — Image placeholder */}
        <motion.div
          initial={{ opacity: 0, x: isSmall ? 0 : -40, y: isSmall ? 20 : 0 }}
          animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative', maxWidth: isSmall ? '360px' : 'none', margin: isSmall ? '0 auto' : '0', width: '100%' }}
        >
          {/* Image frame */}
          <div
            style={{
              aspectRatio: isSmall ? '4/3' : '3/4',
              background: 'linear-gradient(160deg, #1a1a1a 0%, #111 100%)',
              border: '1px solid var(--border-subtle)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  border: '1px solid var(--border-gold)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  color: 'var(--accent-gold)',
                }}
              >
                AR
              </div>
              <span
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                Your photo here
              </span>
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: 0, left: 0, right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, var(--accent-gold), transparent)',
              }}
            />
          </div>

          {/* Floating award badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{
              position: 'absolute',
              bottom: isMobile ? '-16px' : '-24px',
              right: isMobile ? '-8px' : '-24px',
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-gold)',
              padding: isMobile ? '14px 18px' : '20px 24px',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: isMobile ? '22px' : '28px',
                fontWeight: 700,
                color: 'var(--accent-gold)',
                lineHeight: 1,
              }}
            >
              12
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.05em', marginTop: '4px' }}>
              Awards Won
            </div>
          </motion.div>
        </motion.div>

        {/* Right — Bio + philosophy */}
        <motion.div
          initial={{ opacity: 0, x: isSmall ? 0 : 40, y: isSmall ? 20 : 0 }}
          animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginTop: isSmall ? '24px' : '0' }}
        >
          {/* Eyebrow */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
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
              About
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? 'clamp(28px, 8vw, 44px)' : 'clamp(32px, 3.5vw, 52px)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              lineHeight: 1.1,
              marginBottom: '24px',
            }}
          >
            Motion is my<br />
            <span style={{ color: 'var(--accent-gold)', fontStyle: 'italic' }}>language.</span>
          </h2>

          <p
            style={{
              fontSize: isMobile ? '15px' : '16px',
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              marginBottom: '20px',
              fontWeight: 300,
            }}
          >
            I'm Alex Reeves — a motion designer and director with 8+ years of experience
            creating work that makes people stop, feel, and remember. I've worked with some
            of the world's most recognized brands, from their biggest launches to their most
            intimate campaigns.
          </p>

          <p
            style={{
              fontSize: isMobile ? '15px' : '16px',
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              marginBottom: '40px',
              fontWeight: 300,
            }}
          >
            My obsession is simple: great motion design doesn't just look good — it works.
            Every frame has a job. Every transition earns its place. I don't make things
            pretty. I make things{' '}
            <span style={{ color: 'var(--text-primary)', fontStyle: 'italic' }}>unforgettable.</span>
          </p>

          {/* Philosophy pillars */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { number: '01', title: 'Craft First', text: 'Every project obsessed over to the last frame.' },
              { number: '02', title: 'Strategy Driven', text: 'Design decisions rooted in brand objectives.' },
              { number: '03', title: 'Client Partnership', text: 'Your vision, elevated by my expertise.' },
            ].map((item, i) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                style={{
                  display: 'flex',
                  gap: '20px',
                  padding: '16px 0',
                  borderBottom: '1px solid var(--border-subtle)',
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    color: 'var(--accent-gold)',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    minWidth: '24px',
                    paddingTop: '2px',
                  }}
                >
                  {item.number}
                </span>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{item.text}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
