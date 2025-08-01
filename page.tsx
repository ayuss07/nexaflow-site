
'use client';

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import AddOnsSection from '@/components/AddOnsSection';
import InfoBox from '@/components/InfoBox';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <ServicesSection />
      <AddOnsSection />
      <InfoBox />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
