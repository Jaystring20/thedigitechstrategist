import { useState } from 'react';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import cover from '@/assets/blueprint-cover.webp';
import { submitBlueprintLead } from '@/lib/blueprintLead';

const schema = z.object({
  name: z.string().trim().min(1, 'Enter your first name').max(100, 'That name is too long'),
  email: z.string().trim().email('Enter a full email address, like you@example.com').max(255, 'That email is too long'),
});

const audiences = [
  { to: '/business', name: 'Businesses', text: 'Put AI to work on the jobs that slow you down.' },
  { to: '/professionals', name: 'Professionals', text: 'Stay useful, and visible, as your field changes.' },
  { to: '/educators', name: 'Educators', text: 'Bring AI into the classroom with a plan.' },
  { to: '/trainings', name: 'Teams', text: 'Hands-on AI training and workshops.' },
];

export function Offer() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; form?: string }>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const f = parsed.error.flatten().fieldErrors;
      setErrors({ name: f.name?.[0], email: f.email?.[0] });
      return;
    }
    setErrors({});
    setState('sending');
    try {
      const result = await submitBlueprintLead(parsed.data.name ?? '', parsed.data.email ?? '', 'home-offer-form');
      if (!result.ok) throw new Error(result.error);
      setState('sent');
    } catch {
      setErrors({ form: "That didn't go through. Check your connection and try again." });
      setState('idle');
    }
  };

  return (
    <>
      <section className="bg-background py-20 md:py-28">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="display text-[clamp(3.6rem,8vw,8.5rem)]">Work with me</h2>
          <ul>
            {audiences.map((a) => (
              <li key={a.to} className="border-t-2 border-foreground last:border-b-2">
                <Link to={a.to} className="focus-ring grid gap-1 px-1 py-5 transition-[background-color,padding] duration-200 hover:bg-gold hover:pl-5 hover:text-[hsl(90_7%_8%)] md:grid-cols-[1fr_1.2fr] md:items-center">
                  <span className="display text-5xl md:text-6xl">{a.name}</span>
                  <span className="text-xl leading-snug">{a.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="offer" className="on-ink scroll-mt-16 py-20 md:py-28">
        <div className="shell grid items-center gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
          <img src={cover} alt="Cover of The Professional Builder's Blueprint" loading="lazy"
            className="w-52 -rotate-3 border-2 border-[hsl(100_8%_92%)] transition-transform duration-500 hover:rotate-0 lg:w-full lg:max-w-sm lg:justify-self-center" />
          <div>
            <h2 className="display text-[clamp(3.4rem,8vw,8rem)]">Seven days to start building.</h2>
            <p className="mt-5 max-w-[52ch] text-xl leading-snug">
              The Professional Builder's Blueprint is a free 7-day email guide. Each day has one
              practical step to help you build with AI instead of just reading about it.
            </p>
            {state === 'sent' ? (
              <div role="status" className="on-amber mt-8 max-w-2xl p-6">
                <p className="display text-5xl">It's on its way.</p>
                <p className="mt-2 text-lg">Check your inbox, and your spam folder if it isn't there in a few minutes.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="mt-8 grid max-w-2xl gap-5 sm:grid-cols-2">
                {(['name', 'email'] as const).map((k) => (
                  <div key={k}>
                    <label htmlFor={`offer-${k}`} className="text-lg font-bold">{k === 'name' ? 'First name' : 'Email'}</label>
                    <input
                      id={`offer-${k}`} type={k === 'email' ? 'email' : 'text'}
                      autoComplete={k === 'email' ? 'email' : 'given-name'}
                      value={form[k]} disabled={state === 'sending'}
                      onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                      aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `offer-${k}-error` : undefined}
                      className="mt-2 h-14 w-full rounded-[2px] border-2 border-[hsl(90_4%_45%)] bg-transparent px-4 text-xl focus:border-accent focus:outline-none"
                    />
                    {errors[k] && <p id={`offer-${k}-error`} className="mt-2 text-base font-bold text-gold">{errors[k]}</p>}
                  </div>
                ))}
                <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                  <button type="submit" disabled={state === 'sending'} className="key key-amber disabled:opacity-60">
                    {state === 'sending' ? 'Sending' : 'Send me the Blueprint'}
                  </button>
                  <p className="text-base text-[hsl(100_5%_76%)]">No spam. Unsubscribe anytime.</p>
                </div>
                {errors.form && <p role="alert" className="font-bold text-gold sm:col-span-2">{errors.form}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
