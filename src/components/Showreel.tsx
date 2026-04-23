'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Showreel() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const togglePlay = () => setIsPlaying(!isPlaying)
  const toggleMute = () => setIsMuted(!isMuted)

  // YouTube Embed URL Construction
  // autoplay=1 (if playing), mute=1 (if muted), controls=0 (hide UI)
  const videoId = "Q_ROGVLc4TA"
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=${isPlaying ? 1 : 0}&mute=${isMuted ? 1 : 0}&controls=0&rel=0&modestbranding=1&iv_load_policy=3&enablejsapi=1`

  return (
    <section
      id="showreel"
      ref={ref}
      style={{
        position: 'relative',
        padding: isMobile ? '80px 24px' : '120px 48px',
        overflow: 'hidden',
        backgroundColor: 'var(--bg-obsidian)'
      }}
    >
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: isMobile ? '32px' : '64px' }}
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
          2024 Showreel
        </span>
      </motion.div>

      {/* Video container */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ 
          position: 'relative', 
          width: '100%', 
          aspectRatio: '16/9',
          overflow: 'hidden',
          backgroundColor: '#000'
        }}
        data-cursor="true"
      >
        {/* YouTube Iframe replaces <video> */}
        <iframe
          src={embedUrl}
          style={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%', 
            height: '100%', 
            border: 'none',
            pointerEvents: isPlaying ? 'auto' : 'none' // Allow interaction only when playing
          }}
          allow="autoplay; encrypted-media"
          title="Motion Graphics Showreel"
        />

        {/* The "Play" Overlay - Only visible when not playing */}
        {!isPlaying && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              zIndex: 10,
              cursor: 'pointer'
            }}
            onClick={togglePlay}
          >
            <motion.h2
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: isMobile ? '32px' : '64px',
                color: '#fff',
                textAlign: 'center',
                marginBottom: '24px'
              }}
            >
              See the Work<br />
              <span style={{ color: 'var(--accent-gold)', fontStyle: 'italic' }}>in Motion</span>
            </motion.h2>

            <div
              style={{
                width: isMobile ? '60px' : '80px',
                height: isMobile ? '60px' : '80px',
                border: '1px solid var(--accent-gold)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-gold)',
                fontSize: '24px'
              }}
            >
              ▶
            </div>
          </motion.div>
        )}

        {/* Custom Controls Bar - Shown when playing */}
        {isPlaying && (
          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              right: '20px',
              display: 'flex',
              gap: '10px',
              zIndex: 20
            }}
          >
            <button
              onClick={togglePlay}
              style={{
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                padding: '8px 16px',
                fontSize: '10px',
                letterSpacing: '1px',
                cursor: 'pointer'
              }}
            >
              PAUSE
            </button>
            <button
              onClick={toggleMute}
              style={{
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '8px',
                cursor: 'pointer'
              }}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
          </div>
        )}

        {/* Gold corner accents */}
        {['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map((corner) => (
          <div
            key={corner}
            style={{
              position: 'absolute',
              width: isMobile ? '12px' : '20px',
              height: isMobile ? '12px' : '20px',
              zIndex: 15,
              ...(corner.includes('top') ? { top: '16px' } : { bottom: '16px' }),
              ...(corner.includes('Left') ? { left: '16px' } : { right: '16px' }),
              borderTop: corner.includes('top') ? '1px solid var(--accent-gold)' : 'none',
              borderBottom: corner.includes('bottom') ? '1px solid var(--accent-gold)' : 'none',
              borderLeft: corner.includes('Left') ? '1px solid var(--accent-gold)' : 'none',
              borderRight: corner.includes('Right') ? '1px solid var(--accent-gold)' : 'none',
              pointerEvents: 'none'
            }}
          />
        ))}
      </motion.div>
    </section>
  )
}