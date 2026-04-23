"use client";

export default function StickyVideo() {
  return (
    /* THE CONTAINER: 
       We set h-[70vh] so it takes up exactly the space you want.
       'clip-path' creates a mask so the fixed video is ONLY visible inside this box.
    */
    <section 
      className="relative h-[70vh] w-full overflow-hidden bg-obsidian"
      style={{ clipPath: "inset(0 0 0 0)" }}
    >
      
      {/* THE FIXED VIDEO: 
          'fixed' pins it to the screen. 
          Because of the clip-path above, it won't show up in other sections.
      */}
      <div className="fixed top-0 left-0 w-full h-[70vh] z-0 pointer-events-none">
        <iframe
          className="absolute top-1/2 left-1/2 w-[100vw] h-[100vh] -translate-x-1/2 -translate-y-1/2 scale-[1.35] object-cover"
          src="https://www.youtube.com/embed/Hksg2s3gF6s?autoplay=1&mute=1&loop=1&playlist=Hksg2s3gF6s&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3"
          allow="autoplay; encrypted-media"
        />
        
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-obsidian/40" />
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(10,10,10,1)]" />
      </div>

    </section>
  );
}