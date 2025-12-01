import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, BookOpen, Rocket, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Target,
    title: 'STRATEGIZE',
    subtitle: 'Personal Brand & Career Pivot Consulting',
    description: 'For the professional who feels stuck and needs clarity. We uncover your unique value proposition at the intersection of your skills, story, and the AI-shaped market.',
    outcome: 'Clarity on your niche, a compelling story, and a concrete move-forward strategy.',
    color: 'accent',
  },
  {
    icon: BookOpen,
    title: 'LEARN',
    subtitle: 'Structured AI & Digital Skills Training',
    description: 'For the professional who needs practical, future-proof skills. Follow curated learning paths aligned with your career goals—not random tutorials.',
    outcome: 'Real competence with AI and digital tools that directly increase your market value.',
    color: 'primary',
  },
  {
    icon: Rocket,
    title: 'BUILD',
    subtitle: 'Personalized Growth Programs (BuildWithJA)',
    description: 'For the professional ready to execute and ship. Join a cohort of like-minded builders focused on tangible outcomes.',
    outcome: 'Accountability, community, and a portfolio of proof that sets you apart.',
    color: 'accent',
  },
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="section-padding bg-muted" ref={ref}>
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            From Clarity to Action:{' '}
            <span className="text-accent">Ways to Build with Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Once you've worked through the Blueprint and you're ready for deeper implementation, 
            here's how I help professionals like you bridge the gap between where you are and where you need to be.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
              className="group"
            >
              <div className="card-elevated h-full flex flex-col">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <service.icon className="h-7 w-7 text-accent" />
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold text-accent uppercase tracking-wider mb-1">
                  {service.title}
                </h3>
                <h4 className="text-xl font-semibold text-foreground mb-4">
                  {service.subtitle}
                </h4>

                {/* Description */}
                <p className="text-muted-foreground mb-6 flex-grow">
                  {service.description}
                </p>

                {/* Outcome */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm">
                    <span className="font-semibold text-foreground">Outcome: </span>
                    <span className="text-muted-foreground">{service.outcome}</span>
                  </p>
                </div>

                {/* CTA Arrow */}
                <div className="mt-4 flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition-all">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
