import { Layout } from '@/components/Layout';
import { FAQSection } from '@/components/FAQSection';
import { HeroSection } from '@/components/HeroSection';
import { PainSection } from '@/components/PainSection';
import { SolutionSection } from '@/components/SolutionSection';
import { OfferSection } from '@/components/OfferSection';
import { ServicesSection } from '@/components/ServicesSection';
import { SocialProofSection } from '@/components/SocialProofSection';
import { FinalCTASection } from '@/components/FinalCTASection';

const Professionals = () => {
  return (
    <Layout>
      <HeroSection />
      <PainSection />
      <SolutionSection />
      <OfferSection />
      <ServicesSection />
      <SocialProofSection />
      <FAQSection />
      <FinalCTASection />
    </Layout>
  );
};

export default Professionals;
