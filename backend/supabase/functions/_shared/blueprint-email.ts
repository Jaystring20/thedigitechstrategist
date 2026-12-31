const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const inside = [
  'Find the one thing holding your career back',
  'Ask the 10-Year Question about the job you have now',
  'Work out which AI tools are worth your time',
  'Describe what you do when you do more than one thing',
  'Set up one simple system that keeps you going',
];

export const subject = "Your Professional Builder's Blueprint";

export function blueprintEmail({ name, pdfUrl, unsubscribeUrl }: { name: string; pdfUrl: string; unsubscribeUrl: string }) {
  const p = 'margin:0 0 20px;font-size:16px;line-height:1.6;color:#262626';
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${subject}</title></head>
<body style="margin:0;background:#ffffff;font-family:Poppins,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
<div style="display:none;max-height:0;overflow:hidden">Your guide is ready. Work through one step a day for seven days.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px"><tr><td style="padding:36px 24px 48px">
<p style="margin:0 0 36px;font-size:18px;font-weight:700;color:#0b0b0b">BuildWithJA</p>
<h1 style="margin:0 0 20px;font-size:32px;line-height:1.15;letter-spacing:-1px;color:#0b0b0b">Here it is, ${escape(name)}.</h1>
<p style="${p}">The Professional Builder's Blueprint is ready to download. Set aside 15 to 20 minutes a day this week and work through one section at a time.</p>
<p style="margin:0 0 32px"><a href="${escape(pdfUrl)}" style="display:inline-block;background:#ff9d03;color:#0b0b0b;font-size:16px;font-weight:700;text-decoration:none;padding:16px 28px">Download the Blueprint</a></p>
<h2 style="margin:0 0 12px;font-size:18px;color:#0b0b0b">What you'll do</h2>
<ul style="margin:0 0 28px;padding-left:20px;font-size:16px;line-height:1.6;color:#262626">${inside.map((i) => `<li style="margin-bottom:6px">${i}</li>`).join('')}</ul>
<p style="${p}">If you get stuck, you can reply to this email.</p>
<p style="${p}">Jeremiah Adeyemi<br>The DigiTech Strategist</p>
<p style="margin:36px 0 0;padding-top:20px;border-top:1px solid #dddddd;font-size:13px;line-height:1.6;color:#595959">You asked for this guide on thedigitechstrategist.com. You may also get short BuildWithJA updates. <a href="${escape(unsubscribeUrl)}" style="color:#595959">Unsubscribe</a></p>
</td></tr></table></td></tr></table></body></html>`;

  const text = `Here it is, ${name}.

The Professional Builder's Blueprint is ready to download:
${pdfUrl}

Set aside 15 to 20 minutes a day this week and work through one section at a time.

What you'll do:
${inside.map((i) => `- ${i}`).join('\n')}

If you get stuck, you can reply to this email.

Jeremiah Adeyemi
The DigiTech Strategist

You asked for this guide on thedigitechstrategist.com. You may also get short BuildWithJA updates.
Unsubscribe: ${unsubscribeUrl}
`;
  return { subject, html, text };
}
