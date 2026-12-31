import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

/**
 * A window onto a full-page capture. The site scrolls past inside the frame as the
 * visitor scrolls, so it works on phones as well, where there is no hover.
 * Pass `progress` (0 to 1) when the frame travels sideways instead of down the page.
 */
export function SitePreview({ src, name, progress, className = '', eager = false }: {
  src: string; name: string; progress?: MotionValue<number>; className?: string; eager?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [travel, setTravel] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  const y = useTransform(progress ?? scrollYProgress, [0.3, 0.8], [0, -travel]);

  useEffect(() => {
    const f = frame.current;
    const i = img.current;
    if (!f || !i) return;
    const measure = () => setTravel(Math.max(0, i.offsetHeight - f.clientHeight));
    const ro = new ResizeObserver(measure);
    ro.observe(f);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={frame} className={`relative overflow-hidden border border-foreground/20 bg-card ${className}`}>
      <motion.img ref={img} src={src} alt={`${name} website`} loading={eager ? 'eager' : 'lazy'} style={reduced ? undefined : { y }}
        className="absolute inset-x-0 top-0 min-h-full w-full object-cover object-left-top" />
    </div>
  );
}
