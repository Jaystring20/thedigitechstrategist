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
    <section id="system" className="on-ink relative overflow-clip scroll-mt-16 py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-[1.5fr_1fr] md:items-end">
          <h2 className="display text-[clamp(3.6rem,10.5vw,10.5rem)]">Send it a complaint.</h2>
          <p className="max-w-[42ch] text-lg leading-snug md:pb-3 md:text-xl">
            This is a pocket version of Sentra, my customer feedback system. Two customers have
            already complained about late delivery. Send the third and see what it does.
          </p>
        </div>

        <div className="mt-12 grid border-2 border-[hsl(90_4%_34%)] lg:grid-cols-[1fr_1.35fr]">
          <form onSubmit={send} className="flex flex-col p-5 md:p-8">
            <label htmlFor="complaint" className="text-lg font-bold">Your message</label>
            <textarea
              id="complaint"
              value={text}
              maxLength={240}
              rows={4}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write like an annoyed customer"
              className="mt-3 w-full resize-none rounded-[2px] border-2 border-[hsl(90_4%_45%)] bg-transparent p-4 text-xl leading-snug placeholder:text-[hsl(100_5%_64%)] focus:border-accent focus:outline-none"
            />
            <div className="mt-4 flex flex-col items-start gap-1">
              {samples.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={running}
                  onClick={() => setText(s)}
                  className="focus-ring min-h-11 text-left text-base text-[hsl(100_5%_72%)] underline decoration-1 underline-offset-4 hover:text-gold"
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-6">
              <button type="submit" disabled={running || !text.trim()} className="key key-amber disabled:opacity-50">
                {running ? 'Working' : 'Send it'}
              </button>
              {reports.length > seed.length && !running && (
                <button type="button" onClick={reset} className="focus-ring min-h-11 px-3 font-bold underline underline-offset-4">
                  Start again
                </button>
              )}
            </div>
          </form>

          <div className="border-t-2 border-[hsl(90_4%_34%)] p-5 md:p-8 lg:border-l-2 lg:border-t-0">
            {/* The wire: a message travels it one station at a time. */}
            <ol className="relative grid grid-cols-4" aria-label="Steps">
              <span aria-hidden className="absolute left-[6px] right-1/4 top-[5px] h-[3px] bg-[hsl(90_4%_34%)]" />
              <motion.span
                aria-hidden
                className="absolute left-[6px] right-1/4 top-[5px] h-[3px] origin-left bg-gold"
                initial={false}
                animate={{ scaleX: Math.max(0, Math.min(stage, 3)) / 3 }}
                transition={{ duration: reduced ? 0 : stage <= 0 ? 0 : STEP_MS / 1000, ease: 'linear' }}
              />
              {stations.map((name, i) => (
                <li key={name} className="relative">
                  <span className={`lamp block bg-[hsl(90_7%_8%)] ${stage >= i ? 'lamp-on' : ''}`} />
                  <span className={`mt-3 block text-sm font-bold sm:text-base ${stage >= i ? '' : 'text-[hsl(100_5%_64%)]'}`}>{name}</span>
                </li>
              ))}
            </ol>

            <div className="mt-9 space-y-3">
              {THEMES.map((theme) => (
                <Meter key={theme} theme={theme} reports={reports} hot={!!alert && current?.theme === theme} />
              ))}
            </div>
            <p className="mt-3 text-base text-[hsl(100_5%_72%)]">Three unhappy reports on one topic raise an alert.</p>
          </div>

          <div ref={verdict} aria-live="polite" className="min-h-[15rem] scroll-mb-6 border-t-2 border-[hsl(90_4%_34%)] lg:col-span-2">
            <AnimatePresence mode="wait">
              {alert ? (
                <motion.div
                  key={`alert-${current.id}`}
                  initial={reduced ? false : { clipPath: 'inset(0% 100% 0% 0%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="on-amber grid min-h-[15rem] gap-6 p-5 md:grid-cols-2 md:p-8"
                >
                  <div>
                    <p className="display text-[clamp(3.2rem,7.5vw,7rem)]">{current.theme} needs attention.</p>
                    <p className="mt-4 text-lg font-bold">{total} reports. Raised now, not at month end.</p>
                  </div>
                  <div>
                    <p className="font-bold">The messages behind it</p>
                    <ul className="mt-2">
                      {evidence.map((r) => (
                        <li key={r.id} className="break-words border-t-2 border-current py-3 text-lg leading-snug">{r.text}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ) : (
                <motion.div key={done ? `ok-${current.id}` : 'idle'} initial={false} className="p-5 md:p-8">
                  <p className="display text-[clamp(2.4rem,5vw,4.5rem)] text-[hsl(100_8%_92%)]">
                    {done ? resultTitle(current, total) : running ? 'Reading it.' : 'No alert yet.'}
                  </p>
                  <p className="mt-3 max-w-[60ch] text-lg text-[hsl(100_5%_76%)]">
                    {done ? resultText(current, total) : running ? 'Finding the topic and the mood.' : 'Delivery is one report away. Send a message to change that.'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-base text-[hsl(100_5%_76%)] md:flex-row md:items-center">
          <p className="max-w-[68ch]">
            This demo matches words in your browser. Nothing you type is sent or saved. The full
            prototype reads real emails with Google Gemini.
          </p>
          <Link to="/portfolio/sentra" className="focus-ring inline-flex min-h-11 flex-none items-center text-lg font-bold text-gold underline underline-offset-4">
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
      <span className={hot ? 'font-bold text-gold' : ''}>{theme}</span>
      <span className="grid grid-cols-3 gap-1.5" aria-hidden>
        {Array.from({ length: ALERT_AT }, (_, i) => (
          <span key={i} className="h-5 overflow-hidden bg-[hsl(90_4%_24%)]">
            <span
              className={`block h-full origin-left transition-transform duration-500 ${hot ? 'bg-gold' : 'bg-[hsl(100_8%_84%)]'}`}
              style={{ transform: `scaleX(${n > i ? 1 : 0})` }}
            />
          </span>
        ))}
      </span>
      <span className="text-right font-bold tabular-nums">{n}</span>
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
