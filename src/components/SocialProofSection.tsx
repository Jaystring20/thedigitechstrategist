import { motion, useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { Building, Users2, Award, Sparkles, Quote, Linkedin } from 'lucide-react';

const credibilityPoints = [
  {
    icon: Building,
    title: 'Founder, The Digital Creatives Hub',
    description: 'Built an ecosystem connecting creatives to opportunities, resources, and digital skills.',
  },
  {
    icon: Users2,
    title: 'Partner, AI Peers',
    description: 'Co-leading structured AI learning initiatives equipping professionals for the AI age.',
  },
  {
    icon: Award,
    title: 'Empowered 4,000+ Individuals',
    description: 'Through workshops, mentorship, and community programs across Africa and beyond.',
  },
  {
    icon: Sparkles,
    title: 'Multi-Domain Expertise',
    description: 'Bridging technology, creativity, community building, and strategy into one integrated practice.',
  },
];

const testimonials = [
  {
    quote: "Before working with Jeremiah, I was overwhelmed by the noise of the tech world. He helped me clarify my unique value and build a brand that actually represents me. I now approach my career with confidence and strategy.",
    name: 'Sarah K.',
    title: 'Marketing Strategist',
  },
  {
    quote: "The structured learning approach at AI Peers, guided by Jeremiah, was a game-changer. I didn't just learn AI tools—I learned how to apply them strategically to my workflow. I'm now more productive and more valuable at work than ever.",
    name: 'David O.',
    title: 'Data Analyst',
  },
];

export function SocialProofSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    // Load LinkedIn badge script
    const script = document.createElement('script');
    script.src = 'https://platform.linkedin.com/badges/js/profile.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector('script[src="https://platform.linkedin.com/badges/js/profile.js"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Proven Impact across the{' '}
            <span className="text-accent">Digital Ecosystem</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I don't just talk about the future of work—I build in it.
          </p>
        </motion.div>

        {/* LinkedIn Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-16"
        >
          <div className="badge-base LI-profile-badge" data-locale="en_US" data-size="large" data-theme="dark" data-type="HORIZONTAL" data-vanity="jeremiah-adeyemi-b623b1100" data-version="v1">
            <a className="badge-base__link LI-simple-link" href="https://www.linkedin.com/in/jeremiah-adeyemi-b623b1100?trk=profile-badge" target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors">
                <Linkedin className="h-5 w-5" />
                Connect on LinkedIn
              </span>
            </a>
          </div>
        </motion.div>

        {/* Credibility Points */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {credibilityPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="text-center p-6 rounded-xl bg-muted hover:bg-muted/70 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <point.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{point.title}</h3>
              <p className="text-sm text-muted-foreground">{point.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            What Others Are Saying
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="card-elevated relative"
              >
                <Quote className="absolute top-6 right-6 h-10 w-10 text-accent/20" />
                <p className="text-foreground mb-6 relative z-10 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-lg font-bold text-accent">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
