import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { PainSection } from '@/components/PainSection';
import { SolutionSection } from '@/components/SolutionSection';
import { OfferSection } from '@/components/OfferSection';
import { ServicesSection } from '@/components/ServicesSection';
import { SocialProofSection } from '@/components/SocialProofSection';
import { FinalCTASection } from '@/components/FinalCTASection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PainSection />
        <SolutionSection />
        <OfferSection />
        <ServicesSection />
        <SocialProofSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
