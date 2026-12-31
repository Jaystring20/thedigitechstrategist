/**
 * Rules behind the homepage's live demo. It is a small, honest stand-in for Sentra:
 * plain word matching in the browser, no AI call, nothing sent or saved.
 * Two behaviours mirror the real prototype: a problem needs three reports to raise
 * an alert, and a message that can't be read is kept as "Unclassified", not dropped.
 */
export const THEMES = ['Delivery', 'Support', 'Payments', 'Product', 'Unclassified'] as const;
export type Theme = (typeof THEMES)[number];
export type Mood = 'Unhappy' | 'Happy' | 'Neutral';
export interface Report {
  id: number;
  text: string;
  theme: Theme;
  mood: Mood;
}

export const ALERT_AT = 3;

const THEME_WORDS: [Exclude<Theme, 'Unclassified'>, RegExp][] = [
  ['Delivery', /\b(deliver\w*|arriv\w*|shipp\w*|shipment|rider|dispatch\w*|parcel|package|late|courier|order)\b/gi],
  ['Support', /\b(support|repl(?:y|ied|ies)|respon\w*|agents?|customer (?:care|service)|call(?:ed|s)?|help|ignored?|rude|staff)\b/gi],
  ['Payments', /\b(pay\w*|paid|charg\w*|refund\w*|card|bill\w*|invoice|debit\w*|money|transfer|price\w*)\b/gi],
  ['Product', /\b(broke\w*|crash\w*|bugs?|quality|app|website|login|log in|faulty|damaged|sizes?|colou?rs?|defect\w*)\b/gi],
];
const BAD = /\b(late|not|never|no|broke\w*|crash\w*|bad|worst|slow|twice|rude|ignored?|damaged|faulty|wrong|disappoint\w*|terrible|angry|still|waiting|can'?t|cannot|didn'?t|won'?t)\b/gi;
const GOOD = /\b(love\w*|great|thank\w*|excellent|perfect|amazing|good|happy|best|fast|quick\w*)\b/gi;

const count = (text: string, pattern: RegExp) => text.match(pattern)?.length ?? 0;

export function readReport(text: string): { theme: Theme; mood: Mood } {
  let theme: Theme = 'Unclassified';
  let best = 0;
  for (const [name, words] of THEME_WORDS) {
    const hits = count(text, words);
    if (hits > best) {
      best = hits;
      theme = name;
    }
  }
  const score = count(text, GOOD) - count(text, BAD);
  return { theme, mood: score < 0 ? 'Unhappy' : score > 0 ? 'Happy' : 'Neutral' };
}

/** Only unhappy reports count towards an alert, and unreadable ones never do. */
export const problemCount = (reports: Report[], theme: Theme) =>
  theme === 'Unclassified' ? 0 : reports.filter((r) => r.theme === theme && r.mood === 'Unhappy').length;
