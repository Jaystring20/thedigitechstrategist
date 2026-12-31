import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import crane from '@/assets/buildwith-crane.webp';
import block from '@/assets/buildwith-ja.webp';

/** The lead engine, in the order a visitor meets it. */
const steps = [
  { name: 'Attract', text: 'Posts and carousels, each built from one real piece of work.' },
  { name: 'Capture', text: 'A free toolkit, given in exchange for an email address.' },
  { name: 'Nurture', text: 'BuildWithJA Insights, the newsletter where each build is shown step by step.' },
  { name: 'Convert', text: 'Workshops, cohorts and consultations for people ready to build with me.' },
];

/**
 * The crane lowers the JA block as the reader scrolls, and each step lights up
 * as the block reaches it. Scroll drives the motion; state only changes four times.
 */
export function BuildSequence() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(steps.length - 1, Math.floor(p * steps.length)));
  });

  const craneRotate = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [-14, 9, -10, 4]);
  const craneX = useTransform(scrollYProgress, [0, 0.5, 1], ['4%', '-10%', '2%']);
  const blockY = useTransform(scrollYProgress, [0, 0.6, 1], ['-70%', '-22%', '0%']);

  const visual = (
    <div className="relative aspect-[1450/832] w-full max-w-[min(34rem,62svh)] md:justify-self-start">
      <motion.img
        src={crane}
        alt=""
        style={reduced ? undefined : { rotate: craneRotate, x: craneX, transformOrigin: '50% 0%' }}
        className="absolute inset-0 h-full w-full"
      />
      <motion.img
        src={block}
        alt=""
        style={reduced ? undefined : { y: blockY }}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );

  if (reduced) {
    return (
      <section className="shell grid gap-14 border-t border-border py-24 md:grid-cols-2 md:py-36">
        {visual}
        <ol className="grid gap-8">
          {steps.map((s, i) => (
            <li key={s.name} className="border-t border-border pt-5">
              <span className="text-sm tabular-nums text-accent">0{i + 1}</span>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">{s.name}</h3>
              <p className="lede mt-2 max-w-[36ch] text-base">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[320svh] border-t border-border">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-clip">
        <div className="shell grid w-full items-center gap-14 md:grid-cols-2">
          {visual}
          <ol className="grid gap-6">
            {steps.map((s, i) => (
              <li
                key={s.name}
                aria-current={i === active ? 'step' : undefined}
                className={`border-t border-border pt-5 transition-opacity duration-300 ${i === active ? 'opacity-100' : 'opacity-35'}`}
              >
                <span className="text-sm tabular-nums text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-3xl font-semibold tracking-[-0.02em]">{s.name}</h3>
                <p className="lede mt-2 max-w-[36ch] text-base">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
