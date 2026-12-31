import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ALERT_AT, problemCount, readReport, THEMES, type Report, type Theme } from '@/lib/feedbackDemo';

const seed: Report[] = [
  { id: 1, text: 'My order was meant to arrive on Monday. It is Thursday.', theme: 'Delivery', mood: 'Unhappy' },
  { id: 2, text: 'The rider never came and nobody called me.', theme: 'Delivery', mood: 'Unhappy' },
  { id: 3, text: 'I was charged twice for one item.', theme: 'Payments', mood: 'Unhappy' },
];
const samples = [
  'My package is five days late and I am still waiting.',
  'I paid but my refund never came.',
  'Love the new colours, thank you!',
];
const stations = ['Received', 'Read', 'Counted', 'Checked'];
const STEP_MS = 520;

export function LiveSystem() {
  const reduced = useReducedMotion();
  const [reports, setReports] = useState(seed);
  const [text, setText] = useState(samples[0]);
  // -1 idle, 0-3 the station the message has reached, 4 finished
  const [stage, setStage] = useState(-1);
  const [current, setCurrent] = useState<Report | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // The verdict sits below the form, so bring it into view once it is ready.
  const verdict = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (stage === 4) verdict.current?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
  }, [stage, reduced]);

  const running = stage >= 0 && stage < 4;
  const done = stage === 4 && current;
  const total = current ? problemCount(reports, current.theme) : 0;
  const alert = done && current.mood === 'Unhappy' && total >= ALERT_AT;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const message = text.trim();
    if (!message || running) return;
    const report: Report = { id: Date.now(), text: message, ...readReport(message) };
    setCurrent(report);
    setStage(0);
    timers.current = [1, 2, 3, 4].map((n) =>
      window.setTimeout(() => {
        if (n === 2) setReports((all) => [...all, report]);
        setStage(n);
        if (n === 4) setText('');
      }, (reduced ? 60 : STEP_MS) * n),
    );
  };

  const reset = () => {
    setReports(seed);
    setCurrent(null);
    setStage(-1);
    setText(samples[0]);
  };

  const evidence = done ? reports.filter((r) => r.theme === current.theme && r.mood === 'Unhappy').slice(-3) : [];

  return (
    <section id="system" className="relative overflow-clip scroll-mt-16 border-t border-border bg-background py-24 md:py-36">
      <div className="shell">
        <div>
          <h2 className="display text-[clamp(2.7rem,6.4vw,7rem)]">Now you try it.</h2>
          <p className="lede mt-5 max-w-[48ch] md:text-xl">
            This is a pocket version of Sentra, my customer feedback system. Two customers have
            already complained about late delivery. Send the third and see what it does.
          </p>
        </div>

        <div className="mt-12 grid border border-[hsl(var(--border))] lg:grid-cols-[1fr_1.35fr]">
          <form onSubmit={send} className="flex flex-col p-5 md:p-8">
            <label htmlFor="complaint" className="text-lg font-semibold">Your message</label>
            <textarea
              id="complaint"
              value={text}
              maxLength={240}
              rows={4}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write like an annoyed customer"
              className="mt-3 w-full resize-none border border-[hsl(var(--input))] bg-transparent p-4 text-xl leading-snug placeholder:text-[hsl(var(--muted-foreground))] focus:border-accent focus:outline-none"
            />
            <div className="mt-4 flex flex-col items-start gap-1">
              {samples.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={running}
                  onClick={() => setText(s)}
                  className="focus-ring min-h-11 text-left text-base text-[hsl(var(--muted-foreground))] underline decoration-1 underline-offset-4 hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-6">
              <button type="submit" disabled={running || !text.trim()} className="key key-accent disabled:opacity-50">
                {running ? 'Working' : 'Send it'}
              </button>
              {reports.length > seed.length && !running && (
                <button type="button" onClick={reset} className="focus-ring min-h-11 px-3 font-semibold underline underline-offset-4">
                  Start again
                </button>
              )}
            </div>
          </form>

          <div className="border-t border-[hsl(var(--border))] p-5 md:p-8 lg:border-l lg:border-t-0">
            {/* The wire: a message travels it one station at a time. */}
            <ol className="relative grid grid-cols-4" aria-label="Steps">
              <span aria-hidden className="absolute left-[6px] right-1/4 top-[5.5px] h-px bg-[hsl(var(--border))]" />
              <motion.span
                aria-hidden
                className="absolute left-[6px] right-1/4 top-[5.5px] h-px origin-left bg-gold"
                initial={false}
                animate={{ scaleX: Math.max(0, Math.min(stage, 3)) / 3 }}
                transition={{ duration: reduced ? 0 : stage <= 0 ? 0 : STEP_MS / 1000, ease: 'linear' }}
              />
              {stations.map((name, i) => (
                <li key={name} className="relative">
                  <span className={`block h-3 w-3 border transition-colors ${stage >= i ? 'border-accent bg-accent' : 'border-[hsl(var(--input))] bg-background'}`} />
                  <span className={`mt-3 block text-sm font-semibold sm:text-base ${stage >= i ? '' : 'text-[hsl(var(--muted-foreground))]'}`}>{name}</span>
                </li>
              ))}
            </ol>

            <div className="mt-9 space-y-3">
              {THEMES.map((theme) => (
                <Meter key={theme} theme={theme} reports={reports} hot={!!alert && current?.theme === theme} />
              ))}
            </div>
            <p className="mt-3 text-base text-[hsl(var(--muted-foreground))]">Three unhappy reports on one topic raise an alert.</p>
          </div>

          <div ref={verdict} aria-live="polite" className="min-h-[15rem] scroll-mb-6 border-t border-[hsl(var(--border))] lg:col-span-2">
            <AnimatePresence mode="wait">
              {alert ? (
                <motion.div
                  key={`alert-${current.id}`}
                  initial={reduced ? false : { clipPath: 'inset(0% 100% 0% 0%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="grid min-h-[15rem] bg-accent text-accent-foreground gap-6 p-5 md:grid-cols-2 md:p-8"
                >
                  <div>
                    <p className="display text-[clamp(2.3rem,4.6vw,4.8rem)]">{current.theme} needs attention.</p>
                    <p className="mt-4 text-lg font-semibold">{total} reports. Raised now, not at month end.</p>
                  </div>
                  <div>
                    <p className="font-semibold">The messages behind it</p>
                    <ul className="mt-2">
                      {evidence.map((r) => (
                        <li key={r.id} className="break-words border-t border-current py-3 text-lg leading-snug">{r.text}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ) : (
                <motion.div key={done ? `ok-${current.id}` : 'idle'} initial={false} className="p-5 md:p-8">
                  <p className="display text-[clamp(1.9rem,3vw,3rem)] text-[hsl(var(--foreground))]">
                    {done ? resultTitle(current, total) : running ? 'Reading it.' : 'No alert yet.'}
                  </p>
                  <p className="mt-3 max-w-[60ch] text-lg text-[hsl(var(--muted-foreground))]">
                    {done ? resultText(current, total) : running ? 'Finding the topic and the mood.' : 'Delivery is one report away. Send a message to change that.'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-base text-[hsl(var(--muted-foreground))] md:flex-row md:items-center">
          <p className="max-w-[68ch]">
            This demo matches words in your browser. Nothing you type is sent or saved. The full
            prototype reads real emails with Google Gemini.
          </p>
          <Link to="/portfolio/sentra" className="focus-ring inline-flex min-h-11 flex-none items-center text-link">
            How I built Sentra
          </Link>
        </div>
      </div>
    </section>
  );
}

function Meter({ theme, reports, hot }: { theme: Theme; reports: Report[]; hot: boolean }) {
  const n = theme === 'Unclassified' ? reports.filter((r) => r.theme === theme).length : problemCount(reports, theme);
  return (
    <div className="grid grid-cols-[7.5rem_1fr_1.5rem] items-center gap-3 text-lg">
      <span className={hot ? 'font-semibold text-gold' : ''}>{theme}</span>
      <span className="grid grid-cols-3 gap-1.5" aria-hidden>
        {Array.from({ length: ALERT_AT }, (_, i) => (
          <span key={i} className="h-5 overflow-hidden bg-[hsl(0_0%_13%)]">
            <span
              className={`block h-full origin-left transition-transform duration-500 ${hot ? 'bg-gold' : 'bg-[hsl(var(--foreground))]'}`}
              style={{ transform: `scaleX(${n > i ? 1 : 0})` }}
            />
          </span>
        ))}
      </span>
      <span className="text-right font-semibold tabular-nums">{n}</span>
    </div>
  );
}

function resultTitle(r: Report, total: number) {
  if (r.theme === 'Unclassified') return 'Kept for a person.';
  if (r.mood !== 'Unhappy') return `${r.mood} about ${r.theme.toLowerCase()}.`;
  return `${r.theme}: ${total} of ${ALERT_AT}.`;
}
function resultText(r: Report, total: number) {
  if (r.theme === 'Unclassified') return "It couldn't tell what this is about, so it saved the message instead of guessing or losing it.";
  if (r.mood !== 'Unhappy') return 'Saved, but not counted as a problem.';
  const left = ALERT_AT - total;
  return `Logged. ${left} more like this and it raises an alert.`;
}
