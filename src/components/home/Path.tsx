import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';

/** Every entry comes from the published CV. */
const stops = [
  { year: '2015', title: 'Wiring motors and control panels', where: 'CHI Limited, Lagos', text: 'Electrical installations and repairs, then the automated racking that ran a warehouse.' },
  { year: '2022', title: 'Finding out what people respond to', where: 'World Coverage Shipment & Cargo', text: 'Digital marketing and growth: search, email and social media.' },
  { year: '2023', title: 'Managing software products', where: 'Opex Consulting', text: 'Market research, product decisions and getting people to use what was built.' },
  { year: '2024', title: 'Teaching teachers to use AI', where: 'Global AI Council', text: 'Led the education programme and designed its AI literacy curriculum.' },
  { year: '2025', title: 'Leading Digital Creatives Hub', where: 'Lagos', text: 'Strategy for a company that connects creatives with brands and paid work.' },
  { year: '2026', title: 'Building AI systems', where: 'Sentra, VeriDIA and what comes next', text: 'Same job as 2015, really: connect the parts, find the fault, keep it running.' },
];

export function Path() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setI(Math.min(stops.length - 1, Math.max(0, Math.floor(v * stops.length)))));

  if (reduced) {
    return (
      <section className="on-amber shell py-20">
        <h2 className="display text-[clamp(3.4rem,9vw,8rem)]">Eleven years of connecting things</h2>
        <ol className="mt-10">
          {stops.map((s) => (
            <li key={s.year} className="grid gap-2 border-t-2 border-current py-6 md:grid-cols-[1fr_3fr]">
              <span className="display text-6xl">{s.year}</span>
              <div><h3 className="text-2xl font-bold">{s.title}</h3><p className="font-bold">{s.where}</p><p className="mt-1 text-lg">{s.text}</p></div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  const stop = stops[i];
  return (
    <section ref={ref} className="on-amber relative" style={{ height: `${stops.length * 62 + 40}svh` }}>
      <h2 className="sr-only">Eleven years of connecting things</h2>
      {/* The full list for screen readers; the panel below is its visual form. */}
      <ol className="sr-only">
        {stops.map((s) => <li key={s.year}>{s.year}: {s.title}, {s.where}. {s.text}</li>)}
      </ol>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-clip pb-8 pt-24 md:pt-28">
        <div aria-hidden className="shell grid gap-4 md:grid-cols-[1.5fr_1fr] md:gap-10">
          <div className="hidden md:block" />
          <div className="relative min-h-[15rem] md:min-h-[17rem]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={stop.year}
                initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="display text-[clamp(2.7rem,5vw,5rem)]">{stop.title}</p>
                <p className="mt-4 text-xl font-bold">{stop.where}</p>
                <p className="mt-1 max-w-[38ch] text-xl leading-snug">{stop.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div aria-hidden className="display flex justify-center text-[min(56vw,54svh)] !leading-[0.8] !tracking-[-0.03em] md:justify-start md:pl-[2vw] md:text-[min(38vw,74svh)]">
          {stop.year.split('').map((d, k) => <Digit key={k} value={Number(d)} delay={k * 0.03} />)}
        </div>
        <div className="shell flex items-center gap-5">
          <div aria-hidden className="grid flex-1 grid-cols-6 gap-1.5">
            {stops.map((s, k) => (
              <span key={s.year} className="h-2 bg-[hsl(90_7%_8%/0.25)]">
                <span className="block h-full origin-left bg-[hsl(90_7%_8%)] transition-transform duration-300" style={{ transform: `scaleX(${k <= i ? 1 : 0})` }} />
              </span>
            ))}
          </div>
          <Link to="/resume" className="focus-ring inline-flex min-h-11 items-center text-lg font-bold underline underline-offset-4">Full resume</Link>
        </div>
      </div>
    </section>
  );
}

/** One wheel of the counter: a column of 0-9 that rolls to its value. */
function Digit({ value, delay }: { value: number; delay: number }) {
  return (
    <span className="relative inline-block h-[0.8em] w-[0.4em] overflow-hidden">
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col items-center"
        initial={false}
        animate={{ y: `${-value * 10}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 20, delay }}
      >
        {Array.from({ length: 10 }, (_, n) => <span key={n} className="flex h-[0.8em] items-center">{n}</span>)}
      </motion.span>
    </span>
  );
}
