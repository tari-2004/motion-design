'use client'

export default function BackgroundVideo() {
  return (
    <section 
      /* Height is now 70% of the dynamic viewport */
      className="relative w-full h-[70dvh] overflow-hidden bg-black border-b border-[var(--grid-line)]"
      style={{ clipPath: "inset(0 0 0 0)" }}
    >
      <div className="fixed top-0 left-0 w-full h-[70dvh] z-0 pointer-events-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        
        {/* We fade to the background color at the bottom to blend with the Hero */}
        <div 
          className="absolute inset-0 z-10" 
          style={{ background: 'linear-gradient(to bottom, transparent 30%, var(--bg-primary) 100%)' }} 
        />
      </div>
    </section>
  )
}