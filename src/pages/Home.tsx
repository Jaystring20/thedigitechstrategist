import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Building2, GraduationCap, Sparkles, Zap, Target, TrendingUp } from 'lucide-react';
import { Layout } from '@/components/Layout';

const Home = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:bg-[hsl(222,75%,4%)] dark:from-[hsl(222,75%,6%)] dark:via-[hsl(222,75%,6%)] dark:to-[hsl(222,75%,6%)]">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 hero-grid-light dark:hero-grid opacity-30 dark:opacity-40" />
        
        {/* Gradient Mesh */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 dark:bg-[hsl(222,75%,25%)] rounded-full blur-[128px] opacity-60 dark:opacity-40 animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-400/30 dark:bg-[hsl(40,95%,50%)] rounded-full blur-[120px] opacity-40 dark:opacity-20 animate-pulse-slow animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-violet-400/20 dark:bg-[hsl(280,70%,40%)] rounded-full blur-[100px] opacity-30 dark:opacity-15 animate-pulse-slow animation-delay-4000" />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/40 dark:bg-white/30 rounded-full"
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
        <div className="absolute inset-0 scan-lines opacity-[0.01] dark:opacity-[0.02]" />
        
        {/* Bottom Gradient Fade - Enhanced for smoother transition */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background via-background/80 to-transparent" />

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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 dark:bg-white/5 border border-primary/20 dark:border-white/10 backdrop-blur-sm mb-6"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-amber-600 dark:text-[hsl(40,95%,50%)] font-medium text-sm tracking-wide">
                The DigiTech Strategist
              </span>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground dark:text-white mb-6 leading-tight">
              Building Agency.
              <br />
              <span className="relative inline-block">
                <span className="text-gradient-gold">Bridging Gaps.</span>
                <motion.span
                  className="absolute -inset-2 bg-amber-500/20 blur-xl rounded-lg -z-10"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </span>
              <br />
              Empowering Growth.
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground dark:text-white/70 mb-12 max-w-2xl mx-auto">
              The world doesn't need more consumers. It needs builders.
              <br className="hidden md:block" />
              <span className="text-foreground dark:text-white/90">Let's build your future together.</span>
            </p>

            {/* Audience Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 justify-center items-center max-w-5xl mx-auto">
              <Link to="/professionals">
                <motion.div
                  whileHover={{ scale: 1.03, y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative overflow-hidden rounded-2xl bg-white/80 dark:bg-white/5 border border-border dark:border-white/10 backdrop-blur-sm p-6 sm:p-8 w-full text-left hover:border-amber-500/50 hover:bg-white dark:hover:bg-white/10 transition-all duration-500 shadow-lg dark:shadow-none hover:shadow-xl hover:shadow-amber-500/10"
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Glow orb */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 dark:bg-[hsl(222,75%,30%)] rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-all duration-500 group-hover:scale-150" />
                  {/* Corner accent */}
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-700" />
                  
                  <motion.div
                    className="relative z-10"
                    initial={false}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative inline-block mb-4">
                      <Briefcase className="h-10 w-10 sm:h-12 sm:w-12 text-amber-500 transition-transform duration-300 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground dark:text-white mb-2 transition-colors duration-300">
                      I'm a Professional
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground dark:text-white/60 mb-4 transition-colors duration-300 group-hover:text-muted-foreground/80 dark:group-hover:text-white/70">
                      Future-proof your career and thrive in the AI age
                    </p>
                    <span className="inline-flex items-center text-amber-600 dark:text-[hsl(40,95%,50%)] font-medium text-sm sm:text-base">
                      Explore 
                      <ArrowRight className="ml-2 h-4 w-4 transition-all duration-300 group-hover:translate-x-2 group-hover:scale-110" />
                    </span>
                  </motion.div>
                </motion.div>
              </Link>

              <Link to="/business">
                <motion.div
                  whileHover={{ scale: 1.03, y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative overflow-hidden rounded-2xl bg-white/80 dark:bg-white/5 border border-border dark:border-white/10 backdrop-blur-sm p-6 sm:p-8 w-full text-left hover:border-amber-500/50 hover:bg-white dark:hover:bg-white/10 transition-all duration-500 shadow-lg dark:shadow-none hover:shadow-xl hover:shadow-amber-500/10"
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Glow orb */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-violet-400/20 dark:bg-[hsl(280,70%,40%)] rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-all duration-500 group-hover:scale-150" />
                  {/* Corner accent */}
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-violet-400/10 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-700" />
                  
                  <motion.div
                    className="relative z-10"
                    initial={false}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative inline-block mb-4">
                      <Building2 className="h-10 w-10 sm:h-12 sm:w-12 text-amber-500 transition-transform duration-300 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground dark:text-white mb-2 transition-colors duration-300">
                      I'm a Business Owner
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground dark:text-white/60 mb-4 transition-colors duration-300 group-hover:text-muted-foreground/80 dark:group-hover:text-white/70">
                      Transform your business with AI-powered strategies
                    </p>
                    <span className="inline-flex items-center text-amber-600 dark:text-[hsl(40,95%,50%)] font-medium text-sm sm:text-base">
                      Explore 
                      <ArrowRight className="ml-2 h-4 w-4 transition-all duration-300 group-hover:translate-x-2 group-hover:scale-110" />
                    </span>
                  </motion.div>
                </motion.div>
              </Link>

              <Link to="/educators">
                <motion.div
                  whileHover={{ scale: 1.03, y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative overflow-hidden rounded-2xl bg-white/80 dark:bg-white/5 border border-border dark:border-white/10 backdrop-blur-sm p-6 sm:p-8 w-full text-left hover:border-amber-500/50 hover:bg-white dark:hover:bg-white/10 transition-all duration-500 shadow-lg dark:shadow-none hover:shadow-xl hover:shadow-amber-500/10"
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {/* Glow orb */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/20 dark:bg-[hsl(160,70%,40%)] rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-all duration-500 group-hover:scale-150" />
                  {/* Corner accent */}
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-400/10 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-700" />
                  
                  <motion.div
                    className="relative z-10"
                    initial={false}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative inline-block mb-4">
                      <GraduationCap className="h-10 w-10 sm:h-12 sm:w-12 text-amber-500 transition-transform duration-300 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground dark:text-white mb-2 transition-colors duration-300">
                      I'm an Educator
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground dark:text-white/60 mb-4 transition-colors duration-300 group-hover:text-muted-foreground/80 dark:group-hover:text-white/70">
                      Empower your teaching with AI-enhanced learning
                    </p>
                    <span className="inline-flex items-center text-amber-600 dark:text-[hsl(40,95%,50%)] font-medium text-sm sm:text-base">
                      Explore 
                      <ArrowRight className="ml-2 h-4 w-4 transition-all duration-300 group-hover:translate-x-2 group-hover:scale-110" />
                    </span>
                  </motion.div>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brief Services Overview - Enhanced for Light Mode */}
      <section className="relative py-24 overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
        <div className="absolute inset-0 hero-grid-light opacity-30" />
        
        {/* Decorative Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px]" />

        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-primary font-medium text-sm">Strategic Guidance</span>
            </motion.span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Your Partner in the{' '}
              <span className="text-primary">AI Age</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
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
                gradient: 'from-violet-500/10 to-purple-500/10',
                iconBg: 'bg-violet-500/10',
                iconColor: 'text-violet-600 dark:text-violet-400',
              },
              {
                icon: Target,
                title: 'Career Development',
                description: 'Build a future-proof career with skills that matter in the evolving digital landscape.',
                gradient: 'from-blue-500/10 to-cyan-500/10',
                iconBg: 'bg-blue-500/10',
                iconColor: 'text-blue-600 dark:text-blue-400',
              },
              {
                icon: TrendingUp,
                title: 'Business Transformation',
                description: 'Transform your business operations with AI-powered solutions and strategic consulting.',
                gradient: 'from-amber-500/10 to-orange-500/10',
                iconBg: 'bg-amber-500/10',
                iconColor: 'text-amber-600 dark:text-amber-400',
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02, y: -8 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative cursor-pointer"
              >
                {/* Background gradient layer */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                
                {/* Glow effect */}
                <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-50 blur-xl transition-all duration-700`} />
                
                <div className="relative overflow-hidden bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 text-center hover:border-primary/40 transition-all duration-500 hover:shadow-2xl">
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  
                  {/* Corner glow */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-150" />
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-accent/10 rounded-full blur-2xl opacity-0 group-hover:opacity-80 transition-all duration-700" />
                  
                  {/* Icon container with animations */}
                  <div className="relative z-10">
                    <div className={`relative inline-flex items-center justify-center w-16 h-16 rounded-xl ${service.iconBg} mb-6 transition-all duration-300 group-hover:scale-110`}>
                      <service.icon className={`h-8 w-8 ${service.iconColor} transition-transform duration-300 group-hover:scale-110`} />
                      {/* Icon glow */}
                      <div className={`absolute inset-0 rounded-xl ${service.iconBg} blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300`} />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-foreground mb-3 transition-colors duration-300">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed transition-colors duration-300 group-hover:text-muted-foreground/80">{service.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="py-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
              >
                <Sparkles className="w-4 h-4 text-[hsl(40,95%,50%)]" />
                <span className="text-[hsl(40,95%,50%)] font-medium text-sm">Join the Community</span>
              </motion.div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Start Building?
              </h2>
              <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
                Join the BuildWithJA community and get exclusive insights, strategies, and resources delivered to your inbox.
              </p>
              <Link
                to="/professionals#offer"
                className="inline-flex items-center px-8 py-4 bg-[hsl(40,95%,50%)] text-[hsl(222,75%,10%)] font-semibold rounded-xl hover:bg-[hsl(40,95%,55%)] transition-all duration-300 hover:scale-105 shadow-lg shadow-[hsl(40,95%,50%)]/25"
              >
                Get the Free Blueprint
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
