import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { Layout } from '@/components/Layout';

/**
 * /plg-case — Product-Led Growth reframing of the resume, built for a
 * specific PLG application. The original /resume route is untouched and
 * stays as the traditional CV.
 *
 * Every claim here is sourced from either the existing resume bullets
 * (src/pages/Resume.tsx) or the /ventures case studies. Where the resume
 * only has a qualitative bullet and no number, this page stays qualitative
 * rather than inventing a metric.
 */

const trackRecord = [
  {
    company: 'Opex Consulting',
    role: 'Software Product Manager',
    period: 'Jul 2023 – Apr 2024',
    plgNote: 'Owned the product lifecycle end-to-end — the muscle that later shipped VeriDIA solo.',
  },
  {
    company: 'World Coverage Shipment & Cargo',
    role: 'Digital Marketing & Growth Associate',
    period: 'May 2022 – Feb 2023',
    plgNote: 'First measured proof that a data-driven acquisition loop beats spend-more marketing.',
  },
  {
    company: 'Imperial EdTech',
    role: 'Business Development & Growth Executive',
    period: 'Feb 2024 – Oct 2025',
    plgNote: 'Funnel and conversion work at the business-development layer — adjacent to product growth.',
  },
  {
    company: 'Digital Creatives Hub',
    role: 'Lead Strategist',
    period: 'Jan 2025 – Present',
    plgNote: 'Strategy for a multi-tiered platform connecting supply (creatives) with demand (brands) — a marketplace growth loop.',
  },
];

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
        <div className="container-wide max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-6 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Product-Led Growth — Track Record
            </p>

            <h1 className="mb-8 text-4xl md:text-6xl font-light leading-[1.1] text-foreground">
              A resume reads as roles.
              <br />
              This reads as evidence.
            </h1>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Every role below did one of two things: it built the product, or it grew the
                product. Most people specialize in one. My path — marketing into growth strategy
                into product management into solo-shipping — moved through both, on purpose.
              </p>
              <p>
                Below are the two roles with the clearest PLG evidence, a condensed track record
                across everything else, and the shipped products where I've applied this thinking
                without a company's resources behind me.
              </p>
            </div>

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

      {/* Case A: World Coverage — the growth-loop evidence */}
      <section className="relative border-b border-border bg-muted/20 py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-3 text-sm uppercase tracking-widest text-muted-foreground">
              Case 01 · World Coverage Shipment & Cargo
            </p>
            <h2 className="text-3xl font-light text-foreground mb-8">
              The Constraint: Growth Was Being Bought, Not Built
            </h2>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Digital Marketing & Growth Associate, May 2022 – Feb 2023. The default lever for
                growth in most SME marketing is spend: more ads, more reach, hope the funnel holds.
                That's expensive and it doesn't compound — turn the spend off and growth stops with
                it.
              </p>

              <p className="border-l-2 border-accent pl-6 text-foreground font-light italic">
                The question I worked from wasn't "how do we spend more?" It was "what in the
                existing funnel is leaking, and what does the data say to fix first?"
              </p>

              <div className="pt-4">
                <h3 className="text-foreground font-medium text-base uppercase tracking-wide mb-4">
                  What I Did
                </h3>
                <p>
                  Planned and executed multi-channel campaigns — SEO/SEM, email, social —
                  as one coordinated system rather than isolated channels. Then closed the loop:
                  analyzed campaign performance against ROI, and used those findings to reallocate
                  spend and messaging toward what the data showed was actually converting, instead
                  of what looked best in a deck.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {[
                { value: '+38%', label: 'Social engagement lift', detail: 'From coordinated multi-channel execution, not increased spend.' },
                { value: '+17%', label: 'Customer acquisition lift', detail: 'From data-driven reallocation — finding out what worked, then doing more of it.' },
              ].map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                  className="border-t border-border pt-6"
                >
                  <p className="text-2xl font-light text-accent mb-2">{metric.value}</p>
                  <p className="text-foreground font-medium mb-1">{metric.label}</p>
                  <p className="text-sm text-muted-foreground">{metric.detail}</p>
                </motion.div>
              ))}
            </div>

            <p className="mt-10 text-lg leading-relaxed text-muted-foreground">
              <span className="text-foreground font-medium">What this proved:</span> growth
              improved when I treated the funnel as a system to diagnose, not a budget to
              increase. That's the same instinct behind every venture in the portfolio below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case B: Opex — the build-side evidence */}
      <section className="relative border-b border-border bg-background py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}>
            <p className="mb-3 text-sm uppercase tracking-widest text-muted-foreground">
              Case 02 · Opex Consulting
            </p>
            <h2 className="text-3xl font-light text-foreground mb-8">
              The Constraint: Product Decisions Without Product Ownership
            </h2>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Software Product Manager, Jul 2023 – Apr 2024. Consulting engagements often hand a
                team a roadmap without anyone owning the lifecycle behind it — research happens,
                recommendations get written, and then nobody is accountable for whether the product
                actually adopts them.
              </p>

              <div className="pt-4">
                <h3 className="text-foreground font-medium text-base uppercase tracking-wide mb-4">
                  What I Did
                </h3>
                <p>
                  Took ownership of the product lifecycle rather than handing off research and
                  stepping away — conducting the market research, translating it into strategic
                  product decisions, and staying accountable through to the technical execution
                  that actually moved user adoption.
                </p>
              </div>

              <p className="pt-4">
                This is the same discipline I later applied without a client relationship or a
                team around it — architecting <Link to="/ventures/veridia" className="text-accent hover:underline">VeriDIA</Link> solo, end-to-end, from problem
                definition through a working product with paying users.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Condensed track record */}
      <section className="relative border-b border-border bg-muted/20 py-16 md:py-20">
        <div className="container-wide max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h2 className="text-3xl font-light text-foreground mb-3">The Rest of the Record</h2>
            <p className="text-muted-foreground mb-10">
              Every other role, condensed to what it contributed to this thesis.
            </p>

            <div className="space-y-0">
              {trackRecord.map((role, index) => (
                <motion.div
                  key={role.company}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + index * 0.05 }}
                  className="border-t border-border py-6 grid gap-2 sm:grid-cols-[1fr_auto] sm:items-baseline"
                >
                  <div>
                    <p className="text-foreground font-medium">
                      {role.role} <span className="text-muted-foreground font-normal">— {role.company}</span>
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">{role.plgNote}</p>
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-nowrap sm:text-right">
                    {role.period}
                  </p>
                </motion.div>
              ))}
              <div className="border-t border-border" />
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              Full role history, education, and certifications are on the{' '}
              <Link to="/resume" className="text-accent hover:underline">traditional resume</Link>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Shipped proof — pointer to Ventures, not a duplicate */}
      <section className="relative bg-background py-20 md:py-28">
        <div className="container-wide max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h2 className="text-3xl font-light text-foreground mb-6">
              Where This Thinking Gets Tested Without a Safety Net
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-10">
              A role gives you a team, a budget, and a mandate. These didn't have any of that.
              Three products, architected and grown on the same principle: design for every
              stakeholder's win, and growth stops being forced.
            </p>

            <div className="space-y-0">
              {[
                { title: 'VeriDIA', tag: 'B2B2C referral loop, zero CAC', href: '/ventures/veridia' },
                { title: 'M&H Eyewear', tag: '3x conversion from removing one friction point', href: '/ventures/mnh-eyewear' },
                { title: 'Closed-Loop Advantage', tag: 'Default risk from 40% to near-zero via visibility', href: '/ventures/closed-loop' },
              ].map((v, i) => (
                <motion.div
                  key={v.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.06 }}
                >
                  <Link
                    to={v.href}
                    className="group flex items-center justify-between border-t border-border py-6 hover:bg-muted/50 transition-colors -mx-6 px-6"
                  >
                    <div>
                      <p className="text-xl font-light text-foreground group-hover:text-accent transition-colors">
                        {v.title}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">{v.tag}</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0" />
                  </Link>
                </motion.div>
              ))}
              <div className="border-t border-border" />
            </div>

            <div className="mt-12">
              <Link
                to="/ventures"
                className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-medium"
              >
                See the full ventures narrative
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
