import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import ClinicStudioSection from '../components/ClinicStudioSection';
import ProcessSection from '../components/ProcessSection';
import TreatmentsSection from '../components/TreatmentsSection';
import DoctorProfile from '../components/DoctorProfile';
import GallerySection from '../components/GallerySection';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/FAQSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          const offset = 80; // Offset for sticky header
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ClinicStudioSection />
      <ProcessSection />
      <TreatmentsSection />
      <DoctorProfile />
      <GallerySection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
