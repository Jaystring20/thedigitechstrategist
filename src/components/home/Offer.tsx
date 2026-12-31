import { Link } from 'react-router-dom';
import logo from '@/assets/buildwith-logo.webp';

const audiences = [
  { to: '/business', name: 'Businesses', text: 'Put AI to work on the jobs that slow you down.' },
  { to: '/professionals', name: 'Professionals', text: 'Stay useful, and visible, as your field changes.' },
  { to: '/educators', name: 'Educators', text: 'Bring AI into the classroom with a plan.' },
  { to: '/trainings', name: 'Teams', text: 'Hands-on AI training and workshops.' },
];

export function Offer() {
  return (
    <>
      <section className="border-t border-border bg-background py-24 md:py-36">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <h2 className="display text-[clamp(2.4rem,5vw,5.4rem)]">Work with me</h2>
          <ul className="group/list">
            {audiences.map((a) => (
              <li key={a.to} className="border-t border-border last:border-b">
                <Link to={a.to} className="focus-ring grid gap-1 py-6 transition-opacity duration-200 hover:!opacity-100 focus-visible:!opacity-100 group-hover/list:opacity-35 md:grid-cols-[1fr_1.2fr] md:items-baseline">
                  <span className="text-2xl font-semibold tracking-[-0.03em] md:text-4xl">{a.name}</span>
                  <span className="text-muted-foreground md:text-lg">{a.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* id kept so older links to /#offer still land somewhere useful */}
      <section id="offer" className="scroll-mt-16 border-t border-border bg-background py-24 md:py-40">
        <div className="shell grid items-center gap-16 lg:grid-cols-2">
          <div>
            <h2 className="display text-[clamp(2.7rem,6.4vw,7rem)]">Want to build it <span className="marker">yourself?</span></h2>
            <p className="lede mt-6 max-w-[36ch] md:text-xl">With BuildWithJA, I help founders and professionals build with AI, one step at a time.</p>
            <Link to="/buildwithja" className="key key-bone mt-8">Go to BuildWithJA</Link>
          </div>
          <img src={logo} alt="BuildWithJA, by The DigiTECH Strategist" width={1450} height={832} loading="lazy" className="w-full max-w-xl lg:justify-self-end" />
        </div>
      </section>
    </>
  );
}
