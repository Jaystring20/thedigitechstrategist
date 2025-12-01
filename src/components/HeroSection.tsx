import { motion } from 'framer-motion';
import { ArrowDown, Check } from 'lucide-react';
import profileImage from '@/assets/jeremiah-profile.png';

const trustPoints = [
  'Trusted by 4,000+ Professionals',
  'Partner at AI Peers',
  'Founder, The Digital Creatives Hub & BuildWithJA',
];

export function HeroSection() {
  const scrollToOffer = () => {
    document.querySelector('#offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center bg-[hsl(222,75%,8%)] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
      
      <div className="container-wide relative z-10 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[hsl(40,95%,50%)] font-medium text-sm md:text-base uppercase tracking-wider mb-4"
            >
              For Multi-Domain Professionals Navigating the AI Economy
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Are You About to Be{' '}
              <span className="text-[hsl(40,95%,50%)]">Displaced by AI?</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-white/90 font-medium mb-4"
            >
              Don't Just Survive the Future of Work—Define It.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-white/70 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Build the Agency, Skills, and Personal Brand to Become Indispensable in the AI Age. 
              AI isn't just changing how we work—it's redefining who gets to work.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <button
                onClick={scrollToOffer}
                className="btn-primary text-lg animate-pulse-glow"
              >
                Get the Professional Builder's Blueprint (Free)
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-sm text-white/60 mb-8"
            >
              A 7-day mini-guide to start building career agency in the AI age.
            </motion.p>

            {/* Trust Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-white/70"
            >
              {trustPoints.map((point, index) => (
                <span key={index} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[hsl(40,95%,50%)]" />
                  {point}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative Ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 blur-xl" />
              
              {/* Image Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-accent/30">
                <img
                  src={profileImage}
                  alt="Jeremiah Adeyemi - The DigiTech Strategist"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[hsl(40,95%,50%)] text-[hsl(222,75%,10%)] px-4 py-2 rounded-full font-semibold text-sm shadow-lg">
                #1 DigiTech Strategist
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <button
            onClick={() => document.querySelector('#pain')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors"
          >
            <span className="text-xs uppercase tracking-wider">Scroll</span>
            <ArrowDown className="h-5 w-5 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
