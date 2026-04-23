'use client'

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-primary)] pt-48 pb-12 px-8 md:px-12 border-t border-[var(--grid-line)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-48">
          <span className="text-[var(--accent)] font-black text-xs tracking-widest uppercase mb-8 block">
            Got a project?
          </span>
          <h2 className="text-[12vw] font-black uppercase leading-[0.8] tracking-tighter hover:italic cursor-pointer transition-all">
            Let's <br /> Collaborate<span className="text-[var(--accent)]">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-12 border-t border-[var(--grid-line)]">
          <div className="md:col-span-2">
            <span className="text-[10px] font-black uppercase opacity-30 block mb-4">Location</span>
            <p className="text-sm font-bold uppercase tracking-widest">Raleigh, NC / Global</p>
          </div>
          
          <div>
            <span className="text-[10px] font-black uppercase opacity-30 block mb-4">Social</span>
            <div className="flex flex-col gap-2">
              {['Instagram', 'LinkedIn', 'Vimeo'].map(link => (
                <a key={link} href="#" className="text-xs font-bold uppercase hover:text-[var(--accent)] transition-colors">{link}</a>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-black uppercase opacity-30 block mb-4">Contact</span>
            <a href="mailto:work@studio.co" className="text-xs font-bold uppercase hover:text-[var(--accent)]">work@studio.co</a>
          </div>
        </div>
      </div>
    </footer>
  )
}