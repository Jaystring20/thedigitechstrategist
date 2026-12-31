import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import sentraOverview from '@/assets/portfolio/sentra-overview.webp';
import sentraInsights from '@/assets/portfolio/sentra-insights.webp';
import sentraEvidence from '@/assets/portfolio/sentra-evidence.webp';

/**
 * Sentra is a capstone prototype. Every figure and screenshot here comes from
 * its built-in sample dataset, not real customers, and the page says so.
 */

const steps = [
  { title: 'Collect', description: 'A customer email gets a "Feedback" label in Gmail. An n8n workflow checks for new ones every minute.' },
  { title: 'Understand', description: 'Gemini reads each email and returns the sentiment, theme, specific issue, severity and a one-sentence summary.' },
  { title: 'Organise', description: 'The result is saved as one row in a Google Sheet that anyone on the team can open, check and correct.' },
  { title: 'Act', description: 'The Sentra dashboard reads the sheet and shows how customers feel, which problems are growing and what needs attention first.' },
];

const decisions = [
  {
    title: 'AI reads the emails. Plain rules find the patterns.',
    description: 'Gemini interprets each message. Trends and alerts come from fixed rules, such as "at least three reports, and 1.5 times more than the previous period". The same data always gives the same answer, and anyone can check why an alert fired.',
  },
  {
    title: 'Every insight shows its evidence.',
    description: 'Next to a claim like "Slow support response time is becoming more frequent" is a button that opens the emails behind it. A manager can go from the headline to the customer\'s exact words.',
  },
  {
    title: 'A failed analysis never loses an email.',
    description: 'If Gemini is unavailable or returns something unusable, the email is still saved and marked "Unclassified" for a person to review.',
  },
  {
    title: 'A spreadsheet as the database.',
    description: 'A Google Sheet suits this scale and a non-technical team. The dashboard can also read from Supabase when a business outgrows it.',
  },
];

const Shot = ({ src, alt, caption }: { src: string; alt: string; caption: string }) => (
  <figure>
    <img src={src} alt={alt} width={1920} height={1200} className="h-auto w-full rounded-lg border border-border" />
    <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
  </figure>
);

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function SentraCase() {
  return (
    <Layout>
      {/* Back Link */}
      <div className="border-b border-border bg-background">
        <div className="container-wide max-w-5xl pt-28 pb-6">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative border-b border-border bg-background pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="container-wide max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <p className="text-sm text-muted-foreground">Case Study</p>
              <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                Capstone Project · Working Prototype
              </span>
            </div>
            <h1 className="display text-[clamp(3rem,8vw,8.5rem)] mb-8">Sentra</h1>
            <p className="text-xl text-muted-foreground font-semibold tracking-[-0.03em] mb-4">
              Turning customer emails into decisions: what customers keep complaining about, and the emails that prove
              it.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Built with n8n, Gmail, Gemini, Google Sheets, React and TypeScript
            </p>
            <Shot
              src={sentraOverview}
              alt="Sentra overview dashboard with feedback totals, a trend chart and a sentiment breakdown"
              caption="The overview: how customers feel and what they talk about most. Sample data."
            />
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section className="relative border-b border-border bg-muted/20 py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div {...reveal}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">The Problem: Nobody Is Counting</h2>
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Customer feedback usually arrives one email at a time. Someone reads it, replies and moves on. One late
                reply looks like a one-off. Thirty of them in a month is a serious problem, but nobody sees the thirty
                because nobody is counting.
              </p>
              <p className="border-l-2 border-accent pl-6 text-foreground font-semibold tracking-[-0.03em] italic">
                Could a small business get that wider view from tools it already uses, starting with its inbox?
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* System */}
      <section className="relative border-b border-border bg-background py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div {...reveal}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">The System I Designed</h2>
            <ol className="space-y-6">
              {steps.map((item, index) => (
                <li key={item.title} className="border-t border-border pt-6 flex gap-6">
                  <span className="text-2xl font-semibold tracking-[-0.03em] text-accent flex-shrink-0 w-8">{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>

      {/* Decisions */}
      <section className="relative border-b border-border bg-muted/20 py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div {...reveal}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">The Decisions That Mattered</h2>
            <div className="space-y-8">
              {decisions.map((item) => (
                <div key={item.title} className="border-t border-border pt-6">
                  <h3 className="text-lg font-medium text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Example */}
      <section className="relative border-b border-border bg-background py-16 md:py-20">
        <div className="container-wide max-w-5xl">
          <motion.div {...reveal}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground mb-8">Seeing It Work</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-10">
              I tested the idea with sample data for a fictional store. Reports of slow support replies climb from 3 to
              30 between one 30-day period and the next. Sentra flags the trend, raises an alert and links to all 30
              messages.
            </p>
            <div className="space-y-10">
              <Shot
                src={sentraInsights}
                alt="Sentra insights page showing slow support response time as an emerging trend"
                caption="Sentra flags what is changing. Sample data."
              />
              <Shot
                src={sentraEvidence}
                alt="A side panel listing the customer messages behind the slow support insight"
                caption="One click opens the messages behind it. Sample data."
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Next */}
      <section className="relative bg-background py-16 md:py-24">
        <div className="container-wide max-w-5xl">
          <motion.div {...reveal} className="bg-muted/30 border border-border rounded-lg p-8 md:p-12">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-foreground mb-6">What I Would Do Next</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Before using it with real customer data, I would add user logins and private data access. I would also
              check Gemini's labels against a set of emails labelled by people, to measure how accurate it is.
            </p>
          </motion.div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-medium"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to portfolio
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
