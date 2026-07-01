import { Sparkles, ArrowRight, ShieldCheck, Star } from 'lucide-react';

export default function HeroSection() {

  const handleScroll = (e, hash) => {
    e.preventDefault();
    const element = document.querySelector(hash);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      window.history.pushState(null, '', hash);
    }
  };
  return (
    <section className="relative isolate overflow-hidden">
      <div className="animated-bg absolute inset-0 -z-10"></div>
      <div aria-hidden="true" className="orb gradient-blue float-slow -top-24 -left-24 h-[420px] w-[420px]"></div>
      <div aria-hidden="true" className="orb gradient-gold float-slow top-40 -right-32 h-[480px] w-[480px]" style={{ animationDelay: '-2s' }}></div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 pb-24 pt-10 md:grid-cols-12 md:px-10 md:pt-20">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="uppercase tracking-[0.2em] text-foreground/70 font-semibold">BDS, MDS | Oral & Maxillofacial Surgeon | Implantologist</span>
          </div>
          <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,5.25rem)] leading-[1.02] tracking-tight font-bold text-foreground">
            Advanced Dental Surgery With <em className="font-display italic text-gradient-blue not-italic-fix">Precision</em>, Care &amp; Confidence.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Providing specialized oral surgery, dental implant solutions, and maxillofacial treatments with advanced techniques and patient-focused care.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center gap-3">
            <a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="btn-glow inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full gradient-blue px-7 py-3.5 text-sm font-medium shadow-soft text-white">
              Book Appointment <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#services" onClick={(e) => handleScroll(e, '#services')} className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-foreground/15 bg-background/60 px-7 py-3.5 text-sm font-medium backdrop-blur transition hover:bg-foreground/5 text-foreground">
              Explore Treatments
            </a>
          </div>
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border/60 pt-8">
            <div>
              <div className="font-display text-2xl md:text-3xl font-bold text-foreground">15+</div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold">Years of Care</div>
            </div>
            <div>
              <div className="font-display text-2xl md:text-3xl font-bold text-foreground">5,000+</div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold">Smiles Crafted</div>
            </div>
            <div>
              <div className="font-display text-2xl md:text-3xl font-bold text-foreground">4.9★</div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold">Patient Rating</div>
            </div>
          </div>
        </div>
        <div className="relative md:col-span-5">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-[2rem] shadow-luxe">
            <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop" alt="Dr. Akanksha Auti, MDS, Oral Surgeon" className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent"></div>
          </div>
          <div className="float-slow absolute -left-4 top-10 hidden rounded-2xl glass px-4 py-3 shadow-soft md:flex md:items-center md:gap-3 text-foreground">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <div className="text-xs leading-tight">
              <div className="font-medium text-foreground">ISO 9001 · IDA</div>
              <div className="text-muted-foreground">Certified Studio</div>
            </div>
          </div>
          <div className="float-slow absolute -right-4 bottom-10 hidden rounded-2xl glass px-4 py-3 shadow-soft md:flex md:items-center md:gap-3 text-foreground" style={{ animationDelay: '-3s' }}>
            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
            <div className="text-xs leading-tight">
              <div className="font-medium text-foreground">5,000+ Smiles</div>
              <div className="text-muted-foreground">Across 15 years</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
