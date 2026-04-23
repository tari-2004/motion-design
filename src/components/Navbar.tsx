'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    const element = document.getElementById(id.toLowerCase())
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-700 
        ${scrolled 
          ? 'h-16 bg-[var(--bg-primary)]/30 backdrop-blur-2xl border-b border-[var(--grid-line)]/10' 
          : 'h-24 bg-transparent'
        }
      `}
      style={{ 
        // Force Safari support for high-intensity blur
        WebkitBackdropFilter: scrolled ? 'blur(40px) saturate(150%)' : 'none' 
      }}
    >
      <div className="max-w-[1920px] mx-auto h-full flex items-center justify-between px-8 md:px-12">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-2xl font-black tracking-tighter uppercase cursor-pointer"
        >
          Motion<span className="text-[var(--accent)]">.</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {['Work', 'About', 'Services'].map((link) => (
            <button 
              key={link} 
              onClick={() => scrollTo(link)}
              className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60 hover:opacity-100 hover:text-[var(--accent)] transition-all"
            >
              {link}
            </button>
          ))}
          <button 
            onClick={() => scrollTo('footer')}
            className="px-6 py-2 border-2 border-[var(--text-primary)] text-[10px] font-black uppercase tracking-widest hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] transition-all"
          >
            Contact
          </button>
        </div>

        {/* Hamburger */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)} 
          className="md:hidden flex flex-col gap-1.5 z-[1001] relative p-2"
        >
          <motion.div 
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
            className="w-8 h-[2px] bg-[var(--text-primary)]" 
          />
          <motion.div 
            animate={{ opacity: menuOpen ? 0 : 1 }}
            className="w-8 h-[2px] bg-[var(--text-primary)]" 
          />
          <motion.div 
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
            className="w-8 h-[2px] bg-[var(--text-primary)]" 
          />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 bg-[var(--bg-primary)] z-[1000] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            <div className="absolute inset-0 opacity-10 blueprint-grid" />
            
            {['Work', 'About', 'Services', 'Contact'].map((link, i) => (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                key={link}
                onClick={() => scrollTo(link === 'Contact' ? 'footer' : link)}
                className="text-5xl font-black uppercase tracking-tighter hover:text-[var(--accent)] transition-colors"
              >
                {link}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}