import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Building2, Sparkles } from 'lucide-react';
import { Layout } from '@/components/Layout';

const Home = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[hsl(222,75%,6%)] dark:bg-[hsl(222,75%,4%)]">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 hero-grid opacity-40" />
        
        {/* Gradient Mesh */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[hsl(222,75%,25%)] rounded-full blur-[128px] opacity-40 animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[hsl(40,95%,50%)] rounded-full blur-[120px] opacity-20 animate-pulse-slow animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[hsl(280,70%,40%)] rounded-full blur-[100px] opacity-15 animate-pulse-slow animation-delay-4000" />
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

        <div className="container-wide relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* AI Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
            >
              <Sparkles className="w-4 h-4 text-[hsl(40,95%,50%)]" />
              <span className="text-[hsl(40,95%,50%)] font-medium text-sm tracking-wide">
                The DigiTech Strategist
              </span>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Building Agency.
              <br />
              <span className="relative inline-block">
                <span className="text-gradient-gold">Bridging Gaps.</span>
                <motion.span
                  className="absolute -inset-2 bg-[hsl(40,95%,50%)]/20 blur-xl rounded-lg -z-10"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </span>
              <br />
              Empowering Growth.
            </h1>
            
            <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-2xl mx-auto">
              The world doesn't need more consumers. It needs builders.
              <br className="hidden md:block" />
              <span className="text-white/90">Let's build your future together.</span>
            </p>

            {/* Audience Selection */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/professionals">
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-8 w-full sm:w-80 text-left hover:border-[hsl(40,95%,50%)]/50 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[hsl(40,95%,50%)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(222,75%,30%)] rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity" />
                  <Briefcase className="h-12 w-12 text-[hsl(40,95%,50%)] mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    I'm a Professional
                  </h3>
                  <p className="text-white/60 mb-4">
                    Future-proof your career and thrive in the AI age
                  </p>
                  <span className="inline-flex items-center text-[hsl(40,95%,50%)] font-medium">
                    Explore <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </motion.div>
              </Link>

              <Link to="/business">
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-8 w-full sm:w-80 text-left hover:border-[hsl(40,95%,50%)]/50 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[hsl(40,95%,50%)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(280,70%,40%)] rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity" />
                  <Building2 className="h-12 w-12 text-[hsl(40,95%,50%)] mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    I'm a Business Owner
                  </h3>
                  <p className="text-white/60 mb-4">
                    Transform your business with AI-powered strategies
                  </p>
                  <span className="inline-flex items-center text-[hsl(40,95%,50%)] font-medium">
                    Explore <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brief Services Overview */}
      <section className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your Partner in the AI Age
            </h2>
            <p className="text-lg text-muted-foreground">
              Whether you're navigating career transitions or scaling your business, 
              I provide strategic guidance to help you thrive in an AI-driven world.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'AI Strategy',
                description: 'Leverage AI tools and frameworks to amplify your impact and stay ahead of the curve.',
              },
              {
                icon: Briefcase,
                title: 'Career Development',
                description: 'Build a future-proof career with skills that matter in the evolving digital landscape.',
              },
              {
                icon: Building2,
                title: 'Business Transformation',
                description: 'Transform your business operations with AI-powered solutions and strategic consulting.',
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 text-center"
              >
                <service.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-12 md:p-16 text-center"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-20" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Start Building?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join the BuildWithJA community and get exclusive insights, strategies, and resources delivered to your inbox.
            </p>
            <Link
              to="/professionals#offer"
              className="inline-flex items-center px-8 py-4 bg-background text-foreground font-semibold rounded-xl hover:bg-background/90 transition-colors"
            >
              Get the Free Blueprint
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
