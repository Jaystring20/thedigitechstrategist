## Fix author name in Builder's Blueprint email

The Blueprint delivery email currently signs off as "Jeremiah Adekola". Update it to "Jeremiah Adeyemi" to match the rest of the site.

### Changes
- Edit `supabase/functions/_shared/transactional-email-templates/builders-blueprint-delivery.tsx`:
  - Line 40: brand tagline `by Jeremiah Adekola` → `by Jeremiah Adeyemi`
  - Line 103: signature `Jeremiah Adekola` → `Jeremiah Adeyemi`
- Redeploy the `send-transactional-email` edge function so the updated template takes effect on the next send.

No other files reference "Adekola" — the rest of the site already uses "Adeyemi".