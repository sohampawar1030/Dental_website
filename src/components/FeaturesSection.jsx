import { ShieldCheck, Award, Sparkles, HeartHandshake, UserCheck, Stethoscope } from 'lucide-react';

export default function FeaturesSection() {
  return (
    <section className="border-y border-border/60 bg-card/40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-10 sm:grid-cols-2 md:grid-cols-3 md:px-10">
        <div className="reveal flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-background shadow-soft">
            <Award className="h-4 w-4 text-primary" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-medium text-foreground">Specialist Care</div>
            <div className="text-xs text-muted-foreground">Oral & Maxillofacial</div>
          </div>
        </div>
        <div className="reveal flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-background shadow-soft">
            <Stethoscope className="h-4 w-4 text-primary" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-medium text-foreground">Implant Dentistry</div>
            <div className="text-xs text-muted-foreground">Advanced solutions</div>
          </div>
        </div>
        <div className="reveal flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-background shadow-soft">
            <UserCheck className="h-4 w-4 text-primary" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-medium text-foreground">Personalized Plans</div>
            <div className="text-xs text-muted-foreground">Customized treatments</div>
          </div>
        </div>
        <div className="reveal flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-background shadow-soft">
            <ShieldCheck className="h-4 w-4 text-primary" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-medium text-foreground">Strict Sterilization</div>
            <div className="text-xs text-muted-foreground">Highest protocols</div>
          </div>
        </div>
        <div className="reveal flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-background shadow-soft">
            <Sparkles className="h-4 w-4 text-primary" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-medium text-foreground">Modern Technology</div>
            <div className="text-xs text-muted-foreground">Advanced equipment</div>
          </div>
        </div>
        <div className="reveal flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-background shadow-soft">
            <HeartHandshake className="h-4 w-4 text-primary" />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-medium text-foreground">Patient-Focused</div>
            <div className="text-xs text-muted-foreground">Comfort and care</div>
          </div>
        </div>
      </div>
    </section>
  );
}
