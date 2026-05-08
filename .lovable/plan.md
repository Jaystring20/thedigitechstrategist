
# Activate Builder's Blueprint Email Delivery

Wire the OfferSection form to: (1) save the lead to the database, (2) send a branded delivery email from `BuildWithJA <hello@notify.getveridia.app>` containing a download link to the Blueprint PDF.

The sender domain `notify.getveridia.app` is already verified, so emails can start sending as soon as everything is wired up.

---

## 1. Backend setup

**Database**
- Create a `blueprint_leads` table: `name`, `email` (unique), `source` (default `'home-offer-form'`), plus standard timestamps.
- Enable RLS:
  - Public can `INSERT` (this is a public lead form).
  - Only authenticated/service role can `SELECT` (protect lead list).

**Storage**
- Create a public `lead-magnets` Storage bucket.
- You'll upload `professional-builders-blueprint.pdf` to it (one-time action — I'll provide the upload point in the UI flow, or you can drop the file and I'll wire the path).

**Email infrastructure**
- Run email infra setup (queues, send log, suppression, cron).
- Scaffold transactional email Edge Function (`send-transactional-email`) with sender:
  - `From:` **BuildWithJA &lt;hello@notify.getveridia.app&gt;**
  - Sender domain: `notify.getveridia.app`
- Create unsubscribe page at `/unsubscribe`.

**Email template** — `builders-blueprint-delivery.tsx`
- Branded header (BuildWithJA, primary blue + warm gold).
- Personalized greeting using the subscriber's name.
- Short intro: what the Blueprint is and how to use it over 7 days.
- Prominent "Download your Blueprint (PDF)" button → public Storage URL.
- Footer mentioning they'll also receive *BuildWithJA Insights* newsletter.
- (Unsubscribe footer is appended automatically.)

---

## 2. Frontend changes

**`src/components/OfferSection.tsx`**
- Replace the simulated submission with:
  1. `INSERT` into `blueprint_leads` (gracefully handle duplicate-email — still send the email, show "Welcome back" toast).
  2. `supabase.functions.invoke('send-transactional-email', …)` with:
     - `templateName: 'builders-blueprint-delivery'`
     - `recipientEmail`, `templateData: { name }`
     - `idempotencyKey: blueprint-${leadId}`
- Toast: success → "Check your inbox for the Blueprint"; failure → friendly error.
- Keep existing Zod validation.

**`src/components/HomeOfferSection.tsx`** (if it uses the same form pattern) — apply the same wiring so both home and dedicated offer sections deliver emails. *(Will confirm during build by reading the file.)*

---

## 3. What you'll need to do

1. Provide the **Builder's Blueprint PDF** so it can be uploaded to the `lead-magnets` Storage bucket. Either:
   - Drop the file in chat, or
   - Tell me to use a placeholder PDF first and you'll replace it later in **Cloud → Storage**.

That's the only manual step.

---

## 4. Verification

- Submit the form with a test email → confirm:
  - Row appears in `blueprint_leads`.
  - Row in `email_send_log` flips from `pending` → `sent`.
  - Email arrives with working PDF download link.
- Click unsubscribe link → `/unsubscribe` page confirms removal.
