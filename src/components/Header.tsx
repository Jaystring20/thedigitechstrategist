import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import logo from '@/assets/logo-icon-light.png';

const bar = [
  { to: '/portfolio', label: 'Work' },
  { to: '/ventures', label: 'Ventures' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
];
const main = [{ to: '/', label: 'Home' }, ...bar, { to: '/events', label: 'Events' }];
const more = [
  { to: '/business', label: 'For business' },
  { to: '/professionals', label: 'For professionals' },
  { to: '/educators', label: 'For educators' },
  { to: '/trainings', label: 'Trainings' },
  { to: '/plg-case', label: 'Product growth case studies' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const current = (to: string) => (pathname === to || (to !== '/' && pathname.startsWith(`${to}/`)) ? 'page' as const : undefined);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-foreground bg-background text-foreground">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="focus-ring flex items-center gap-3 text-lg font-extrabold">
          <img src={logo} alt="" className="h-9 w-9" />
          Jeremiah Adeyemi
        </Link>
        <div className="flex items-center gap-1 md:gap-2">
          <nav aria-label="Main" className="hidden lg:flex">
            {bar.map((l) => (
              <Link key={l.to} to={l.to} aria-current={current(l.to)}
                className="focus-ring flex h-11 items-center px-4 text-lg font-bold hover:bg-gold hover:text-[hsl(90_7%_8%)] aria-[current=page]:bg-foreground aria-[current=page]:text-background">
                {l.label}
              </Link>
            ))}
          </nav>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="focus-ring h-11 border-2 border-foreground px-5 text-lg font-bold hover:bg-foreground hover:text-background">
              Menu
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content aria-describedby={undefined}
                className="on-ink fixed inset-0 z-[60] overflow-y-auto duration-300 data-[state=open]:animate-in data-[state=open]:slide-in-from-top focus:outline-none">
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="shell flex h-16 items-center justify-between">
                  <button onClick={toggleTheme} className="focus-ring flex h-11 items-center gap-2 text-lg font-bold">
                    {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    {theme === 'dark' ? 'Light theme' : 'Dark theme'}
                  </button>
                  <Dialog.Close className="focus-ring flex h-11 items-center gap-2 border-2 border-current px-4 text-lg font-bold hover:border-gold hover:bg-gold hover:text-[hsl(90_7%_8%)]">
                    Close <X className="h-5 w-5" />
                  </Dialog.Close>
                </div>
                <div className="shell grid gap-10 pb-12 pt-6 lg:grid-cols-[1.6fr_1fr] lg:items-end">
                  <nav aria-label="Pages" className="flex flex-col items-start">
                    {main.map((l) => (
                      <Link key={l.to} to={l.to} aria-current={current(l.to)} onClick={() => setOpen(false)}
                        className="focus-ring display py-1 text-[min(19vw,13.2svh)] !leading-[0.86] transition-colors hover:text-gold aria-[current=page]:text-gold">
                        {l.label}
                      </Link>
                    ))}
                  </nav>
                  <nav aria-label="Services" className="flex flex-col items-start text-xl">
                    {more.map((l) => (
                      <Link key={l.to} to={l.to} aria-current={current(l.to)} onClick={() => setOpen(false)}
                        className="focus-ring flex min-h-11 items-center underline-offset-4 hover:text-gold hover:underline aria-[current=page]:text-gold">
                        {l.label}
                      </Link>
                    ))}
                    <Link to="/#offer" onClick={() => setOpen(false)} className="key key-amber mt-5">Get the Blueprint</Link>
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
