'use client'

import { motion } from 'framer-motion'

interface Project {
  id: string
  title: string
  vid: string
  description: string
}

const projects: Project[] = [
  { id: '01', title: 'Aura', vid: '/first.mp4', description: 'Immersive 3D Environments' },
  { id: '02', title: 'Ozone', vid: '/second.mp4', description: 'Fluid Kinetic Typography' },
  { id: '03', title: 'Urban', vid: '/hero.mp4', description: 'Strategic Motion Branding' },
  { id: '04', title: 'Nike', vid: '/third.mp4', description: 'High-Fidelity Product Visuals' }
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative group bg-[var(--bg-primary)] aspect-[16/10] overflow-hidden 
                 border border-[var(--grid-line)] cursor-pointer 
                 rounded-2xl rounded-tl-[80px]" 
    >
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover transition-all duration-700 ease-out"
        >
          <source src={project.vid} type="video/mp4" />
        </video>
      </div>

      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500" />

      <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between z-10">
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <span className="text-[var(--accent)] font-black text-[10px] tracking-[0.3em] uppercase">
              ({project.id})
            </span>
            <p className="text-[var(--text-primary)] text-[11px] font-bold uppercase tracking-wider opacity-80">
              {project.description}
            </p>
          </div>
          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm">
             <div className="w-2 h-2 bg-[var(--accent)] rounded-full animate-pulse" />
          </div>
        </div>
        
        <div className="overflow-hidden">
          <motion.h3 
            className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none"
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {project.title}
          </motion.h3>
        </div>
      </div>
    </motion.div>
  )
}

export default function Work() {
  return (
    <section id="work" className="bg-[var(--bg-primary)] p-4 md:p-8">
      {/* 1. The Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* 2. The 'See All' Button Section */}
      <div className="w-full flex justify-center mt-12 mb-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative overflow-hidden px-12 py-5 border border-[var(--grid-line)] rounded-full transition-colors hover:border-[var(--accent)]"
        >
          <span className="relative z-10 text-[11px] font-black uppercase tracking-[0.4em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
            See All Projects
          </span>
          {/* Subtle background glow effect on hover */}
          <div className="absolute inset-0 bg-[var(--accent)] opacity-0 group-hover:opacity-[0.03] transition-opacity" />
        </motion.button>
      </div>
    </section>
  )
}