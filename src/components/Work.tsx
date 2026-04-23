'use client'

import { motion } from 'framer-motion'

const projects = [
  { id: '01', title: 'Aura', vid: 'o_l3NiAtoKo' },
  { id: '02', title: 'Ozone', vid: 'xBZzVNi_4Xw' },
  { id: '03', title: 'Urban', vid: '1nNz_58fEb4' },
  { id: '04', title: 'Nike', vid: 'bdG0jy2ogxg' }
]

export default function Work() {
  return (
    <section id="work" className="blueprint-grid grid-cols-1 md:grid-cols-2">
      {projects.map((project) => (
        <motion.div 
          key={project.id}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative group bg-black aspect-[16/10] overflow-hidden border-b border-[var(--grid-line)] md:border-r"
        >
          {/* VIDEO ENGINE */}
          <div className="absolute inset-0 scale-[1.3] pointer-events-none">
            <iframe
              src={`https://www.youtube.com/embed/${project.vid}?autoplay=1&mute=1&loop=1&playlist=${project.vid}&controls=0&modestbranding=1&rel=0`}
              className="w-full h-full border-none"
              allow="autoplay"
            />
          </div>

          {/* OVERLAY DESIGN */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
          
          <div className="absolute inset-0 p-12 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
             <span className="text-[var(--accent)] font-black text-xs tracking-widest uppercase">({project.id})</span>
             <h3 className="text-5xl font-black uppercase tracking-tighter">{project.title}</h3>
          </div>
        </motion.div>
      ))}
    </section>
  )
}