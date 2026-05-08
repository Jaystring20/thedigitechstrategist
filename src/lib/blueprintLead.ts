import { supabase } from '@/integrations/supabase/client';

export interface BlueprintSubmitResult {
  ok: boolean;
  alreadySubscribed: boolean;
  error?: string;
}

/**
 * Saves a Builder's Blueprint lead and triggers the delivery email.
 * Safe to call with a duplicate email — the email is still re-sent so the
 * subscriber gets another copy.
 */
export async function submitBlueprintLead(
  name: string,
  email: string,
  source = 'home-offer-form',
): Promise<BlueprintSubmitResult> {
  const normalizedEmail = email.trim().toLowerCase();

  // 1. Insert lead (ignore duplicate-email error)
  const { data: lead, error: insertError } = await supabase
    .from('blueprint_leads')
    .insert({ name: name.trim(), email: normalizedEmail, source })
    .select('id')
    .maybeSingle();

  let alreadySubscribed = false;
  let leadId: string | undefined = lead?.id;

  if (insertError) {
    // 23505 = unique_violation (duplicate email)
    if (insertError.code === '23505') {
      alreadySubscribed = true;
      const { data: existing } = await supabase
        .from('blueprint_leads')
        .select('id')
        .eq('email', normalizedEmail)
        .maybeSingle();
      leadId = existing?.id;
    } else {
      console.error('Failed to save blueprint lead', insertError);
      return { ok: false, alreadySubscribed: false, error: insertError.message };
    }
  }

  // 2. Send the delivery email (idempotent per lead)
  const idempotencyKey = `blueprint-${leadId ?? normalizedEmail}`;

  const { error: emailError } = await supabase.functions.invoke(
    'send-transactional-email',
    {
      body: {
        templateName: 'builders-blueprint-delivery',
        recipientEmail: normalizedEmail,
        idempotencyKey,
        templateData: { name: name.trim() },
      },
    },
  );

  if (emailError) {
    console.error('Failed to send blueprint email', emailError);
    return {
      ok: false,
      alreadySubscribed,
      error: 'We saved your details but could not send the email. Please try again.',
    };
  }

  return { ok: true, alreadySubscribed };
}
