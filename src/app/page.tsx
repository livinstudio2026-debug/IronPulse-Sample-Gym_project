import Navbar from '@/components/Navbar';
import HeroSection from '@/sections/HeroSection';
import AboutSection from '@/sections/AboutSection';
import StoryVideoSection from '@/sections/StoryVideoSection';
import ServicesSection from '@/sections/ServicesSection';
import TransformationJourneySection from '@/sections/TransformationJourneySection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import FinalCTASection from '@/sections/FinalCTASection';
import ContactSection from '@/sections/ContactSection';
import Footer from '@/sections/Footer';
import PageLoader from '@/components/PageLoader';

/*
  Website concept by Livin Studio
  Custom premium website development
*/

export default function Home() {
  return (
    <PageLoader>
      <Navbar />
      <main className="relative min-h-screen bg-primary-black">
        <HeroSection />
        <AboutSection />
        <StoryVideoSection />
        <ServicesSection />
        <TransformationJourneySection />
        <TestimonialsSection />
        <FinalCTASection />
        <ContactSection />
      </main>
      <Footer />
    </PageLoader>
  );
}