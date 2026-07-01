import { useState } from 'react';
import { MapPin, UserCheck, ArrowRight, Lock, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import AuthModal from './AuthModal';
import toast from 'react-hot-toast';

export default function ContactSection() {
  const { user } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: 'Morning',
    treatment: 'General Consultation',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    setError(null);

    const { error: insertError } = await supabase.from('appointments').insert([
      {
        user_id: user.id,
        patient_name: formData.name,
        email: formData.email,
        phone_number: formData.phone,
        appointment_date: formData.date,
        preferred_time: formData.time,
        treatment: formData.treatment,
        message: formData.message,
        status: 'pending'
      }
    ]);

    if (insertError) {
      toast.error(insertError.message || 'Failed to submit request');
      setError(insertError.message);
    } else {
      toast.success('Appointment request submitted successfully!');
      setSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        date: '',
        time: 'Morning',
        treatment: 'General Consultation',
        message: ''
      });
    }
    
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 md:px-10" id="contact">
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      
      <div className="reveal text-center mb-16">
        <p className="eyebrow">Contact Us</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
          Let's talk about your <em className="italic text-gradient-blue not-italic-fix">smile.</em>
        </h2>
      </div>
      
      <div className="grid gap-16 lg:grid-cols-2">
        {/* Contact Info */}
        <div className="reveal flex flex-col justify-center">
          <p className="eyebrow">Contact &amp; Location</p>
          <h2 className="mt-4 font-display text-4xl font-bold text-foreground md:text-5xl">
            Visit Our <em className="italic text-gradient-blue not-italic-fix">Clinic.</em>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Schedule a consultation with Dr. Akanksha Auti for expert dental evaluation and personalized treatment planning.
          </p>
          
          <div className="mt-12 space-y-8">
            <div className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <UserCheck className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">Dr. Akanksha Auti</h3>
                <p className="mt-1 text-sm text-muted-foreground">BDS, MDS</p>
                <p className="text-sm text-muted-foreground">Oral & Maxillofacial Surgeon & Implantologist</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">Location</h3>
                <p className="mt-1 text-sm text-muted-foreground">Shop No. 2/3, Suvarnakar Samaj, Raigad Chowk, Pawan Nagar, Nashik, Maharashtra 422008</p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <a 
              href="https://wa.me/918668521547?text=Hello,%20I%20want%20to%20book%20a%20dental%20consultation." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 rounded-xl bg-green-500/10 px-5 py-3 text-sm font-semibold text-green-600 transition-colors hover:bg-green-500/20"
            >
              WhatsApp Us
            </a>
            <a 
              href="tel:+918668521547" 
              className="inline-flex items-center gap-2 rounded-xl bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-500/20"
            >
              Call Us
            </a>
            <a 
              href="mailto:info@ankurdental.com" 
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500/10 px-5 py-3 text-sm font-semibold text-orange-600 transition-colors hover:bg-orange-500/20"
            >
              Email Us
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="reveal relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-b from-primary/5 to-transparent blur-2xl"></div>
          <div className="relative rounded-[2rem] border border-border/60 bg-card/60 p-8 shadow-luxe backdrop-blur sm:p-10 min-h-[500px] flex flex-col justify-center">
            
            {!user ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary mb-6">
                  <Lock className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">Sign in to Book</h3>
                <p className="mt-4 text-muted-foreground max-w-sm">
                  Please create an account or sign in to request an appointment. This helps us manage your records securely.
                </p>
                <button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="btn-glow mt-8 inline-flex items-center justify-center gap-2 rounded-xl gradient-blue px-8 py-4 text-sm font-medium text-white shadow-soft"
                >
                  Sign In / Register
                </button>
              </div>
            ) : success ? (
              <div className="flex flex-col items-center justify-center text-center py-12 animate-in fade-in zoom-in-95">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-green-500/10 text-green-500 mb-6">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">Request Sent!</h3>
                <p className="mt-4 text-muted-foreground max-w-sm">
                  Thank you, {user.user_metadata?.full_name || 'Patient'}. Your appointment request has been securely submitted. Our clinic will contact you shortly to confirm.
                </p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="mt-8 text-sm font-semibold text-primary hover:underline"
                >
                  Book another appointment
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-bold text-foreground">Book Your Dental Consultation</h3>
                
                {error && (
                  <div className="mt-4 rounded-xl bg-red-500/10 p-4 text-sm text-red-500 border border-red-500/20">
                    {error}
                  </div>
                )}

                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">Patient Name</label>
                      <input type="text" id="name" value={formData.name} onChange={handleChange} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" placeholder="Your full name" required minLength="2" disabled={loading} />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone</label>
                      <input type="tel" id="phone" value={formData.phone} onChange={handleChange} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" placeholder="Phone number" required pattern="^[0-9+\s\-()]{7,15}$" disabled={loading} />
                    </div>
                  </div>
                  
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                      <input type="email" id="email" value={formData.email} onChange={handleChange} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" placeholder="Email address" required disabled={loading} />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="date" className="text-sm font-medium text-foreground">Appointment Date</label>
                      <input type="date" id="date" value={formData.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" required disabled={loading} />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="treatment" className="text-sm font-medium text-foreground">Treatment</label>
                      <select id="treatment" value={formData.treatment} onChange={handleChange} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" disabled={loading}>
                        <option>General Consultation</option>
                        <option>Oral Surgery</option>
                        <option>Dental Implants</option>
                        <option>Maxillofacial Surgery</option>
                        <option>Cosmetic Dentistry</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="time" className="text-sm font-medium text-foreground">Preferred Time</label>
                      <select id="time" value={formData.time} onChange={handleChange} className="w-full rounded-xl border border-border/60 bg-background/50 px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" disabled={loading}>
                        <option>Morning (9:00 AM - 12:00 PM)</option>
                        <option>Afternoon (12:00 PM - 2:00 PM)</option>
                        <option>Evening (4:30 PM - 8:30 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">Message (Optional)</label>
                    <textarea id="message" value={formData.message} onChange={handleChange} rows={3} className="w-full resize-none rounded-xl border border-border/60 bg-background/50 px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-background" placeholder="How can we help you?" disabled={loading}></textarea>
                  </div>
                  
                  <button type="submit" disabled={loading} className="btn-glow inline-flex w-full items-center justify-center gap-2 rounded-xl gradient-blue px-6 py-4 text-sm font-medium text-white shadow-soft disabled:opacity-70">
                    {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Request Appointment'}
                    {!loading && <ArrowRight className="h-4 w-4" />}
                  </button>
                </form>
              </>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
