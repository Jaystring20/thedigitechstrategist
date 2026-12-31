import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { BlueprintForm } from '@/components/BlueprintForm';
import { RisingTitle } from '@/components/Motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { usePageTitle } from '@/hooks/usePageTitle';
import { mailto } from '@/lib/contact';
import cover from '@/assets/blueprint-cover.webp';

const shifts = [
  { from: 'Passive employee', to: 'Active strategist', text: 'Stop waiting for a job description to define your worth. Work out where your skills meet, and offer that.',
    today: 'Write down what you want to be known for in 2035. Circle one skill that gets you there.' },
  { from: 'Learning alone', to: 'Building with others', text: 'Nobody keeps up with this pace of change alone. The right people help you learn faster than another course.',
    today: 'Choose one community, online or offline, and add something useful to it every week.' },
  { from: 'Consumer', to: 'Creator', text: "Don't only use new tools. Make something with them, and let people see it. That is how they learn what you can do.",
    today: 'Publish one small thing you learned this week. A LinkedIn post or a two-minute video is enough.' },
];

const faqs = [
  { q: 'What is in the Blueprint?', a: 'A short PDF guide, sent to your email. You work through it over seven days: where your career is stuck, which AI tools are worth your time, how to describe what you do, and how to keep going.' },
  { q: 'Do I need to be technical?', a: 'No. You need an idea, the will to start and the patience to keep going.' },
  { q: 'Can I work with you one to one?', a: 'Yes. I help professionals choose a direction, tell their story clearly and plan the next move. Email me with where you are now and where you want to be.' },
  { q: 'How is BuildWithJA connected to The DigiTech Strategist?', a: "The DigiTech Strategist is me, Jeremiah Adeyemi. BuildWithJA is where I teach what I've learned from building." },
];

const Professionals = () => {
  usePageTitle('For professionals');
  return (
    <Layout>
      <section className="shell flex flex-col justify-end pb-16 pt-32 md:min-h-[100svh] md:pb-14 md:pt-28">
        <RisingTitle className="text-[11.4vw] md:text-[min(8.8vw,17svh)]" lines={['Good at your job.', <span key="i"><span className="marker">Invisible</span> outside it?</span>]} />
        <div className="mt-8 flex flex-col items-start gap-7 md:flex-row md:items-end md:justify-between">
          <p className="lede max-w-[40ch] md:text-xl">BuildWithJA helps professionals build the skills, and the proof, that get them seen.</p>
          <a href="#blueprint" className="key key-accent">Get the free Blueprint</a>
        </div>
      </section>

      <section aria-labelledby="shifts" className="border-t border-border pt-24 md:pt-36">
        <h2 id="shifts" className="shell display text-[clamp(2.4rem,5vw,5.4rem)]">Three shifts to make</h2>
        {shifts.map((s) => <Shift key={s.to} {...s} />)}
      </section>

      <section id="blueprint" className="shell grid scroll-mt-16 items-center gap-14 border-t border-border py-24 md:py-36 lg:grid-cols-[0.8fr_1.4fr] lg:gap-24">
        <img src={cover} alt="Cover of The Professional Builder's Blueprint" loading="lazy" className="w-56 lg:w-full lg:max-w-sm" />
        <div>
          <h2 className="display text-[clamp(2.4rem,5vw,5.4rem)]">Start with seven days.</h2>
          <p className="lede mt-5 max-w-[50ch]">The Professional Builder's Blueprint is a free PDF guide. Work through one practical step a day.</p>
          <BlueprintForm source="offer-section" />
        </div>
      </section>

      <section className="shell border-t border-border py-24 md:py-36">
        <h2 className="display text-[clamp(2.4rem,5vw,5.4rem)]">Questions people ask</h2>
        <Accordion type="single" collapsible className="mt-10 max-w-4xl">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-border">
              <AccordionTrigger className="focus-ring py-6 text-left text-xl font-semibold tracking-[-0.02em] hover:no-underline md:text-2xl">{f.q}</AccordionTrigger>
              <AccordionContent className="max-w-[60ch] pb-7 text-lg leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-12 flex flex-wrap gap-x-7">
          <a href={mailto('Working one to one')} className="text-link">Email me</a>
          <Link to="/buildwithja" className="text-link">About BuildWithJA</Link>
        </div>
      </section>
    </Layout>
  );
};

/** The old habit is crossed out and the new one arrives, tied to the scroll. */
function Shift({ from, to, text, today }: (typeof shifts)[number]) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.42'] });
  const strike = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const dim = useTransform(scrollYProgress, [0.3, 0.6], [1, 0.4]);
  const y = useTransform(scrollYProgress, [0.4, 1], ['105%', '0%']);
  const type = 'display text-[clamp(2.3rem,7.4vw,8.4rem)]';
  return (
    <div ref={ref} className="shell border-b border-border py-20 last:border-b-0 md:py-32">
      <h3>
        <span className="sr-only">From {from.toLowerCase()} to {to.toLowerCase()}</span>
        <motion.span aria-hidden style={reduced ? { opacity: 0.45 } : { opacity: dim }} className={`${type} relative inline-block`}>
          {from}
          <motion.span style={reduced ? undefined : { scaleX: strike }} className="absolute inset-x-0 top-[0.56em] h-[0.07em] origin-left bg-foreground" />
        </motion.span>
        <span aria-hidden className="-mb-3 block overflow-hidden pb-6">
          <motion.span style={reduced ? undefined : { y }} className={`${type} block`}>{to}</motion.span>
        </span>
      </h3>
      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-16">
        <p className="lede max-w-[44ch] md:text-xl">{text}</p>
        <div className="max-w-[44ch] border-l-2 border-accent pl-6">
          <p className="font-semibold">Do this today</p>
          <p className="mt-1 text-lg leading-snug text-foreground/85">{today}</p>
        </div>
      </div>
    </div>
  );
}

export default Professionals;
