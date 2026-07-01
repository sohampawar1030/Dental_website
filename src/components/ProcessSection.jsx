
const steps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Patient evaluation and discussion of dental concerns and goals in a comfortable environment.'
  },
  {
    number: '02',
    title: 'Diagnosis',
    description: 'Comprehensive clinical examination and advanced digital assessment to understand your oral health.'
  },
  {
    number: '03',
    title: 'Treatment Planning',
    description: 'Creation of customized, step-by-step treatment plans tailored precisely to your needs.'
  },
  {
    number: '04',
    title: 'Procedure',
    description: 'Safe and advanced dental treatment utilizing modern techniques and ensuring patient comfort.'
  },
  {
    number: '05',
    title: 'Follow-up Care',
    description: 'Dedicated recovery monitoring and maintenance protocols for long-term oral health.'
  }
];

export default function ProcessSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 md:px-10" id="process">
      <div className="reveal text-center">
        <p className="eyebrow">Treatment Process</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
          Your journey to a <em className="italic text-gradient-blue not-italic-fix">healthier smile.</em>
        </h2>
      </div>
      <div className="mt-16 grid gap-8 md:grid-cols-3 lg:grid-cols-5">
        {steps.map((step, idx) => (
          <div key={idx} className="reveal relative group">
            {/* Connecting line for desktop */}
            {idx < steps.length - 1 && (
              <div className="hidden lg:block absolute top-8 left-[60%] w-full h-[1px] bg-border/60 -z-10 group-hover:bg-primary/30 transition-colors"></div>
            )}
            <div className="flex flex-col items-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-2xl glass shadow-soft font-display text-2xl font-bold text-primary mb-6 transition-transform group-hover:-translate-y-2">
                {step.number}
              </span>
              <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
