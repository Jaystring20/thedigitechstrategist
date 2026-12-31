import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { ArrowRight } from 'lucide-react';
import veridiaPreview from '@/assets/ventures/veridia-preview.webp';
import mnhPreview from '@/assets/ventures/mnh-eyewear-preview.webp';
import creditradePreview from '@/assets/ventures/creditrade-preview.webp';

export default function Ventures() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative border-b border-border bg-background pt-32 pb-24 md:pt-48 md:pb-32">
        <div className="container-wide max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-8 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Systems Thinking
            </p>

            <h1 className="mb-8 text-5xl md:text-7xl font-light leading-[1.1] text-foreground">
              I used to optimize funnels.
            </h1>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Spent years in digital marketing learning how to reach people. Moved into growth
                strategy learning how to make things compound. Shipped products, hit metrics, got
                promoted.
              </p>

              <p>
                But something was always off. Teams would nail acquisition, then churn would climb.
                They'd fix pricing, and customer value wouldn't shift. They'd launch features, and
                adoption would plateau.
              </p>

              <p>
                Then I realized: <span className="text-foreground font-medium">We were treating products like machines.</span> Push input A, get output B. But products aren't machines. They're systems.
              </p>

              <p>
                And systems fail when you optimize one lever instead of designing the whole.
              </p>

              <p className="pt-4">
                Now I work with startups and scaling organizations on something different:{' '}
                <span className="text-foreground font-medium">
                  Building products where every stakeholder's win unlocks another stakeholder's win.
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="relative border-b border-border bg-muted/30 py-24 md:py-32">
        <div className="container-wide max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="mb-8 text-3xl md:text-4xl font-light text-foreground">What this means</h2>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                When you design for stakeholder alignment—when one person's problem solving
                automatically solves another person's problem—growth stops being forced. It becomes
                structural.
              </p>

              <p>
                You don't need aggressive marketing. You don't need to manipulate funnels. The
                system makes growth inevitable.
              </p>

              <p className="pt-4 text-foreground font-medium text-xl">
                Three ventures. Three proofs of this exact principle.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ventures Links */}
      <section className="relative border-b border-border bg-background py-24 md:py-32">
        <div className="container-wide max-w-3xl">
          <div className="space-y-6">
            {[
              {
                title: 'Sentra',
                subtitle: 'Applied AI · Capstone',
                description: 'When customer email becomes decisions',
                href: '/ventures/sentra',
                image: undefined,
              },
              {
                title: 'VeriDIA',
                subtitle: 'B2B2C Motion',
                description: 'When product differentiation becomes patient clarity becomes referral',
                href: '/ventures/veridia',
                image: veridiaPreview,
              },
              {
                title: 'M&H Eyewear',
                subtitle: 'Feature-Led Growth',
                description: 'When removing friction removes CAC',
                href: '/ventures/mnh-eyewear',
                image: mnhPreview,
              },
              {
                title: 'CrediTrade',
                subtitle: 'Dual-Engine Economics · Concept',
                description: 'When capital visibility becomes system trust',
                href: '/ventures/creditrade',
                image: creditradePreview,
              },
            ].map((venture, index) => (
              <motion.div
                key={venture.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.08 }}
              >
                <Link
                  to={venture.href}
                  className="group flex flex-col-reverse gap-6 border-t border-border py-12 hover:bg-muted/50 transition-colors duration-300 md:-mx-6 md:px-6 sm:flex-row sm:items-center"
                >
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-light text-foreground mb-2 group-hover:text-accent transition-colors">
                      {venture.title}
                    </h3>
                    <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
                      {venture.subtitle}
                    </p>
                    <p className="text-lg text-muted-foreground mb-4">{venture.description}</p>
                    <span className="inline-flex items-center text-sm font-medium text-accent">
                      Read the case study
                      <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                  <div className="w-full sm:w-56 flex-shrink-0">
                    <div className="overflow-hidden rounded-lg border border-border">
                      {venture.image ? (
                        <img
                          src={venture.image}
                          alt={`${venture.title} product preview`}
                          className="w-full transition-opacity group-hover:opacity-90"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-primary/20 via-accent/10 to-gold/20 text-sm font-medium text-muted-foreground">
                          Case study
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative bg-background py-24 md:py-32">
        <div className="container-wide max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6 text-lg leading-relaxed text-muted-foreground"
          >
            <h2 className="text-3xl font-light text-foreground mb-8">The throughline</h2>

            <p>
              <span className="text-foreground font-medium">VeriDIA:</span> Systems work when you
              sit inside the moment people already trust and make it complete.
            </p>

            <p>
              <span className="text-foreground font-medium">M&H Eyewear:</span> Growth multiplies
              when you remove decision friction, not when you increase marketing spend.
            </p>

            <p>
              <span className="text-foreground font-medium">CrediTrade:</span> Scale becomes
              inevitable when you make the invisible visible and align stakeholder incentives.
            </p>

            <p className="pt-4 border-t border-border">
              When architecture is right, growth stops being forced. It becomes structural.
            </p>

            <p>That's what I build. That's what I help teams build.</p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
