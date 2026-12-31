import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import veridia from '@/assets/ventures/veridia-preview.webp';
import mnh from '@/assets/ventures/mnh-eyewear-preview.webp';
import creditrade from '@/assets/ventures/creditrade-preview.webp';

const projects = [
  { name: 'VeriDIA', status: 'Live product', to: '/ventures/veridia', image: veridia, alt: 'VeriDIA homepage: Turn lab results into life-saving action',
    text: 'Turns lab results into plain English, with Nigerian food plans people can actually follow.' },
  { name: 'M&H Eyewear', status: 'Live store', to: '/ventures/mnh-eyewear', image: mnh, alt: 'M&H Eyewear homepage with a virtual try-on button',
    text: 'Lets shoppers see the frames on their own face before they buy.' },
  { name: 'CrediTrade', status: 'Concept, not built yet', to: '/ventures/creditrade', image: creditrade, alt: 'CrediTrade concept page: Make capital impossible to lose track of',
    text: 'A trade finance model where lenders can see where their money is at every step.' },
];

/** Desktop: the row moves sideways as you scroll. Phones and reduced motion: a plain stack. */
export function Work() {
  const reduced = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (min-height: 600px)');
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return (
    <div id="work" className="scroll-mt-16 border-t border-border bg-background">
      {wide && !reduced ? <Rail /> : (
        <section className="shell py-20">
          <Title />
          <div className="mt-10 space-y-16">
            {projects.map((p) => <Project key={p.name} project={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}

const Title = () => <h2 className="display text-[clamp(2.7rem,7.4vw,8.4rem)]">Built, not pitched<span className="text-accent">.</span></h2>;

function Rail() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.4 });
  const x = useTransform(smooth, (v) => -v * distance);

  // Tabbing to an off-screen project scrolls the page to where that project sits.
  const reveal = (e: React.FocusEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>('[data-card]');
    if (!card || !ref.current || !(e.target as HTMLElement).matches(':focus-visible')) return;
    const left = Math.min(card.offsetLeft - 48, distance);
    window.scrollTo({ top: ref.current.getBoundingClientRect().top + window.scrollY + left, behavior: 'auto' });
  };

  return (
    <section ref={ref} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center overflow-clip pt-16">
        <motion.div ref={track} style={{ x }} onFocus={reveal} className="flex w-max items-center gap-[7vw] px-[3.4vw]">
          <div className="w-[52vw] flex-none"><Title /></div>
          {projects.map((p) => (
            <div key={p.name} data-card className="w-[84vw] flex-none"><Project project={p} rail /></div>
          ))}
        </motion.div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-border">
          <motion.div className="h-full origin-left bg-foreground" style={{ scaleX: smooth }} />
        </div>
      </div>
    </section>
  );
}

function Project({ project: p, rail = false }: { project: (typeof projects)[number]; rail?: boolean }) {
  return (
    <article className={rail ? 'group grid grid-cols-[27vw_minmax(0,1fr)] items-end gap-[2.5vw]' : 'group'}>
      <div className={rail ? 'relative z-10 pb-2' : ''}>
        <p className="text-muted-foreground">{p.status}</p>
        <h3 className={`display mt-3 ${rail ? 'text-[min(3.9vw,8svh)]' : 'text-[clamp(2.4rem,11vw,5rem)]'}`}>{p.name}</h3>
        <p className="lede mt-4 max-w-[32ch]">{p.text}</p>
        <Link to={p.to} className="key key-bone mt-7" aria-label={`Read the ${p.name} case study`}>Read the case study</Link>
      </div>
      <Link to={p.to} tabIndex={-1} aria-hidden className={`block overflow-hidden border border-foreground/20 bg-card ${rail ? 'aspect-[16/10] max-h-[70vh]' : 'mt-6'}`}>
        <img src={p.image} alt={p.alt} width={1600} height={1000} loading="lazy"
          className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
      </Link>
    </article>
  );
}
