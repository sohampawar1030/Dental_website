export default function ClinicStudioSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 md:px-10" id="technology">
      <div className="grid items-center gap-16 md:grid-cols-12">
        <div className="reveal md:col-span-6">
          <div className="overflow-hidden rounded-[2rem] shadow-luxe">
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1600&h=1024&fit=crop" 
              alt="Advanced Dental Technology" 
              loading="lazy" 
              className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-105" 
            />
          </div>
        </div>
        <div className="md:col-span-6">
          <div className="reveal">
            <p className="eyebrow">Technology &amp; Care</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
              Precision through <em className="italic text-gradient-blue not-italic-fix">innovation.</em>
            </h2>
          </div>
          <div className="reveal">
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We leverage the latest in dental technology to drastically improve treatment accuracy, reduce recovery times, and ensure a comfortable experience. From 3D imaging to digital implant planning, every tool is chosen to deliver the highest standard of care.
            </p>
          </div>
          <div className="reveal">
            <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 text-sm text-foreground">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary"></span>Digital dental imaging</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary"></span>CBCT scanning</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary"></span>Modern implant planning</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary"></span>Advanced sterilization</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary"></span>Digital diagnosis</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary"></span>Microscope-assisted care</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
