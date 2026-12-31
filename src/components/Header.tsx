import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

const bar = [
  { to: '/portfolio', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
  { to: '/buildwithja', label: 'BuildWithJA' },
];
const main = [{ to: '/', label: 'Home' }, ...bar, { to: '/ventures', label: 'Ventures' }, { to: '/events', label: 'Events' }];
const more = [
  { to: '/business', label: 'For business' },
  { to: '/professionals', label: 'For professionals' },
  { to: '/educators', label: 'For educators' },
  { to: '/trainings', label: 'Trainings' },
  { to: '/plg-case', label: 'Product growth case studies' },
];

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const current = (to: string) => (pathname === to || (to !== '/' && pathname.startsWith(`${to}/`)) ? 'page' as const : undefined);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/85 text-foreground backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="focus-ring text-lg font-semibold tracking-[-0.03em]">
          Jeremiah Adeyemi
          <span className="block text-sm font-normal text-muted-foreground sm:inline sm:text-lg"> <span className="hidden sm:inline">| </span>The DigiTech Strategist</span>
        </Link>
        <div className="flex items-center gap-8">
          <nav aria-label="Main" className="hidden gap-8 lg:flex">
            {bar.map((l) => (
              <Link key={l.to} to={l.to} aria-current={current(l.to)}
                className="focus-ring flex h-11 items-center text-[15px] text-foreground/65 transition-colors hover:text-foreground aria-[current=page]:text-foreground">
                {l.label}
              </Link>
            ))}
          </nav>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="focus-ring h-11 border border-foreground/40 px-5 text-[15px] font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
              Menu
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content aria-describedby={undefined}
                className="fixed inset-0 z-[60] overflow-y-auto bg-background text-foreground duration-300 data-[state=open]:animate-in data-[state=open]:slide-in-from-top focus:outline-none">
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="shell flex h-16 items-center justify-end">
                  <Dialog.Close className="focus-ring flex h-11 items-center gap-2 border border-foreground/40 px-4 text-[15px] font-medium transition-colors hover:bg-foreground hover:text-background">
                    Close <X className="h-4 w-4" />
                  </Dialog.Close>
                </div>
                <div className="shell grid gap-10 pb-12 pt-4 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.6fr_1fr] lg:items-end">
                  <nav aria-label="Pages" className="group/nav flex flex-col items-start">
                    {main.map((l) => (
                      <Link key={l.to} to={l.to} aria-current={current(l.to)} onClick={() => setOpen(false)}
                        className="focus-ring display py-[0.06em] text-[min(12vw,10.2svh)] transition-opacity duration-200 group-hover/nav:opacity-35 hover:!opacity-100">
                        {l.label}
                      </Link>
                    ))}
                  </nav>
                  <nav aria-label="Services" className="flex flex-col items-start text-lg">
                    {more.map((l) => (
                      <Link key={l.to} to={l.to} aria-current={current(l.to)} onClick={() => setOpen(false)}
                        className="focus-ring flex min-h-11 items-center text-foreground/70 transition-colors hover:text-foreground aria-[current=page]:text-foreground">
                        {l.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
