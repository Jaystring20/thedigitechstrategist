import { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { SitePreview } from '@/components/SitePreview';
import { ClientIndex } from '@/components/home/ClientIndex';
import { cases, forNeed, more, NEEDS, type CaseItem, type Need } from '@/data/work';

const ease = [0.16, 1, 0.3, 1] as const;

const Portfolio = () => {
  const [params, setParams] = useSearchParams();
  const reduced = useReducedMotion();
  const results = useRef<HTMLDivElement>(null);
  const asked = params.get('need');
  const need: Need | 'all' = NEEDS.find((n) => n.id === asked)?.id ?? 'all';
  const shown = forNeed(cases, need);
  const rest = forNeed(more, need);

  const choose = (next: Need | 'all') => {
    setParams(next === 'all' ? {} : { need: next }, { replace: true, preventScrollReset: true });
    // Picking from halfway down the page should show the best match, not the middle of the new list.
    const top = results.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) results.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  return (
    <Layout>
      <section className="shell pb-12 pt-28 md:pb-16 md:pt-32">
        <h1 className="display text-[clamp(4rem,15vw,16rem)]">Work</h1>
        <p className="lede mt-5 max-w-[46ch] md:text-xl">
          Products I've built myself, and client work from my company, Digital Creatives Hub.
        </p>
      </section>

      <div className="sticky top-16 z-30 border-y border-border bg-background/90 backdrop-blur-md">
        <div role="group" aria-label="What do you need?" className="shell flex items-center gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          <span aria-hidden className="mr-3 hidden flex-none text-muted-foreground lg:block">What do you need?</span>
          {[{ id: 'all' as const, label: 'All work' }, ...NEEDS].map((n) => (
            <button key={n.id} type="button" aria-pressed={need === n.id} onClick={() => choose(n.id)}
              className="focus-ring min-h-11 flex-none whitespace-nowrap border border-border px-4 text-[15px] text-foreground/75 transition-colors hover:border-foreground hover:text-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background">
              {n.label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {need === 'all' ? 'Showing all work' : `Showing work for: ${NEEDS.find((n) => n.id === need)?.label}`}
      </p>

      <motion.div ref={results} key={need} initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease }} className="scroll-mt-32">
        {shown.map((c, i) => <Case key={c.id} item={c} first={i === 0} />)}
        {rest.length > 0 && <ClientIndex title={need === 'all' ? 'More builds' : 'Also relevant'} items={rest} />}
      </motion.div>
    </Layout>
  );
};

/** The same three answers in the same order every time, so projects are easy to compare. */
function Case({ item: c, first }: { item: CaseItem; first: boolean }) {
  return (
    <article id={c.id} aria-labelledby={`${c.id}-name`} className="scroll-mt-32 border-b border-border">
      <div className="shell grid gap-8 py-14 lg:grid-cols-[1.5fr_1fr] lg:gap-[4vw] lg:py-24">
        <div>
          <SitePreview src={c.image} name={c.name} eager={first} className="aspect-[4/3] lg:aspect-[16/11]" />
          {c.film && <Film film={c.film} />}
        </div>
        <div className="lg:sticky lg:top-40 lg:self-start">
          <p className="text-muted-foreground">{c.kind}</p>
          <h2 id={`${c.id}-name`} className="display mt-2 text-[clamp(2.2rem,3.9vw,4.4rem)]">{c.name}</h2>
          <dl className="mt-8 space-y-6 text-lg leading-snug">
            <div>
              <dt className="text-base text-muted-foreground">The problem</dt>
              <dd className="mt-1.5 max-w-[44ch] text-pretty">{c.problem}</dd>
            </div>
            <div>
              <dt className="text-base text-muted-foreground">The build</dt>
              <dd className="mt-1.5"><ul>{c.built.map((b) => <li key={b}>{b}</li>)}</ul></dd>
            </div>
            <div>
              <dt className="text-base text-muted-foreground">What exists now</dt>
              <dd className="mt-1.5 max-w-[44ch] text-pretty">{c.now}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {c.caseStudy && <Link to={c.caseStudy} className="key key-bone" aria-label={`Read the ${c.name} case study`}>Read the case study</Link>}
            {c.url && (
              <a href={c.url} target="_blank" rel="noopener noreferrer" className={c.caseStudy ? 'text-link' : 'key key-bone'}>
                Visit site<span className="sr-only">: {c.name} (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/** A short silent clip. It loads when it gets close and only plays while it is on screen. */
function Film({ film }: { film: NonNullable<CaseItem['film']> }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const near = useInView(ref, { margin: '400px 0px', once: true });
  const visible = useInView(ref, { amount: 0.3 });
  useEffect(() => {
    const v = ref.current;
    if (!v || reduced || !near) return;
    if (visible) v.play().catch(() => { /* the poster stays when a browser blocks autoplay */ });
    else v.pause();
  }, [near, visible, reduced]);
  return (
    <figure className="mt-6">
      <video ref={ref} src={near ? film.src : undefined} poster={film.poster} muted loop playsInline controls={Boolean(reduced)} preload="none"
        aria-label={film.caption} style={{ aspectRatio: film.ratio }} className="w-full border border-foreground/20 bg-card object-cover" />
      <figcaption className="mt-3 text-muted-foreground">{film.caption}</figcaption>
    </figure>
  );
}

export default Portfolio;
