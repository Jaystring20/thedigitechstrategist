import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, TrendingUp, Zap, Target, Users, BarChart3, Lightbulb, CheckCircle2 } from 'lucide-react';
import { Layout } from '@/components/Layout';

const Business = () => {
  const heroRef = useRef(null);
  const painRef = useRef(null);
  const solutionRef = useRef(null);
  const servicesRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const painInView = useInView(painRef, { once: true });
  const solutionInView = useInView(solutionRef, { once: true });
  const servicesInView = useInView(servicesRef, { once: true });

  const scrollToOffer = () => {
    document.querySelector('#business-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5" />
        
        <div className="container-wide relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              For Business Owners
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Transform Your Business
              <br />
              <span className="text-accent">for the AI Age</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
              Don't let your competitors outpace you. Leverage AI-powered strategies 
              to scale operations, boost efficiency, and unlock new revenue streams.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={scrollToOffer} className="btn-primary">
                Book a Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <a href="#business-services" className="btn-secondary">
                View Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pain Section */}
      <section ref={painRef} className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={painInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Challenges You're Facing
            </h2>
            <p className="text-lg text-muted-foreground">
              In a rapidly evolving digital landscape, businesses face unprecedented challenges.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Digital Transformation Paralysis',
                description: 'Overwhelmed by the pace of technological change and unsure where to start.',
              },
              {
                title: 'AI Implementation Gaps',
                description: 'Struggling to identify and implement AI solutions that deliver real ROI.',
              },
              {
                title: 'Talent & Skills Shortage',
                description: 'Difficulty finding and retaining talent with the right digital skills.',
              },
              {
                title: 'Operational Inefficiencies',
                description: 'Manual processes eating into margins and slowing down growth.',
              },
              {
                title: 'Competitive Pressure',
                description: 'Watching competitors adopt new technologies while you fall behind.',
              },
              {
                title: 'Data Underutilization',
                description: 'Sitting on valuable data but not leveraging it for strategic decisions.',
              },
            ].map((pain, index) => (
              <motion.div
                key={pain.title}
                initial={{ opacity: 0, y: 20 }}
                animate={painInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">{pain.title}</h3>
                <p className="text-muted-foreground">{pain.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section ref={solutionRef} className="py-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={solutionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Business Transformation Framework
            </h2>
            <p className="text-lg text-muted-foreground">
              A proven approach to modernizing your business for sustainable growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Assess & Strategize',
                description: 'Deep dive into your current operations, identify opportunities, and create a roadmap for AI integration.',
                points: ['Business process audit', 'AI readiness assessment', 'Strategic roadmap'],
              },
              {
                icon: Zap,
                title: 'Implement & Optimize',
                description: 'Deploy tailored AI solutions and optimize workflows for maximum efficiency and impact.',
                points: ['Tool selection & setup', 'Team training', 'Process automation'],
              },
              {
                icon: TrendingUp,
                title: 'Scale & Grow',
                description: 'Leverage data-driven insights to scale operations and unlock new growth opportunities.',
                points: ['Performance analytics', 'Continuous improvement', 'Growth acceleration'],
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={solutionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative bg-card border border-border rounded-2xl p-8"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-accent-foreground font-bold text-xl">
                  {index + 1}
                </div>
                <step.icon className="h-10 w-10 text-accent mb-4 mt-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground mb-4">{step.description}</p>
                <ul className="space-y-2">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} id="business-services" className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Business Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive solutions to transform and scale your business.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Lightbulb,
                title: 'AI Strategy Consulting',
                description: 'Develop a comprehensive AI strategy aligned with your business goals and market position.',
                features: ['AI opportunity assessment', 'Implementation roadmap', 'ROI projections'],
              },
              {
                icon: Zap,
                title: 'Process Automation',
                description: 'Streamline operations with intelligent automation that saves time and reduces costs.',
                features: ['Workflow analysis', 'Tool implementation', 'Team training'],
              },
              {
                icon: BarChart3,
                title: 'Data Analytics & Insights',
                description: 'Transform your data into actionable insights for smarter business decisions.',
                features: ['Dashboard setup', 'KPI tracking', 'Predictive analytics'],
              },
              {
                icon: Users,
                title: 'Digital Transformation',
                description: 'End-to-end digital transformation to modernize your entire business operation.',
                features: ['Change management', 'Technology stack', 'Culture alignment'],
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-accent/50 transition-colors"
              >
                <service.icon className="h-12 w-12 text-accent mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="business-cta" className="py-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent/80 p-12 md:p-16 text-center"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-20" />
            <h2 className="text-3xl md:text-4xl font-bold text-accent-foreground mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
              Let's discuss how AI-powered strategies can help you scale operations, 
              boost efficiency, and stay ahead of the competition.
            </p>
            <button className="inline-flex items-center px-8 py-4 bg-background text-foreground font-semibold rounded-xl hover:bg-background/90 transition-colors">
              Book a Free Strategy Call
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Business;
