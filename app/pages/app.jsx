import HeroSection from '@/components/HeroSection';
import HowItWorks from '@/components/HowItWorks';
import FeatureSpotlight from '@/components/FeatureSpotlight';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navbar stays at the top */}
      <Navbar />

      {/* Main content grows to fill space */}
      <main className="flex-grow">
        <HeroSection />
        <HowItWorks />
        <FeatureSpotlight />
        <FinalCTA />
      </main>

      {/* Footer stays at the bottom */}
      <Footer />
    </div>
  );
}