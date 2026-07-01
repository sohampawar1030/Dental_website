import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Bone, Smile, Stethoscope, Activity, ArrowUpRight, X, CheckCircle2 } from 'lucide-react';

const treatments = [
  {
    icon: Stethoscope,
    title: 'Oral Surgery',
    description: 'Wisdom tooth removal, impacted tooth treatment, surgical extraction, minor oral surgery, and oral infection treatment.',
    benefits: ['Painless extraction', 'Fast recovery time', 'Prevention of future dental issues'],
    procedure: 'A comprehensive evaluation is followed by precise surgical removal using advanced anesthesia techniques to ensure maximum comfort.'
  },
  {
    icon: Bone,
    title: 'Dental Implants',
    description: 'Single and multiple tooth replacement, implant-supported teeth, full mouth rehabilitation, and missing teeth solutions.',
    benefits: ['Permanent tooth replacement', 'Restores natural chewing', 'Preserves jawbone health'],
    procedure: 'Titanium posts are securely placed into the jawbone. After a healing period, custom-made artificial teeth are securely attached.'
  },
  {
    icon: Activity,
    title: 'Maxillofacial Surgery',
    description: 'Jaw correction, facial trauma treatment, facial reconstruction, oral facial disorders, and corrective procedures.',
    benefits: ['Corrects bite issues', 'Improves facial symmetry', 'Restores normal function'],
    procedure: 'Detailed 3D planning is utilized to safely reposition jaws or repair facial structures, greatly enhancing both aesthetics and function.'
  },
  {
    icon: Smile,
    title: 'Cosmetic Dentistry',
    description: 'Smile enhancement, aesthetic dental treatments, and smile improvement procedures.',
    benefits: ['Brighter, whiter teeth', 'Corrects chips and gaps', 'Boosts self-confidence'],
    procedure: 'Custom treatment plans involving veneers, teeth whitening, or bonding are designed to craft the perfect, natural-looking smile.'
  }
];

export default function TreatmentsSection() {
  const [selectedTreatment, setSelectedTreatment] = useState(null);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 md:px-10" id="services">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="reveal">
          <p className="eyebrow">Specialities</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl font-bold text-foreground">
            Bespoke treatments, <em className="italic text-gradient-blue not-italic-fix">tailored</em> to your smile.
          </h2>
        </div>
        <div className="reveal">
          <p className="max-w-md text-muted-foreground">
            Advanced dental surgical care focusing on accurate diagnosis, personalized treatment planning, and patient comfort.
          </p>
        </div>
      </div>
      <div className="mt-14 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {treatments.map((t, idx) => (
          <div key={idx} className="reveal">
            <article 
              onClick={() => setSelectedTreatment(t)}
              className="hover-lift group relative h-full rounded-2xl border border-border/60 bg-card/60 p-7 backdrop-blur cursor-pointer transition-colors hover:bg-card"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl gradient-blue text-white shadow-soft">
                  <t.icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-foreground">{t.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t.description}
              </p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Learn More <ArrowUpRight className="h-3 w-3" />
              </div>
            </article>
          </div>
        ))}
      </div>

      {/* Treatment Modal */}
      {selectedTreatment && createPortal(
        <div className="fixed inset-0 z-[200] flex min-h-screen items-center justify-center overflow-y-auto bg-background/80 p-4 backdrop-blur-sm sm:p-6">
          <div className="relative w-full max-w-lg max-h-[100dvh] sm:max-h-[90dvh] overflow-y-auto rounded-[2rem] border border-border/60 bg-card p-8 shadow-luxe animate-in fade-in zoom-in-95 duration-300 scrollbar-hide">
            <button 
              onClick={() => setSelectedTreatment(null)}
              className="absolute right-6 top-6 rounded-full bg-muted/50 p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            
            <div className="mb-6 flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl gradient-blue text-white shadow-soft">
                <selectedTreatment.icon className="h-6 w-6" />
              </span>
              <h2 className="font-display text-3xl font-bold text-foreground">{selectedTreatment.title}</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Overview</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{selectedTreatment.description}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-3">Key Benefits</h4>
                <ul className="space-y-2">
                  {selectedTreatment.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">The Procedure</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{selectedTreatment.procedure}</p>
              </div>
            </div>

            <a 
              href="#contact"
              onClick={() => setSelectedTreatment(null)}
              className="btn-glow mt-8 flex w-full items-center justify-center gap-2 rounded-xl gradient-blue px-6 py-4 text-sm font-medium text-white shadow-soft"
            >
              Book an Consultation
            </a>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
