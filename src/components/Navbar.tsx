'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // 1. Better Scroll Handling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 2. Lock Body Scroll when Mobile Menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [menuOpen])

  const scrollTo = (id: string) => {
    const element = document.getElementById(id.toLowerCase())
    if (element) {
      const offset = 80 // Offset for fixed header
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
      setMenuOpen(false)
    }
  }

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ease-in-out
          ${scrolled 
            ? 'py-4 bg-[var(--bg-primary)]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl' 
            : 'py-8 bg-transparent'
          }
        `}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-12">
          
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xl font-black tracking-tighter uppercase cursor-pointer relative z-[1001]"
          >
            Motion<span className="text-[var(--accent)]">.</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {['Work', 'About', 'Services'].map((link) => (
              <button 
                key={link} 
                onClick={() => scrollTo(link)}
                className="group relative text-[10px] font-bold tracking-[0.3em] uppercase text-white/50 hover:text-white transition-colors"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--accent)] transition-all group-hover:w-full" />
              </button>
            ))}
            <button 
              onClick={() => scrollTo('footer')}
              className="px-8 py-3 rounded-full bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-[var(--accent)] hover:text-white transition-all duration-300"
            >
              Contact
            </button>
          </div>

          {/* Mobile Toggle Button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)} 
            className="md:hidden flex flex-col gap-1.5 z-[1001] relative w-8 h-8 items-end justify-center"
            aria-label="Toggle Menu"
          >
            <motion.div 
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 4 : 0, width: menuOpen ? "100%" : "100%" }}
              className="h-[2px] bg-white rounded-full" 
              style={{ width: '32px' }}
            />
            <motion.div 
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -4 : 0, width: menuOpen ? "100%" : "60%" }}
              className="h-[2px] bg-white rounded-full" 
              style={{ width: '20px' }}
            />
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-[998] md:hidden flex flex-col items-center justify-center"
          >
            {/* Background Accent Glow */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[var(--accent)] opacity-20 blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500 opacity-10 blur-[120px]" />
            
            <div className="flex flex-col items-center gap-6 relative z-10">
              {['Work', 'About', 'Services', 'Contact'].map((link, i) => (
                <motion.button
                  key={link}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, ease: "easeOut" }}
                  onClick={() => scrollTo(link === 'Contact' ? 'footer' : link)}
                  className="text-6xl font-black uppercase tracking-tighter hover:text-[var(--accent)] transition-colors active:scale-95"
                >
                  {link}<span className="text-[var(--accent)] opacity-0 hover:opacity-100">.</span>
                </motion.button>
              ))}
            </div>

            {/* Mobile Footer Info */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 text-center"
            >
              <p className="text-[10px] tracking-[0.5em] uppercase text-white/30 font-bold">
                Raleigh // Global
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}