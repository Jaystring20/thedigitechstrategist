import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { RisingTitle } from '@/components/Motion';
import { usePageTitle } from '@/hooks/usePageTitle';
import { mailto } from '@/lib/contact';

/** Sample lesson ideas. They show the approach and make no claim about a class that ran. */
const lessons = [
  { subject: 'English', title: 'Argue with the machine', parts: [
    ['Students write', 'A short argument on a topic they care about, by hand.'],
    ['AI replies', 'With the strongest case against them.'],
    ['Students improve', 'Their own argument, and mark one thing the AI got wrong.']] },
  { subject: 'Maths', title: 'Find the mistake', parts: [
    ['AI solves', 'Five word problems, showing its steps.'],
    ['Students check', 'Every line, and find where a step breaks.'],
    ['The class explains', 'How they knew, without using the AI.']] },
  { subject: 'Science', title: 'Predict, then test', parts: [
    ['Students ask', 'The AI what will happen in a simple experiment.'],
    ['They run it', 'And record what really happens.'],
    ['They compare', 'The result with the prediction, and explain the gap.']] },
  { subject: 'History', title: 'Check the source', parts: [
    ['AI writes', 'A short account of an event from the syllabus.'],
    ['Students trace', 'Three of its claims back to a real source.'],
    ['They correct', 'Whatever they could not prove.']] },
];

const help = [
  { who: 'Teachers', text: 'Hands-on workshops for planning, marking and admin, with tools you can use the next morning.' },
  { who: 'Students', text: 'Projects that teach them to question what AI gives them, and to build with it.' },
  { who: 'Schools', text: 'An AI curriculum shaped around your subjects, your devices and your rules on safe use.' },
];

const Educators = () => {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const lesson = lessons[i];
  usePageTitle('For educators');

  return (
    <Layout>
      <section className="shell flex flex-col justify-end pb-16 pt-32 md:min-h-[86svh] md:pt-28">
        <RisingTitle className="text-[11vw] md:text-[min(8.4vw,17svh)]" lines={['AI in the classroom,', 'with a plan.']} />
        <div className="mt-8 flex flex-col items-start gap-7 md:flex-row md:items-end md:justify-between">
          <p className="lede max-w-[44ch] md:text-xl">I led the education programme at Global AI Council. Now I help schools teach with AI, and teach about it.</p>
          <a href={mailto('AI at our school')} className="key key-accent">Email me</a>
        </div>
      </section>

      <section aria-labelledby="lesson" className="border-t border-border py-24 md:py-36">
        <div className="shell">
          <h2 id="lesson" className="display text-[clamp(2.4rem,5vw,5.4rem)]">Try a lesson</h2>
          <p className="lede mt-4 max-w-[46ch]">Four sample ideas. In each one, the student does the thinking and the AI gives them something to push against.</p>
          <div role="group" aria-label="Subject" className="mt-10 flex flex-wrap gap-2">
            {lessons.map((l, n) => (
              <button key={l.subject} type="button" aria-pressed={n === i} onClick={() => setI(n)}
                className="focus-ring min-h-12 border border-border px-5 text-lg text-foreground/75 transition-colors hover:border-foreground hover:text-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background">
                {l.subject}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="mt-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={i} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                <h3 className="display text-[clamp(2.4rem,7vw,8rem)]">{lesson.title}</h3>
                <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0">
                  {lesson.parts.map(([who, what], n) => (
                    <motion.li key={who} initial={reduced ? false : { opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 + n * 0.14, ease: [0.16, 1, 0.3, 1] }}
                      className={`border-t-2 pt-5 md:pr-10 ${n === 1 ? 'border-accent' : 'border-foreground/30'}`}>
                      <p className="text-2xl font-semibold tracking-[-0.02em]">{who}</p>
                      <p className="mt-2 max-w-[30ch] text-lg leading-snug text-muted-foreground">{what}</p>
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="shell border-t border-border py-24 md:py-36">
        <h2 className="display text-[clamp(2.4rem,5vw,5.4rem)]">Who I help</h2>
        <dl className="mt-12 space-y-12 md:space-y-16">
          {help.map((h, n) => (
            <div key={h.who} className={['', 'md:ml-[16vw]', 'md:ml-[32vw]'][n]}>
              <dt className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">{h.who}</dt>
              <dd className="lede mt-3 max-w-[42ch] md:text-xl">{h.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="teachready-vault" className="shell scroll-mt-16 border-t border-border py-24 md:py-36">
        <div className="border border-foreground/30 p-7 md:p-14">
          <p className="text-accent">Not open yet</p>
          <h2 className="display mt-3 text-[clamp(2.4rem,6vw,6.4rem)]">TeachReady Vault</h2>
          <p className="lede mt-5 max-w-[54ch] md:text-xl">
            Lesson plans, assessment templates and activity guides, made for Nigeria's updated curriculum, so teachers don't start from scratch.
          </p>
          <a href={mailto('Tell me when TeachReady Vault opens')} className="key key-bone mt-8">Tell me when it opens</a>
        </div>
      </section>
    </Layout>
  );
};

export default Educators;
