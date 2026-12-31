import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { BlueprintForm } from '@/components/BlueprintForm';
import { BuildSequence } from '@/components/buildwithja/BuildSequence';
import crane from '@/assets/buildwith-crane.webp';
import block from '@/assets/buildwith-ja.webp';
import cover from '@/assets/blueprint-cover.webp';

const ease = [0.16, 1, 0.3, 1] as const;

const BuildWithJA = () => {
  const reduced = useReducedMotion();
  useEffect(() => {
    const before = document.title;
    document.title = 'BuildWithJA | Building what lasts';
    return () => { document.title = before; };
  }, []);

  return (
    <Layout>
      <section className="shell relative flex min-h-[100svh] flex-col justify-between gap-14 overflow-clip pb-14 pt-28 md:pt-32">
        <h1 className="display text-[11vw] md:text-[min(7.2vw,14svh)]">
          Building <span className="marker">what lasts</span>
          <br className="hidden md:block" /> in business and careers.
        </h1>
        <div className="grid items-end gap-14 md:grid-cols-2">
          <div>
            <p className="lede max-w-[36ch] md:text-xl">
              I help founders and professionals build growth systems with AI, and I show the build step by step.
            </p>
            <a href="#blueprint" className="key key-accent mt-7">Get the free Blueprint</a>
          </div>
          <div role="img" aria-label="BuildWithJA, by The DigiTECH Strategist" className="relative aspect-[1450/832] w-full max-w-[min(38rem,70svh)] md:justify-self-end">
            <img src={crane} alt="" className="absolute inset-0 h-full w-full" />
            <img src={block} alt="" className="absolute inset-0 h-full w-full" />
          </div>
        </div>
      </section>

      <section className="shell grid gap-16 border-t border-border py-24 md:grid-cols-2 md:gap-0 md:py-36">
        <div className="md:pr-16">
          <h2 className="display text-[clamp(2.2rem,4.2vw,4.4rem)]">Build the business</h2>
          <p className="lede mt-5 max-w-[38ch]">For founders and business owners. Build a system that brings in steady leads, so growth stops depending on luck.</p>
          <Link to="/business" className="text-link mt-5">For business</Link>
        </div>
        <div className="md:border-l md:border-border md:pl-16">
          <h2 className="display text-[clamp(2.2rem,4.2vw,4.4rem)]">Build yourself</h2>
          <p className="lede mt-5 max-w-[38ch]">For professionals who are good at their job but invisible outside it. Build the skills and the proof to be seen.</p>
          <Link to="/professionals" className="text-link mt-5">For professionals</Link>
        </div>
      </section>

      <BuildSequence />

      <section className="shell border-t border-border py-24 md:py-36">
        <h2 className="display max-w-[14ch] text-[clamp(2.4rem,5vw,5.4rem)]">How you can be part of it.</h2>
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-0">
          <div className="md:pr-12">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Start free</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em]">Get the Blueprint</h3>
            <p className="lede mt-4 max-w-[30ch] text-base">A free seven-day guide. Each day has one practical step to build with AI, not just read about it.</p>
            <a href="#blueprint" className="text-link mt-6">Get it free</a>
          </div>
          <div className="md:border-l md:border-border md:px-12">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Follow the build</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em]">BuildWithJA Insights</h3>
            <p className="lede mt-4 max-w-[30ch] text-base">The newsletter. Each issue shows one real build, with a toolkit and a workbook you can use the same week.</p>
            <a href="https://www.linkedin.com/newsletters/buildwithja-insights-7350485377041760257/" target="_blank" rel="noopener noreferrer" className="text-link mt-6">Read the newsletter on LinkedIn</a>
          </div>
          <div className="md:border-l md:border-border md:pl-12">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Build with me</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em]">Workshops, cohorts, consultations</h3>
            <p className="lede mt-4 max-w-[30ch] text-base">For people ready to build a growth system for their business or career, step by step, alongside me.</p>
            <a href="https://www.linkedin.com/in/jeremiah-adeyemi-b623b1100/" target="_blank" rel="noopener noreferrer" className="text-link mt-6">Message me on LinkedIn</a>
          </div>
        </div>
      </section>

      <section className="shell border-t border-border py-32 md:py-52">
        <motion.p
          initial={reduced ? false : { opacity: 0.12, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease }}
          className="display pb-[0.15em] text-[clamp(2.7rem,8vw,9rem)]"
        >
          Vision without infrastructure is just inspiration<span className="text-accent">.</span>
        </motion.p>
        <p className="lede mt-8 max-w-[44ch] md:text-xl">
          You don't need to be a founder or a techie to build. You need an idea, the will to start, and the patience to keep going.
        </p>
      </section>

      <section id="blueprint" className="shell grid scroll-mt-16 items-center gap-14 border-t border-border py-24 md:py-36 lg:grid-cols-[0.8fr_1.4fr] lg:gap-24">
        <img src={cover} alt="Cover of The Professional Builder's Blueprint" loading="lazy" className="w-56 lg:w-full lg:max-w-sm" />
        <div>
          <h2 className="display text-[clamp(2.4rem,5vw,5.4rem)]">Seven days to start building.</h2>
          <p className="lede mt-5 max-w-[52ch]">
            The Professional Builder's Blueprint is a free 7-day PDF guide. Each day has one practical step to help
            you build with AI instead of just reading about it.
          </p>
          <BlueprintForm />
        </div>
      </section>
    </Layout>
  );
};

export default BuildWithJA;
