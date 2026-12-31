import { Link } from 'react-router-dom';

const links = [
  { to: '/portfolio', label: 'Work' },
  { to: '/ventures', label: 'Ventures' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
  { to: '/buildwithja', label: 'BuildWithJA' },
  { to: '/events', label: 'Events' },
  { to: '/trainings', label: 'Trainings' },
];

export function Footer() {
  return (
    <footer className="overflow-clip border-t border-border bg-background pt-24 text-foreground md:pt-36">
      <div className="shell">
        <h2 className="display max-w-[10em] text-[clamp(2.9rem,8.6vw,9.5rem)]">
          Got a problem worth fixing<span className="text-accent">?</span>
        </h2>
        <a href="https://www.linkedin.com/in/jeremiah-adeyemi-b623b1100/" target="_blank" rel="noopener noreferrer" className="key key-accent mt-10">
          Message me on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <nav aria-label="Footer" className="mt-24 flex flex-wrap gap-x-8 border-t border-border pt-5 md:mt-36">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="focus-ring inline-flex min-h-11 items-center text-foreground/70 transition-colors hover:text-foreground">{l.label}</Link>
          ))}
        </nav>
        <p className="pb-10 pt-3 text-sm text-muted-foreground">© {new Date().getFullYear()} Jeremiah Adeyemi, The DigiTech Strategist</p>
      </div>
    </footer>
  );
}
