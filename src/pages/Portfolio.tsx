import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/Layout';

const categories = ['All', 'AI Strategy', 'Web Development', 'Consulting', 'Content'];

const projects = [
  {
    title: 'AI-Powered Customer Service Platform',
    category: 'AI Strategy',
    description: 'Implemented an AI chatbot solution that reduced response times by 60% and improved customer satisfaction scores.',
    tags: ['AI', 'Automation', 'Customer Experience'],
    image: '/placeholder.svg',
  },
  {
    title: 'E-commerce Digital Transformation',
    category: 'Consulting',
    description: 'Led end-to-end digital transformation for a retail business, resulting in 3x online revenue growth.',
    tags: ['E-commerce', 'Strategy', 'Growth'],
    image: '/placeholder.svg',
  },
  {
    title: 'Career Development Platform',
    category: 'Web Development',
    description: 'Built a comprehensive platform helping professionals track skills, set goals, and advance their careers.',
    tags: ['React', 'TypeScript', 'Supabase'],
    image: '/placeholder.svg',
  },
  {
    title: 'AI Implementation Roadmap',
    category: 'AI Strategy',
    description: 'Created a strategic roadmap for AI adoption across a mid-sized enterprise, identifying $2M in potential savings.',
    tags: ['AI', 'Strategy', 'Enterprise'],
    image: '/placeholder.svg',
  },
  {
    title: 'BuildWithJA Newsletter',
    category: 'Content',
    description: 'Weekly insights on AI, career development, and digital strategy reaching 5,000+ professionals.',
    tags: ['Writing', 'AI', 'Career'],
    image: '/placeholder.svg',
  },
  {
    title: 'Process Automation Suite',
    category: 'AI Strategy',
    description: 'Designed and implemented automation workflows that saved 20+ hours per week for a consulting firm.',
    tags: ['Automation', 'Efficiency', 'Tools'],
    image: '/placeholder.svg',
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        
        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Portfolio
            </h1>
            <p className="text-xl text-muted-foreground">
              A showcase of projects, transformations, and results delivered for professionals and businesses.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Projects */}
      <section className="py-20">
        <div className="container-wide">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors"
              >
                <div className="aspect-video bg-muted relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                    <div className="flex gap-3">
                      <button className="p-2 bg-background/90 rounded-full hover:bg-background transition-colors">
                        <ExternalLink className="h-5 w-5 text-foreground" />
                      </button>
                      <button className="p-2 bg-background/90 rounded-full hover:bg-background transition-colors">
                        <Github className="h-5 w-5 text-foreground" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-medium text-primary uppercase tracking-wide">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground mt-2 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Let's Build Something Together
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Have a project in mind? I'd love to hear about it and explore how we can work together.
            </p>
            <button className="btn-primary">
              Start a Conversation
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Portfolio;
