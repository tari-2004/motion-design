'use client'

import { motion } from 'framer-motion'

const services = [
  {
    id: '01',
    title: 'Creative Direction',
    desc: 'Setting the tone. We steer the vision, sharpen ideas, and ensure every creative decision pushes the brand somewhere meaningful.',
    tags: ['Brand Identity', 'Narrative Storytelling', 'Concept Development'],
    isCinematic: false
  },
  {
    id: '02',
    title: 'Motion Production',
    desc: 'High-fidelity execution. From 2D/3D animation to live-action integration, we build content that holds up under pressure.',
    tags: ['2D/3D Animation', 'Mixed Media', 'Scripting & Editing'],
    isCinematic: false,
    bg: 'linear-gradient(145deg, #1a1a1a 0%, #000000 100%)',
    isAbstract: true,
  },
  {
    id: '03',
    title: 'Event Screen Content',
    desc: 'Turning experiences into memories. We create identity systems and visuals specifically for large-scale physical activations.',
    tags: ['Event Identity', 'Stage Visuals', 'Animated Keynotes'],
    isCinematic: true, // This triggers the video background
    videoUrl: "https://www.youtube.com/embed/bdG0jy2ogxg?autoplay=1&mute=1&loop=1&playlist=bdG0jy2ogxg&controls=0&modestbranding=1"
  }
]

export default function Services() {
  return (
    <section id="services" className="bg-[var(--bg-primary)] py-32 px-6 md:px-12">
      <div className="max-w-[1000px] mx-auto">
        
        <header className="mb-24">
          <span className="text-[var(--accent)] font-black text-xs tracking-[.4em] uppercase mb-4 block">
            Capabilities // 03
          </span>
          <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.85]">
            How we <br /> Build<span className="text-[var(--accent)]">.</span>
          </h2>
        </header>

        <div className="flex flex-col gap-12">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -10, scale: 1.01 }}
              className="relative w-full rounded-3xl p-8 md:p-20 border border-[var(--grid-line)] transition-all duration-500 overflow-hidden group cursor-none"
              style={{ 
                background: s.isAbstract ? s.bg : 'var(--bg-secondary)',
                boxShadow: '0 40px 80px -15px rgba(0,0,0,0.6)',
                zIndex: i + 1 
              }}
            >
              {/* THE CINEMATIC VIDEO BACKGROUND (Card 03) */}
              {s.isCinematic && (
                <>
                  <div className="absolute inset-0 z-0 pointer-events-none scale-110">
                    <iframe
                      src={s.videoUrl}
                      className="w-full h-full object-cover opacity-60"
                      allow="autoplay; encrypted-media"
                    />
                  </div>
                  {/* The "Dark Stuff" - High-density Gradient Overlay */}
                  <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black via-black/60 to-black/40" />
                </>
              )}

              <div className="flex flex-col md:flex-row gap-12 items-start justify-between relative z-10">
                <div className="flex-1">
                  <span className={`text-xs font-black mb-8 block ${s.isCinematic ? 'text-[var(--accent)]' : 'opacity-30'}`}>
                    0{i + 1} // 
                  </span>
                  <h3 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 leading-none transition-colors text-white">
                    {s.title}
                  </h3>
                  <p className="text-lg md:text-xl max-w-xl leading-relaxed text-white/70">
                    {s.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 md:max-w-[280px] justify-start md:justify-end">
                  {s.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="px-5 py-2 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest bg-white/5 backdrop-blur-sm hover:bg-[var(--accent)] hover:text-black transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}