import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Boxes, LineChart } from 'lucide-react';

/**
 * Repositioning hero: Product Architect (Product Development × Product Growth).
 *
 * Deliberately restrained compared to the rest of the marketing site — no
 * particle field, no blur orbs, no shimmer sweeps. The claim is that this
 * person has product judgment, so the surface itself has to demonstrate
 * restraint rather than assert it.
 *
 * Every figure below is sourced from real work and labelled with its origin.
 */
const proofPoints = [
  { value: '15+', label: 'Projects & products', detail: 'Shipped across sectors' },
  { value: '100+', label: 'Educators trained', detail: 'In AI for teaching' },
  { value: '~50', label: 'Schools reached', detail: 'Primary to sixth form' },
  { value: '3,000+', label: 'Young innovators', detail: 'Africa Teen Tech Festival' },
];

const disciplines = [
  {
    icon: Boxes,
    title: 'Product Development',
    description:
      'Scoping, architecture, and shipping — from problem definition through to a product running in production with real users.',
  },
  {
    icon: LineChart,
    title: 'Product Growth',
    description:
      'Activation, onboarding, and the loops that turn a launch into compounding adoption rather than a spike.',
  },
];

export function ProductArchitectHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-32 pb-16 md:pt-40 md:pb-20">
      {/* A single hairline grid — the only decoration on the page. */}
      <div className="absolute inset-0 hero-grid-light opacity-[0.35] dark:opacity-20" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground mb-6">
            <span className="h-px w-8 bg-accent" />
            DigiTech Strategist · Product Architect
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-[1.08] mb-4">
            I build the product,
            <span className="text-accent"> the system that grows it, </span>
            and the people who run it.
          </h1>

          <p className="text-base md:text-lg font-medium text-muted-foreground mb-6">
            Build Agency. Create Value. Drive Growth.
          </p>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10">
            Most people do one or the other. I architect products end-to-end — then
            build the acquisition and activation loops that make them compound.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              See what I've shipped
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium text-foreground transition-colors hover:bg-muted"
            >
              Track record
            </Link>
          </div>
        </motion.div>

        {/* Proof strip — figures carry their source so they read as evidence. */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4"
        >
          {proofPoints.map((point) => (
            <div key={point.label} className="bg-card px-5 py-6">
              <dt className="text-2xl md:text-3xl font-bold text-foreground tabular-nums">
                {point.value}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{point.label}</dd>
              <dd className="mt-0.5 text-xs text-muted-foreground">{point.detail}</dd>
            </div>
          ))}
        </motion.dl>

        {/* The two halves of the discipline, stated plainly. */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {disciplines.map((discipline, index) => (
            <motion.div
              key={discipline.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <discipline.icon className="mb-4 h-5 w-5 text-accent" />
              <h2 className="mb-2 text-lg font-semibold text-foreground">
                {discipline.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {discipline.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
