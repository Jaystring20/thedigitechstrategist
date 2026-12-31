import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import dashboard from '@/assets/portfolio/sentra-overview.webp';
import { useIsMobile } from '@/hooks/use-mobile';

const topics = ['Delivery', 'Payments', 'Support', 'Product'] as const;

/**
 * Example customer messages. x and y are the loose starting place in vw and vh.
 * Topic is the column a message is sorted into. Messages with `phone` also appear on small screens.
 */
const messages: { text: string; topic: number; x: number; y: number; r: number; o: number; phone?: [number, number] }[] = [
  { text: 'My order was meant to arrive on Monday. It is Thursday.', topic: 0, x: 60, y: 14, r: 7, o: 1, phone: [40, 34] },
  { text: 'I was charged twice for one item.', topic: 1, x: 5, y: 47, r: -9, o: 0.75, phone: [6, 44] },
  { text: 'Love the new colours, thank you!', topic: 3, x: 34, y: 38, r: 5, o: 0.5, phone: [44, 82] },
  { text: 'The rider never came and nobody called me.', topic: 0, x: 74, y: 40, r: -6, o: 0.85, phone: [46, 54] },
  { text: 'Is anyone there? I sent three emails.', topic: 2, x: 20, y: 68, r: 11, o: 1, phone: [3, 64] },
  { text: 'Five days late and I am still waiting.', topic: 0, x: 47, y: 58, r: -12, o: 1, phone: [38, 72] },
  { text: 'My refund never came.', topic: 1, x: 67, y: 74, r: 8, o: 0.7, phone: [2, 80] },
  { text: 'The app closes when I try to pay.', topic: 3, x: -3, y: 80, r: -5, o: 0.5 },
  { text: 'Where is my parcel?', topic: 0, x: 42, y: 84, r: 4, o: 0.6, phone: [8, 90] },
  { text: 'I asked for help and got no reply.', topic: 2, x: 82, y: 64, r: -14, o: 0.5 },
  { text: 'Your courier went to the wrong address.', topic: 0, x: 83, y: 10, r: 13, o: 0.45 },
];

/** Where a message lands once sorted: its column, and how many are already above it. */
const slot = (i: number, list: typeof messages) => list.slice(0, i).filter((m) => m.topic === list[i].topic).length;

const captions = [
  { text: 'It starts as noise.', range: [-1, 0, 0.16, 0.21] },
  { text: 'My system reads every one.', range: [0.29, 0.34, 0.42, 0.46] },
  { text: 'Then it finds the pattern.', range: [0.46, 0.5, 0.6, 0.65] },
];

/** Scrolling runs one real job from end to end: loose messages, sorted, a problem found, a dashboard to act on. */
export function Signal() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.35 });

  const list = mobile ? messages.filter((m) => m.phone) : messages;
  const labels = useTransform(p, [0.29, 0.36, 0.61, 0.66], [0, 1, 1, 0]);
  const quiet = useTransform(p, [0.47, 0.55], [1, 0.22]);
  const hot = useTransform(p, [0.47, 0.55], [0, 1]);
  const dashY = useTransform(p, [0.6, 0.82], ['95vh', '0vh']);
  const tilt = useTransform(p, [0.6, 0.86], [42, 0]);
  const endText = useTransform(p, [0.72, 0.82], [0, 1]);
  const endY = useTransform(p, [0.72, 0.84], [40, 0]);

  if (reduced) {
    return (
      <section className="shell border-t border-border py-24">
        <End />
        <img src={dashboard} alt={dashboardAlt} width={1600} height={1000} loading="lazy" className="mt-12 w-full border border-border" />
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="signal-title" className="relative h-[460svh] bg-background">
      <p className="sr-only">
        Example: eleven customer messages arrive in no order. The system sorts them by topic, finds that
        five are about delivery, and shows the problem on a dashboard.
      </p>
      <div className="sticky top-0 h-[100svh] overflow-clip">
        {captions.map((c) => <Caption key={c.text} p={p} {...c} />)}

        <div aria-hidden>
          {topics.map((t, i) => {
            const at = place(i, 0, mobile);
            return (
              <motion.div key={t} style={{ opacity: labels, x: at.x, y: at.label }} className="absolute left-0 top-0 w-[43vw] md:w-[21.5vw]">
                <motion.p style={{ opacity: i === 0 ? 1 : quiet }} className="flex items-baseline justify-between border-b border-foreground/30 pb-2 text-sm font-semibold md:text-lg">
                  {t}<span className="tabular-nums">{list.filter((m) => m.topic === i).length}</span>
                </motion.p>
              </motion.div>
            );
          })}
          {list.map((m, i) => (
            <Message key={m.text} p={p} m={m} i={i} to={place(m.topic, slot(i, list), mobile)} mobile={mobile} hot={hot} quiet={quiet} />
          ))}
        </div>

        <motion.div style={{ opacity: endText, y: endY }} className="shell absolute inset-x-0 top-[13svh] md:top-1/2 md:w-[36vw] md:-translate-y-1/2">
          <End />
        </motion.div>
        <motion.div style={{ y: dashY }} className="absolute bottom-0 left-5 h-[45svh] w-[150vw] [perspective:1600px] md:bottom-auto md:left-[38vw] md:top-[15svh] md:h-auto md:w-[74vw]">
          <motion.img
            src={dashboard} alt={dashboardAlt} width={1600} height={1000}
            style={{ rotateX: tilt }}
            className="h-full w-full origin-bottom border border-foreground/20 object-cover object-left-top"
          />
        </motion.div>
      </div>
    </section>
  );
}

const dashboardAlt = 'Sentra dashboard: customer sentiment, a feedback trend and the top issues, shown with sample data';

function place(topic: number, row: number, mobile: boolean) {
  if (!mobile) return { x: `${2.8 + topic * 24.3}vw`, y: `${43 + row * 10.4}vh`, label: '35vh' };
  // Phones: delivery owns the left column, the other three share the right.
  const right = [0, 0, 24, 48][topic];
  return {
    x: topic === 0 ? '5vw' : '52vw',
    y: `${topic === 0 ? 36 + row * 12 : 36 + right * 0.93 + row * 9}vh`,
    label: `${topic === 0 ? 31 : 31 + right * 0.93}vh`,
  };
}

function Caption({ p, text, range }: { p: MotionValue<number>; text: string; range: number[] }) {
  const opacity = useTransform(p, range, [0, 1, 1, 0]);
  const y = useTransform(p, range, [50, 0, 0, -50]);
  return (
    <motion.p aria-hidden style={{ opacity, y }} className="display shell absolute inset-x-0 top-[13svh] text-[10.5vw] md:text-[min(6.4vw,12svh)]">
      {text}
    </motion.p>
  );
}

function Message({ p, m, i, to, mobile, hot, quiet }: {
  p: MotionValue<number>; m: (typeof messages)[number]; i: number; to: { x: string; y: string };
  mobile: boolean; hot: MotionValue<number>; quiet: MotionValue<number>;
}) {
  const [sx, sy] = mobile && m.phone ? m.phone : [m.x, m.y];
  const drift = i % 2 ? 3 : -3;
  const start = 0.17 + i * 0.009;
  const stops = [0, start, start + 0.14];
  const isHot = m.topic === 0;
  const x = useTransform(p, stops, [`${sx}vw`, `${sx + drift}vw`, to.x]);
  const y = useTransform(p, [...stops, 0.61, 0.75], [`${sy + 6}vh`, `${sy}vh`, to.y, to.y, '-45vh']);
  const rotate = useTransform(p, stops, [m.r, m.r * 0.6, 0]);
  const settle = useTransform(p, stops, [m.o, m.o, 1]);
  const ink = useTransform(p, [0.47, 0.55], ['rgb(245,244,242)', isHot ? 'rgb(11,11,11)' : 'rgb(245,244,242)']);
  return (
    <motion.div style={{ x, y, rotate, opacity: settle }} className="absolute left-0 top-0 w-[43vw] md:w-[21.5vw]">
      <motion.div style={{ opacity: isHot ? 1 : quiet }} className="relative min-h-[8vh] border border-foreground/20 bg-[#141414] px-3 py-2.5 md:min-h-[9vh] md:px-4 md:py-3">
        {isHot && <motion.span style={{ opacity: hot }} className="absolute -inset-px bg-accent" />}
        <motion.span style={{ color: ink }} className="relative block text-[13px] font-medium leading-snug md:text-[min(1.1vw,2svh)]">{m.text}</motion.span>
      </motion.div>
    </motion.div>
  );
}

const End = () => (
  <>
    <h2 id="signal-title" className="display text-[10.5vw] md:text-[min(4.6vw,9svh)]">And shows you what to fix.</h2>
    <p className="lede mt-5 max-w-[34ch]">
      This is Sentra, a feedback system I built. A working prototype, shown with sample data.
    </p>
    <Link to="/portfolio/sentra" className="key key-bone mt-7">See how I built it</Link>
  </>
);
