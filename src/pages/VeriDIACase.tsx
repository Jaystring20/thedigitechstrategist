import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import veridiaPreview from '@/assets/ventures/veridia-preview.webp';

export default function VeriDIACase() {
  return (
    <Layout>
      {/* Back Link */}
      <div className="border-b border-border bg-background">
        <div className="container-wide max-w-5xl pt-24 pb-6">
          <Link
            to="/ventures"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to ventures
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative border-b border-border bg-background pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-4 text-sm text-muted-foreground">Case Study</p>
            <h1 className="display text-[clamp(3rem,8vw,8.5rem)] mb-8">
              VeriDIA
            </h1>
            <p className="text-xl text-muted-foreground font-semibold tracking-[-0.03em] mb-8">
              B2B2C Motion: When Product Differentiation Becomes Patient Clarity Becomes Referral
            </p>

            <a
              href="https://www.getveridia.io"
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-lg border border-border"
            >
              <img
                src={veridiaPreview}
                alt="VeriDIA product homepage: Turn Lab Results Into Life-Saving Action"
                className="w-full transition-opacity group-hover:opacity-90"
                loading="lazy"
              />
            </a>
            <a
              href="https://www.getveridia.io"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              getveridia.io
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Constraint */}
      <section className="relative border-b border-border bg-muted/20 py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">The Constraint: Results Without Context</h2>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <div>
                <h3 className="text-foreground font-medium text-base mb-4">
                  What I Observed
                </h3>
                <p>
                  Millions of Nigerians receive lab results they can't interpret. They leave with
                  numbers and abbreviations. Three weeks later, they see a doctor for 10 minutes.
                  Nothing changes because nobody acted on the results.
                </p>
                <p className="pt-4">
                  This isn't just a patient problem. It's a system problem.
                </p>
              </div>

              <div className="pt-4">
                <p>
                  Labs need product differentiation. Today they're just transaction nodes. Patients need
                  clarity, but they leave confused. Doctors need prepared patients, but they waste time
                  explaining instead of deciding.
                </p>
                <p className="pt-4">
                  Three separate actors. Same moment. Not connected.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Insight */}
      <section className="relative border-b border-border bg-background py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">The Insight</h2>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Most people see this as a consumer app problem: "Build an app to explain lab
                results to patients."
              </p>

              <p>But that misses it. Labs are already trusted. Patients already go to labs. The
                question isn't "how do we reach them?" but "how do we make the moment they
                already trust become more complete?"</p>

              <p className="border-l-2 border-accent pl-6 text-foreground font-semibold tracking-[-0.03em] italic">
                What if we turned the lab into an educator without replacing it? What if the
                interpretation happened in the result itself?
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* System Design */}
      <section className="relative border-b border-border bg-muted/20 py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">The System I Designed</h2>

            <p className="text-lg text-muted-foreground mb-8">
              I architected an interpretation layer that sits inside the lab workflow.
            </p>

            <div className="space-y-6">
              {[
                { step: '1', title: 'Labs run NCD panels', description: '(millions annually). Results flow through VeriDIA instead of going directly to patients.' },
                { step: '2', title: 'VeriDIA generates', description: 'Plain-English interpretation + Culturally-localized food plans (not generic nutrition, but actual Nigerian foods) + Emergency alerts + Doctor consultation checklist.' },
                { step: '3', title: 'Patient receives "Enhanced Result"', description: 'not raw numbers, but a complete plan. They understand what the numbers mean. They know exactly what to eat more of. They know when to follow up.' },
                { step: '4', title: 'Lab now delivers value', description: 'beyond testing. Labs differentiate. Patients get clarity. Doctors have prepared patients.' },
                { step: '5', title: 'Patients who understand their results', description: 'want ongoing tracking. They upgrade to premium: ₦3,500-₦6,000/month family plans (managing 4 family members\' health).' },
                { step: '6', title: 'High emotional urgency + family networks', description: '= Built-in referral. One caregiver upgrades, shares interpretation with family via WhatsApp. Siblings download. They scan their own results. They upgrade. No ads. No forced marketing. Just: "My family member showed me something useful."' },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 + index * 0.05 }}
                  className="border-t border-border pt-6 flex gap-6"
                >
                  <span className="text-2xl font-semibold tracking-[-0.03em] text-accent flex-shrink-0 w-8">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why This Works */}
      <section className="relative border-b border-border bg-background py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">Why This Works</h2>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Growth doesn't come from better features. It comes from sitting inside the moment
                people already trust and making it complete.
              </p>

              <p>
                Labs still run labs. Doctors still see patients. But each of them has better
                context because they're now part of a system instead of separate transactions.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Metrics */}
      <section className="relative border-b border-border bg-muted/20 py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">The Metrics</h2>

            <div className="space-y-8">
              {[
                {
                  label: 'Lab adoption (B2B)',
                  value: '2 pilots live',
                  detail: '200K results processed. Labs adopting because they differentiated without building a whole new product.',
                },
                {
                  label: 'Patient conversion (D2C)',
                  value: 'Free tier to premium',
                  detail: '₦3,500-₦6,000/month converts because caregiver has high emotional urgency managing family health.',
                },
                {
                  label: 'Organic growth (Referral)',
                  value: 'Referral velocity',
                  detail: 'Via WhatsApp. No CAC required. One upgrade creates family downloads.',
                },
              ].map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
                  className="border-t border-border pt-6"
                >
                  <p className="text-sm text-muted-foreground mb-2">
                    {metric.label}
                  </p>
                  <p className="text-2xl font-semibold tracking-[-0.03em] text-accent mb-3">{metric.value}</p>
                  <p className="text-muted-foreground">{metric.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative bg-background py-16 md:py-24">
        <div className="container-wide max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="bg-muted/30 border border-border rounded-lg p-8 md:p-12"
          >
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-foreground mb-6">What This Proved</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">
              When you design for the moment people already trust, and you make that moment more
              complete, growth doesn't feel forced. It feels natural.
            </p>
          </motion.div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link
              to="/ventures"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-medium"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all ventures
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
