import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Compass, Users, Lightbulb, ArrowRight } from 'lucide-react';

const shifts = [
  {
    icon: Compass,
    from: 'Passive Employee',
    to: 'Active Strategist',
    description: 'Stop waiting for a job description to define your worth. Identify your unique intersection of skills—your zone of genius. Position yourself as the solution, not just another CV in the stack.',
    microStep: 'Write your 10-Year Question: "In 2035, what kind of value do I want to be known for?" Circle one capability you want to build roots in.',
  },
  {
    icon: Users,
    from: 'Isolated Learner',
    to: 'Community Builder',
    description: 'You can\'t keep up with this pace of change alone. Your network is your collective intelligence. Communities accelerate your growth far faster than solitary study.',
    microStep: 'Choose one community (online or offline) you\'ll intentionally contribute to weekly around your future-proof skillset.',
  },
  {
    icon: Lightbulb,
    from: 'Consumer',
    to: 'Creator',
    description: 'Don\'t just consume technology; create with it. Building a personal brand isn\'t vanity—it\'s visibility. It\'s how you demonstrate your value and establish authority in your niche.',
    microStep: 'Publish one small piece of insight this week—a LinkedIn post, a short thread, or a 2-minute video.',
  },
];

export function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const scrollToOffer = () => {
    document.querySelector('#offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="solution" className="section-padding bg-background" ref={ref}>
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            The Professional Builder Framework:{' '}
            <span className="text-accent">3 Shifts to Career Agency</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            You don't need to learn every new AI tool. You need a foundation that makes you 
            antifragile—so change doesn't break you; it builds you. I call that foundation{' '}
            <strong className="text-foreground">Professional Agency</strong>.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {shifts.map((shift, index) => (
            <motion.div
              key={shift.to}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
              className="card-elevated flex flex-col h-full"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <shift.icon className="h-6 w-6 text-accent" />
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                  Shift {index + 1}
                </div>
              </div>

              {/* Transformation */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm text-muted-foreground line-through">{shift.from}</span>
                <ArrowRight className="h-4 w-4 text-accent" />
                <span className="text-lg font-bold text-foreground">{shift.to}</span>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-6 flex-grow">
                {shift.description}
              </p>

              {/* Micro-Step */}
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">
                  Today's Micro-Step
                </p>
                <p className="text-sm text-foreground">
                  {shift.microStep}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bridge CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center"
        >
          <p className="text-lg text-muted-foreground mb-6">
            These are the same shifts I unpack in my Builder framework. 
            I've turned them into a practical starting guide just for professionals like you.
          </p>
          <button onClick={scrollToOffer} className="btn-primary">
            Send Me the Professional Builder's Blueprint
          </button>
        </motion.div>
      </div>
    </section>
  );
}
