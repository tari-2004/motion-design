"use client";

export default function StickyVideo() {
  return (
    <section 
      /* 100dvh is 'Dynamic Viewport Height' — it's the only way to 
         guarantee full-height on mobile browsers like Safari/Chrome. */
      className="relative h-[100dvh] w-full overflow-hidden bg-black"
      style={{ clipPath: "inset(0 0 0 0)" }}
    >
      <div className="fixed top-0 left-0 w-full h-[100dvh] z-0 pointer-events-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          /* 'object-cover' forces the video to fill the box by cropping 
             the sides. 'min-h-full' ensures it never shrinks. */
          className="absolute top-0 left-0 w-full h-full object-cover min-h-full min-w-full scale-[1.02]"
        >
          {/* ACTION: Place your mp4 file in the 'public' folder. 
              If the file is named 'bg.mp4', change the src to '/bg.mp4' */}
          <source src="/your-video-file.mp4" type="video/mp4" />
        </video>
        
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,1)]" />
      </div>
    </section>
  );
}