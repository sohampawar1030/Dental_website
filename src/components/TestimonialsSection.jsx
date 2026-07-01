import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, Quote, ShieldCheck, UserCheck, Stethoscope } from 'lucide-react';

const testimonials = [
  {
    author: 'Yogita Wake',
    role: 'Verified Patient',
    treatment: 'Dental Treatment',
    text: "The treatment was much more comfortable than expected. The entire experience was smooth, gentle, and virtually pain-free.",
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Yogita&backgroundColor=b6e3f4'
  },
  {
    author: 'Varsha Salve',
    role: 'Verified Patient',
    treatment: 'Oral Surgery & Root Canal',
    text: "Excellent diagnosis and treatment. My pain was resolved completely, and the results exceeded my expectations.",
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Varsha&backgroundColor=c0aede'
  },
  {
    author: 'Rupali Patil',
    role: 'Verified Patient',
    treatment: 'Dental Care',
    text: "Friendly clinic environment, detailed treatment explanations, and professional care from start to finish.",
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rupali&backgroundColor=ffdfbf'
  },
  {
    author: 'Rahul Deshmukh',
    role: 'Verified Patient',
    treatment: 'Dental Implant',
    text: "I received a dental implant from Dr. Auti. Her precision and modern approach gave me my confidence back. Highly recommended for oral surgery in Nashik.",
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul&backgroundColor=b6e3f4'
  }
];

// Featured Review (Vishwashree)
const featuredTestimonial = {
  author: 'Vishwashree Karhadkar',
  role: 'Verified Patient',
  treatment: 'Wisdom Tooth Surgery',
  text: "Professional care from consultation to recovery. Dr. Akanksha explained every step clearly and ensured complete comfort throughout the procedure. Highly recommended.",
  rating: 5,
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vishwashree&backgroundColor=ffdfbf'
};

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsVisible, setItemsVisible] = useState(3);
  
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  // Responsive items visible
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsVisible(1);
      else if (window.innerWidth < 1024) setItemsVisible(2);
      else setItemsVisible(3);
    };
    
    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-play
  useEffect(() => {
    if (isHovered) return;
    
    const maxIndex = testimonials.length - itemsVisible;
    if (maxIndex <= 0) return;

    const timer = setInterval(() => {
      setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovered, itemsVisible]);

  const maxIndex = Math.max(0, testimonials.length - itemsVisible);

  const nextSlide = () => {
    setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
  };

  const prevSlide = () => {
    setActiveIndex((current) => (current === 0 ? maxIndex : current - 1));
  };

  // Touch Swipe Logic
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };
  
  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };
  
  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
    
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section className="relative overflow-hidden bg-background py-28" id="testimonials">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 origin-top-left transform-gpu -z-10"></div>
      
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="reveal text-center">
          <p className="eyebrow">Patient Testimonials</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
            Trusted by Patients <br className="md:hidden" />Across <em className="italic text-gradient-blue not-italic-fix">Nashik.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Hear directly from patients who experienced compassionate care, advanced treatment, and successful outcomes at Ankur Dental Clinic.
          </p>
        </div>

        {/* Trust Indicators */}
        <div className="reveal mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 border-y border-border/60 py-8">
          <div className="flex items-center justify-center gap-3">
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <div className="text-sm font-semibold text-foreground">
              5.0 Rating <span className="text-muted-foreground font-normal">(16+ Verified Reviews)</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 md:border-x border-border/60">
            <UserCheck className="h-6 w-6 text-primary" />
            <span className="text-sm font-semibold text-foreground">100% Patient Focused Care</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Stethoscope className="h-6 w-6 text-primary" />
            <span className="text-sm font-semibold text-foreground">Modern Dental Technology</span>
          </div>
        </div>

        {/* Featured Review */}
        <div className="reveal mt-16">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-card p-8 shadow-luxe md:p-12 lg:p-16 glass">
            <div className="absolute top-0 right-0 -mr-12 -mt-12 text-primary/5">
              <Quote size={240} />
            </div>
            
            <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:gap-16 items-center">
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-6">
                  Featured Patient Story
                </div>
                <div className="flex items-center gap-4">
                  <img src={featuredTestimonial.avatar} alt={featuredTestimonial.author} className="h-20 w-20 rounded-full border-4 border-background shadow-soft" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                      {featuredTestimonial.author}
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    </h3>
                    <p className="text-sm text-muted-foreground">{featuredTestimonial.role}</p>
                    <div className="flex mt-1">
                      {[...Array(featuredTestimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-background border border-border/60 px-4 py-2 text-sm font-medium text-foreground">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  {featuredTestimonial.treatment}
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="font-display text-2xl leading-relaxed text-foreground md:text-3xl lg:text-4xl italic font-medium">
                  "{featuredTestimonial.text}"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Slider */}
        <div className="reveal mt-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display text-2xl font-bold text-foreground">More Verified Reviews</h3>
            <div className="flex gap-2">
              <button onClick={prevSlide} className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-card text-foreground hover:bg-muted transition-colors" aria-label="Previous reviews">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={nextSlide} className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-card text-foreground hover:bg-muted transition-colors" aria-label="Next reviews">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div 
            className="overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * (100 / itemsVisible)}%)` }}
            >
              {testimonials.map((t, idx) => (
                <div 
                  key={idx} 
                  className="w-full shrink-0 px-3"
                  style={{ width: `${100 / itemsVisible}%` }}
                >
                  <article className="hover-lift h-full rounded-3xl border border-border/60 bg-card p-6 shadow-soft glass md:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex">
                          {[...Array(t.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          ))}
                        </div>
                        <div className="inline-flex items-center rounded-lg bg-background border border-border/60 px-2.5 py-1 text-xs font-medium text-foreground">
                          {t.treatment}
                        </div>
                      </div>
                      <p className="text-lg leading-relaxed text-foreground font-medium mb-8">
                        "{t.text}"
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3 border-t border-border/60 pt-6">
                      <img src={t.avatar} alt={t.author} className="h-12 w-12 rounded-full border-2 border-background shadow-soft bg-muted" />
                      <div>
                        <div className="font-bold text-foreground flex items-center gap-1.5 text-sm">
                          {t.author}
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                        </div>
                        <div className="text-xs text-muted-foreground">{t.role}</div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
          
          {/* Progress Indicators */}
          <div className="mt-8 flex justify-center gap-2">
            {[...Array(maxIndex + 1)].map((_, idx) => (
              <button 
                key={idx}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${idx === activeIndex ? 'w-8 bg-primary' : 'w-2 bg-foreground/20'}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
