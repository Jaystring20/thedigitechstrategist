import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { ReadOn, RisingTitle } from '@/components/Motion';
import { usePageTitle } from '@/hooks/usePageTitle';
import portrait from '@/assets/jeremiah-suit.webp';
import buildwith from '@/assets/buildwith-logo.webp';

const story = [
  'I started with hardware. A mechatronics diploma taught me that mechanical, electronic and control parts only work when they\'re integrated, and that faults usually show up where parts meet. At CHI Limited I did that work every day: find the fault, fix it, keep it running.',
  'Marketing showed me what people respond to. Product work taught me how to choose what to build. Teaching showed me where people get stuck. Each step was the same skill: connecting parts that were built separately.',
  'Now I build applied AI into products. My case study Sentra turns customer email into themes, issues and severity, so a team can see the pattern behind the complaints. VeriDIA turns lab results into plain English, checked against health sources.',
  'The tools evolved across industries and use cases. The work did not.',
];

const About = () => {
  const reduced = useReducedMotion();
  usePageTitle('About');
  return (
    <Layout>
      <section className="relative lg:grid lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative h-[104vw] overflow-hidden sm:h-[80vw] lg:sticky lg:top-0 lg:h-[100svh]">
          <motion.img src={portrait} alt="Jeremiah Adeyemi in a tan suit, patterned tie and tinted round glasses" width={756} height={1208}
            initial={reduced ? false : { scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full object-cover object-top" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background via-background/0 via-40% to-background/40 lg:bg-gradient-to-l lg:via-background/10 lg:via-45% lg:to-transparent" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-background to-transparent lg:block" />
        </div>
        <div className="shell relative -mt-[16vw] lg:mt-0 lg:pl-[4vw]">
          <div className="flex flex-col justify-end lg:min-h-[100svh] lg:pb-14 lg:pt-28">
            <RisingTitle className="text-[13vw] lg:text-[min(7.4vw,15svh)]" lines={['I connect', 'the parts.']} />
            <p className="lede mt-6 max-w-[36ch] md:text-xl">I'm Jeremiah Adeyemi, a Product Architect and DigiTech Strategist. I build products, the growth systems behind them and the teams who run them, and I'm building toward AI engineering.</p>
          </div>
          <div className="space-y-24 py-24 md:space-y-40 md:py-40">
            {story.map((p) => (
              <ReadOn key={p} className="max-w-[24em] text-[clamp(1.5rem,2.5vw,2.6rem)] font-semibold leading-[1.28] tracking-[-0.03em]">{p}</ReadOn>
            ))}
            <Link to="/resume" className="key key-line">See the full timeline</Link>
          </div>
        </div>
      </section>

      {/* A family tree: one person, two places the work happens. */}
      <section className="shell border-t border-border py-24 md:py-36">
        <h2 className="display text-[clamp(2.4rem,5vw,5.4rem)]">How it all fits together</h2>
        <div className="mt-14 md:mt-20">
          <div className="border border-foreground/30 p-7 md:p-10">
            <h3 className="display text-[clamp(1.9rem,3.6vw,4rem)]">The DigiTech Strategist</h3>
            <p className="lede mt-4 max-w-[48ch]">That's me. I take an idea from problem to working product, and this site is where I show it.</p>
            <Link to="/portfolio" className="text-link mt-3">See the work</Link>
          </div>
          <div aria-hidden className="mx-auto hidden h-14 w-px bg-foreground/30 md:block" />
          <div aria-hidden className="mx-auto hidden h-8 w-1/2 border-x border-t border-foreground/30 md:block" />
          <div className="grid md:grid-cols-2 md:gap-10">
            <div className="flex flex-col border border-t-0 border-foreground/30 p-7 md:border-t md:p-10">
              <h3 className="text-3xl font-semibold tracking-[-0.03em]">Digital Creatives Hub</h3>
              <p className="lede mt-4 max-w-[40ch]">My company. We design and build websites, stores and platforms for clients.</p>
              <a href="https://www.digitalcreativeshubltd.com" target="_blank" rel="noopener noreferrer" className="text-link mt-3 self-start">
                Visit the company<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <div className="flex flex-col border border-t-0 border-foreground/30 p-7 md:border-t md:p-10">
              <h3 className="sr-only">BuildWithJA</h3>
              <img src={buildwith} alt="" width={1450} height={832} loading="lazy" className="w-44 self-start" />
              <p className="lede mt-6 max-w-[40ch]">Where I teach. I help founders and professionals build with AI, one step at a time.</p>
              <Link to="/buildwithja" className="text-link mt-3 self-start">Go to BuildWithJA</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="shell border-t border-border py-32 md:py-52">
        <ReadOn className="display pb-[0.12em] text-[clamp(2.6rem,7.6vw,8.6rem)]">The world doesn't need more consumers. It needs builders.</ReadOn>
      </section>
    </Layout>
  );
};

export default About;
