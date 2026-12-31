import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { SitePreview } from '@/components/SitePreview';
import { cases, type CaseItem } from '@/data/work';

const order = ['viera-amber', 'mnh-eyewear', 'fitness-religion', 'veridia', 'yali-summit', 'red-planet'];
const projects = order.map((id) => cases.find((c) => c.id === id)).filter((c): c is CaseItem => Boolean(c));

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
            {projects.map((p) => <Project key={p.id} project={p} />)}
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
            <RailCard key={p.id} project={p} x={x} />
          ))}
        </motion.div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-border">
          <motion.div className="h-full origin-left bg-foreground" style={{ scaleX: smooth }} />
        </div>
      </div>
    </section>
  );
}

/** Turns the row's sideways travel into this card's own 0 to 1 journey across the screen. */
function RailCard({ project, x }: { project: CaseItem; x: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useTransform(x, (v) => {
    const el = ref.current;
    if (!el) return 0;
    const span = window.innerWidth + el.offsetWidth;
    return Math.min(1, Math.max(0, (window.innerWidth - (el.offsetLeft + v)) / span));
  });
  return (
    <div ref={ref} data-card className="w-[76vw] flex-none">
      <Project project={project} progress={progress} />
    </div>
  );
}

function Project({ project: p, progress }: { project: CaseItem; progress?: MotionValue<number> }) {
  const rail = Boolean(progress);
  return (
    <article className={rail ? 'grid grid-cols-[23vw_minmax(0,1fr)] items-end gap-[2.5vw]' : ''}>
      <div className={rail ? 'pb-2' : ''}>
        <p className="text-muted-foreground">{p.kind}</p>
        <h3 className={`display mt-3 ${rail ? 'text-[min(3.4vw,7.4svh)]' : 'text-[clamp(2.2rem,9.5vw,4.6rem)]'}`}>{p.name}</h3>
        <p className="lede mt-4 max-w-[30ch]">{p.line}</p>
        {p.caseStudy ? (
          <Link to={p.caseStudy} className="key key-bone mt-7" aria-label={`Read the ${p.name} case study`}>Read the case study</Link>
        ) : (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="key key-bone mt-7">
            Visit site<span className="sr-only">: {p.name} (opens in a new tab)</span>
          </a>
        )}
      </div>
      <SitePreview src={p.image} name={p.name} progress={progress} className={rail ? 'aspect-[16/11] max-h-[72vh] w-full' : 'mt-7 aspect-[4/3]'} />
    </article>
  );
}
