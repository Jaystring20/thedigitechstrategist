import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import sentra from '@/assets/portfolio/sentra-overview.webp';
import veridia from '@/assets/ventures/veridia-preview.webp';
import mnh from '@/assets/ventures/mnh-eyewear-preview.webp';
import creditrade from '@/assets/ventures/creditrade-preview.webp';

const projects = [
  { name: 'Sentra', status: 'Working prototype', live: true, to: '/portfolio/sentra', image: sentra, alt: 'Sentra dashboard showing feedback trends, sentiment and top issues',
    text: 'Reads customer emails, finds the problems that keep coming back, and shows the original message behind every one.' },
  { name: 'VeriDIA', status: 'Live product', live: true, to: '/ventures/veridia', image: veridia, alt: 'VeriDIA homepage: Turn lab results into life-saving action',
    text: 'Turns lab results into plain English, with Nigerian food plans people can actually follow.' },
  { name: 'M&H Eyewear', status: 'Live store', live: true, to: '/ventures/mnh-eyewear', image: mnh, alt: 'M&H Eyewear homepage with a virtual try-on button',
    text: 'Lets shoppers see the frames on their own face before they buy.' },
  { name: 'CrediTrade', status: 'Concept, not built yet', live: false, to: '/ventures/creditrade', image: creditrade, alt: 'CrediTrade concept page: Make capital impossible to lose track of',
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
    <div id="work" className="scroll-mt-16 bg-background">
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

const Title = () => <h2 className="display text-[clamp(3.6rem,10.5vw,10.5rem)]">Built, not pitched.</h2>;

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
          <div className="w-[44vw] flex-none"><Title /></div>
          {projects.map((p) => (
            <div key={p.name} data-card className="w-[84vw] flex-none"><Project project={p} rail /></div>
          ))}
        </motion.div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2 bg-secondary">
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
        <p className="flex items-center gap-3 text-lg font-bold">
          <span className={`lamp ${p.live ? 'on-amber !border-foreground' : ''}`} />{p.status}
        </p>
        <h3 className={`display mt-4 ${rail ? 'text-[6.5vw]' : 'text-[clamp(3.4rem,17vw,8rem)]'}`}>{p.name}</h3>
        <p className="mt-4 max-w-[34ch] text-xl leading-snug">{p.text}</p>
        <Link to={p.to} className="key key-ink mt-6" aria-label={`Read the ${p.name} case study`}>Read the case study</Link>
      </div>
      <Link to={p.to} tabIndex={-1} aria-hidden className={`block overflow-hidden border-2 border-foreground bg-foreground ${rail ? 'aspect-[16/10] max-h-[70vh]' : 'mt-6'}`}>
        <img src={p.image} alt={p.alt} width={1600} height={1000} loading="lazy"
          className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
      </Link>
    </article>
  );
}
