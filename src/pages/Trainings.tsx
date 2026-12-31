import { motion, useReducedMotion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { RisingTitle } from '@/components/Motion';
import { usePageTitle } from '@/hooks/usePageTitle';
import { mailto } from '@/lib/contact';

const levels = [
  { name: 'Start', title: 'AI Fundamentals', who: 'For people new to AI.', learn: ['How AI tools work', 'Which ones are worth using', 'Small hands-on projects'], height: 'lg:min-h-[24rem]' },
  { name: 'Apply', title: 'AI for Professionals', who: 'For people who want AI in their daily work.', learn: ['AI for your role and industry', 'Automating repeat work', 'Planning what to do next'], height: 'lg:min-h-[31rem]' },
  { name: 'Lead', title: 'AI Leadership', who: 'For people deciding how a team uses AI.', learn: ['Choosing where AI fits', 'Bringing people along', 'Knowing whether it pays off'], height: 'lg:min-h-[38rem]' },
];

const workshops = [
  { name: 'AI tools', text: 'Get real work done with the tools worth knowing.' },
  { name: 'Prompt writing', text: 'Ask clearly, check the answer, and get better results.' },
  { name: 'AI for content', text: 'Plan, write and edit faster without losing your voice.' },
  { name: 'Building with AI APIs', text: 'Connect AI to an app or workflow of your own.' },
];

const Trainings = () => {
  const reduced = useReducedMotion();
  usePageTitle('Trainings');
  return (
    <Layout>
      <section className="shell flex flex-col justify-end pb-16 pt-32 md:min-h-[86svh] md:pt-28">
        <RisingTitle className="text-[12.4vw] md:text-[min(10vw,20svh)]" lines={['Learn it by', 'building it.']} />
        <div className="mt-8 flex flex-col items-start gap-7 md:flex-row md:items-end md:justify-between">
          <p className="lede max-w-[42ch] md:text-xl">Hands-on AI training for people and teams. You leave with something that works, not a page of notes.</p>
          <a href={mailto('Training dates and prices')} className="key key-accent">Ask for dates</a>
        </div>
      </section>

      {/* Three steps that get taller, so the order and the climb are visible at a glance. */}
      <section aria-labelledby="levels" className="border-t border-border pt-24 md:pt-36">
        <h2 id="levels" className="shell display text-[clamp(2.4rem,5vw,5.4rem)]">Pick your step</h2>
        <ol className="mt-14 grid lg:grid-cols-3 lg:items-end">
          {levels.map((l, i) => (
            <motion.li key={l.name} initial={reduced ? false : { opacity: 0, y: 90 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col border-t border-foreground/30 p-7 lg:border-l lg:p-10 lg:first:border-l-0 ${l.height} ${i === 2 ? 'bg-foreground/[0.09]' : i === 1 ? 'bg-foreground/[0.05]' : 'bg-foreground/[0.02]'}`}>
              <h3 className="display text-[clamp(3rem,6vw,6.6rem)]">{l.name}</h3>
              <p className="mt-4 text-2xl font-semibold tracking-[-0.02em]">{l.title}</p>
              <p className="mt-1 text-lg text-muted-foreground">{l.who}</p>
              <ul className="mt-8 space-y-2 text-lg lg:mt-auto lg:pt-10">{l.learn.map((x) => <li key={x}>{x}</li>)}</ul>
            </motion.li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="workshops" className="shell border-t border-border py-24 md:py-36">
        <h2 id="workshops" className="display text-[clamp(2.4rem,5vw,5.4rem)]">Shorter workshops</h2>
        <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {workshops.map((w) => (
            <div key={w.name}>
              <h3 className="text-3xl font-semibold tracking-[-0.035em] md:text-5xl">{w.name}</h3>
              <p className="lede mt-3 max-w-[36ch]">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell border-t border-border py-24 md:py-40">
        <h2 className="display max-w-[11em] text-[clamp(2.7rem,7vw,7.8rem)]">Bring it to your whole team.</h2>
        <p className="lede mt-6 max-w-[46ch] md:text-xl">I shape the training around your industry, your tools and the jobs your people do every day, in person or online.</p>
        <a href={mailto('Training for our team')} className="key key-bone mt-8">Plan a team session</a>
      </section>
    </Layout>
  );
};

export default Trainings;
