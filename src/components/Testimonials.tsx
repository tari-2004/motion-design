'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    id: '01',
    name: 'Sarah Chen',
    role: 'Head of Brand, Nexus Digital',
    content: "The motion systems they built for our rebrand didn't just look good—they actually improved our user engagement by 40%. Their sense of timing is world-class.",
    size: 'large' // Spans 2 columns
  },
  {
    id: '02',
    name: 'Marcus Thorne',
    role: 'Creative Director, Slate & Co',
    content: "Fast, precise, and incredibly intuitive. They understand the 'why' behind the motion.",
    size: 'small'
  },
  {
    id: '03',
    name: 'Elena Rossi',
    role: 'Founder, Aura Events',
    content: "The screen content for our global summit was breathtaking. It turned a corporate keynote into an immersive experience that people are still talking about.",
    size: 'medium'
  },
  {
    id: '04',
    name: 'David Okafor',
    role: 'Product Lead, Nike Global',
    content: "High-fidelity execution that actually holds up. The attention to detail in their 3D pipelines is something you rarely see in small teams.",
    size: 'medium'
  }
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[var(--bg-primary)] py-32 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        <header className="mb-20 text-center">
          <span className="text-[var(--accent)] font-black text-xs tracking-[.4em] uppercase mb-4 block">
            Impact // 04
          </span>
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">
            Client <span className="text-[var(--accent)]">Voices.</span>
          </h2>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, borderColor: 'rgba(var(--accent-rgb), 0.3)' }}
              transition={{ duration: 0.2 }}
              className={`relative p-8 md:p-12 rounded-[30px] border border-white/5 bg-[#0a0a0a] flex flex-col justify-between overflow-hidden group 
                ${t.size === 'large' ? 'md:col-span-2' : ''}
              `}
            >
              {/* Quotation Mark Backdrop */}
              <span className="absolute -top-4 -right-2 text-[120px] font-black text-white/5 leading-none pointer-events-none group-hover:text-[var(--accent)]/10 transition-colors">
                ”
              </span>

              <div className="relative z-10">
                <p className="text-xl md:text-2xl font-medium leading-relaxed text-white/80 mb-12 italic">
                  "{t.content}"
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--accent)] to-blue-500 opacity-80" />
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest text-white">{t.name}</h4>
                  <p className="text-[10px] uppercase tracking-wider text-white/40">{t.role}</p>
                </div>
              </div>

              {/* Potent Abstract Glow for Large Cards */}
              {t.size === 'large' && (
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[var(--accent)] opacity-[0.03] blur-[100px] pointer-events-none" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}