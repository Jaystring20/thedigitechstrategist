import { Link } from 'react-router-dom';

const links = [
  { to: '/portfolio', label: 'Work' },
  { to: '/ventures', label: 'Ventures' },
  { to: '/about', label: 'About' },
  { to: '/resume', label: 'Resume' },
  { to: '/events', label: 'Events' },
  { to: '/trainings', label: 'Trainings' },
];

export function Footer() {
  return (
    <footer className="overflow-clip border-t-2 border-foreground bg-background pt-16 text-foreground md:pt-24">
      <div className="shell">
        <a href="https://www.linkedin.com/in/jeremiah-adeyemi-b623b1100/" target="_blank" rel="noopener noreferrer"
          className="focus-ring group block w-fit">
          <span className="display block text-[clamp(3.6rem,11vw,11rem)]">
            Got a problem worth{' '}
            <span className="on-amber inline-block px-[0.08em] pt-[0.05em] transition-colors group-hover:bg-[hsl(90_7%_8%)] group-hover:text-[hsl(39_100%_50%)]">fixing?</span>
          </span>
          <span className="mt-5 inline-flex min-h-11 items-center text-xl font-bold underline underline-offset-4">
            Message me on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </span>
        </a>
        <nav aria-label="Footer" className="mt-14 flex flex-wrap gap-x-8 border-t-2 border-foreground pt-4 text-lg font-bold">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="focus-ring inline-flex min-h-11 items-center underline-offset-4 hover:underline">{l.label}</Link>
          ))}
        </nav>
        <div className="flex flex-col justify-between gap-1 pb-10 pt-3 text-base text-muted-foreground md:flex-row">
          <p>The DigiTech Strategist. Building Agency. Bridging Gaps. Empowering Growth.</p>
          <p>© {new Date().getFullYear()} Jeremiah Adeyemi</p>
        </div>
      </div>
    </footer>
  );
}
