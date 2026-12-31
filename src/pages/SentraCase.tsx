import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';

const pipeline = ['Customer email', 'Gmail', 'n8n', 'Gemini analysis', 'Google Sheet', 'Sentra dashboard'];

const decisions = [
  {
    title: 'A fixed vocabulary for themes and issues',
    body: 'The model is asked to reuse a set of themes (Delivery, Customer Support, Pricing & Billing and so on) and to name issues in a consistent format. Without that, the same complaint arrives under twenty labels and no pattern can form. The dashboard also cleans up casing, score scales and synonyms, so imperfect AI output still renders correctly.',
  },
  {
    title: 'Failure never loses a message',
    body: 'If the AI call fails after retries, the email still flows through. Its row is saved as Unclassified instead of being dropped, so a bad model response never silently removes feedback from the record.',
  },
  {
    title: 'Re-runs never duplicate rows',
    body: 'Each row is keyed on the Gmail message id, so the workflow can be re-run or retried without creating duplicate feedback. Processed emails are marked read so the trigger never picks them up again.',
  },
  {
    title: 'Explainable insights, not a black box',
    body: 'Pattern detection is rule-based and runs over the stored AI output. An issue is "emerging" when it has at least three reports and grew at least 1.5× against the comparison window. Every insight and alert keeps the ids of the records it came from, so any number on the dashboard can be traced back to the original emails.',
  },
];

const screens = [
  ['Overview', 'Pipeline status, KPI cards against the previous period, feedback trend, sentiment breakdown and top themes.'],
  ['Feedback', 'Search, filters, sorting, CSV export and a detail panel with the original message, the AI analysis and a processing trail.'],
  ['AI Insights', 'Emerging trends, recurring problems, positive and risk signals, each with a supporting quote and a link to the records behind it.'],
  ['Sentiment and Themes', 'Sentiment over time, and theme cards that show mentions, share, sentiment and trend.'],
  ['Issues and Alerts', 'Rule-based alerts with their evidence, and an issue table with an editable status: New, Investigating, Monitoring, Resolved.'],
  ['Analytics', 'Volume, sentiment and theme trends, issue frequency and feedback by weekday or hour, at daily, weekly or monthly granularity.'],
];

export default function SentraCase() {
  return (
    <Layout>
      {/* Back Link */}
      <div className="border-b border-border bg-background">
        <div className="container-wide max-w-3xl pt-28 pb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="relative border-b border-border bg-background pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="container-wide max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">Case Study · Applied AI</p>
            <h1 className="text-5xl md:text-6xl font-light leading-[1.1] text-foreground mb-8">
              Sentra
            </h1>
            <p className="text-xl text-muted-foreground font-light mb-8">
              A feedback intelligence engine that turns customer email into themes, alerts and decisions.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {['Applied AI', 'Gemini', 'n8n', 'Google Sheets', 'React', 'TypeScript'].map((tag) => (
                <span key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
            <a
              href="https://github.com/Jaystring20/sentra_dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              View the code on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-16 border-b border-border">
        <div className="container-wide max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground mb-4">The problem</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Customer feedback arrives as email, one message at a time. Each message gets read,
            maybe answered, and then forgotten. Nobody sees that the same complaint has doubled
            in a month, or that a billing problem has become critical for a handful of customers.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Sentra was built as my capstone to close that gap: every email becomes a structured,
            analysed record, and the records become a picture of what customers are saying and
            what needs attention.
          </p>
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-16 border-b border-border bg-muted/30">
        <div className="container-wide max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground mb-4">The pipeline</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The automation and the dashboard are separate on purpose. n8n receives each email, asks
            the model to analyse it and appends one structured row to a Google Sheet. Sentra reads
            those rows, aggregates them and presents them.
          </p>
          <ol className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
            {pipeline.map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                <span className="rounded-lg border border-border bg-background px-4 py-2 text-sm text-foreground">
                  {step}
                </span>
                {index < pipeline.length - 1 && (
                  <span className="hidden text-muted-foreground md:inline" aria-hidden="true">→</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Applied AI decisions */}
      <section className="py-16 border-b border-border">
        <div className="container-wide max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground mb-4">The applied-AI decisions</h2>
          <p className="text-muted-foreground leading-relaxed mb-10">
            Most of the work was not calling a model. It was deciding what the model should return,
            what happens when it fails and how its output stays trustworthy enough to act on.
          </p>
          <div className="flex flex-col gap-8">
            {decisions.map((decision) => (
              <div key={decision.title}>
                <h3 className="text-lg font-semibold text-foreground mb-2">{decision.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{decision.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section className="py-16 border-b border-border bg-muted/30">
        <div className="container-wide max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground mb-4">The dashboard</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The date range (7 days, 30 days, 90 days or all time) applies to every page, and trends
            compare the selected range with the period just before it.
          </p>
          <dl className="grid gap-6 md:grid-cols-2">
            {screens.map(([name, description]) => (
              <div key={name} className="border-t border-border pt-4">
                <dt className="font-semibold text-foreground mb-1">{name}</dt>
                <dd className="text-sm text-muted-foreground leading-relaxed">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Status and limits */}
      <section className="py-16 border-b border-border">
        <div className="container-wide max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Where it stands</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Sentra runs on a built-in demo dataset of about 120 days of realistic feedback, with
            patterns built in, so the full dashboard can be explored without a live inbox. The live
            pipeline is wired to a Google Sheet, and status changes made in the dashboard are written
            back to it.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            It is not yet production-ready for real customer data. The Apps Script endpoint is
            readable by anyone who has its URL, and that needs hardening before it holds live
            customer records. I have not measured business outcomes from it, and this page does not
            claim any.
          </p>
        </div>
      </section>

      {/* Next */}
      <section className="py-16">
        <div className="container-wide max-w-3xl">
          <h2 className="text-2xl font-semibold text-foreground mb-4">What this shows</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Sentra is the applied-AI work behind my move into AI engineering: taking a model out of a
            demo, giving it a contract, handling its failures and putting its output in front of people
            who need to act on it.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/resume"
              className="inline-flex items-center rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              See my CV
            </Link>
            <Link
              to="/"
              className="inline-flex items-center rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
