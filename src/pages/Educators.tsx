import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, BookOpen, Users, Lightbulb, GraduationCap, CheckCircle2, Sparkles } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { TeachReadyVaultSection } from '@/components/TeachReadyVaultSection';

const Educators = () => {
  const heroRef = useRef(null);
  const painRef = useRef(null);
  const solutionRef = useRef(null);
  const servicesRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const painInView = useInView(painRef, { once: true });
  const solutionInView = useInView(solutionRef, { once: true });
  const servicesInView = useInView(servicesRef, { once: true });

  const scrollToOffer = () => {
    document.querySelector('#educators-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-[hsl(222,75%,6%)] dark:bg-[hsl(222,75%,4%)]">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 hero-grid opacity-40" />
        
        {/* Gradient Mesh */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[hsl(280,70%,50%)] rounded-full blur-[128px] opacity-25 animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[hsl(40,95%,50%)] rounded-full blur-[120px] opacity-20 animate-pulse-slow animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[hsl(200,70%,50%)] rounded-full blur-[100px] opacity-15 animate-pulse-slow animation-delay-4000" />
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
              <GraduationCap className="w-4 h-4 text-[hsl(40,95%,50%)]" />
              <span className="text-[hsl(40,95%,50%)] font-medium text-sm tracking-wide">
                For Educators & Institutions
              </span>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Empower the Next Generation{' '}
              <span className="relative">
                <span className="text-gradient-gold">with AI Literacy</span>
                <motion.span
                  className="absolute -inset-1 bg-[hsl(40,95%,50%)]/20 blur-lg rounded-lg"
                  animate={{ opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </span>
            </h1>
            
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Equip your students and faculty with the AI skills they need to thrive. 
              Custom curriculum, workshops, and training programs designed for educational institutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={scrollToOffer} className="btn-primary text-lg">
                Partner With Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <a href="#educators-services" className="btn-secondary text-lg">
                View Programs
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pain Section */}
      <section ref={painRef} id="educators-pain" className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={painInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Challenges Educators Face
            </h2>
            <p className="text-lg text-muted-foreground">
              AI is transforming education, but many institutions struggle to keep pace.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Curriculum Gaps',
                description: 'Existing curricula don\'t address AI literacy and digital skills needed for the future workforce.',
              },
              {
                title: 'Faculty Training',
                description: 'Educators need upskilling to effectively integrate AI tools into their teaching methods.',
              },
              {
                title: 'Student Preparedness',
                description: 'Graduates entering the workforce without essential AI and digital transformation skills.',
              },
              {
                title: 'Resource Constraints',
                description: 'Limited budgets and resources for developing comprehensive AI education programs.',
              },
              {
                title: 'Rapid Tech Evolution',
                description: 'Keeping up with constantly evolving AI technologies and best practices.',
              },
              {
                title: 'Ethical Considerations',
                description: 'Navigating AI ethics, bias, and responsible use in educational contexts.',
              },
            ].map((pain, index) => (
              <motion.div
                key={pain.title}
                initial={{ opacity: 0, y: 20 }}
                animate={painInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative bg-card border border-border rounded-xl p-6 overflow-hidden cursor-pointer"
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
                
                {/* Corner glow */}
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-primary/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className="relative z-10 text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">{pain.title}</h3>
                <p className="relative z-10 text-muted-foreground">{pain.description}</p>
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
              Our Approach to AI Education
            </h2>
            <p className="text-lg text-muted-foreground">
              A comprehensive framework to bring AI literacy to your institution.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: 'Curriculum Design',
                description: 'Custom AI curriculum development aligned with your institutional goals and student needs.',
                points: ['Age-appropriate content', 'Industry alignment', 'Practical projects'],
              },
              {
                icon: Users,
                title: 'Faculty Development',
                description: 'Comprehensive training programs to empower educators with AI teaching skills.',
                points: ['Hands-on workshops', 'Ongoing support', 'Resource libraries'],
              },
              {
                icon: Lightbulb,
                title: 'Student Programs',
                description: 'Engaging programs that prepare students for AI-powered careers.',
                points: ['Interactive learning', 'Real-world projects', 'Certification paths'],
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={solutionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.03, y: -8 }}
                className="group relative bg-card border border-border rounded-2xl p-8 overflow-hidden cursor-pointer"
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-[hsl(40,95%,50%)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
                
                {/* Outer glow */}
                <div className="absolute -inset-[1px] bg-gradient-to-r from-primary/50 to-[hsl(40,95%,50%)]/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm" />
                
                {/* Corner glow */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <motion.div 
                  className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl z-10"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {index + 1}
                </motion.div>
                <motion.div
                  className="relative z-10"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <step.icon className="h-10 w-10 text-primary mb-4 mt-4 group-hover:drop-shadow-[0_0_8px_hsl(var(--primary)/0.5)] transition-all duration-300" />
                </motion.div>
                <h3 className="relative z-10 text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">{step.title}</h3>
                <p className="relative z-10 text-muted-foreground mb-4">{step.description}</p>
                <ul className="relative z-10 space-y-2">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-center text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                      <CheckCircle2 className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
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
      <section ref={servicesRef} id="educators-services" className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Education Programs
            </h2>
            <p className="text-lg text-muted-foreground">
              Tailored solutions for schools, universities, and training institutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: GraduationCap,
                title: 'K-12 AI Curriculum',
                description: 'Age-appropriate AI education programs for primary and secondary schools.',
                features: ['Interactive modules', 'Teacher guides', 'Assessment tools'],
              },
              {
                icon: BookOpen,
                title: 'Higher Education',
                description: 'University-level AI courses and integration support for various disciplines.',
                features: ['Course development', 'Lab setup', 'Research collaboration'],
              },
              {
                icon: Users,
                title: 'Faculty Workshops',
                description: 'Professional development programs to upskill your teaching staff.',
                features: ['Hands-on training', 'AI tools mastery', 'Pedagogy integration'],
              },
              {
                icon: Sparkles,
                title: 'Custom Programs',
                description: 'Bespoke AI education solutions tailored to your institution\'s unique needs.',
                features: ['Needs assessment', 'Custom curriculum', 'Implementation support'],
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative bg-card border border-border rounded-2xl p-8 overflow-hidden cursor-pointer"
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-[hsl(40,95%,50%)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
                
                {/* Outer glow */}
                <div className="absolute -inset-[1px] bg-gradient-to-r from-primary/50 to-[hsl(40,95%,50%)]/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm" />
                
                {/* Corner glows */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-[hsl(40,95%,50%)]/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon with glow */}
                <motion.div
                  className="relative z-10"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <service.icon className="h-12 w-12 text-primary mb-4 group-hover:drop-shadow-[0_0_12px_hsl(var(--primary)/0.6)] transition-all duration-300" />
                </motion.div>
                <h3 className="relative z-10 text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                <p className="relative z-10 text-muted-foreground mb-4">{service.description}</p>
                <ul className="relative z-10 space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                      <CheckCircle2 className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TeachReady Vault Featured Product */}
      <TeachReadyVaultSection />

      {/* CTA Section */}
      <section id="educators-cta" className="py-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-12 md:p-16 text-center"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-20" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Transform Your Institution?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring AI literacy to your students and faculty 
              with customized education programs.
            </p>
            <button className="inline-flex items-center px-8 py-4 bg-background text-foreground font-semibold rounded-xl hover:bg-background/90 transition-colors">
              Schedule a Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Educators;
