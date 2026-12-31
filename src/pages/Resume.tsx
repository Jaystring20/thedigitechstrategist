import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { RisingTitle } from '@/components/Motion';
import { usePageTitle } from '@/hooks/usePageTitle';
import { EMAIL } from '@/lib/contact';

interface Role { company: string; role: string; from: [number, number]; to?: [number, number]; points: string[] }

const roles: Role[] = [
  { company: 'Digital Creatives Hub', role: 'Lead Strategist', from: [2025, 1], points: [
    'Lead strategy for a company that connects creatives with brands and paid work.',
    'Run a platform that combines AI tools, training and innovation labs, to help people move from learning into work.',
    'Match skilled creators with real client projects.'] },
  { company: 'AI Peers', role: 'Facilitator and Mentor', from: [2024, 9], points: [
    'Teach educators, creatives and marketers to use AI in their daily work.',
    'Help educators bring AI into lessons and admin, and teach creatives to write better prompts.',
    'Teach marketers to build automated funnels and campaigns with low-code tools.'] },
  { company: 'Global AI Council', role: 'Education Program Lead', from: [2024, 11], to: [2025, 10], points: [
    'Designed an AI literacy curriculum for educators.',
    'Ran education programmes on using AI, and grew a community of educators around them.'] },
  { company: 'Imperial EdTech', role: 'Business Development and Growth Executive', from: [2024, 2], to: [2025, 10], points: [
    'Researched the market and competitors to find new opportunities and improve the product.',
    'Worked with marketing on campaigns that brought in leads and turned them into customers.',
    'Built and kept strong client relationships.'] },
  { company: 'Opex Consulting', role: 'Software Product Manager', from: [2023, 7], to: [2024, 4], points: [
    'Ran the market research behind product decisions, and worked on getting more people to use the product.',
    'Managed the product from idea to release.'] },
  { company: 'Africa Teen Tech Festival', role: 'Program Coordinator', from: [2023, 6], to: [2025, 6], points: [
    'Led work to get students more involved, learning together and able to take part.',
    'Brought AI and data into the programme to make learning more personal.'] },
  { company: 'World Coverage Shipment & Cargo', role: 'Digital Marketing and Growth Associate', from: [2022, 5], to: [2023, 2], points: [
    'Planned and ran search, email and social media marketing. Social media engagement rose 38%.',
    'Used campaign data to improve results. Customer acquisition rose 17%.'] },
  { company: 'CHI Limited', role: 'Maintenance Technician', from: [2016, 6], to: [2017, 9], points: [
    'Installed and repaired electrical systems, motors and control panels.',
    'Maintained automated warehouse racking and truck shuttles.'] },
  { company: 'CHI Limited', role: 'Industrial Trainee', from: [2015, 3], to: [2015, 12], points: [
    'Trained on electrical installations, motor and panel repairs, and automated racking.'] },
];

const education = [
  ['B.Sc. Software Engineering', 'Miva Open University'],
  ['Mini MBA, Innovation Management', 'Tekedia Institute'],
  ['Mechatronics Engineering', 'Institute for Industrial Technology'],
];

const certifications: { group: string; items: [string, string][] }[] = [
  { group: 'AI', items: [
    ['Generative AI: The Evolution of Thoughtful Online Search', 'LinkedIn Learning, 2024'],
    ['Generative AI in Learning and Development', 'LinkedIn Learning, 2024']] },
  { group: 'Product', items: [
    ['Software Product Management', 'University of Alberta, Coursera, 2024'],
    ['Product Launches Micro-Certification', 'Product School, 2024'],
    ['Product Strategy Micro-Certification', 'Product School, 2024'],
    ['Client Needs and Software Requirements', 'Product School, 2024'],
    ['Product Innovation for Product Managers', 'LinkedIn Learning, 2022']] },
  { group: 'Marketing', items: [['Fundamentals of Digital Marketing', 'Google Digital Garage, 2020']] },
];

const skills = [
  ['Strategy', 'Digital strategy, product management, business development, growth, roadmaps'],
  ['AI and technology', 'Prompt engineering, AI workflows, vibe coding, education technology'],
  ['Marketing and community', 'Digital marketing, community building, brand identity, content, search'],
];

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const START = 2015;
const now = new Date();
const END = now.getFullYear() + 1;
const years = Array.from({ length: END - START }, (_, i) => START + i);
const pct = ([y, m]: [number, number], after = 0) => ((y + (m - 1 + after) / 12 - START) / (END - START)) * 100;
const label = ([y, m]: [number, number]) => `${months[m - 1]} ${y}`;

const Resume = () => {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<Set<number>>(new Set([0]));
  usePageTitle('Resume');
  const all = open.size === roles.length;
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });

  return (
    <Layout>
      <section className="shell pb-16 pt-28 md:pb-24 md:pt-32">
        <RisingTitle className="text-[clamp(3.6rem,13vw,14rem)]" lines={['Resume']} />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="max-w-[34ch] text-2xl font-semibold leading-snug tracking-[-0.02em] md:text-3xl">
              AI product builder. Before that: mechatronics, marketing, software products and teaching.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href="/downloads/JEREMIAH_ADEYEMI_CV.pdf" download="Jeremiah_Adeyemi_CV.pdf" className="key key-accent">Download CV</a>
              <a href="/downloads/JEREMIAH_ADEYEMI_PLG_CASE.pdf" download="Jeremiah_Adeyemi_PLG_Case.pdf" className="text-link">Product growth case (PDF)</a>
            </div>
          </div>
          <address className="not-italic text-muted-foreground lg:justify-self-end">
            <p>Lagos, Nigeria</p>
            <a href={`mailto:${EMAIL}`} className="focus-ring flex min-h-11 items-center hover:text-foreground">{EMAIL}</a>
            <a href="tel:+2348038838094" className="focus-ring flex min-h-11 items-center hover:text-foreground">+234 803 883 8094</a>
          </address>
        </div>
      </section>

      {/* The timeline is the experience list: each bar opens the role behind it. */}
      <section aria-labelledby="experience" className="border-t border-border py-20 md:py-28">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="experience" className="display text-[clamp(2.4rem,5vw,5.4rem)]">Experience</h2>
            <button type="button" onClick={() => setOpen(all ? new Set() : new Set(roles.map((_, i) => i)))} className="key key-line">
              {all ? 'Close all' : 'Open all'}
            </button>
          </div>
          <div aria-hidden className="mt-14 hidden grid-cols-[1fr_1.7fr_1.5rem] gap-x-8 lg:grid">
            <div className="relative col-start-2 h-6 text-sm tabular-nums text-muted-foreground">
              {years.map((y) => <span key={y} className="absolute" style={{ left: `${pct([y, 1])}%` }}>{y}</span>)}
            </div>
          </div>
          <ol className="mt-10 border-b border-border lg:mt-2">
            {roles.map((r, i) => {
              const isOpen = open.has(i);
              const left = pct(r.from);
              const right = r.to ? pct(r.to, 1) : pct([now.getFullYear(), now.getMonth() + 1], 1);
              return (
                <li key={r.company + r.role} className="border-t border-border">
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`role-${i}`} onClick={() => toggle(i)}
                      className="focus-ring group grid w-full grid-cols-[1fr_1.5rem] items-center gap-x-8 gap-y-3 py-5 text-left lg:grid-cols-[1fr_1.7fr_1.5rem]">
                      <span className="tracking-normal">
                        <span className="block text-xl font-semibold tracking-[-0.02em]">{r.company}</span>
                        <span className="mt-1 block text-base font-normal text-muted-foreground">{r.role}</span>
                        <span className="mt-1 block text-base font-normal text-muted-foreground">{label(r.from)} to {r.to ? label(r.to) : 'now'}</span>
                      </span>
                      <span aria-hidden className="relative order-last col-span-2 h-2 lg:order-none lg:col-span-1 lg:h-9">
                        <motion.span
                          initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                          style={{ left: `${left}%`, width: `${right - left}%` }}
                          className={`absolute inset-y-0 origin-left transition-colors ${isOpen ? 'bg-accent' : 'bg-foreground/25 group-hover:bg-foreground'}`} />
                      </span>
                      <Plus aria-hidden className={`h-6 w-6 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} strokeWidth={1.5} />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div id={`role-${i}`} initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                        <div className="grid gap-x-8 pb-8 pt-1 lg:grid-cols-[1fr_1.7fr_1.5rem]">
                          <ul className="max-w-[60ch] space-y-3 text-lg leading-snug lg:col-start-2">
                            {r.points.map((p) => <li key={p}>{p}</li>)}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="shell grid gap-16 border-t border-border py-20 md:py-28 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="display text-[clamp(2.2rem,3.8vw,4rem)]">Education</h2>
          <dl className="mt-10 space-y-7">
            {education.map(([d, s]) => (
              <div key={d}><dt className="text-2xl font-semibold tracking-[-0.02em]">{d}</dt><dd className="mt-1 text-lg text-muted-foreground">{s}</dd></div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="display text-[clamp(2.2rem,3.8vw,4rem)]">Skills</h2>
          <dl className="mt-10 space-y-7">
            {skills.map(([k, v]) => (
              <div key={k}><dt className="text-2xl font-semibold tracking-[-0.02em]">{k}</dt><dd className="mt-1 max-w-[44ch] text-lg text-muted-foreground">{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell border-t border-border py-20 md:py-28">
        <h2 className="display text-[clamp(2.2rem,3.8vw,4rem)]">Certifications</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2 lg:grid-cols-[1fr_1.6fr_1fr]">
          {certifications.map((c) => (
            <div key={c.group}>
              <h3 className="text-lg text-muted-foreground">{c.group}</h3>
              <ul className="mt-4 space-y-5">
                {c.items.map(([n, by]) => <li key={n}><p className="text-lg font-medium leading-snug">{n}</p><p className="mt-1 text-muted-foreground">{by}</p></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Resume;
