import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Download, ExternalLink } from 'lucide-react';
import { Layout } from '@/components/Layout';
import veridiaPreview from '@/assets/ventures/veridia-preview.webp';
import mnhPreview from '@/assets/ventures/mnh-eyewear-preview.webp';
import creditradePreview from '@/assets/ventures/creditrade-preview.webp';

/**
 * /plg-case — Product-Led Growth profile built for a specific application.
 * Contains the three full case studies (VeriDIA, M&H Eyewear, CrediTrade)
 * directly on the page, matching the content on their standalone /ventures
 * pages. No resume material — that lives on /resume and /ventures
 * separately. CrediTrade is an ideated concept, not a shipped product,
 * and is labelled as such throughout.
 */

function CaseSection({
  index,
  eyebrow,
  title,
  subtitle,
  statusTag,
  previewImage,
  previewUrl,
  previewLabel,
  constraintTitle,
  constraintBody,
  insightQuote,
  systemIntro,
  steps,
  whyItWorks,
  metricsLabel,
  metricsNote,
  metrics,
  proofTitle,
  proofBody,
}: {
  index: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  statusTag?: string;
  previewImage?: string;
  previewUrl?: string;
  previewLabel?: string;
  constraintTitle: string;
  constraintBody: React.ReactNode;
  insightQuote: string;
  systemIntro: string;
  steps: { step: string; title: string; description: string }[];
  whyItWorks: React.ReactNode;
  metricsLabel: string;
  metricsNote?: string;
  metrics: { label: string; value: string; detail: string }[];
  proofTitle: string;
  proofBody: string;
}) {
  return (
    <section className="relative border-b border-border bg-background py-16 md:py-24">
      <div className="container-wide max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <p className="text-sm text-muted-foreground">{eyebrow}</p>
            {statusTag && (
              <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                {statusTag}
              </span>
            )}
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] text-foreground mb-4">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground font-semibold tracking-[-0.03em] mb-6">{subtitle}</p>

          {previewImage && (
            <div className="mb-10">
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-lg border border-border"
              >
                <img
                  src={previewImage}
                  alt={`${title} product preview`}
                  className="w-full transition-opacity group-hover:opacity-90"
                  loading="lazy"
                />
              </a>
              {previewLabel && (
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  {previewLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Constraint */}
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-foreground mb-5">{constraintTitle}</h3>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground mb-8">
            {constraintBody}
          </div>

          {/* Insight */}
          <p className="border-l-2 border-accent pl-6 text-foreground font-semibold tracking-[-0.03em] italic mb-10">
            {insightQuote}
          </p>

          {/* System */}
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-foreground mb-3">The System</h3>
          <p className="text-base text-muted-foreground mb-6">{systemIntro}</p>
          <div className="space-y-5 mb-10">
            {steps.map((item) => (
              <div key={item.step} className="border-t border-border pt-5 flex gap-5">
                <span className="text-xl font-semibold tracking-[-0.03em] text-accent flex-shrink-0 w-6">
                  {item.step}
                </span>
                <div>
                  <p className="text-base font-medium text-foreground mb-1">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Why it works */}
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-foreground mb-4">Why This Works</h3>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground mb-10">
            {whyItWorks}
          </div>

          {/* Metrics */}
          <h3 className="text-2xl font-semibold tracking-[-0.03em] text-foreground mb-2">{metricsLabel}</h3>
          {metricsNote && (
            <p className="text-sm text-muted-foreground mb-6">{metricsNote}</p>
          )}
          <div className="grid gap-6 sm:grid-cols-3 mb-10">
            {metrics.map((metric) => (
              <div key={metric.label} className="border-t border-border pt-4">
                <p className="text-xl font-semibold tracking-[-0.03em] text-accent mb-1">{metric.value}</p>
                <p className="text-sm font-medium text-foreground mb-1">{metric.label}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>

          {/* Proof */}
          <div className="bg-muted/30 border border-border rounded-lg p-6 md:p-8">
            <p className="text-sm text-muted-foreground mb-3">
              {proofTitle}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">{proofBody}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function PLGCase() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/downloads/JEREMIAH_ADEYEMI_PLG_CASE.pdf';
    link.download = 'Jeremiah_Adeyemi_PLG_Case.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative border-b border-border bg-background pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-6 text-sm font-medium text-muted-foreground">
              Product-led growth case studies
            </p>

            <h1 className="display text-[clamp(3rem,8vw,8.5rem)] mb-8">
              Three systems.
              <br />
              One principle.
            </h1>

            <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl">
              Growth stops being forced when architecture is right: when every stakeholder's
              win unlocks another stakeholder's win. These three products, real and conceptual,
              are proof of that principle applied to three different constraints.
            </p>

            <button
              onClick={handleDownload}
              className="group mt-8 inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-medium text-accent transition-colors hover:text-accent/80"
            >
              <Download className="h-4 w-4" />
              Download this as a PDF
            </button>
          </motion.div>
        </div>
      </section>

      {/* Case 1: VeriDIA */}
      <CaseSection
        index={1}
        eyebrow="Case 01 · VeriDIA"
        title="VeriDIA"
        subtitle="B2B2C Motion: When Product Differentiation Becomes Patient Clarity Becomes Referral"
        previewImage={veridiaPreview}
        previewUrl="https://www.getveridia.io"
        previewLabel="getveridia.io"
        constraintTitle="The Constraint: Results Without Context"
        constraintBody={
          <>
            <p>
              Millions of Nigerians receive lab results they can't interpret. They leave with
              numbers and abbreviations. Three weeks later, they see a doctor for 10 minutes.
              Nothing changes because nobody acted on the results.
            </p>
            <p>
              Labs need product differentiation. Today they're just transaction nodes. Patients need
              clarity, but they leave confused. Doctors need prepared patients, but they waste time
              explaining instead of deciding. Three separate actors, same moment, not connected.
            </p>
          </>
        }
        insightQuote="What if we turned the lab into an educator without replacing it? What if the interpretation happened in the result itself?"
        systemIntro="An interpretation layer that sits inside the lab workflow."
        steps={[
          { step: '1', title: 'Labs run NCD panels', description: '(millions annually). Results flow through VeriDIA instead of going directly to patients.' },
          { step: '2', title: 'VeriDIA generates', description: 'Plain-English interpretation + culturally-localized food plans (actual Nigerian foods) + emergency alerts + doctor consultation checklist.' },
          { step: '3', title: 'Patient receives an "Enhanced Result"', description: 'not raw numbers, but a complete plan: what the numbers mean, what to eat more of, when to follow up.' },
          { step: '4', title: 'Lab delivers value beyond testing', description: 'Labs differentiate. Patients get clarity. Doctors have prepared patients.' },
          { step: '5', title: 'Patients upgrade to premium', description: '₦3,500-₦6,000/month family plans, managing 4 family members\' health, driven by high emotional urgency.' },
          { step: '6', title: 'Built-in referral via WhatsApp', description: 'One caregiver upgrades, shares with family. Siblings download, scan their own results, upgrade. No ads required.' },
        ]}
        whyItWorks={
          <>
            <p>
              Growth doesn't come from better features. It comes from sitting inside the moment
              people already trust and making it complete.
            </p>
            <p>
              Labs still run labs. Doctors still see patients. But each has better context
              because they're part of a system instead of separate transactions.
            </p>
          </>
        }
        metricsLabel="The Metrics"
        metrics={[
          { label: 'Lab adoption (B2B)', value: '2 pilots live', detail: '200K results processed. Labs adopting without building a whole new product.' },
          { label: 'Patient conversion (D2C)', value: 'Free → premium', detail: '₦3,500-₦6,000/month, driven by caregiver urgency managing family health.' },
          { label: 'Organic growth', value: 'Referral velocity', detail: 'Via WhatsApp. No CAC required. One upgrade creates family downloads.' },
        ]}
        proofTitle="What This Proved"
        proofBody="When you design for the moment people already trust, and make that moment more complete, growth doesn't feel forced. It feels natural."
      />

      {/* Case 2: M&H Eyewear */}
      <CaseSection
        index={2}
        eyebrow="Case 02 · M&H Eyewear"
        title="M&H Eyewear"
        subtitle="Feature-Led Growth: When Removing Friction Removes CAC"
        previewImage={mnhPreview}
        previewUrl="https://www.mandheyewear.com"
        previewLabel="mandheyewear.com"
        constraintTitle="The Constraint: Decision Confidence in an Uncertain Moment"
        constraintBody={
          <>
            <p>
              Customer finds frames they love online. Adds to cart. Then pauses. They can't see
              the frames on their face. They're guessing. Guess wrong, and they feel foolish
              buying something that doesn't look good. So they close the tab.
            </p>
            <p>
              The problem isn't the frames or the website. It's that customers feel alone in
              their decision. They're not confident. They're guessing.
            </p>
          </>
        }
        insightQuote="A customer looking at frames is asking one question: “Will this look good on me?” No amount of words answer that. They need to see it."
        systemIntro="A no-friction try-on moment baked into the purchase journey."
        steps={[
          { step: '1', title: 'Customer finds frames', description: 'Immediately visible: "Try on with AI."' },
          { step: '2', title: 'Customer clicks', description: 'Camera opens. 5 seconds. Frames appear on their face. No app install, no learning curve.' },
          { step: '3', title: 'Customer sees exactly how frames look', description: 'They feel confident, or try another style. Either way, they\'re not guessing anymore.' },
          { step: '4', title: 'Confident customer buys and shares', description: '"This brand actually knows what looks good on me. Try it."' },
          { step: '5', title: 'Friend tries on, feels confident, buys', description: 'Tells another friend.' },
          { step: '6', title: 'Try-on customers return 60% more often', description: 'They\'ve already seen themselves in multiple frames, so they trust the experience.' },
        ]}
        whyItWorks={
          <>
            <p>
              CAC doesn't come from better targeting or cheaper ads. It comes from removing
              decision friction so completely that customers can't help but convert and share.
            </p>
            <p>You didn't make the product better. You made the decision moment clearer.</p>
          </>
        }
        metricsLabel="The Metrics"
        metrics={[
          { label: 'Feature adoption', value: '25-35%', detail: 'of visitors use try-on. That\'s not a nice-to-have. That\'s a motion.' },
          { label: 'Conversion lift', value: '3x', detail: 'Customers who try-on are 3x more likely to purchase.' },
          { label: 'Retention', value: '+60%', detail: 'Higher repeat purchase rate for try-on users vs. non-users.' },
        ]}
        proofTitle="What This Proved"
        proofBody="When you remove decision friction, acquisition and retention both increase. You don't need flashy technology. You need radical clarity in the moment of doubt."
      />

      {/* Case 3: CrediTrade */}
      <CaseSection
        index={3}
        eyebrow="Case 03 · CrediTrade"
        title="CrediTrade"
        subtitle="Dual-Engine Economics: When Capital Visibility Becomes System Trust"
        statusTag="Concept · Not Yet Implemented"
        previewImage={creditradePreview}
        previewUrl="/creditrade"
        previewLabel="View the concept demo"
        constraintTitle="The Constraint: Capital Invisibility in a System That Needs Visibility"
        constraintBody={
          <>
            <p>Three separate problems: a lender's cash dispersal is invisible and risky, so they charge 36% to protect themselves. An importer needs capital for inventory but can't access it. Banks want collateral they don't have, loan apps charge 36% on too short a timeline. A retail customer wants premium goods but can't afford the upfront cost.</p>
            <p>Traditional finance keeps these three problems separate. Everyone loses.</p>
          </>
        }
        insightQuote="What if capital didn't disappear? What if the lender could literally watch the money transform into goods, goods into sales, sales into repayment? Then trust changes. Risk drops."
        systemIntro="A closed-loop where capital stays visible as inventory throughout the cycle."
        steps={[
          { step: '1', title: 'Importer picks inventory', description: 'From US wholesale suppliers on the platform.' },
          { step: '2', title: 'Platform buys on the importer\'s behalf', description: 'Using available credit, rather than the importer buying directly.' },
          { step: '3', title: 'Inventory ships to a bonded warehouse in Lagos', description: 'Importer can see it, track it, pre-sell it.' },
          { step: '4', title: 'Retail customers buy via BNPL', description: 'Payment flows back immediately.' },
          { step: '5', title: 'Platform settles automatically', description: 'Warehouse, supplier, and importer debt paid in real-time.' },
          { step: '6', title: 'Credit line reopens immediately', description: 'Because debt was paid fast, the importer can reorder. Cycle repeats, faster.' },
          { step: '7', title: 'Lender sees every step', description: 'Visibility is designed to drop risk from ~40% to near-zero, because collateral is real and visible, not hoped-for.' },
        ]}
        whyItWorks={
          <p>
            Growth is designed to emerge from solving the lender's real problem (visibility),
            not just the importer's (capital access). When incentives align across all three
            stakeholders, everyone's success compounds.
          </p>
        }
        metricsLabel="Projected Impact"
        metricsNote="Modeled outcomes from the system design, not measured results from a live product."
        metrics={[
          { label: 'Lender confidence', value: '~40% → near-zero', detail: '(modeled) Default rate designed to drop as visibility replaces hope.' },
          { label: 'Importer behavior', value: '3x (targeted)', detail: 'Reorder frequency once the cycle is automatic.' },
          { label: 'Ecosystem health', value: '15-20% (projected)', detail: 'Retail price drop as capital velocity increases.' },
        ]}
        proofTitle="What This Demonstrates"
        proofBody="The best growth designs make the invisible visible and align incentives instead of extracting value from each actor in isolation. CrediTrade is that thinking applied to a real, unsolved constraint, even before a line of code ships."
      />

      {/* Closing */}
      <section className="relative bg-background py-24 md:py-32">
        <div className="container-wide max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-lg leading-relaxed text-muted-foreground"
          >
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">The throughline</h2>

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

            <div className="pt-4">
              <Link to="/ventures" className="text-accent hover:underline font-medium">
                See these ventures in the general portfolio →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
