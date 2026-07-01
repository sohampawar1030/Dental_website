import { useState, useRef, useEffect } from 'react';

export default function GallerySection() {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setPosition(percentage);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging]);

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percentage);
  };

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-28 md:px-10" id="gallery">
      <div className="reveal text-center">
        <p className="eyebrow">Before &amp; After</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
          Smile <em className="italic text-gradient-blue not-italic-fix">Transformations.</em>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Showcase dental improvements and treatment outcomes including smile enhancement, implants, and cosmetic procedures.
        </p>
        <p className="mt-6 text-xs font-medium uppercase tracking-wider text-primary">
          Drag to reveal
        </p>
      </div>
      <div className="reveal">
        <div 
          ref={containerRef}
          className="relative mt-12 aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-luxe select-none md:aspect-[16/10] cursor-col-resize touch-none"
          onPointerDown={(e) => {
            setIsDragging(true);
            handlePointerMove(e);
          }}
        >
          {/* Base image (After) */}
          <img src="/after.jpg" alt="After treatment" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          
          {/* Overlay image (Before) */}
          <img 
            src="/before.jpg" 
            alt="Before treatment" 
            loading="lazy" 
            className="absolute inset-0 h-full w-full object-cover" 
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} 
          />

          {/* Labels */}
          <div className="pointer-events-none absolute top-4 left-4 rounded-full glass px-3 py-1 text-xs uppercase tracking-[0.2em] font-semibold text-foreground">Before</div>
          <div className="pointer-events-none absolute top-4 right-4 rounded-full glass px-3 py-1 text-xs uppercase tracking-[0.2em] font-semibold text-foreground">After</div>
          
          {/* Slider Line & Handle */}
          <div className="absolute top-0 bottom-0 w-px bg-white/80 shadow-[0_0_20px_rgba(255,255,255,0.6)]" style={{ left: `${position}%` }}>
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full glass shadow-luxe bg-white/80 text-primary">
              <div className="flex gap-0.5">
                <span className="h-3 w-0.5 bg-foreground/70 rounded-full"></span>
                <span className="h-3 w-0.5 bg-foreground/70 rounded-full"></span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center">
          <button 
            onClick={() => setPosition(50)}
            className="text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
          >
            Reset Slider
          </button>
        </div>
      </div>
    </section>
  );
}
