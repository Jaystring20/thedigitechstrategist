# Sign-ups and Blueprint emails

Replaces the Lovable database and email sender. **Not in use yet**: the site still calls the old one in `supabase/`.

- `blueprint-signup` saves a lead and sends the Blueprint through Resend
- `unsubscribe` checks an unsubscribe link and acts on it
- `resend-events` stops emails to addresses that bounce for good or report spam

## Settings (Supabase, Edge Functions, Secrets)

| Name | Value |
|---|---|
| `RESEND_API_KEY` | Sending-only key from Resend |
| `RESEND_WEBHOOK_SECRET` | From the Resend webhook, starts with `whsec_` |
| `EMAIL_FROM` | `Jeremiah Adeyemi <blueprint@thedigitechstrategist.com>` |
| `EMAIL_REPLY_TO` | The address that should receive replies |
| `SITE_URL` | `https://www.thedigitechstrategist.com`, with no slash at the end |

## Going live, in order

1. Create the Supabase project, run the migration and deploy the three functions
2. Verify the domain in Resend and add the settings above
3. In Resend, send `email.bounced` and `email.complained` events to `/functions/v1/resend-events`
4. Import `blueprint_leads`, `suppressed_emails` and `email_unsubscribe_tokens` from the old database. Do not skip the last two: they hold the people who asked not to be emailed
5. Point the site's form and unsubscribe page at the new functions, then do one real sign-up and unsubscribe
6. Import any leads that arrived during the switch
7. Remove the old `supabase/` folder, the Lovable packages and the Lovable DNS records
