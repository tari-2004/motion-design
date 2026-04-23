'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark')

  // Sync state with the DOM and LocalStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
  }

  return (
    <button 
      onClick={toggleTheme}
      className="fixed bottom-8 right-8 z-[2000] flex items-center gap-4 px-4 py-2 border border-[var(--grid-line)] bg-[var(--bg-primary)] hover:border-[var(--accent)] transition-colors group"
      style={{ cursor: 'none' }}
    >
      <span className="text-[10px] font-black uppercase tracking-widest opacity-50 group-hover:opacity-100">
        Theme: {theme}
      </span>
      <div className="relative w-4 h-4 border border-[var(--text-primary)] rounded-full overflow-hidden">
        <motion.div 
          animate={{ y: theme === 'dark' ? '0%' : '100%' }}
          className="absolute inset-0 bg-[var(--text-primary)]"
        />
      </div>
    </button>
  )
}