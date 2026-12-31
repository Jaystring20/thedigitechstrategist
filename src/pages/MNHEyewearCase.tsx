import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import mnhPreview from '@/assets/ventures/mnh-eyewear-preview.webp';

export default function MNHEyewearCase() {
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
              M&H Eyewear
            </h1>
            <p className="text-xl text-muted-foreground font-semibold tracking-[-0.03em] mb-8">
              Feature-Led Growth: When Removing Friction Removes CAC
            </p>

            <a
              href="https://www.mandheyewear.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-lg border border-border"
            >
              <img
                src={mnhPreview}
                alt="M&H Eyewear homepage: The Only Outlook That Fits"
                className="w-full transition-opacity group-hover:opacity-90"
                loading="lazy"
              />
            </a>
            <a
              href="https://www.mandheyewear.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              mandheyewear.com
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Constraint */}
      <section className="relative border-b border-border bg-muted/20 py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">
              The Constraint: Decision Confidence in an Uncertain Moment
            </h2>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <div>
                <h3 className="text-foreground font-medium text-base mb-4">
                  What I Observed
                </h3>
                <p>
                  Customer finds frames they love online. Adds to cart. Then pauses.
                </p>
                <p className="pt-4">
                  They can't see the frames on their face. They're guessing. Guess wrong, and they
                  feel foolish buying something that doesn't look good. So they close the tab.
                </p>
              </div>

              <div className="pt-4">
                <p>
                  Everyone loses. Brand loses sale. Customer misses out on frames they actually
                  wanted.
                </p>
                <p className="pt-4">
                  The problem isn't the frames. It's not the website. It's this: Customers feel
                  alone in their decision. They're not confident. They're guessing.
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
                Most people see this as a description problem: "Better product photos. Better
                reviews. More details."
              </p>

              <p>
                But the real issue is psychological. A customer looking at frames is asking one
                question: "Will this look good on <span className="italic">me</span>?"
              </p>

              <p>
                No amount of words answer that. They need to <span className="text-foreground font-medium">see</span> it.
              </p>

              <p className="border-l-2 border-accent pl-6 text-foreground font-semibold tracking-[-0.03em] italic">
                What if we made seeing it so immediate, so frictionless, that the doubt
                disappeared?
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
              I architected a no-friction try-on moment baked into the purchase journey.
            </p>

            <div className="space-y-6">
              {[
                { step: '1', title: 'Customer finds frames', description: 'Immediately visible: "Try on with AI."' },
                { step: '2', title: 'Customer clicks', description: 'Camera opens. 5 seconds. Frames appear on their face. No app install. No learning curve. Just: immediate clarity.' },
                { step: '3', title: 'Customer sees exactly how frames look', description: 'They feel confident. Or they realize "these aren\'t right" and try another style. Either way, they\'re not guessing anymore.' },
                { step: '4', title: 'Confident customer buys', description: 'And more importantly: Shares with friends. "This brand actually knows what looks good on me. Try it."' },
                { step: '5', title: 'Friend tries on', description: 'Feels confident. Buys. Tells another friend.' },
                { step: '6', title: 'Customers who bought after trying on', description: 'come back 60% more often than customers who just browsed. Why? They\'ve already seen themselves in multiple frames. They trust the experience. They know the brand understands their face.' },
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
                CAC doesn't come from better targeting or cheaper ads. It comes from removing
                decision friction so completely that customers can't help but convert and share.
              </p>

              <p>
                You didn't make the product better. You made the decision moment clearer.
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
                  label: 'Feature adoption',
                  value: '25-35%',
                  detail: 'of visitors use try-on. That\'s not a nice-to-have feature. That\'s a motion.',
                },
                {
                  label: 'Conversion lift',
                  value: '3x',
                  detail: 'Customers who try-on are 3x more likely to purchase.',
                },
                {
                  label: 'Retention',
                  value: '60%',
                  detail: 'higher repeat purchase rate for try-on users vs. non-users. The brand isn\'t a one-time purchase. It\'s becoming a community they trust.',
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
              When you remove decision friction, acquisition and retention both increase. You
              don't need flashy technology. You need radical clarity in the moment of doubt.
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
