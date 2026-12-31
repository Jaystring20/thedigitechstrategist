import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import portrait from '@/assets/jeremiah-suit.webp';

const ease = [0.16, 1, 0.3, 1] as const;
const lines = [
  ['I build'],
  ['AI systems', 'marker'],
  ['that solve real'],
  ['business problems.'],
];

/** The photo runs edge to edge and melts into the black, so the page has no seam. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const fade = useTransform(scrollYProgress, [0.25, 0.9], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-clip bg-background md:h-[100svh] md:min-h-[620px]">
      <motion.div
        style={reduced ? undefined : { opacity: fade }}
        className="relative h-[104vw] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[46vw]"
      >
        <motion.img
          src={portrait}
          alt="Jeremiah Adeyemi in a tan suit, patterned tie and tinted round glasses"
          width={756}
          height={1208}
          fetchPriority="high"
          initial={reduced ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease }}
          style={reduced ? undefined : { y: photoY }}
          className="h-full w-full origin-top object-cover object-top"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background via-background/0 via-45% to-background/30 md:bg-gradient-to-r md:from-background md:via-background/40 md:via-25% md:to-transparent md:to-60%" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-background to-transparent md:block" />
      </motion.div>

      <div className="shell relative -mt-[24vw] flex flex-col pb-16 md:mt-0 md:h-full md:justify-end md:pb-14">
        <h1 className="display whitespace-nowrap text-[9.2vw] md:text-[min(6.1vw,11.6svh)]">
          {lines.map(([line, marked], i) => (
            <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.06em]">
              <motion.span
                className="relative inline-block"
                initial={reduced ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease }}
              >
                {marked && (
                  <motion.span
                    aria-hidden
                    className="absolute -inset-x-[0.1em] bottom-[-0.04em] top-[0.06em] origin-left bg-[hsl(var(--marker))]"
                    initial={reduced ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.85, ease }}
                  />
                )}
                <span className="relative">{line}</span>
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease }}
          className="mt-7 flex flex-col items-start gap-7 md:mt-8"
        >
          <p className="lede max-w-[36ch] !text-foreground/80 md:text-xl">
            I'm The DigiTech Strategist. I take ideas from problem to working product.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#system" className="key key-bone">Try one now</a>
            <Link to="/portfolio" className="text-link">See the work</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
