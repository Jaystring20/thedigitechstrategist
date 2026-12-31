import { env, json, rpc } from '../_shared/server.ts';

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

/** Checks that the message really came from Resend and is under five minutes old. */
async function genuine(req: Request, body: string, secret: string): Promise<boolean> {
  const header = (n: string) => req.headers.get(`svix-${n}`) ?? req.headers.get(`webhook-${n}`) ?? '';
  const [id, at, signatures] = [header('id'), header('timestamp'), header('signature')];
  if (!id || !signatures || !(Math.abs(Date.now() / 1000 - Number(at || NaN)) < 300)) return false;
  const key = await crypto.subtle.importKey('raw', bytes(secret.replace(/^whsec_/, '')), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  const data = new TextEncoder().encode(`${id}.${at}.${body}`);
  for (const s of signatures.split(' ')) {
    const [version, value] = s.split(',');
    if (version !== 'v1' || !value) continue;
    try {
      if (await crypto.subtle.verify('HMAC', key, bytes(value), data)) return true;
    } catch { /* not base64: treat as no match */ }
  }
  return false;
}

/** Stops emailing an address that bounced for good or marked an email as spam. */
Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const body = await req.text();
  try {
    if (!(await genuine(req, body, env('RESEND_WEBHOOK_SECRET')))) return json({ error: 'Invalid signature' }, 401);
    const event = JSON.parse(body);
    const permanent = event.type === 'email.bounced' && event.data?.bounce?.type === 'Permanent';
    const reason = event.type === 'email.complained' ? 'complaint' : permanent ? 'bounce' : null;
    if (reason) {
      for (const email of event.data?.to ?? []) {
        await rpc('email_suppress', { p_email: email, p_reason: reason, p_metadata: { email_id: event.data.email_id ?? null } });
      }
    }
    return json({ ok: true });
  } catch (e) {
    console.error('Resend event failed', e);
    return json({ error: 'server_error' }, 500);
  }
});
