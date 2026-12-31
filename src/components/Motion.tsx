import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1] as const;

/** A page title that rises out of its own line, one line at a time. */
export function RisingTitle({ lines, className = '' }: { lines: React.ReactNode[]; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <h1 className={`display ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
          <motion.span className="block" initial={reduced ? false : { y: '110%' }} animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.08 + i * 0.09, ease }}>
            {line}{' '}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/** Text that comes into focus word by word at the speed the visitor scrolls. */
export function ReadOn({ children, className = '' }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] });
  const words = children.split(' ');
  return (
    <p ref={ref} className={className}>
      {reduced ? children : words.map((w, i) => <Word key={i} at={i / words.length} step={1 / words.length} progress={scrollYProgress}>{w}</Word>)}
    </p>
  );
}

function Word({ children, at, step, progress }: { children: string; at: number; step: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [at, Math.min(1, at + step * 3)], [0.22, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{' '}</>;
}
