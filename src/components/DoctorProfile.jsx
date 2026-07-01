
import { useState } from 'react';

export default function DoctorProfile() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="relative overflow-hidden bg-card/40 py-28" id="about">
      <div aria-hidden="true" className="orb gradient-gold -left-32 top-20 h-[420px] w-[420px] opacity-40"></div>
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-luxe">
            <img 
              src="/dr-akanksha.jpg" 
              alt="Dr. Akanksha Auti" 
              loading="lazy" 
              className="h-[112%] w-full object-cover" 
            />
          </div>
        </div>
        <div className="md:col-span-7">
          <div className="reveal">
            <p className="eyebrow">Meet the Doctor</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
              Dr. Akanksha Auti
              <em className="block italic text-gradient-blue not-italic-fix text-2xl mt-2">BDS, MDS</em>
              <em className="block not-italic text-lg text-muted-foreground font-semibold mt-1 uppercase tracking-widest">Oral & Maxillofacial Surgeon | Implantologist</em>
            </h2>
          </div>
          <div className="reveal">
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Dedicated to advanced oral surgery, dental implants, and comprehensive dental care, Dr. Akanksha Auti combines clinical expertise, surgical precision, and a patient-focused approach to deliver safe, personalized, and modern dental treatments.
            </p>
            
            {isExpanded && (
              <div className="mt-4 animate-in fade-in slide-in-from-top-4 duration-500">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  With over a decade of specialized training and hands-on experience, she has successfully performed thousands of complex surgical extractions, full-mouth rehabilitations, and aesthetic procedures. She believes that a great smile is built on a foundation of excellent oral health and strives to make every patient's journey comfortable and reassuring.
                </p>
              </div>
            )}
            
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-4 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              {isExpanded ? 'Show Less -' : 'Read More +'}
            </button>
          </div>
          <div className="reveal mt-12 border-t border-border/60 pt-8">
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">Education &amp; Training</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="glass p-5 rounded-2xl border border-border/50">
                <div className="font-bold text-primary mb-1">BDS</div>
                <div className="text-sm font-medium text-foreground">Bachelor of Dental Surgery</div>
              </div>
              <div className="glass p-5 rounded-2xl border border-border/50">
                <div className="font-bold text-primary mb-1">MDS</div>
                <div className="text-sm font-medium text-foreground">Master of Dental Surgery</div>
                <div className="text-xs text-muted-foreground mt-1">Oral and Maxillofacial Surgery</div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Her rigorous specialization in Oral and Maxillofacial Surgery enables her to expertly manage complex surgical cases, from impacted wisdom teeth to full-mouth implant rehabilitation, ensuring the highest standards of safety and clinical outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
