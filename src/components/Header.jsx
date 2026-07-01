import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import UserMenu from './UserMenu';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, hash) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (hash === 'home') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', '/');
      } else {
        navigate('/');
      }
      return;
    }

    if (location.pathname === '/') {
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
    } else {
      navigate('/' + hash);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-all duration-500 py-5 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Link aria-label="Ankur Dental Clinic" className="flex items-center gap-3 py-3 active" to="/">
          <img src="/platinum-smile.jpg" alt="Ankur Dental Clinic logo" className="h-10 w-10 rounded-full object-cover shadow-glow" />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base tracking-widest font-bold text-foreground uppercase">ANKUR DENTAL CLINIC</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground font-semibold">Dr. Akanksha Auti</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <a href="/" onClick={(e) => handleNavClick(e, 'home')} className="underline-grow text-sm text-foreground/80 transition-colors hover:text-foreground font-medium">Home</a>
          <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="underline-grow text-sm text-foreground/80 transition-colors hover:text-foreground font-medium">About</a>
          <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="underline-grow text-sm text-foreground/80 transition-colors hover:text-foreground font-medium">Treatments</a>
          <a href="#technology" onClick={(e) => handleNavClick(e, '#technology')} className="underline-grow text-sm text-foreground/80 transition-colors hover:text-foreground font-medium">Technology</a>
          <a href="#gallery" onClick={(e) => handleNavClick(e, '#gallery')} className="underline-grow text-sm text-foreground/80 transition-colors hover:text-foreground font-medium">Results</a>
          <a href="#faq" onClick={(e) => handleNavClick(e, '#faq')} className="underline-grow text-sm text-foreground/80 transition-colors hover:text-foreground font-medium">FAQ</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="underline-grow text-sm text-foreground/80 transition-colors hover:text-foreground font-medium">Contact</a>
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <UserMenu />
          <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn-glow inline-flex items-center rounded-full gradient-blue px-5 py-2.5 text-sm font-medium shadow-soft text-white">
            Book Appointment
          </a>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-full glass md:hidden text-foreground" 
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[100] bg-white transition-all duration-300 md:hidden flex flex-col ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex items-center justify-between bg-white p-5">
          <Link aria-label="Ankur Dental Clinic" className="flex items-center gap-3" to="/">
            <img src="/platinum-smile.jpg" alt="Ankur Dental Clinic logo" className="h-10 w-10 rounded-full object-cover shadow-glow" />
            <span className="font-display text-base tracking-widest font-bold text-foreground uppercase">ANKUR DENTAL CLINIC</span>
          </Link>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-full bg-gray-100 text-gray-600"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col items-center justify-center gap-3 flex-1 bg-white px-6 pb-16">
          <a href="/" onClick={(e) => handleNavClick(e, 'home')} className="w-full max-w-xs rounded-xl bg-gray-50 px-4 py-3 text-center text-base font-display font-medium text-gray-800">Home</a>
          <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="w-full max-w-xs rounded-xl bg-gray-50 px-4 py-3 text-center text-base font-display font-medium text-gray-800">About</a>
          <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="w-full max-w-xs rounded-xl bg-gray-50 px-4 py-3 text-center text-base font-display font-medium text-gray-800">Treatments</a>
          <a href="#technology" onClick={(e) => handleNavClick(e, '#technology')} className="w-full max-w-xs rounded-xl bg-gray-50 px-4 py-3 text-center text-base font-display font-medium text-gray-800">Technology</a>
          <a href="#gallery" onClick={(e) => handleNavClick(e, '#gallery')} className="w-full max-w-xs rounded-xl bg-gray-50 px-4 py-3 text-center text-base font-display font-medium text-gray-800">Results</a>
          <a href="#faq" onClick={(e) => handleNavClick(e, '#faq')} className="w-full max-w-xs rounded-xl bg-gray-50 px-4 py-3 text-center text-base font-display font-medium text-gray-800">FAQ</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="w-full max-w-xs rounded-xl bg-gray-50 px-4 py-3 text-center text-base font-display font-medium text-gray-800">Contact</a>
          
          <div className="mt-4 flex flex-col items-center gap-4">
            <UserMenu />
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn-glow inline-flex w-full min-w-[200px] justify-center items-center rounded-full gradient-blue px-8 py-4 text-base font-medium shadow-soft text-white">
              Book Appointment
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
