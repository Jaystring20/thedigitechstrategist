import { motion } from 'framer-motion';
import { Boxes, Zap, LineChart, Users } from 'lucide-react';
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
import { SentraCaseTeaser } from '@/components/SentraCaseTeaser';

const Home = () => {
  return (
    <Layout>
      {/* 1. Who I am and what I promise */}
      <ProductArchitectHero />

      {/* 2. Who this is for, and the problem they face */}
      <AudiencePaths />
      <HomePainSection />

      {/* 3. How I work: the three layers from the headline, in build order */}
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
              Three layers, built in order
            </h2>
            <p className="text-lg text-muted-foreground">
              A product that ships but never activates is a demo. A growth loop nobody
              can run is a one-off. I build all three layers so the business keeps
              compounding after I step away.
            </p>
          </motion.div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {[
              {
                step: '01',
                icon: Boxes,
                title: 'Build the product',
                description:
                  'Problem definition, scoping and architecture through to a product running in production, including the unglamorous parts: queues, retries, idempotency and failure states. AI goes in here where it earns its place.',
              },
              {
                step: '02',
                icon: LineChart,
                title: 'Build the system that grows it',
                description:
                  'Onboarding and activation paths, self-serve conversion and the retention loops that decide whether adoption compounds or decays after launch.',
              },
              {
                step: '03',
                icon: Users,
                title: 'Build the people who run it',
                description:
                  'Training the team that owns the product and its growth loops after launch: AI literacy, workflows and playbooks, so the system keeps running without me in the room.',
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
                <div className="mb-5 flex items-center gap-3">
                  <capability.icon className="h-6 w-6 text-accent" />
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Step {capability.step}
                  </span>
                </div>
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

      {/* 4. Proof: applied-AI case, then shipped work */}
      <SentraCaseTeaser />
      <PortfolioPreviewSection />

      {/* 5. Background and credentials, after the evidence */}
      <AboutPreviewSection />

      {/* 6. Conversion, once trust is established */}
      <HomeOfferSection />
      <HomeSocialProofSection />
      <FAQSection />
      <HomeCTASection />
    </Layout>
  );
};

export default Home;
