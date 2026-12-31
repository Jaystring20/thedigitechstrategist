import { motion } from 'framer-motion';
import { useSectionInView } from '@/hooks/useSectionInView';
import { ArrowRight } from 'lucide-react';

export function FinalCTASection() {
  const { ref, isInView } = useSectionInView();

  const scrollToOffer = () => {
    document.querySelector('#offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section-padding bg-[hsl(var(--background))] relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-20" />
      
      <div className="container-narrow relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            The Future Won't Wait.{' '}
            <span className="text-[hsl(var(--accent))]">Start Building Your Agency This Week.</span>
          </h2>
          
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Every day you delay is another day the gap widens. Another day fear dictates your career choices. 
            Another day you leave your potential unexpressed. You can keep hoping things will "stabilize" (they won't). 
            Or you can decide to build the agency, skills, and brand that make you indispensable.
          </p>

          <p className="text-xl font-semibold text-white mb-8">
            You're not just a consumer of careers.{' '}
            <span className="text-[hsl(var(--accent))]">You're a builder of one.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={scrollToOffer}
              className="btn-primary text-lg animate-pulse-glow"
            >
              Get the Professional Builder's Blueprint (Free)
            </button>
          </div>

          <p className="mt-6 text-sm text-white/60">
            Not ready for 1:1 work yet?{' '}
            <button
              onClick={scrollToOffer}
              className="text-[hsl(var(--accent))] hover:text-[hsl(var(--accent))] underline inline-flex items-center gap-1"
            >
              Join BuildWithJA Insights
              <ArrowRight className="h-3 w-3" />
            </button>{' '}
            for weekly stories, frameworks, and tools.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
