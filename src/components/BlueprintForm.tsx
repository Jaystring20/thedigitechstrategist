import { useState } from 'react';
import { z } from 'zod';
import { submitBlueprintLead } from '@/lib/blueprintLead';

const schema = z.object({
  name: z.string().trim().min(1, 'Enter your first name').max(100, 'That name is too long'),
  email: z.string().trim().email('Enter a full email address, like you@example.com').max(255, 'That email is too long'),
});

/** The database accepts only these two labels and rejects any other sign-up. */
type Source = 'home-offer-form' | 'offer-section';

export function BlueprintForm({ source = 'home-offer-form' }: { source?: Source }) {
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
      const result = await submitBlueprintLead(parsed.data.name ?? '', parsed.data.email ?? '', source);
      if (!result.ok) throw new Error(result.error);
      setState('sent');
    } catch {
      setErrors({ form: "That didn't go through. Check your connection and try again." });
      setState('idle');
    }
  };

  return (
    <>
            {state === 'sent' ? (
              <div role="status" className="mt-8 bg-accent text-accent-foreground max-w-2xl p-6">
                <p className="display text-4xl">It's on its way.</p>
                <p className="mt-2 text-lg">Check your inbox, and your spam folder if it isn't there in a few minutes.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="mt-8 grid max-w-2xl gap-5 sm:grid-cols-2">
                {(['name', 'email'] as const).map((k) => (
                  <div key={k}>
                    <label htmlFor={`offer-${k}`} className="text-lg font-semibold">{k === 'name' ? 'First name' : 'Email'}</label>
                    <input
                      id={`offer-${k}`} type={k === 'email' ? 'email' : 'text'}
                      autoComplete={k === 'email' ? 'email' : 'given-name'}
                      value={form[k]} disabled={state === 'sending'}
                      onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                      aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `offer-${k}-error` : undefined}
                      className="mt-2 h-14 w-full border border-[hsl(var(--input))] bg-transparent px-4 text-xl focus:border-accent focus:outline-none"
                    />
                    {errors[k] && <p id={`offer-${k}-error`} className="mt-2 text-base font-semibold text-accent">{errors[k]}</p>}
                  </div>
                ))}
                <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                  <button type="submit" disabled={state === 'sending'} className="key key-accent disabled:opacity-60">
                    {state === 'sending' ? 'Sending' : 'Send me the Blueprint'}
                  </button>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">No spam. Unsubscribe anytime.</p>
                </div>
                {errors.form && <p role="alert" className="font-semibold text-accent sm:col-span-2">{errors.form}</p>}
              </form>
            )}
    </>
  );
}
