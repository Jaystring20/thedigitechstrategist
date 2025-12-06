import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  AlertTriangle, 
  TrendingDown, 
  Clock, 
  Users, 
  Zap, 
  Target,
  Brain,
  Compass
} from 'lucide-react';

const painPoints = [
  {
    icon: AlertTriangle,
    title: 'Fear of AI Displacement',
    description: 'Watching AI automate tasks you spent years mastering, unsure how to stay relevant.',
    audience: 'Professionals',
  },
  {
    icon: TrendingDown,
    title: 'Career Stagnation',
    description: 'Feeling stuck in roles that no longer challenge or excite you, with no clear path forward.',
    audience: 'Professionals',
  },
  {
    icon: Clock,
    title: 'Digital Transformation Paralysis',
    description: 'Knowing you need to adopt AI but overwhelmed by where to start or which tools to choose.',
    audience: 'Business Owners',
  },
  {
    icon: Zap,
    title: 'Competitive Pressure',
    description: 'Watching competitors leverage AI while your business falls behind in efficiency and innovation.',
    audience: 'Business Owners',
  },
  {
    icon: Brain,
    title: 'Curriculum Gaps',
    description: 'Struggling to integrate AI and emerging tech into existing teaching frameworks.',
    audience: 'Educators',
  },
  {
    icon: Users,
    title: 'Student Preparedness',
    description: 'Worrying whether your students will be ready for an AI-driven workforce.',
    audience: 'Educators',
  },
];

export function HomePainSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pain" className="section-padding bg-muted/30" ref={ref}>
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 mb-6"
          >
            <Compass className="w-4 h-4 text-destructive" />
            <span className="text-destructive font-medium text-sm">The Challenge</span>
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            The AI Age is Here. <span className="text-primary">Are You Ready?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you're a professional, business owner, or educator, the rapid advancement of AI 
            is creating new challenges that demand new solutions.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="group relative bg-card border border-border rounded-xl p-6 hover:border-destructive/30 transition-all duration-300"
            >
              <div className="absolute top-4 right-4">
                <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
                  {point.audience}
                </span>
              </div>
              <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                <point.icon className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="font-semibold text-foreground mb-2 pr-16">{point.title}</h3>
              <p className="text-sm text-muted-foreground">{point.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-12 text-lg text-muted-foreground"
        >
          Sound familiar? <span className="text-foreground font-medium">You're not alone.</span> And there's a way forward.
        </motion.p>
      </div>
    </section>
  );
}
