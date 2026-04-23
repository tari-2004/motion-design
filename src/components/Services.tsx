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
    /* POTENT ABSTRACT: High-contrast Crimson to Deep Blue */
    bg: 'linear-gradient(135deg, #7c0000 0%, #001a3d 100%)',
    isAbstract: true,
  },
  {
    id: '03',
    title: 'Event Screen Content',
    desc: 'Turning experiences into memories. We create identity systems and visuals specifically for large-scale physical activations.',
    tags: ['Event Identity', 'Stage Visuals', 'Animated Keynotes'],
    isCinematic: true,
    videoUrl: "/second.mp4" 
  }
]

export default function Services() {
  return (
    <section id="services" className="bg-[var(--bg-primary)] py-24 px-6 md:px-12">
      <div className="max-w-[1100px] mx-auto">
        
        <header className="mb-20">
          <span className="text-[var(--accent)] font-black text-xs tracking-[.4em] uppercase mb-4 block">
            Capabilities // 03
          </span>
          <h2 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] mb-0">
            How we <br /> Build<span className="text-[var(--accent)]">.</span>
          </h2>
        </header>

        <div className="flex flex-col gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              /* SNAPPY HOVER: Reduced scale and duration for speed */
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full rounded-[30px] p-8 md:p-20 border border-white/5 overflow-hidden group shadow-2xl"
              style={{ 
                background: s.isAbstract ? s.bg : '#0f0f0f',
                zIndex: i + 1 
              }}
            >
              {/* THE CINEMATIC LOCAL VIDEO (Card 03) */}
              {s.isCinematic && (
                <div className="absolute inset-0 z-0">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-300"
                  >
                    <source src={s.videoUrl} type="video/mp4" />
                  </video>
                  {/* High-density Gradient Overlay */}
                  <div className="absolute inset-0 z-[1] bg-gradient-to-br from-black via-transparent to-black/80" />
                </div>
              )}

              <div className="flex flex-col md:flex-row gap-12 items-start justify-between relative z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-[var(--accent)] font-black text-xs">0{i + 1}</span>
                    <div className="w-6 h-[1px] bg-white/20" />
                  </div>
                  
                  <h3 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none text-white">
                    {s.title}
                  </h3>
                  
                  <p className="text-lg md:text-xl max-w-xl leading-snug text-white/70">
                    {s.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 md:max-w-[300px] justify-start md:justify-end">
                  {s.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="px-4 py-2 border border-white/10 rounded-lg text-[9px] font-black uppercase tracking-widest bg-white/5 transition-colors group-hover:border-white/30"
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