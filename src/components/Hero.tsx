'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    /* -mt-[30dvh] pulls the hero up into the 30% gap.
       We set z-20 to ensure it stays ABOVE the fixed video. */
    <section className="relative z-20 -mt-[30dvh] pt-[10dvh] pb-24 px-8 md:px-12 bg-transparent">
      
      {/* Background Texture - Only visible in the non-video area */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none blueprint-grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
        {Array.from({ length: 24 }).map((_, i) => <div key={i} className="border-[0.5px] border-[var(--text-primary)] aspect-square" />)}
      </div>

      <div className="relative z-10 max-w-[1400px]">
        {/* Your existing Motion Divs and H1 content remain exactly the same here */}
        <motion.div 
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
           className="flex items-center gap-4 mb-8"
        >
           <div className="w-12 h-[2px] bg-[var(--accent)]" />
           <span className="text-[10px] font-black tracking-[0.3em] uppercase text-[var(--accent)]">
             Independent Motion Studio
           </span>
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-black mb-12 uppercase leading-[0.9]">
           Pure <br />
           <span className="text-outline italic text-transparent" style={{ WebkitTextStroke: '2px var(--text-primary)' }}>Visual</span> <br />
           Impact<span className="text-[var(--accent)]">.</span>
        </h1>


        {/* Subcopy & CTA */}
        <div className="flex flex-col md:flex-row gap-12 items-start md:items-end justify-between">
           <p className="max-w-md text-lg md:text-xl font-medium opacity-60 text-[var(--text-primary)]">
             We build cult followings for brands through high-fidelity motion graphics and strategic creative direction.
           </p>
           <div className="flex gap-4">
              <button className="h-16 px-12 bg-[var(--accent)] text-black font-black uppercase tracking-tighter hover:scale-105 transition-transform">
                Start Project
              </button>
           </div>
        </div>
        
        {/* Rest of your UI... */}
      </div>
    </section>
  )
}