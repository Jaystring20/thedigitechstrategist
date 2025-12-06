import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import ddoLearningLiberation from '@/assets/portfolio/ddo-learning-liberation.png';
import innerspaceInteriorDesign from '@/assets/portfolio/innerspace-interior-design.png';
import ecopathCircularEconomy from '@/assets/portfolio/ecopath-circular-economy.png';
import everythingHousehold from '@/assets/portfolio/everything-household.png';

const featuredProjects = [
  {
    title: 'DDO - Learning Liberation Specialist',
    category: 'Education',
    description: 'Helping children who struggle with reading and learning using neuroscience-backed methods.',
    image: ddoLearningLiberation,
    url: 'https://thelearningliberationspecialist.lovable.app/',
  },
  {
    title: 'Innerspace - Interior Design Studio',
    category: 'Interior Design',
    description: 'A guided, tech-enabled design journey for homes, offices, and commercial spaces.',
    image: innerspaceInteriorDesign,
    url: 'https://innerspace-innovations.lovable.app/',
  },
  {
    title: 'Ecopath - Circular Economy Platform',
    category: 'Sustainability',
    description: 'Connecting Nigerian universities with sustainable cartridge remanufacturing.',
    image: ecopathCircularEconomy,
    url: 'https://ecopath.lovable.app',
  },
  {
    title: 'Everything Household',
    category: 'E-commerce',
    description: 'Premium Turkish and international household essentials with elegant shopping experience.',
    image: everythingHousehold,
    url: 'https://everythinghousehold.lovable.app',
  },
];

export function PortfolioPreviewSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section-padding bg-muted/30" ref={ref}>
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-primary font-medium text-sm">Featured Work</span>
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Projects & <span className="text-primary">Transformations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of digital solutions and strategic transformations delivered for clients across industries.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredProjects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
            >
              <div className="aspect-video bg-muted relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-3">
                  <div className="p-2 bg-background/90 rounded-full">
                    <ExternalLink className="h-4 w-4 text-foreground" />
                  </div>
                </div>
              </div>
              <div className="p-4">
                <span className="text-xs font-medium text-primary uppercase tracking-wide">
                  {project.category}
                </span>
                <h3 className="text-sm font-semibold text-foreground mt-1 mb-2 line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {project.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300 group"
          >
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
