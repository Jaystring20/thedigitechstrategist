import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Building2, GraduationCap } from 'lucide-react';
import { useSectionInView } from '@/hooks/useSectionInView';

/**
 * The existing three-audience consulting funnel, preserved but demoted:
 * it now sits below the product positioning rather than leading the page,
 * and drops the shimmer/glow treatment in favour of a plain card.
 */
const paths = [
  {
    icon: Briefcase,
    title: "I'm a Professional",
    description: 'Future-proof your career and thrive in the AI age',
    to: '/professionals',
  },
  {
    icon: Building2,
    title: "I'm a Business Owner",
    description: 'Transform your business with AI-powered strategies',
    to: '/business',
  },
  {
    icon: GraduationCap,
    title: "I'm an Educator",
    description: 'Empower your teaching with AI-enhanced learning',
    to: '/educators',
  },
];

export function AudiencePaths() {
  const { ref, isInView } = useSectionInView();

  return (
    <section ref={ref} className="section-padding border-b border-border">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <h2 className="mb-3 text-2xl md:text-3xl font-bold text-foreground">
            Advisory work
          </h2>
          <p className="text-muted-foreground">
            Alongside building products, I advise professionals, businesses, and
            educators navigating the same shift.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-3">
          {paths.map((path, index) => (
            <motion.div
              key={path.to}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * index }}
            >
              <Link
                to={path.to}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/50"
              >
                <path.icon className="mb-4 h-6 w-6 text-accent" />
                <h3 className="mb-2 font-semibold text-foreground">{path.title}</h3>
                <p className="mb-4 flex-1 text-sm text-muted-foreground">
                  {path.description}
                </p>
                <span className="inline-flex items-center text-sm font-medium text-accent">
                  Explore
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
