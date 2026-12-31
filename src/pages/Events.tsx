import { motion, useReducedMotion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { RisingTitle } from '@/components/Motion';
import { usePageTitle } from '@/hooks/usePageTitle';
import { mailto } from '@/lib/contact';
import portrait from '@/assets/jeremiah-suit.webp';

interface EventItem { title: string; date: string; where: string; link: string }

/** Add an event here and it shows on the page. `date` is YYYY-MM-DD; past dates hide themselves. */
const events: EventItem[] = [];

const topics = [
  { title: 'AI and the future of work', text: 'What is changing, and what professionals should do about it.' },
  { title: 'Personal branding with AI', text: 'Being known for something, without sounding like everyone else.' },
  { title: 'AI for small businesses', text: 'Where to start when time and money are tight.' },
  { title: 'AI in the classroom', text: 'Helping students think harder, not less.' },
];

const Events = () => {
  const reduced = useReducedMotion();
  usePageTitle('Events and speaking');
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <Layout>
      <section className="relative overflow-clip lg:min-h-[100svh]">
        <div className="relative h-[96vw] overflow-hidden lg:absolute lg:inset-y-0 lg:right-[8vw] lg:h-auto lg:w-[36vw]">
          <motion.img src={portrait} alt="Jeremiah Adeyemi" width={756} height={1208} initial={reduced ? false : { scale: 1.1 }} animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} className="h-full w-full object-cover object-top" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background via-background/0 via-50% to-background/30" />
          <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-background via-transparent via-40% to-background lg:block" />
        </div>
        <div className="shell relative -mt-[14vw] flex flex-col justify-end pb-16 lg:mt-0 lg:min-h-[100svh] lg:pt-28">
          <RisingTitle className="text-[14vw] lg:text-[min(9.6vw,21svh)]" lines={['Book me', 'to speak.']} />
          <p className="lede mt-7 max-w-[36ch] !text-foreground/80 md:text-xl">Talks and workshops on AI, work and building things people use.</p>
          <a href={mailto('Speaking at our event')} className="key key-accent mt-7 self-start">Invite me</a>
        </div>
      </section>

      <section aria-labelledby="topics" className="shell border-t border-border py-24 md:py-36">
        <h2 id="topics" className="display text-[clamp(2.4rem,5vw,5.4rem)]">What I talk about</h2>
        <ul className="group/list mt-12">
          {topics.map((t) => (
            <li key={t.title} className="border-t border-border last:border-b">
              <a href={mailto(`Talk: ${t.title}`)} className="focus-ring block py-7 transition-opacity duration-200 hover:!opacity-100 focus-visible:!opacity-100 group-hover/list:opacity-35">
                <span className="block text-[clamp(1.7rem,4.6vw,5rem)] font-semibold leading-[1.05] tracking-[-0.045em]">{t.title}</span>
                <span className="mt-3 block text-lg text-muted-foreground">{t.text}<span className="sr-only"> Opens an email to invite me.</span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="next" className="shell border-t border-border py-24 md:py-36">
        <h2 id="next" className="display text-[clamp(2.4rem,5vw,5.4rem)]">Coming up</h2>
        {upcoming.length === 0 ? (
          <p className="lede mt-5 max-w-[44ch] md:text-xl">No public dates right now.</p>
        ) : (
          <ul className="mt-10 space-y-8">
            {upcoming.map((e) => (
              <li key={e.title} className="grid gap-2 md:grid-cols-[14rem_1fr_auto] md:items-baseline">
                <time dateTime={e.date} className="text-lg text-muted-foreground">
                  {new Date(`${e.date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </time>
                <div><h3 className="text-2xl font-semibold tracking-[-0.02em]">{e.title}</h3><p className="text-muted-foreground">{e.where}</p></div>
                <a href={e.link} target="_blank" rel="noopener noreferrer" className="text-link">Register<span className="sr-only"> for {e.title} (opens in a new tab)</span></a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Layout>
  );
};

export default Events;
