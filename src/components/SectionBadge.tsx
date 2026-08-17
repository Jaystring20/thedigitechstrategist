import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type BadgeTone = 'primary' | 'destructive' | 'accent' | 'glass';

const toneStyles: Record<BadgeTone, { pill: string; icon: string; label: string }> = {
  primary: {
    pill: 'bg-primary/10 border-primary/20',
    icon: 'text-primary',
    label: 'text-primary',
  },
  destructive: {
    pill: 'bg-destructive/10 border-destructive/20',
    icon: 'text-destructive',
    label: 'text-destructive',
  },
  accent: {
    pill: 'bg-accent/20 border-accent/30',
    icon: 'text-accent',
    label: 'text-accent',
  },
  // Used on the dark hero sections, where the pill sits on a deep background.
  glass: {
    pill: 'bg-primary/10 dark:bg-white/5 border-primary/20 dark:border-white/10 backdrop-blur-sm',
    icon: 'text-amber-500',
    label: 'text-amber-600 dark:text-[hsl(40,95%,50%)] tracking-wide',
  },
};

interface SectionBadgeProps {
  icon: LucideIcon;
  children: React.ReactNode;
  tone?: BadgeTone;
  /**
   * Scroll-reveal sections pass their `isInView` flag; hero sections that
   * animate immediately on mount leave this undefined.
   */
  isInView?: boolean;
  className?: string;
}

export function SectionBadge({
  icon: Icon,
  children,
  tone = 'primary',
  isInView,
  className,
}: SectionBadgeProps) {
  const styles = toneStyles[tone];
  const revealed = isInView === undefined ? true : isInView;

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={revealed ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className={cn(
        'inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6',
        styles.pill,
        className,
      )}
    >
      <Icon className={cn('w-4 h-4', styles.icon)} />
      <span className={cn('font-medium text-sm', styles.label)}>{children}</span>
    </motion.span>
  );
}
