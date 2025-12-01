import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertTriangle, Target, Clock, Shield } from 'lucide-react';

const painPoints = [
  {
    icon: AlertTriangle,
    title: 'You Feel Stuck',
    description: 'You know you need to evolve, but the path forward is foggy. There\'s too much noise, too many "must-learn" tools, and zero clarity on what actually matters for your career.',
  },
  {
    icon: Target,
    title: 'You Feel Undervalued',
    description: 'You have multi-domain interests—tech, creativity, strategy, community—but you\'re stuck in a narrow box that feels increasingly fragile.',
  },
  {
    icon: Clock,
    title: 'You Fear Irrelevance',
    description: 'You see younger, tech-native professionals entering the workforce, or peers who seem to have effortlessly "figured out" the new landscape. You worry your hard-earned experience is depreciating.',
  },
  {
    icon: Shield,
    title: 'You Lack a Safety Net',
    description: 'You\'re relying on an employer to define your value and secure your future. In an age of rapid disruption, that\'s the riskiest strategy of all.',
  },
];

export function PainSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pain" className="section-padding bg-muted" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            The Silent Career Killer Isn't AI—
            <span className="text-destructive">It's Inaction.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            You already see what's happening around you. Roles are being automated. 
            Skills that took years to master are becoming obsolete in months. 
            The "stable career path" you were promised no longer exists.
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-xl font-semibold text-foreground mb-8"
        >
          Does this sound familiar?
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="card-elevated group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center group-hover:bg-destructive/20 transition-colors">
                  <point.icon className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center bg-card rounded-xl p-8 border border-border"
        >
          <p className="text-lg text-foreground mb-4">
            <strong>Here's the brutal reality:</strong> If you keep doing what you've always done, 
            you won't just stay where you are—you'll fall behind.
          </p>
          <p className="text-xl font-semibold text-foreground">
            The gap between the <span className="text-destructive">displaced</span> and the{' '}
            <span className="text-accent">indispensable</span> is widening every day.
          </p>
          <p className="mt-4 text-2xl font-bold text-foreground">
            Which side are you building toward?
          </p>
        </motion.div>
      </div>
    </section>
  );
}
