import { toast } from 'react-hot-toast';

export default function Footer() {
  const handleScroll = (e, hash) => {
    if (hash === '#') {
      e.preventDefault();
      toast('This page is coming soon.', { icon: '📄' });
      return;
    }
    
    if (hash.startsWith('#')) {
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
    }
  };
  return (
    <footer className="border-t border-border/40 bg-card/40 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:pr-8">
            <a href="#" className="inline-block font-display text-xl font-bold text-foreground">
              Ankur Dental Clinic
            </a>
            <p className="mt-4 text-sm font-semibold text-foreground">
              Advanced Dental Care With Precision, Compassion &amp; Modern Technology
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Ankur Dental Clinic provides advanced dental care, oral surgery, dental implants, and maxillofacial treatments with a patient-first approach focused on safety, comfort, and long-term oral health.
            </p>
          </div>

          {/* Explore & Specialities */}
          <div className="grid grid-cols-2 gap-8 md:gap-12 lg:col-span-2">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Explore</h4>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li><a href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); }} className="transition-colors hover:text-primary">Home</a></li>
                <li><a href="#about" onClick={(e) => handleScroll(e, '#about')} className="transition-colors hover:text-primary">About Doctor</a></li>
                <li><a href="#services" onClick={(e) => handleScroll(e, '#services')} className="transition-colors hover:text-primary">Treatments</a></li>
                <li><a href="#technology" onClick={(e) => handleScroll(e, '#technology')} className="transition-colors hover:text-primary">Technology</a></li>
                <li><a href="#gallery" onClick={(e) => handleScroll(e, '#gallery')} className="transition-colors hover:text-primary">Smile Gallery</a></li>
                <li><a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="transition-colors hover:text-primary">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Specialities</h4>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li><a href="#services" onClick={(e) => handleScroll(e, '#services')} className="transition-colors hover:text-primary">Oral Surgery</a></li>
                <li><a href="#services" onClick={(e) => handleScroll(e, '#services')} className="transition-colors hover:text-primary">Dental Implants</a></li>
                <li><a href="#services" onClick={(e) => handleScroll(e, '#services')} className="transition-colors hover:text-primary">Maxillofacial Surgery</a></li>
                <li><a href="#services" onClick={(e) => handleScroll(e, '#services')} className="transition-colors hover:text-primary">Cosmetic Dentistry</a></li>
              </ul>
            </div>
          </div>

          {/* Visit & Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Contact</h4>
            <div className="mt-6 space-y-4 text-sm">
              <div>
                <p className="font-bold text-foreground">Dr. Akanksha Auti</p>
                <p className="text-muted-foreground">BDS, MDS</p>
                <p className="text-muted-foreground">Oral &amp; Maxillofacial Surgeon</p>
                <p className="text-muted-foreground">Implantologist</p>
              </div>
              
              <div className="pt-2 border-t border-border/50">
                <p className="font-bold text-foreground">Visit</p>
                <p className="text-muted-foreground">Shop No. 2/3, Suvarnakar Samaj, Raigad Chowk</p>
                <p className="text-muted-foreground">Pawan Nagar, Nashik, Maharashtra 422008</p>
              </div>

              <div className="pt-2 border-t border-border/50">
                <p className="font-bold text-foreground">Contact &amp; Appointment</p>
                <p className="text-muted-foreground">+91 86685 21547</p>
                <a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="text-primary hover:underline">Book Consultation</a>
              </div>

              <div className="pt-2 border-t border-border/50">
                <p className="font-bold text-foreground">Working Hours</p>
                <p className="text-muted-foreground">Mon–Sat: 9:00 AM – 9:30 PM</p>
                <p className="text-muted-foreground">Sun: 10:00 AM – 9:00 PM</p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-border/40 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 Ankur Dental Clinic. All rights reserved. <br className="sm:hidden" />
            <span className="hidden sm:inline"> | </span> Crafted with care for confident smiles.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" onClick={(e) => handleScroll(e, '#')} className="transition-colors hover:text-foreground">Privacy Policy</a>
            <a href="#" onClick={(e) => handleScroll(e, '#')} className="transition-colors hover:text-foreground">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
