import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Warehouse,
  Users,
  TrendingDown,
  Landmark,
  Ship,
  ShoppingBag,
  Eye,
  RefreshCw,
} from 'lucide-react';

/**
 * /creditrade — standalone concept landing page for CrediTrade, built to
 * look and feel like the product's own site (own identity, no DigiTech
 * Strategist header/footer) so it reads as a real landing page and can be
 * screenshotted as a preview image the way VeriDIA and M&H Eyewear are.
 *
 * CrediTrade has not been built — this page says so, clearly, near the
 * top, and every figure on the page is labelled modeled/projected/targeted
 * rather than stated as a measured result.
 */

const steps = [
  { n: '01', title: 'Importer picks inventory', body: 'From US wholesale suppliers on the platform — shoes, phones, whatever sells.' },
  { n: '02', title: 'Platform buys on their behalf', body: 'Using available credit, instead of the importer buying directly and carrying the risk alone.' },
  { n: '03', title: 'Inventory ships to Lagos', body: 'Into a bonded warehouse. The importer can see it, track it, and pre-sell it.' },
  { n: '04', title: 'Retail customers buy via BNPL', body: 'Payment flows back to the platform immediately, before the importer has paid anything back.' },
  { n: '05', title: 'Platform settles automatically', body: 'Warehouse, supplier, and importer debt — paid in real time, no manual reconciliation.' },
  { n: '06', title: 'Credit line reopens immediately', body: 'Because debt was paid fast, the importer can reorder right away. The cycle repeats, faster each time.' },
  { n: '07', title: 'The lender sees every step', body: 'Capital is visible as inventory the whole way through — not handed over and hoped for.' },
];

const stakeholders = [
  {
    icon: Landmark,
    title: 'For Lenders',
    pain: 'Cash dispersal is invisible. You fund it and hope.',
    gain: 'Watch capital become inventory, inventory become sales, sales become repayment — in real time.',
  },
  {
    icon: Ship,
    title: 'For Importers',
    pain: 'No collateral means no bank loan. Loan apps want 36% on a timeline too short to work with.',
    gain: 'Credit tied to visible, trackable inventory — and a line that reopens the moment you repay.',
  },
  {
    icon: ShoppingBag,
    title: 'For Retail Customers',
    pain: 'Premium goods, no way to spread the cost.',
    gain: 'Buy now, pay later — funded by a system that already trusts the supply chain behind it.',
  },
];

const metrics = [
  { icon: TrendingDown, value: '~40% → near-zero', label: 'Lender default risk', note: '(modeled)' },
  { icon: RefreshCw, value: '3x', label: 'Importer reorder frequency', note: '(targeted)' },
  { icon: Eye, value: '15–20%', label: 'Retail price reduction', note: '(projected)' },
];

export default function CrediTradeDemo() {
  return (
    <div className="min-h-screen bg-[#070B14] text-[#E6EAF2] antialiased">
      {/* Concept notice */}
      <div className="border-b border-[#1E293B] bg-[#0B1120] px-6 py-2.5 text-center">
        <p className="text-xs text-[#8B95A8]">
          This is a concept preview. CrediTrade has not been built yet —{' '}
          <Link to="/ventures/creditrade" className="text-[#38BDF8] hover:underline">
            read the full case study
          </Link>
          .
        </p>
      </div>

      {/* Header */}
      <header className="border-b border-[#1E293B]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#3B82F6]">
              <Landmark className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight">CrediTrade</span>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-[#8B95A8] md:flex">
            <a href="#how-it-works" className="hover:text-[#E6EAF2] transition-colors">How It Works</a>
            <a href="#stakeholders" className="hover:text-[#E6EAF2] transition-colors">Who It's For</a>
            <a href="#impact" className="hover:text-[#E6EAF2] transition-colors">Projected Impact</a>
          </nav>
          <a
            href="#how-it-works"
            className="rounded-lg bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3B82F6]/90"
          >
            See the Model
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#1E293B] px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.12),_transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#0B1120] px-4 py-1.5 text-xs font-medium text-[#8B95A8]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
              Capital that stays visible, end to end
            </span>
            <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
              Make capital <span className="text-[#38BDF8]">impossible to lose track of.</span>
            </h1>
            <p className="mx-auto max-w-xl text-lg text-[#8B95A8]">
              CrediTrade turns importer financing into a closed loop — capital becomes inventory,
              inventory becomes sales, sales become repayment. Every step visible, to everyone who
              needs to see it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-b border-[#1E293B] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#38BDF8]">The Problem</p>
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Three problems, kept separate by design.</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-[#8B95A8]">
              A lender who can't see where money goes charges 36% to protect against the risk.
              An importer with no collateral can't get a loan at any reasonable rate. A retail
              customer wants goods they can't afford upfront. Traditional finance solves none of
              these together — so all three stay expensive, slow, and disconnected.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-b border-[#1E293B] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#38BDF8]">How It Works</p>
            <h2 className="mb-12 text-3xl font-bold md:text-4xl">One loop. Capital never goes dark.</h2>
          </motion.div>

          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex gap-6 border-t border-[#1E293B] py-6"
              >
                <span className="w-10 flex-shrink-0 font-mono text-sm text-[#38BDF8]">{step.n}</span>
                <div>
                  <p className="mb-1 font-medium text-[#E6EAF2]">{step.title}</p>
                  <p className="text-sm text-[#8B95A8]">{step.body}</p>
                </div>
              </motion.div>
            ))}
            <div className="border-t border-[#1E293B]" />
          </div>
        </div>
      </section>

      {/* Stakeholders */}
      <section id="stakeholders" className="border-b border-[#1E293B] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#38BDF8]">Who It's For</p>
            <h2 className="mb-12 text-3xl font-bold md:text-4xl">Three sides of the same loop.</h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {stakeholders.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6"
              >
                <s.icon className="mb-4 h-6 w-6 text-[#38BDF8]" />
                <h3 className="mb-4 font-semibold text-[#E6EAF2]">{s.title}</h3>
                <p className="mb-3 text-sm text-[#8B95A8]">
                  <span className="text-[#F87171]">Today: </span>{s.pain}
                </p>
                <p className="text-sm text-[#8B95A8]">
                  <span className="text-[#34D399]">With CrediTrade: </span>{s.gain}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projected impact */}
      <section id="impact" className="border-b border-[#1E293B] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#38BDF8]">Projected Impact</p>
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">What the model predicts.</h2>
            <p className="mb-12 text-sm text-[#8B95A8]">
              Modeled outcomes from the system design — not measured results from a live product.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-3">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-xl border border-[#1E293B] bg-[#0B1120] p-6"
              >
                <m.icon className="mb-4 h-5 w-5 text-[#38BDF8]" />
                <p className="mb-1 text-2xl font-bold text-[#E6EAF2]">{m.value}</p>
                <p className="mb-1 text-sm font-medium text-[#E6EAF2]">{m.label}</p>
                <p className="text-xs text-[#8B95A8]">{m.note}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Warehouse className="mx-auto mb-6 h-8 w-8 text-[#38BDF8]" />
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">This is the architecture, not a pitch.</h2>
            <p className="mb-8 text-[#8B95A8]">
              CrediTrade is a system I designed to solve a real, unsolved constraint — even
              before a line of code ships. If you want to see the reasoning behind it in full:
            </p>
            <Link
              to="/ventures/creditrade"
              className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3 font-medium text-white transition-colors hover:bg-[#3B82F6]/90"
            >
              Read the full case study
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1E293B] px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-[#8B95A8] sm:flex-row">
          <p>A concept designed by Jeremiah Adeyemi.</p>
          <Link
            to="/ventures"
            className="inline-flex items-center gap-1.5 hover:text-[#E6EAF2] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to portfolio
          </Link>
        </div>
      </footer>
    </div>
  );
}
