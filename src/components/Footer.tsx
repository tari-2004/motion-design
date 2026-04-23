'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Instagram, Linkedin, Monitor, Mail, Globe } from 'lucide-react'

export default function Footer() {
  const [time, setTime] = useState('')
  const [mounted, setMounted] = useState(false)

  // 1. Fix Hydration: Only render time once client-side is ready
  useEffect(() => {
    setMounted(true)
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('en-US', { 
        hour12: false, hour: '2-digit', minute: '2-digit', timeZone: 'America/New_York' 
      }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  }

  return (
    <footer className="bg-[#050505] pt-32 pb-10 px-6 md:px-16 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none grid grid-cols-6 h-full w-full">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="border-r border-white h-full" />
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* UPPER SECTION: The Hook */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-32 gap-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span className="text-[var(--accent)] font-bold text-[10px] tracking-[0.5em] uppercase">
                Available for Partnerships
              </span>
            </motion.div>
            <h2 className="text-[12vw] md:text-[8vw] font-black uppercase leading-[0.8] tracking-tighter">
              Let's <span className="italic font-light text-white/40">Scale</span>.
            </h2>
          </div>

          {/* Magnetic CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center gap-4 bg-white text-black px-10 py-6 rounded-full overflow-hidden transition-all duration-500 hover:bg-[var(--accent)] hover:text-white"
          >
            <span className="relative z-10 text-[10px] font-black uppercase tracking-[0.2em]">Start a Project</span>
            <div className="relative z-10 w-8 h-8 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <ArrowUpRight size={18} />
            </div>
            {/* Hover Slide Effect */}
            <div className="absolute inset-0 bg-[var(--accent)] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
          </motion.button>
        </div>

        {/* MIDDLE SECTION: Navigation Links */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-12 pb-24 border-b border-white/5"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-white/30">
              <Globe size={12} /> Presence
            </span>
            <p className="text-sm font-medium text-white/60 leading-relaxed">
              Based in Raleigh, NC.<br />
              Developing at the intersection of <br />
              design and code, globally.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-white/30">
              <Monitor size={12} /> Socials
            </span>
            <div className="flex flex-col gap-4">
              {[
                { name: 'Instagram', icon: <Instagram size={14} /> },
                { name: 'LinkedIn', icon: <Linkedin size={14} /> }
              ].map(social => (
                <a key={social.name} href="#" className="flex items-center gap-2 text-[10px] font-bold uppercase hover:text-[var(--accent)] transition-all group">
                  <span className="opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-transform">{social.icon}</span>
                  {social.name}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-white/30">
              <Mail size={12} /> Reach Out
            </span>
            <a href="mailto:hello@studio.co" className="text-sm font-medium hover:text-[var(--accent)] transition-colors block border-b border-white/10 pb-1 w-fit">
              hello@studio.co
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col justify-end items-end text-right">
            {mounted && (
              <div className="hidden md:block">
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30 block mb-2">Local Time</span>
                <p className="text-3xl font-light tracking-tighter text-white/90 tabular-nums">
                  {time} <span className="text-[10px] font-black opacity-30 ml-2 tracking-widest uppercase">EST</span>
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* BOTTOM BAR */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/20">
            © 2026 Developed by Your Studio
          </p>
          <div className="flex gap-12">
            <a href="#" className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/10 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/10 hover:text-white transition-colors">Legal Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}