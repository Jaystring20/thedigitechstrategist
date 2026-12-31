import { motion } from 'framer-motion';
import { ArrowDown, Check, Sparkles, Rocket, TrendingUp, Building2 } from 'lucide-react';
import profileImage from '@/assets/jeremiah-profile.png';

const trustPoints = [
  'Trusted by 100+ Businesses',
  'AI Strategy Consultant',
  'Digital Transformation Expert',
];

export function BusinessHeroSection() {
  const scrollToOffer = () => {
    document.querySelector('#business-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[hsl(var(--background))] dark:bg-[hsl(var(--background))]">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 hero-grid opacity-40" />
      
      {/* Gradient Mesh */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[hsl(35,95%,45%)] rounded-full hidden opacity-30 animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[hsl(var(--background))] rounded-full hidden opacity-25 animate-pulse-slow animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[hsl(160,70%,40%)] rounded-full hidden opacity-15 animate-pulse-slow animation-delay-4000" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            }}
            animate={{
              y: [null, -20, 20, -10, 10, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Scan Lines Effect */}
      <div className="absolute inset-0 scan-lines opacity-[0.02]" />
      
      {/* Top Gradient Fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background/20 to-transparent" />
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 hidden to-transparent" />

      <div className="container-wide relative z-10 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Business Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
            >
              <Building2 className="w-4 h-4 text-[hsl(var(--accent))]" />
              <span className="text-[hsl(var(--accent))] font-medium text-sm tracking-wide">
                For Business Owners Ready to Scale
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Transform Your Business{' '}
              <span className="relative">
                <span className="text-gradient-gold">for the AI Age</span>
                <motion.span
                  className="absolute -inset-1 bg-[hsl(var(--accent))]/20 hidden rounded-lg"
                  animate={{ opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-white/90 font-medium mb-4"
            >
              Don't Let Your Competitors Outpace You—
              <span className="text-[hsl(var(--accent))]">Lead the Market.</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-white/60 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Leverage AI-powered strategies to scale operations, boost efficiency, 
              and unlock new revenue streams. The future belongs to businesses that adapt.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <button
                onClick={scrollToOffer}
                className="group relative overflow-hidden btn-primary text-lg"
              >
                <span className="relative z-10">Book a Free Strategy Call</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(35,95%,45%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              <a 
                href="#business-services" 
                className="btn-secondary text-lg inline-flex items-center justify-center"
              >
                View Services
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-sm text-white/50 mb-8 flex items-center justify-center lg:justify-start gap-2"
            >
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              30-minute consultation • No obligation • Custom AI roadmap included
            </motion.p>

            {/* Trust Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-white/60"
            >
              {trustPoints.map((point, index) => (
                <span key={index} className="flex items-center gap-2 backdrop-blur-sm">
                  <Check className="h-4 w-4 text-[hsl(var(--accent))]" />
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
              {/* Outer Tech Ring */}
              <motion.div 
                className="absolute -inset-8 rounded-full border border-[hsl(var(--accent))]/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-[hsl(var(--accent))] rounded-full shadow-lg shadow-[hsl(var(--accent))]/50" />
              </motion.div>

              {/* Inner Tech Ring */}
              <motion.div 
                className="absolute -inset-4 rounded-full border border-white/10"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute bottom-0 left-1/2 w-2 h-2 -translate-x-1/2 translate-y-1/2 bg-white/50 rounded-full" />
              </motion.div>

              {/* Glow Effect */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-[hsl(var(--accent))]/30 via-transparent to-[hsl(160,70%,50%)]/20 hidden" />
              
              {/* Image Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--background))]/50 to-transparent z-10" />
                <img
                  src={profileImage}
                  alt="Jeremiah Adeyemi - Business Transformation Strategist"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Badge */}
              <motion.div 
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-[hsl(var(--accent))] blur-md opacity-50" />
                  <div className="relative bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(35,95%,55%)] text-[hsl(var(--background))] px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg flex items-center gap-2">
                    <Rocket className="w-4 h-4" />
                    Business Strategist
                  </div>
                </div>
              </motion.div>

              {/* Data Points */}
              <motion.div
                className="absolute -right-4 top-1/4 px-3 py-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md text-xs text-white/70"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-3 h-3 text-green-400" />
                  ROI Focused
                </div>
              </motion.div>

              <motion.div
                className="absolute -left-4 top-2/3 px-3 py-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md text-xs text-white/70"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[hsl(var(--accent))] rounded-full" />
                  100+ Businesses
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <button
            onClick={() => document.querySelector('#business-pain')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors group"
          >
            <span className="text-xs uppercase tracking-wider">Scroll</span>
            <div className="relative">
              <ArrowDown className="h-5 w-5 animate-bounce" />
              <div className="absolute inset-0 blur-sm bg-white/30 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
