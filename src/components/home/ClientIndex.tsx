import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import ddo from '@/assets/work/ddo-learning-liberation.webp';
import innerspace from '@/assets/work/innerspace-interior-design.webp';
import ecopath from '@/assets/work/ecopath-circular-economy.webp';
import household from '@/assets/work/everything-household.webp';
import bunmi from '@/assets/work/bunmiflex-yoga.webp';
import healing from '@/assets/work/healing-broken-hearted.webp';
import discovery from '@/assets/work/the-discovery-church.webp';

const sites = [
  { name: 'Learning Liberation', kind: 'Education', url: 'https://thelearningliberationspecialist.lovable.app/', image: ddo },
  { name: 'Innerspace', kind: 'Interior design', url: 'https://innerspace-innovations.lovable.app/', image: innerspace },
  { name: 'Ecopath', kind: 'Circular economy', url: 'https://ecopath.lovable.app', image: ecopath },
  { name: 'Everything Household', kind: 'Online store', url: 'https://everythinghousehold.lovable.app', image: household },
  { name: 'Bunmi Flex', kind: 'Yoga and wellness', url: 'https://bunmiflex.lovable.app', image: bunmi },
  { name: 'Healing the Broken Hearted', kind: 'Foundation', url: 'https://healingthebrokenhearted.lovable.app', image: healing },
  { name: 'The Discovery Church', kind: 'Faith community', url: 'https://www.thediscoverylagos.org', image: discovery },
];

export function ClientIndex() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 30 });
  const y = useSpring(rawY, { stiffness: 260, damping: 30 });

  return (
    <section className="bg-background pb-24 pt-8 md:pb-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
          <h2 className="display text-[clamp(2.8rem,6vw,6rem)]">Websites I've shipped</h2>
          <Link to="/portfolio" className="key key-line">Full portfolio</Link>
        </div>
        <ul
          onPointerMove={(e) => { rawX.set(e.clientX + 28); rawY.set(e.clientY - 120); }}
          onPointerLeave={() => setActive(null)}
        >
          {sites.map((s, i) => (
            <li key={s.name} className="border-t-2 border-foreground last:border-b-2">
              <a
                href={s.url} target="_blank" rel="noopener noreferrer"
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'mouse') return;
                  // Scrolling can bring a row under a still cursor, so place the preview here too.
                  rawX.set(e.clientX + 28);
                  rawY.set(e.clientY - 120);
                  if (active === null) { x.jump(e.clientX + 28); y.jump(e.clientY - 120); }
                  setActive(i);
                }}
                className="focus-ring group flex flex-wrap items-baseline justify-between gap-x-6 px-1 py-3 transition-[background-color,padding] duration-200 hover:bg-gold hover:pl-5 hover:text-[hsl(90_7%_8%)]"
              >
                <span className="display text-[clamp(2.2rem,5vw,4.6rem)] !leading-[0.95]">{s.name}</span>
                <span className="text-lg">{s.kind}<span className="sr-only"> (opens in a new tab)</span></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {!reduced && (
        <motion.div
          aria-hidden
          style={{ x, y }}
          animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.9 : 1 }}
          transition={{ duration: 0.18 }}
          className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[24rem] border-2 border-[hsl(90_7%_8%)] lg:block"
        >
          <div className="relative aspect-[2.2/1] overflow-hidden bg-foreground">
            {sites.map((s, i) => (
              <img key={s.name} src={s.image} alt="" loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-300 ${active !== null && i > active ? 'translate-y-full' : active !== null && i < active ? '-translate-y-full' : ''}`} />
            ))}
          </div>
        </motion.div>
      )}
    </section>
  );
}
