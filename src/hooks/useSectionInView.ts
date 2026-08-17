import { useRef } from 'react';
import { useInView } from 'framer-motion';

/**
 * Shared scroll-reveal setup used by every marketing section.
 * Returns the ref to attach to the <section> and whether it has entered view.
 *
 *   const { ref, isInView } = useSectionInView();
 *   <section ref={ref}>...</section>
 */
type UseInViewOptions = Parameters<typeof useInView>[1];
type Margin = NonNullable<UseInViewOptions>['margin'];

export function useSectionInView(margin: Margin = '-100px') {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin });

  return { ref, isInView };
}
