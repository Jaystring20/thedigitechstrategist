import { cors, env, json, rpc } from '../_shared/server.ts';
import { blueprintEmail } from '../_shared/blueprint-email.ts';

const SOURCES = ['home-offer-form', 'offer-section'];
type Claim = { status: 'send' | 'recent' | 'suppressed' | 'busy'; token: string | null; send_id: string | null };

/** Saves a sign-up and sends the Blueprint. It can send only this one email. */
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const body = await req.json().catch(() => null);
  const clean = (v: unknown) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim() : '');
  const name = clean(body?.name);
  const email = clean(body?.email).toLowerCase();
  const source = SOURCES.includes(body?.source) ? body.source : SOURCES[0];
  if (!name || name.length > 100) return json({ error: 'invalid_name' }, 400);
  if (email.length > 255 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return json({ error: 'invalid_email' }, 400);

  try {
    // Read the settings first, so a missing one cannot leave a half-finished send.
    const [apiKey, from, site, functionsUrl] = [env('RESEND_API_KEY'), env('EMAIL_FROM'), env('SITE_URL'), `${env('SUPABASE_URL')}/functions/v1`];
    const [claim] = await rpc<Claim[]>('signup_claim', { p_name: name, p_email: email, p_source: source });
    if (claim.status === 'busy') return json({ error: 'busy' }, 503);
    // The same answer for a repeat or an unsubscribed address, so the form never
    // tells a stranger whether someone is on the list.
    if (claim.status !== 'send') return json({ ok: true });

    const token = encodeURIComponent(claim.token!);
    const message = blueprintEmail({
      name,
      pdfUrl: `${site}/downloads/professional-builders-blueprint.pdf`,
      unsubscribeUrl: `${site}/unsubscribe?token=${token}`,
    });
    let providerId: string | null = null;
    let failure: string | null = null;
    try {
      const res = await fetch(`${Deno.env.get('RESEND_API_URL') ?? 'https://api.resend.com'}/emails`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': `blueprint-${claim.send_id}` },
        body: JSON.stringify({
          from, to: [email], ...message,
          ...(Deno.env.get('EMAIL_REPLY_TO') ? { reply_to: Deno.env.get('EMAIL_REPLY_TO') } : {}),
          headers: {
            'List-Unsubscribe': `<${functionsUrl}/unsubscribe?token=${token}>`,
            'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
          },
        }),
        signal: AbortSignal.timeout(10_000),
      });
      const reply = await res.text();
      if (res.ok) providerId = JSON.parse(reply).id ?? null;
      else failure = `Resend ${res.status}: ${reply}`;
    } catch (e) {
      failure = String(e);
    }
    await rpc('signup_finish', { p_send_id: claim.send_id, p_ok: !failure, p_provider_id: providerId, p_error: failure });
    if (failure) {
      console.error('Blueprint email failed', failure);
      return json({ error: 'send_failed' }, 502);
    }
    return json({ ok: true });
  } catch (e) {
    console.error('Sign-up failed', e);
    return json({ error: 'server_error' }, 500);
  }
});
