import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Building, Sparkles } from 'lucide-react';
import jeremiahProfile from '@/assets/jeremiah-profile.png';

const highlights = [
  {
    icon: Building,
    label: 'Founder, The Digital Creatives Hub',
  },
  {
    icon: Users,
    label: 'Partner, AI Peers',
  },
  {
    icon: Award,
    label: '500+ Professionals Guided',
  },
];

export function AboutPreviewSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl transform rotate-6" />
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl transform -rotate-3 blur-sm" />
              
              {/* Image */}
              <img
                src={jeremiahProfile}
                alt="Jeremiah Adeyemi - The DigiTech Strategist"
                className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl"
              />
              
              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 z-20"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-4 py-2 rounded-xl font-semibold text-sm shadow-lg flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  #1 DigiTech Strategist
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Meet Your Strategist
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              Hi, I'm Jeremiah — <span className="text-primary">The DigiTech Strategist</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6">
              I help professionals and businesses navigate the AI age with clarity, 
              strategy, and purpose. My mission is simple: empower builders to create 
              meaningful impact in an increasingly digital world.
            </p>
            
            <p className="text-muted-foreground mb-8">
              The world doesn't need more consumers. It needs builders. Everything I do 
              is guided by this core belief — <span className="text-foreground font-medium">Building Agency. Bridging Gaps. Empowering Growth.</span>
            </p>

            {/* Highlights */}
            <div className="flex flex-wrap gap-4 mb-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg"
                >
                  <item.icon className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">{item.label}</span>
                </motion.div>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors group"
            >
              Learn More About Me
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
