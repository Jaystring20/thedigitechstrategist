import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Sparkles, Rocket } from 'lucide-react';

export function HomeCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const scrollToOffer = () => {
    document.querySelector('#offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20" ref={ref}>
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-[hsl(222,75%,10%)] p-12 md:p-16 text-center"
        >
          {/* Tech Grid Background */}
          <div className="absolute inset-0 hero-grid opacity-20" />
          
          {/* Gradient Orbs */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/30 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
          
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
            >
              <Rocket className="w-4 h-4 text-[hsl(40,95%,50%)]" />
              <span className="text-[hsl(40,95%,50%)] font-medium text-sm">Start Building Today</span>
            </motion.div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to Take Control of <span className="text-[hsl(40,95%,50%)]">Your Future?</span>
            </h2>
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              The AI age won't wait for anyone. Start building your agency today with the free 
              Professional Builder's Blueprint and join a community of forward-thinking builders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={scrollToOffer}
                className="inline-flex items-center justify-center px-8 py-4 bg-[hsl(40,95%,50%)] text-[hsl(222,75%,10%)] font-semibold rounded-xl hover:bg-[hsl(40,95%,55%)] transition-all duration-300 hover:scale-105 shadow-lg shadow-[hsl(40,95%,50%)]/25"
              >
                Get Your Free Blueprint
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <a
                href="https://www.linkedin.com/in/jeremiah-adeyemi-b623b1100/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                Let's Connect
                <Sparkles className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
