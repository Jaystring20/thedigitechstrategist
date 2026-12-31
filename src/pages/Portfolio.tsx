import { Link } from 'react-router-dom';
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

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  url?: string;
  caseStudy?: string;
}

const projects: Project[] = [
  {
    title: 'Sentra: Feedback Intelligence',
    category: 'AI Workflow',
    description: 'An AI feedback pipeline and dashboard that turns customer emails into trends, recurring problems and alerts, with the original messages behind every insight. A capstone project and working prototype, shown with sample data.',
    image: sentraOverview,
    caseStudy: '/portfolio/sentra',
  },
  {
    title: 'VeriDIA',
    category: 'Health & Wellness',
    description: 'An AI-powered health companion built for Nigerians: translating clinical lab results into plain English and culturally-grounded Nigerian dietary plans. Every interpretation is cross-checked against authoritative sources including WHO, CDC, FMOH Nigeria, Mayo Clinic, NIH MedlinePlus, USDA, and Africa CDC. Conceptualized, designed, and shipped end-to-end as a solo product build leveraging AI.',
    image: naijaHealthBuddy,
    url: 'https://www.getveridia.app',
    caseStudy: '/ventures/veridia',
  },
  {
    title: 'DDO - The Learning Liberation Specialist',
    category: 'Education',
    description: 'A specialized educational platform helping children who struggle with reading, math, and learning challenges using neuroscience-backed, evidence-based methods including structured literacy techniques and Montessori-informed practices.',
    image: ddoLearningLiberation,
    url: 'https://thelearningliberationspecialist.lovable.app/',
  },
  {
    title: 'Innerspace - Nigerian Interior Design Studio',
    category: 'Interior Design',
    description: 'A Nigerian interior design studio offering a guided, tech-enabled design journey for homes, offices, salons, and gyms. Features style assessments, virtual consultations, and curated design directions tailored to lifestyle and budget.',
    image: innerspaceInteriorDesign,
    url: 'https://innerspace-innovations.lovable.app/',
  },
  {
    title: 'Ecopath - Circular Economy Platform',
    category: 'Sustainability',
    description: 'A pioneering circular economy platform connecting Nigerian universities with sustainable cartridge remanufacturing. Features token-based incentives, university portals, mobile field tools with GPS tracking, Paystack integration, and real-time environmental impact dashboards.',
    image: ecopathCircularEconomy,
    url: 'https://ecopath.lovable.app',
  },
  {
    title: 'Everything Household',
    category: 'E-commerce',
    description: 'An online platform offering premium Turkish and international household essentials. Features curated product showcases, elegant design inspiration, and a seamless shopping experience for quality home goods.',
    image: everythingHousehold,
    url: 'https://everythinghousehold.lovable.app',
  },
  {
    title: 'Bunmi Flex | Yoga for Movement, Healing & Alignment',
    category: 'Health & Wellness',
    description: 'A yoga platform offering accessible, intentional yoga classes designed to help individuals reconnect with their bodies through movement, breath, and mindfulness. Features group Vinyasa, Yin yoga, restorative sessions, private one-on-one sessions, and wellness consultations.',
    image: bunmiflexYoga,
    url: 'https://bunmiflex.lovable.app',
  },
  {
    title: 'The DigiTech Strategist',
    category: 'Career Strategy',
    description: 'A strategic platform focused on building career agency in the AI age. Offers guidance, resources, and consulting to help individuals navigate and succeed amidst the evolving landscape shaped by artificial intelligence and digital transformation.',
    image: digitechStrategist,
    url: 'https://thedigitechstrategist.lovable.app/',
  },
  {
    title: 'Healing The Broken Hearted Foundation',
    category: 'Non-Profit',
    description: 'A foundation dedicated to empowering widows and widowers across Nigeria through compassionate support, community connection, and programs that rebuild hope and resilience.',
    image: healingBrokenHearted,
    url: 'https://healingthebrokenhearted.lovable.app',
  },
  {
    title: 'Soteria Eye Clinic | M & H Eyewear',
    category: 'Web Development',
    description: 'A unified experience combining premium eye care services with designer eyewear. The platform provides comprehensive eye exams, specialist care, contact lens fittings, and a curated collection of luxury designer frames with advanced AI-powered try-on technology. Multi-location clinic across Lagos, Delta, and Uyo.',
    image: soteriaEyeClinic,
    url: 'https://soteriaeyeclinic.lovable.app/',
    caseStudy: '/ventures/mnh-eyewear',
  },
  {
    title: 'The Discovery Church',
    category: 'Web Development',
    description: 'A global movement website for young people to grow spiritually, experience the supernatural, and become bold followers of Christ. Features dynamic community pages, event listings, sermon archives, and an engaging feed platform. Designed with a modern dark theme and inspiring visual identity.',
    image: theDiscoveryChurch,
    url: 'https://www.thediscoverylagos.org',
  },
];

const Portfolio = () => (
  <Layout>
    <section className="shell pb-12 pt-28 md:pb-20 md:pt-36">
      <h1 className="display text-[clamp(5rem,20vw,22rem)]">Work</h1>
      <p className="mt-6 max-w-[44ch] text-xl leading-snug md:text-2xl">
        {projects.length} products and websites, from AI systems to online stores. Open one to
        see how it works.
      </p>
    </section>

    <div>
      {projects.map((p, i) => (
        <article
          key={p.title}
          className="group border-t-2 border-foreground transition-colors duration-300 focus-within:bg-gold focus-within:text-[hsl(90_7%_8%)] hover:bg-gold hover:text-[hsl(90_7%_8%)]"
        >
          <div className="shell grid gap-6 py-8 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-12 md:py-10">
            <div className="overflow-hidden border-2 border-current bg-foreground">
              <img
                src={p.image}
                alt={`${p.title} screenshot`}
                loading={i < 2 ? 'eager' : 'lazy'}
                className="aspect-[2/1] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div>
              <p className="text-lg font-bold">{p.category}</p>
              <h2 className="display mt-3 text-[clamp(2.8rem,5.2vw,5.6rem)]">{p.title}</h2>
              <p className="mt-4 max-w-[54ch] text-lg leading-snug">{p.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {p.caseStudy && (
                  <Link to={p.caseStudy} className="key key-ink hover:!bg-[hsl(100_8%_92%)]" aria-label={`Read the ${p.title} case study`}>
                    Read the case study
                  </Link>
                )}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="key hover:bg-[hsl(90_7%_8%)] hover:text-[hsl(100_8%_92%)]">
                    Visit site<span className="sr-only">: {p.title} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  </Layout>
);

export default Portfolio;
