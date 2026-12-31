import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight, Bot, Brain, Workflow, GraduationCap, Briefcase, Users } from 'lucide-react';
import { Layout } from '@/components/Layout';
import ddoLearningLiberation from '@/assets/portfolio/ddo-learning-liberation.png';
import innerspaceInteriorDesign from '@/assets/portfolio/innerspace-interior-design.png';
import ecopathCircularEconomy from '@/assets/portfolio/ecopath-circular-economy.png';
import everythingHousehold from '@/assets/portfolio/everything-household.png';
import bunmiflexYoga from '@/assets/portfolio/bunmiflex-yoga.png';
import digitechStrategist from '@/assets/portfolio/digitech-strategist.png';
import healingBrokenHearted from '@/assets/portfolio/healing-broken-hearted.png';
import soteriaEyeClinic from '@/assets/portfolio/soteria-eye-clinic.png';
import theDiscoveryChurch from '@/assets/portfolio/the-discovery-church.png';
import sentraOverview from '@/assets/portfolio/sentra-overview.webp';
import naijaHealthBuddy from '@/assets/portfolio/naija-health-buddy.png';

const categories = ['All', 'Web Development', 'Education', 'Interior Design', 'Sustainability', 'E-commerce', 'Health & Wellness', 'Career Strategy', 'Non-Profit', 'AI Consulting', 'Agent Building', 'AI Workflow', 'Training', 'Business Consulting'];

// Placeholder icon component for service projects without images
const PlaceholderImage = ({ icon: Icon, title }: { icon: React.ElementType; title: string }) => (
  <div className="w-full h-full bg-gradient-to-br from-primary/20 via-accent/10 to-gold/20 flex flex-col items-center justify-center gap-3">
    <Icon className="h-16 w-16 text-primary/60" />
    <span className="text-sm font-medium text-muted-foreground">Coming Soon</span>
  </div>
);

const projects = [
  {
    title: 'Sentra: Feedback Intelligence',
    category: 'AI Workflow',
    description: 'An AI feedback pipeline and dashboard that turns customer emails into trends, recurring problems and alerts, with the original messages behind every insight. A capstone project and working prototype, shown with sample data.',
    tags: ['AI Automation', 'n8n', 'Gemini', 'Dashboard', 'Customer Feedback', 'Capstone'],
    image: sentraOverview,
    caseStudy: '/portfolio/sentra',
  },
  {
    title: 'Naija Health Buddy — VeriDIA',
    category: 'Health & Wellness',
    description: 'An AI-powered health companion built for Nigerians — translating clinical lab results into plain English and culturally-grounded Nigerian dietary plans. Every interpretation is cross-checked against authoritative sources including WHO, CDC, FMOH Nigeria, Mayo Clinic, NIH MedlinePlus, USDA, and Africa CDC. Conceptualized, designed, and shipped end-to-end as a solo product build leveraging AI.',
    tags: ['AI Product', 'HealthTech', 'Nigeria', 'End-to-End Build', 'Product Management', 'Solo-Built'],
    image: naijaHealthBuddy,
    url: 'https://www.getveridia.app',
  },
  {
    title: 'DDO - The Learning Liberation Specialist',
    category: 'Education',
    description: 'A specialized educational platform helping children who struggle with reading, math, and learning challenges using neuroscience-backed, evidence-based methods including structured literacy techniques and Montessori-informed practices.',
    tags: ['Education', 'Neuroscience-Based Learning', 'Structured Literacy', 'Child Psychology', 'Hybrid Learning'],
    image: ddoLearningLiberation,
    url: 'https://thelearningliberationspecialist.lovable.app/',
  },
  {
    title: 'Innerspace - Nigerian Interior Design Studio',
    category: 'Interior Design',
    description: 'A Nigerian interior design studio offering a guided, tech-enabled design journey for homes, offices, salons, and gyms. Features style assessments, virtual consultations, and curated design directions tailored to lifestyle and budget.',
    tags: ['Interior Design', 'Nigerian Design', 'Tech-Enabled Design', 'Bespoke Interiors', 'Virtual Consultation'],
    image: innerspaceInteriorDesign,
    url: 'https://innerspace-innovations.lovable.app/',
  },
  {
    title: 'Ecopath - Circular Economy Platform',
    category: 'Sustainability',
    description: 'A pioneering circular economy platform connecting Nigerian universities with sustainable cartridge remanufacturing. Features token-based incentives, university portals, mobile field tools with GPS tracking, Paystack integration, and real-time environmental impact dashboards.',
    tags: ['Circular Economy', 'Sustainability', 'Environmental Tech', 'Token Incentives', 'Nigerian Universities'],
    image: ecopathCircularEconomy,
    url: 'https://ecopath.lovable.app',
  },
  {
    title: 'Everything Household',
    category: 'E-commerce',
    description: 'An online platform offering premium Turkish and international household essentials. Features curated product showcases, elegant design inspiration, and a seamless shopping experience for quality home goods.',
    tags: ['E-commerce', 'Household Essentials', 'Turkish Products', 'Premium Goods', 'International Products'],
    image: everythingHousehold,
    url: 'https://everythinghousehold.lovable.app',
  },
  {
    title: 'Bunmi Flex | Yoga for Movement, Healing & Alignment',
    category: 'Health & Wellness',
    description: 'A yoga platform offering accessible, intentional yoga classes designed to help individuals reconnect with their bodies through movement, breath, and mindfulness. Features group Vinyasa, Yin yoga, restorative sessions, private one-on-one sessions, and wellness consultations.',
    tags: ['Yoga', 'Mindfulness', 'Movement Therapy', 'Healing & Recovery', 'Wellness Consultations'],
    image: bunmiflexYoga,
    url: 'https://bunmiflex.lovable.app',
  },
  {
    title: 'The DigiTech Strategist',
    category: 'Career Strategy',
    description: 'A strategic platform focused on building career agency in the AI age. Offers guidance, resources, and consulting to help individuals navigate and succeed amidst the evolving landscape shaped by artificial intelligence and digital transformation.',
    tags: ['Career Strategy', 'AI Age', 'Digital Transformation', 'Personal Branding', 'Professional Development'],
    image: digitechStrategist,
    url: 'https://thedigitechstrategist.lovable.app/',
  },
  {
    title: 'Healing The Broken Hearted Foundation',
    category: 'Non-Profit',
    description: 'A foundation dedicated to empowering widows and widowers across Nigeria through compassionate support, community connection, and programs that rebuild hope and resilience.',
    tags: ['Foundation', 'Widow Support', 'Bereavement', 'Community Support', 'Healing & Recovery'],
    image: healingBrokenHearted,
    url: 'https://healingthebrokenhearted.lovable.app',
  },
  {
    title: 'Soteria Eye Clinic | M & H Eyewear',
    category: 'Web Development',
    description: 'A unified experience combining premium eye care services with designer eyewear. The platform provides comprehensive eye exams, specialist care, contact lens fittings, and a curated collection of luxury designer frames with advanced AI-powered try-on technology. Multi-location clinic across Lagos, Delta, and Uyo.',
    tags: ['Eye Care', 'Optometry', 'Designer Eyewear', 'AI Try-On Technology', 'Premium Eyewear', 'Multi-Location Clinic'],
    image: soteriaEyeClinic,
    url: 'https://soteriaeyeclinic.lovable.app/',
  },
  {
    title: 'The Discovery Church',
    category: 'Web Development',
    description: 'A global movement website for young people to grow spiritually, experience the supernatural, and become bold followers of Christ. Features dynamic community pages, event listings, sermon archives, and an engaging feed platform. Designed with a modern dark theme and inspiring visual identity.',
    tags: ['Church Website', 'Youth Ministry', 'Faith Community', 'Global Movement', 'Spiritual Growth', 'Events Platform'],
    image: theDiscoveryChurch,
    url: 'https://www.thediscoverylagos.org',
  },
  // Service Placeholder Projects
  {
    title: 'AI Strategy Consulting',
    category: 'AI Consulting',
    description: 'Strategic AI consulting engagement helping organizations identify high-impact AI opportunities, develop implementation roadmaps, and build internal AI capabilities for sustainable competitive advantage.',
    tags: ['AI Strategy', 'Digital Transformation', 'Consulting', 'Enterprise AI', 'Change Management'],
    placeholderIcon: Brain,
    isPlaceholder: true,
  },
  {
    title: 'Custom AI Agent Development',
    category: 'Agent Building',
    description: 'End-to-end development of intelligent AI agents for customer service automation, internal operations, and specialized domain tasks. Includes design, training, deployment, and optimization.',
    tags: ['AI Agents', 'Automation', 'Custom Development', 'LLM Integration', 'Conversational AI'],
    placeholderIcon: Bot,
    isPlaceholder: true,
  },
  {
    title: 'AI Workflow Automation Suite',
    category: 'AI Workflow',
    description: 'Comprehensive workflow automation solutions leveraging AI to streamline business processes, reduce manual tasks, and improve operational efficiency across departments.',
    tags: ['Workflow Automation', 'Process Optimization', 'AI Integration', 'Efficiency', 'Business Intelligence'],
    placeholderIcon: Workflow,
    isPlaceholder: true,
  },
  {
    title: 'AI Mastery Training Program',
    category: 'Training',
    description: 'Hands-on training programs designed to upskill professionals and teams in AI tools, prompt engineering, and AI-assisted productivity. Tailored for various skill levels and industries.',
    tags: ['Training', 'Upskilling', 'Prompt Engineering', 'AI Tools', 'Workshops'],
    placeholderIcon: GraduationCap,
    isPlaceholder: true,
  },
  {
    title: 'Business Digital Transformation',
    category: 'Business Consulting',
    description: 'Holistic digital transformation consulting for SMEs and enterprises. Covers technology stack modernization, digital strategy, and change management for sustainable growth.',
    tags: ['Digital Transformation', 'Business Strategy', 'Technology Modernization', 'Growth', 'SME Consulting'],
    placeholderIcon: Briefcase,
    isPlaceholder: true,
  },
  {
    title: 'Team AI Readiness Workshop',
    category: 'Training',
    description: 'Interactive workshops to assess and build organizational AI readiness. Covers AI literacy, use case identification, ethical considerations, and implementation planning.',
    tags: ['Workshop', 'Team Training', 'AI Readiness', 'Organizational Change', 'Leadership'],
    placeholderIcon: Users,
    isPlaceholder: true,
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
                  {project.isPlaceholder && project.placeholderIcon ? (
                    <PlaceholderImage icon={project.placeholderIcon} title={project.title} />
                  ) : (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                  {!project.isPlaceholder && (
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                      <div className="flex gap-3">
                        {project.url && (
                          <a 
                            href={project.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-2 bg-background/90 rounded-full hover:bg-background transition-colors"
                          >
                            <ExternalLink className="h-5 w-5 text-foreground" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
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
                  {project.caseStudy && (
                    <Link
                      to={project.caseStudy}
                      className="mt-5 inline-flex items-center text-sm font-medium text-primary hover:underline"
                    >
                      Read the {project.title.split(':')[0]} case study
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Link>
                  )}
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
