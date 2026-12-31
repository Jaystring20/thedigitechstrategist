import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function SentraCaseTeaser() {
  return (
    <section className="section-padding border-b border-border bg-background">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <span className="h-px w-8 bg-accent" />
            Applied AI case study
          </span>
          <h2 className="mb-4 text-3xl md:text-4xl font-bold text-foreground">
            Sentra: turning customer email into decisions
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            A feedback intelligence engine I built as my capstone. An AI model reads every customer
            email and returns themes, issues and severity, and a dashboard shows the patterns and
            traces each one back to the original messages.
          </p>
          <Link
            to="/ventures/sentra"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Read the case study
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
