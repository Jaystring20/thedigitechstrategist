import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Calendar, Clock, Users, Award, CheckCircle2, Sparkles, Video, BookOpen } from 'lucide-react';
import { Layout } from '@/components/Layout';

const Trainings = () => {
  const heroRef = useRef(null);
  const programsRef = useRef(null);
  const workshopsRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const programsInView = useInView(programsRef, { once: true });
  const workshopsInView = useInView(workshopsRef, { once: true });

  const scrollToOffer = () => {
    document.querySelector('#trainings-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-[hsl(222,75%,6%)] dark:bg-[hsl(222,75%,4%)]">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 hero-grid opacity-40" />
        
        {/* Gradient Mesh */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[hsl(160,70%,45%)] rounded-full blur-[128px] opacity-25 animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[hsl(40,95%,50%)] rounded-full blur-[120px] opacity-20 animate-pulse-slow animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[hsl(222,70%,50%)] rounded-full blur-[100px] opacity-15 animate-pulse-slow animation-delay-4000" />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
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
        
        {/* Bottom Gradient Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent" />

        <div className="container-wide relative z-10 pt-24 pb-16 md:pt-32 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
            >
              <Award className="w-4 h-4 text-[hsl(40,95%,50%)]" />
              <span className="text-[hsl(40,95%,50%)] font-medium text-sm tracking-wide">
                Professional Training Programs
              </span>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Master AI Skills{' '}
              <span className="relative">
                <span className="text-gradient-gold">That Matter</span>
                <motion.span
                  className="absolute -inset-1 bg-[hsl(40,95%,50%)]/20 blur-lg rounded-lg"
                  animate={{ opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </span>
            </h1>
            
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Hands-on workshops, intensive bootcamps, and certification programs 
              designed to accelerate your AI journey. Learn from industry experts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={scrollToOffer} className="btn-primary text-lg">
                Browse Programs
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <a href="#upcoming-workshops" className="btn-secondary text-lg">
                Upcoming Workshops
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Training Programs Section */}
      <section ref={programsRef} id="training-programs" className="py-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={programsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Training Programs
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive programs designed for different skill levels and goals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'AI Fundamentals',
                duration: '4 Weeks',
                level: 'Beginner',
                description: 'Build a solid foundation in AI concepts, tools, and practical applications.',
                features: ['Core AI concepts', 'Popular AI tools', 'Hands-on projects', 'Certificate'],
                price: 'Starting at $499',
              },
              {
                icon: BookOpen,
                title: 'AI for Professionals',
                duration: '8 Weeks',
                level: 'Intermediate',
                description: 'Deep dive into AI implementation for your specific industry and role.',
                features: ['Industry-specific AI', 'Workflow automation', 'Strategy development', 'Mentorship'],
                price: 'Starting at $999',
                featured: true,
              },
              {
                icon: Award,
                title: 'AI Leadership',
                duration: '12 Weeks',
                level: 'Advanced',
                description: 'Lead AI transformation initiatives with executive-level insights.',
                features: ['AI strategy', 'Change management', 'ROI frameworks', 'Executive coaching'],
                price: 'Starting at $2,499',
              },
            ].map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                animate={programsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative bg-card border rounded-2xl p-8 ${
                  program.featured ? 'border-primary shadow-lg shadow-primary/10' : 'border-border'
                }`}
              >
                {program.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <program.icon className={`h-10 w-10 mb-4 ${program.featured ? 'text-primary' : 'text-muted-foreground'}`} />
                <h3 className="text-xl font-semibold text-foreground mb-2">{program.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {program.duration}
                  </span>
                  <span className="px-2 py-0.5 bg-muted rounded text-xs">{program.level}</span>
                </div>
                <p className="text-muted-foreground mb-4">{program.description}</p>
                <ul className="space-y-2 mb-6">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-border">
                  <p className="text-lg font-semibold text-foreground mb-3">{program.price}</p>
                  <button className={`w-full py-2.5 rounded-lg font-medium transition-colors ${
                    program.featured 
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                      : 'bg-secondary text-secondary-foreground hover:bg-muted'
                  }`}>
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Workshops Section */}
      <section ref={workshopsRef} id="upcoming-workshops" className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={workshopsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Upcoming Workshops
            </h2>
            <p className="text-lg text-muted-foreground">
              Live, interactive sessions to accelerate your learning.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'AI Tools Masterclass',
                date: 'January 15, 2025',
                time: '10:00 AM - 2:00 PM EST',
                format: 'Virtual',
                spots: 'Limited Spots',
                description: 'Master the most powerful AI tools for productivity and creativity.',
              },
              {
                title: 'Prompt Engineering Workshop',
                date: 'January 22, 2025',
                time: '2:00 PM - 6:00 PM EST',
                format: 'Virtual',
                spots: '12 Spots Left',
                description: 'Learn advanced techniques for effective AI communication.',
              },
              {
                title: 'AI for Content Creators',
                date: 'February 5, 2025',
                time: '10:00 AM - 4:00 PM EST',
                format: 'Hybrid',
                spots: 'Open',
                description: 'Leverage AI to supercharge your content creation workflow.',
              },
              {
                title: 'Building with AI APIs',
                date: 'February 12, 2025',
                time: '9:00 AM - 1:00 PM EST',
                format: 'Virtual',
                spots: 'Early Bird',
                description: 'Hands-on workshop for integrating AI into your applications.',
              },
            ].map((workshop, index) => (
              <motion.div
                key={workshop.title}
                initial={{ opacity: 0, y: 20 }}
                animate={workshopsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{workshop.title}</h3>
                    <p className="text-sm text-muted-foreground">{workshop.description}</p>
                  </div>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full whitespace-nowrap">
                    {workshop.spots}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {workshop.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {workshop.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Video className="h-4 w-4" />
                    {workshop.format}
                  </span>
                </div>
                <button className="mt-4 w-full py-2 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-muted transition-colors">
                  Register Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Training Section */}
      <section className="py-20">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Corporate Training Solutions
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Upskill your entire team with customized AI training programs 
                designed for your organization's specific needs and goals.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Customized curriculum for your industry',
                  'Flexible scheduling and delivery options',
                  'Progress tracking and reporting',
                  'Dedicated support and consultation',
                  'Volume discounts available',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="btn-primary">
                Request a Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border border-border"
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '500+', label: 'Professionals Trained' },
                  { value: '50+', label: 'Corporate Clients' },
                  { value: '95%', label: 'Satisfaction Rate' },
                  { value: '4.9', label: 'Average Rating' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="trainings-cta" className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent/80 p-12 md:p-16 text-center"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-20" />
            <h2 className="text-3xl md:text-4xl font-bold text-accent-foreground mb-4">
              Ready to Accelerate Your AI Journey?
            </h2>
            <p className="text-lg text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
              Join our next cohort and gain the skills you need to thrive in the AI age. 
              Limited spots available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center px-8 py-4 bg-background text-foreground font-semibold rounded-xl hover:bg-background/90 transition-colors">
                Enroll Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-accent-foreground/30 text-accent-foreground font-semibold rounded-xl hover:bg-accent-foreground/10 transition-colors">
                Download Syllabus
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Trainings;
