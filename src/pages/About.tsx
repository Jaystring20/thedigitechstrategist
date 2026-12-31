import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Briefcase, Globe, Lightbulb, Users } from 'lucide-react';
import { Layout } from '@/components/Layout';
import jeremiahProfile from '@/assets/jeremiah-profile.png';
const titles = ["The DigiTech Strategist", "Product Architect", "Building toward AI Engineering"];
const About = () => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex(prev => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        
        <div className="container-wide relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6
          }}>
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                About Me
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">Hi, I am Jeremiah    
              <br />
                <span className="text-primary h-[1.2em] inline-block overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span key={currentTitleIndex} initial={{
                    y: 40,
                    opacity: 0
                  }} animate={{
                    y: 0,
                    opacity: 1
                  }} exit={{
                    y: -40,
                    opacity: 0
                  }} transition={{
                    duration: 0.4,
                    ease: "easeInOut"
                  }} className="inline-block">
                      {titles[currentTitleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>
              <p className="text-xl font-semibold text-foreground mb-6">
                I connect the parts.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                I'm Jeremiah Adeyemi, a Product Architect and DigiTech Strategist. I build
                products, the growth systems behind them and the teams who run them, and I'm
                building toward AI engineering.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                I started with hardware. A mechatronics diploma taught me that mechanical,
                electronic and control parts only work when they're integrated, and that faults
                usually show up where parts meet. At CHI Limited I did that work every day: find
                the fault, fix it, keep it running.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Marketing showed me what people respond to. Product work taught me how to choose
                what to build. Teaching showed me where people get stuck. Each step was the same
                skill: connecting parts that were built separately.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Now I build applied AI into products. My case study Sentra turns customer email
                into themes, issues and severity, so a team can see the pattern behind the
                complaints. VeriDIA turns lab results into plain English, checked against health
                sources.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                The tools evolved across industries and use cases. The work did not.
              </p>
              <a href="https://www.linkedin.com/in/jeremiah-adeyemi-b623b1100/" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex">
                Let's Connect
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6,
            delay: 0.2
          }} className="relative">
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl transform rotate-6" />
                <img src={jeremiahProfile} alt="Jeremiah - The DigiTech Strategist" className="relative z-10 w-full h-full object-cover rounded-3xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Mission & Values
            </h2>
            <p className="text-lg text-muted-foreground">
              The world doesn't need more consumers. It needs builders. 
              Everything I do is guided by this core belief.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[{
            icon: Lightbulb,
            title: 'Build Agency',
            description: 'Empowering individuals to take control of their futures through knowledge, skills, and strategic action.'
          }, {
            icon: Globe,
            title: 'Create Value',
            description: 'Connecting the dots between emerging technology and practical application for real-world impact.'
          }, {
            icon: Users,
            title: 'Drive Growth',
            description: 'Creating resources and frameworks that enable sustainable personal and professional development.'
          }].map((value, index) => <motion.div key={value.title} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1
          }} className="bg-card border border-border rounded-xl p-8 text-center">
                <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Background & Experience */}
      <section className="py-20">
        <div className="container-wide">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Background & Expertise
            </h2>
            <p className="text-lg text-muted-foreground">
              A multi-domain professional with experience across technology, strategy, and education.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[{
            icon: Briefcase,
            title: 'Professional Experience',
            items: ['Digital Strategy Consulting', 'AI Implementation & Training', 'Business Process Optimization', 'Career Development Coaching']
          }, {
            icon: Award,
            title: 'Areas of Expertise',
            items: ['AI Tools & Frameworks', 'Digital Transformation', 'Personal Branding', 'Content Strategy']
          }, {
            icon: BookOpen,
            title: 'Education & Learning',
            items: ['Continuous AI/ML Learning', 'Business Strategy', 'Leadership Development', 'Technical Certifications']
          }, {
            icon: Globe,
            title: 'Global Perspective',
            items: ['Emerging Market Focus', 'Cross-Cultural Communication', 'Remote Collaboration', 'International Consulting']
          }].map((section, index) => <motion.div key={section.title} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1
          }} className="bg-card border border-border rounded-xl p-8">
                <div className="flex items-center gap-4 mb-4">
                  <section.icon className="h-8 w-8 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">{section.title}</h3>
                </div>
                <ul className="space-y-3">
                  {section.items.map(item => <li key={item} className="flex items-center text-muted-foreground">
                      <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                      {item}
                    </li>)}
                </ul>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-12 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Let's Build Together
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Whether you're looking to future-proof your career or transform your business, 
              I'm here to help you navigate the journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center px-8 py-4 bg-background text-foreground font-semibold rounded-xl hover:bg-background/90 transition-colors">
                Book a Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <Link to="/portfolio" className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-primary-foreground text-primary-foreground font-semibold rounded-xl hover:bg-primary-foreground/10 transition-colors">
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>;
};
export default About;