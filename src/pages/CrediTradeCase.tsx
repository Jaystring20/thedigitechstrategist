import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import creditradePreview from '@/assets/ventures/creditrade-preview.webp';

/**
 * CrediTrade is an ideated system design, not a shipped product, unlike
 * VeriDIA and M&H Eyewear, which are live. The metrics below are the
 * design's target/modeled outcomes, not measured results, and the page
 * says so explicitly rather than implying it shipped.
 */
export default function CrediTradeCase() {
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
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <p className="text-sm text-muted-foreground">Case Study</p>
              <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                Concept · Not Yet Implemented
              </span>
            </div>
            <h1 className="display text-[clamp(3rem,8vw,8.5rem)] mb-8">
              CrediTrade
            </h1>
            <p className="text-xl text-muted-foreground font-semibold tracking-[-0.03em]">
              Dual-Engine Economics: When Capital Visibility Becomes System Trust
            </p>
            <p className="mt-6 mb-8 text-sm text-muted-foreground max-w-xl">
              This is a system I designed, not one I've shipped. It's included because the
              architecture, and the reasoning behind it, is real, even though the product
              isn't built yet.
            </p>

            <a
              href="/creditrade"
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-lg border border-border"
            >
              <img
                src={creditradePreview}
                alt="CrediTrade concept demo: Make capital impossible to lose track of"
                className="w-full transition-opacity group-hover:opacity-90"
                loading="lazy"
              />
            </a>
            <a
              href="/creditrade"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              View the concept demo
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
              The Constraint: Capital Invisibility in a System That Needs Visibility
            </h2>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <div>
                <h3 className="text-foreground font-medium text-base mb-4">
                  What I Observed
                </h3>
                <p>Three separate problems:</p>
              </div>

              <div className="space-y-4 pt-4">
                <div>
                  <p className="text-foreground font-medium mb-2">1. Lender's problem</p>
                  <p>
                    Cash dispersal is invisible and risky. Borrower gets money. Where does it go?
                    Who knows? So lenders charge 36% to protect themselves.
                  </p>
                </div>

                <div>
                  <p className="text-foreground font-medium mb-2">2. Importer's problem</p>
                  <p>
                    Needs capital to buy inventory. Can't access it. Banks say no (no collateral).
                    Loan apps say 36% interest (too expensive, too short a timeline).
                  </p>
                </div>

                <div>
                  <p className="text-foreground font-medium mb-2">3. Retail customer's problem</p>
                  <p>
                    Wants premium US goods but can't afford upfront cost. No payment options
                    available.
                  </p>
                </div>
              </div>

              <p className="pt-6 border-t border-border">
                Three separate problems. Traditional finance keeps them separate. Everyone loses.
              </p>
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
                Most people see this as three separate problems: Better lending app. Better supply
                chain. Better payment options.
              </p>

              <p>
                But what if they weren't separate? What if capital didn't disappear? What if the
                lender could literally watch the money transform into goods, goods into sales,
                sales into repayment?
              </p>

              <p className="border-l-2 border-accent pl-6 text-foreground font-semibold tracking-[-0.03em] italic">
                Then trust changes. Risk drops. Everything gets cheaper and stronger
                simultaneously.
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
              CrediTrade: a closed-loop where capital stays visible as inventory throughout the
              cycle.
            </p>

            <div className="space-y-6">
              {[
                { step: '1', title: 'Importer logs in', description: 'Sees US wholesale suppliers. Picks inventory: shoes, phones, whatever sells.' },
                { step: '2', title: 'Importer doesn\'t buy directly', description: 'They send order to platform. Platform checks: "Do we have credit available? Yes." Platform buys on importer\'s behalf.' },
                { step: '3', title: 'Inventory ships', description: 'to bonded warehouse in Lagos. Importer can see it, track it, pre-sell it.' },
                { step: '4', title: 'Retail customers buy via BNPL', description: '(Buy Now, Pay Later). Payment flows back immediately.' },
                { step: '5', title: 'Platform takes payment', description: 'pays warehouse, pays supplier, pays importer\'s debt automatically. All in real-time.' },
                { step: '6', title: 'Because debt was paid fast', description: 'importer\'s credit line opens immediately. They can order more. Cycle repeats. Faster.' },
                { step: '7', title: 'Lender sees every step', description: 'Capital visibility is designed to drop risk from ~40% (traditional) to near-zero (asset-backed). Default risk drops because collateral is real and visible, not invisible and hoped-for.' },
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
                Growth is designed to emerge from solving the lender's real problem
                (visibility), not just the importer's (capital access). When incentives align
                across all three stakeholders, everyone's success compounds. Capital velocity
                increases. Prices drop. Access expands.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projected Impact */}
      <section className="relative border-b border-border bg-muted/20 py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-3">Projected Impact</h2>
            <p className="text-sm text-muted-foreground mb-8">
              Modeled outcomes from the system design, not measured results from a live
              product.
            </p>

            <div className="space-y-8">
              {[
                {
                  label: 'Lender confidence',
                  value: '~40% → near-zero (modeled)',
                  detail: 'Default rate is designed to drop from ~40% to near-zero. Visibility is the mechanism that creates trust.',
                },
                {
                  label: 'Importer behavior',
                  value: '3x (targeted)',
                  detail: 'Importers are modeled to reorder 3x more frequently once the cycle is automatic and they\'re not waiting for cash to rebuild.',
                },
                {
                  label: 'Ecosystem health',
                  value: '15-20% (projected)',
                  detail: 'Retail prices projected to drop 15-20%. Better pricing drives more buying, faster importer repayment. The system gets cheaper and stronger at the same time.',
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
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-foreground mb-6">What This Demonstrates</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">
              The best growth designs make the invisible visible. They connect separate actors
              into one system instead of extracting value from each in isolation. CrediTrade is
              that thinking applied to a real, unsolved constraint, even before a line of code
              ships.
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
