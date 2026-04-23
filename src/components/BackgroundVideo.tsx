'use client'

export default function BackgroundVideo() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black border-b border-[var(--grid-line)]">
      {/* THE VIDEO ENGINE: Scaled 1.5x to hide YouTube branding */}
      <div className="absolute inset-0 scale-[1.5] pointer-events-none">
        <iframe
          src="https://www.youtube.com/embed/1nNz_58fEb4?autoplay=1&mute=1&loop=1&playlist=1nNz_58fEb4&controls=0&modestbranding=1&rel=0&iv_load_policy=3"
          className="w-full h-full border-none"
          allow="autoplay; encrypted-media"
        />
      </div>

      {/* OVERLAY: Adds depth and ensures the Titanium text remains readable */}
      <div 
        className="absolute inset-0 z-10" 
        style={{ background: 'linear-gradient(to bottom, transparent 60%, var(--bg-primary) 100%)' }} 
      />
      
      {/* OPTIONAL: Muted scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 opacity-30">
        <div className="w-[1px] h-24 bg-[var(--text-primary)] animate-pulse" />
      </div>
    </section>
  )
}