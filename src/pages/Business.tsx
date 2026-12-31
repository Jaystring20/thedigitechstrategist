import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { RisingTitle } from '@/components/Motion';
import { usePageTitle } from '@/hooks/usePageTitle';
import { cases } from '@/data/work';
import { mailto } from '@/lib/contact';

/** Each job points at something already built, so the answer is proof and not a promise. */
const jobs = [
  { job: 'Reading customer messages', id: 'sentra', answer: 'AI reads every message, sorts it, and tells you which problem keeps coming back.' },
  { job: 'Selling online', id: 'mnh-eyewear', answer: 'Shoppers try the frames on their own face, so they are surer before they pay.' },
  { job: 'Taking bookings', id: 'innerspace', answer: 'Visitors answer a few questions and book a session without a phone call.' },
  { job: 'Registering people', id: 'yali-summit', answer: 'Every kind of attendee gets the right form, and sponsors have their own way in.' },
  { job: 'Explaining results', id: 'veridia', answer: 'AI turns technical results into plain English that people can act on.' },
].map((j) => ({ ...j, build: cases.find((c) => c.id === j.id)! }));

const steps = [
  { title: 'Find the job worth fixing', text: 'We go through how the work happens today, and pick the one job where AI would save the most time or money.' },
  { title: 'Build the smallest version that works', text: 'I set up the tools and build a working version around your real process, so you can judge it by using it.' },
  { title: 'Hand it to your team', text: 'Your people learn to run it. A simple dashboard shows whether it is helping, and what to fix next.' },
];

type Job = (typeof jobs)[number];

const Business = () => {
  const [picked, setPicked] = useState(0);
  const reduced = useReducedMotion();
  usePageTitle('For business');

  return (
    <Layout>
      <section className="shell grid gap-x-[5vw] pb-20 pt-28 lg:min-h-[100svh] lg:grid-cols-[1fr_1.05fr] lg:items-center lg:pt-24">
        <div>
          <RisingTitle className="text-[11vw] lg:text-[min(5.3vw,11svh)]" lines={['Which job', 'slows you down?']} />
          <p className="lede mt-5 max-w-[44ch]">Pick one, and I'll show you something I've already built for it.</p>
          <ul className="mt-9 border-b border-border">
            {jobs.map((j, i) => (
              <li key={j.id} className="border-t border-border">
                <button type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}
                  className="focus-ring flex min-h-14 w-full items-center py-2.5 text-left text-[clamp(1.35rem,1.9vw,2rem)] font-semibold tracking-[-0.03em] text-foreground/55 transition-[color,transform] duration-300 hover:text-foreground aria-pressed:text-accent lg:aria-pressed:translate-x-3">
                  {j.job}
                </button>
                {i === picked && <div className="pb-8 lg:hidden"><Answer job={j} /></div>}
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:block" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={picked} initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
              <Answer job={jobs[picked]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Each step slides over the last one, so the order is felt as well as read. */}
      <section aria-labelledby="how">
        <h2 id="how" className="shell display border-t border-border py-20 text-[clamp(2.4rem,5vw,5.4rem)] md:py-28">How we'd work</h2>
        {steps.map((s) => (
          <div key={s.title} className="sticky top-16 flex min-h-[62svh] items-center border-t border-foreground/30 bg-background md:min-h-[72svh]">
            <div className="shell grid gap-6 py-16 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
              <h3 className="display max-w-[11em] text-[clamp(2.5rem,6.4vw,7.2rem)]">{s.title}</h3>
              <p className="lede max-w-[40ch] md:text-xl">{s.text}</p>
            </div>
          </div>
        ))}
      </section>
    </Layout>
  );
};

function Answer({ job }: { job: Job }) {
  const { build } = job;
  return (
    <div>
      <div className="aspect-[4/3] overflow-hidden border border-foreground/20 bg-card">
        <img src={build.image} alt={`${build.name} screen`} className="h-full w-full object-cover object-left-top" />
      </div>
      <p className="mt-5 max-w-[46ch] text-xl font-medium leading-snug">{job.answer}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
        <a href={mailto(`${job.job}: can you help?`)} className="key key-bone">Email me about this</a>
        <Link to={build.caseStudy ?? `/portfolio#${build.id}`} className="text-link">See {build.name}</Link>
      </div>
    </div>
  );
}

export default Business;
