import { motion } from 'framer-motion';
import { Download, MapPin, Phone, Mail, Linkedin, Globe, Briefcase, GraduationCap, Award, Sparkles } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';

const experiences = [
  {
    company: 'Digital Creatives Hub Ltd',
    role: 'Lead Strategist',
    location: 'Lagos, Nigeria',
    period: 'January 2025 – Present',
    highlights: [
      'Spearheading the strategy for Africa\'s premier digital ecosystem, connecting aspiring and established creatives with global brands and sustainable growth opportunities.',
      'Managing a multi-tiered platform that combines AI-powered tools, specialized training, and innovation labs to bridge the education-employment gap.',
      'Orchestrating the connection between skilled creators and real-world project opportunities, fostering a robust community of digital entrepreneurs.',
    ],
  },
  {
    company: 'AI Peers',
    role: 'Facilitator & Mentor',
    location: 'Lagos, Nigeria',
    period: 'September 2024 – Present',
    highlights: [
      'Guiding educators, creatives, and marketers in transitioning from passive AI consumption to active mastery, focusing on practical, real-world applications.',
      'Empowering educators to integrate AI into curricula (personalized learning assistants, automated admin tasks) and teaching creatives advanced prompt engineering.',
      'Instructing marketers on "Vibe Coding" (low-code/no-code tools) to build automated funnels and launch data-driven campaigns.',
    ],
  },
  {
    company: 'Global AI Council',
    role: 'Education Program Lead',
    location: 'Lagos, Nigeria',
    period: 'November 2024 – October 2025',
    highlights: [
      'Led initiatives to enhance AI literacy among educators by designing curriculum and exploring diverse AI tools and resources.',
      'Implemented innovative educational programs on AI integration and grew an engaged community of tech-forward educators.',
    ],
  },
  {
    company: 'Imperial EdTech',
    role: 'Business Development & Growth Executive',
    location: 'Lagos, Nigeria',
    period: 'February 2024 – October 2025',
    highlights: [
      'Conducted comprehensive market research to uncover untapped business opportunities and performed competitive analysis to drive product enhancement.',
      'Collaborated with marketing teams to implement innovative campaigns using advanced digital tools, maximizing lead generation and conversion.',
      'Built and sustained strong client relationships to drive consistent business growth.',
    ],
  },
  {
    company: 'Opex Consulting',
    role: 'Software Product Manager',
    location: 'Remote/Lagos',
    period: 'July 2023 – April 2024',
    highlights: [
      'Conducted market research driving strategic decisions for product innovation and leveraged technical expertise to boost user adoption.',
      'Managed the product lifecycle, utilizing strategic thinking for innovative development.',
    ],
  },
  {
    company: 'Africa Teen Tech Festival',
    role: 'Program Coordinator',
    location: 'Lagos, Nigeria',
    period: 'June 2023 – June 2025',
    highlights: [
      'Led initiatives focused on boosting student engagement, fostering collaborative learning, and promoting accessibility.',
      'Championed the integration of cutting-edge technologies, including AI and data analytics, to tailor personalized learning experiences.',
    ],
  },
  {
    company: 'World Coverage Shipment & Cargo Ltd',
    role: 'Digital Marketing & Growth Associate',
    location: 'Lagos, Nigeria',
    period: 'May 2022 – February 2023',
    highlights: [
      'Planned and executed comprehensive digital marketing strategies using SEO/SEM, email, and social media, resulting in a 38% increase in social media engagement.',
      'Analyzed campaign performance to optimize ROI and boosted customer acquisition rates by 17% through data-driven insights.',
    ],
  },
];

const education = [
  {
    degree: 'B.Sc. Software Engineering',
    institution: 'Miva Open University',
    focus: 'Focus on Product Innovation',
  },
  {
    degree: 'Mini MBA, Innovation Management',
    institution: 'Tekedia Institute',
    focus: 'Innovation, Growth & Digital Execution',
  },
  {
    degree: 'Mechatronics Engineering',
    institution: 'Institute for Industrial Technology',
    focus: 'Industrial Automation & Control Systems',
  },
];

const certifications = [
  { name: 'Generative AI: The Evolution of Thoughtful Online Search', issuer: 'LinkedIn Learning', year: '2024' },
  { name: 'Generative AI in Learning and Development', issuer: 'LinkedIn Learning', year: '2024' },
  { name: 'Product Launches Micro-Certification (PRLC)™', issuer: 'Product School', year: '2024' },
  { name: 'Product Strategy Micro-Certification (PSC)', issuer: 'Product School', year: '2024' },
  { name: 'Software Product Management', issuer: 'University of Alberta / Coursera', year: '2024' },
  { name: 'Client Needs and Software Requirements', issuer: 'Product School', year: '2024' },
  { name: 'Product Innovation for Product Managers', issuer: 'LinkedIn Learning', year: '2022' },
  { name: 'Fundamentals of Digital Marketing', issuer: 'Google Digital Garage', year: '2020' },
];

const skillCategories = [
  {
    title: 'Strategy & Innovation',
    skills: ['Digital Strategy Development', 'Product Management', 'Growth Hacking', 'Business Development', 'Strategic Roadmapping'],
  },
  {
    title: 'AI & Technology',
    skills: ['Prompt Engineering', 'Generative AI Workflows', 'Vibe Marketing/Coding', 'EdTech Solutions', 'Stakeholder Engagement'],
  },
  {
    title: 'Marketing & Community',
    skills: ['Digital Marketing', 'Community Building', 'Brand Identity', 'Content Strategy', 'SEO/SEM'],
  },
];

const Resume = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/downloads/JEREMIAH_ADEYEMI_CV.pdf';
    link.download = 'Jeremiah_Adeyemi_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPLGCase = () => {
    const link = document.createElement('a');
    link.href = '/downloads/JEREMIAH_ADEYEMI_PLG_CASE.pdf';
    link.download = 'Jeremiah_Adeyemi_PLG_Case.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-gold/5" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="text-foreground">Jeremiah</span>{' '}
              <span className="text-gold">Adeyemi</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary font-medium mb-4">
              #1 DigiTech Strategist for Future-Proof Careers & Businesses
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Product Architect | Growth Strategist | Building toward AI Engineering
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" />
                <span>Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" />
                <span>+234 803 883 8094</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold" />
                <span>jaydigitalstrategist@gmail.com</span>
              </div>
              <a 
                href="https://www.linkedin.com/in/jeremiah-adeyemi-b623b1100" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Linkedin className="h-4 w-4 text-gold" />
                <span>LinkedIn</span>
              </a>
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={handleDownload}
                size="lg"
                className="bg-gold hover:bg-gold/90 text-primary-foreground gap-2 text-lg px-8 py-6"
              >
                <Download className="h-5 w-5" />
                Download CV
              </Button>
              <Button
                onClick={handleDownloadPLGCase}
                size="lg"
                variant="outline"
                className="border-gold/40 text-foreground hover:bg-gold/10 gap-2 text-lg px-8 py-6"
              >
                <Download className="h-5 w-5" />
                Download PLG Case
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Professional Summary */}
      <section className="py-16 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="h-6 w-6 text-gold" />
              <h2 className="text-2xl font-bold text-foreground">Professional Summary</h2>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
              <p className="text-muted-foreground leading-relaxed text-lg">
                I help Multi-Domain Professionals and Organizations <span className="text-gold font-semibold">BUILD AGENCY</span>, <span className="text-gold font-semibold">CREATE VALUE</span>, and <span className="text-gold font-semibold">DRIVE GROWTH</span> in the evolving digital landscape. As a DigiTech Strategist and Product Architect building toward AI Engineering, I don't just follow trends; I help you future-proof your career and business against them.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                My journey from Digital Marketing to Growth Product Strategy mirrors the rapid evolution of the tech landscape itself. Today, I sit at the intersection of Innovation, Strategy, and Community, solving complex business challenges by blending technological foresight with human-centric engagement.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Competencies */}
      <section className="py-16">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Core Competencies</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {skillCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-6"
                >
                  <h3 className="text-lg font-semibold text-gold mb-4">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-primary/10 text-primary text-sm rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 bg-muted/30">
        <div className="container-wide">
          <div className="flex items-center gap-3 mb-12 justify-center">
            <Briefcase className="h-6 w-6 text-gold" />
            <h2 className="text-2xl font-bold text-foreground">Professional Experience</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-border" />

              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative mb-8 md:mb-12 ${
                    index % 2 === 0 ? 'md:pr-8 md:text-right md:ml-0 md:mr-auto md:w-1/2' : 'md:pl-8 md:ml-auto md:w-1/2'
                  } pl-8 md:pl-0`}
                >
                  {/* Timeline dot */}
                  <div className={`absolute w-4 h-4 bg-gold rounded-full border-4 border-background top-2 ${
                    index % 2 === 0 ? 'left-0 md:left-auto md:-right-2' : 'left-0 md:-left-2'
                  } transform -translate-x-1/2 md:translate-x-0`} />

                  <div className="bg-card border border-border rounded-2xl p-6 hover:border-gold/50 transition-colors">
                    <div className={`mb-3 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                      <p className="text-gold font-medium">{exp.company}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1 flex-wrap">
                        <span>{exp.period}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <ul className={`space-y-2 text-muted-foreground text-sm ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="leading-relaxed">{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16">
        <div className="container-wide">
          <div className="flex items-center gap-3 mb-12 justify-center">
            <GraduationCap className="h-6 w-6 text-gold" />
            <h2 className="text-2xl font-bold text-foreground">Education</h2>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 text-center hover:border-gold/50 transition-colors"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">{edu.degree}</h3>
                <p className="text-gold font-medium mb-2">{edu.institution}</p>
                <p className="text-sm text-muted-foreground">{edu.focus}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-muted/30">
        <div className="container-wide">
          <div className="flex items-center gap-3 mb-12 justify-center">
            <Award className="h-6 w-6 text-gold" />
            <h2 className="text-2xl font-bold text-foreground">Certifications & Training</h2>
          </div>

          <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-card border border-border rounded-xl p-4 hover:border-gold/50 transition-colors"
              >
                <p className="text-sm font-medium text-foreground mb-2">{cert.name}</p>
                <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                <span className="text-xs text-gold">{cert.year}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="py-16">
        <div className="container-wide text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Connect?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Download my full CV for a detailed overview of my experience, or reach out to discuss how I can help future-proof your career or business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleDownload}
                size="lg"
                className="bg-gold hover:bg-gold/90 text-primary-foreground gap-2"
              >
                <Download className="h-5 w-5" />
                Download CV
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="border-gold text-gold hover:bg-gold/10"
              >
                <a href="mailto:jaydigitalstrategist@gmail.com">
                  <Mail className="h-5 w-5 mr-2" />
                  Get In Touch
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Resume;
