import { motion } from 'framer-motion';
import { Boxes, Zap, LineChart, Workflow } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { ProductArchitectHero } from '@/components/ProductArchitectHero';
import { AudiencePaths } from '@/components/AudiencePaths';
import { HomePainSection } from '@/components/HomePainSection';
import { AboutPreviewSection } from '@/components/AboutPreviewSection';
import { PortfolioPreviewSection } from '@/components/PortfolioPreviewSection';
import { HomeOfferSection } from '@/components/HomeOfferSection';
import { HomeSocialProofSection } from '@/components/HomeSocialProofSection';
import { FAQSection } from '@/components/FAQSection';
import { HomeCTASection } from '@/components/HomeCTASection';

const Home = () => {
  return (
    <Layout>
      <ProductArchitectHero />

      <AudiencePaths />

      {/* Pain Section */}
      <HomePainSection />

      {/* Capabilities */}
      <section className="section-padding border-b border-border bg-muted/20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 max-w-2xl"
          >
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <Zap className="h-3.5 w-3.5 text-accent" />
              How I work
            </span>
            <h2 className="mb-4 text-3xl md:text-4xl font-bold text-foreground">
              Architecture and growth, not one or the other
            </h2>
            <p className="text-lg text-muted-foreground">
              A product that ships but never activates is a demo. A growth push on a
              product that cannot hold users is churn. I work across both.
            </p>
          </motion.div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {[
              {
                icon: Boxes,
                title: 'Product Development',
                description:
                  'Problem definition, scoping, and architecture through to a product running in production — including the unglamorous parts: queues, retries, idempotency, failure states.',
              },
              {
                icon: LineChart,
                title: 'Product Growth',
                description:
                  'Onboarding and activation paths, self-serve conversion, and the retention loops that decide whether adoption compounds or decays after launch.',
              },
              {
                icon: Workflow,
                title: 'AI Systems',
                description:
                  'Applied AI where it earns its place in the product — agents, automated workflows, and interfaces that reduce time-to-value rather than adding novelty.',
              },
            ].map((capability, index) => (
              <motion.div
                key={capability.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-card p-8"
              >
                <capability.icon className="mb-5 h-6 w-6 text-accent" />
                <h3 className="mb-3 text-lg font-semibold text-foreground">
                  {capability.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {capability.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* About Preview Section */}
      <AboutPreviewSection />

      {/* Portfolio Preview Section */}
      <PortfolioPreviewSection />

      {/* Lead Magnet/Offer Section */}
      <HomeOfferSection />

      {/* Social Proof Section */}
      <HomeSocialProofSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Final CTA Section */}
      <HomeCTASection />
    </Layout>
  );
};

export default Home;
