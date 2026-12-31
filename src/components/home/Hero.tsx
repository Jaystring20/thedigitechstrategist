import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import portrait from '@/assets/jeremiah-portrait.webp';
import { useIsMobile } from '@/hooks/use-mobile';

const lines = ['I build', 'AI systems', 'that solve real', 'business problems.'];

/**
 * The amber panel behind the portrait opens to fill the screen as you scroll,
 * and the headline gives way to the line that explains the whole site.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const closed = mobile ? 'inset(350px 0px 0px 0px)' : 'inset(0% 0% 0% 66%)';
  const clip = useTransform(scrollYProgress, [0, 0.6], [closed, mobile ? 'inset(0px 0px 0px 0px)' : 'inset(0% 0% 0% 0%)']);
  const secondIn = useTransform(scrollYProgress, [0.42, 0.66], [0, 1]);
  const secondY = useTransform(scrollYProgress, [0.42, 0.7], [70, 0]);
  const portraitScale = useTransform(scrollYProgress, [0, 0.8], [1, mobile ? 1.06 : 1.12]);

  return (
    <section ref={ref} className={reduced ? 'relative' : 'relative h-[210svh]'}>
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-clip bg-background">
        <div className="shell relative flex h-full flex-col pt-24 md:justify-end md:pb-12 md:pt-24">
          <p className="mb-3 text-lg font-bold md:mb-5 md:text-xl">AI Product Builder</p>
          <h1 className="display whitespace-nowrap text-[12.7vw] md:text-[min(8.7vw,19svh)]">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className="inline-block"
                  initial={reduced ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.75, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                >
                  {i === 1 ? <span className="on-amber -ml-[0.06em] inline-block px-[0.08em] pt-[0.05em]">{line}</span> : line}
                </motion.span>
              </span>
            ))}
          </h1>
          <div className="mt-7 hidden max-w-[56vw] flex-col items-start gap-6 md:flex lg:flex-row lg:items-end lg:gap-8">
            <p className="max-w-[34ch] text-xl leading-snug">
              I combine product strategy, growth and hands-on AI development to take ideas from
              problem to working product.
            </p>
            <div className="flex flex-none gap-3">
              <a href="#system" className="key key-ink">Try one now</a>
              <a href="#work" className="key key-line">See the work</a>
            </div>
          </div>
        </div>

        <motion.div
          className="on-amber absolute inset-0"
          style={{ clipPath: reduced ? closed : clip }}
        >
          <motion.p
            aria-hidden={reduced ? true : undefined}
            style={{ opacity: reduced ? 0 : secondIn, y: secondY }}
            className="display shell absolute left-0 top-24 whitespace-nowrap text-[17.5vw] md:bottom-12 md:top-auto md:text-[min(10.6vw,24svh)]"
          >
            First I wired<br />machines.<br />Now I wire AI.
          </motion.p>
          <motion.img
            src={portrait}
            alt="Jeremiah Adeyemi, wearing glasses, a cream suit and a red tie"
            width={851}
            height={901}
            style={{ scale: reduced ? 1 : portraitScale }}
            className="absolute bottom-0 left-0 h-[calc(100svh-390px)] min-h-[210px] w-full origin-bottom object-contain object-bottom md:left-auto md:right-[1vw] md:h-[min(80%,36vw)] md:w-auto"
          />
        </motion.div>
      </div>

      <div className="shell bg-background py-10 md:hidden">
        <p className="max-w-[36ch] text-xl leading-snug">
          I combine product strategy, growth and hands-on AI development to take ideas from
          problem to working product.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#system" className="key key-ink">Try one now</a>
          <Link to="/portfolio" className="key key-line">See the work</Link>
        </div>
      </div>
    </section>
  );
}
