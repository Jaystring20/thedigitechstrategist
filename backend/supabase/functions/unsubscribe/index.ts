import { cors, json, rpc } from '../_shared/server.ts';

/**
 * GET checks a link and changes nothing, because mail scanners open links.
 * POST unsubscribes: from the site's button (JSON) or a mail app's one-click button.
 */
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'GET' && req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  let token = new URL(req.url).searchParams.get('token');
  if (!token && req.method === 'POST') token = (await req.json().catch(() => null))?.token;
  if (typeof token !== 'string' || !token || token.length > 200) return json({ status: 'invalid' }, 400);

  try {
    const status = await rpc<string>('email_unsubscribe', { p_token: token, p_confirm: req.method === 'POST' });
    return json({ status }, status === 'invalid' ? 404 : 200);
  } catch (e) {
    console.error('Unsubscribe failed', e);
    return json({ error: 'server_error' }, 500);
  }
});
