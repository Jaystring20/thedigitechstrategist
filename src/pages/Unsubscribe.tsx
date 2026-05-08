import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Loader2, CheckCircle2, AlertCircle, MailX } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

type Status = 'loading' | 'valid' | 'already' | 'invalid' | 'success' | 'error';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;

export default function Unsubscribe() {
  const [params] = useSearchParams();
  const token = params.get('token');
  const [status, setStatus] = useState<Status>('loading');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Unsubscribe — BuildWithJA';

    if (!token) {
      setStatus('invalid');
      return;
    }

    (async () => {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(
            token,
          )}`,
          { headers: { apikey: SUPABASE_ANON_KEY } },
        );
        const data = await res.json();
        if (!res.ok) {
          setStatus('invalid');
        } else if (data.valid === false && data.reason === 'already_unsubscribed') {
          setStatus('already');
        } else if (data.valid === true) {
          setStatus('valid');
        } else {
          setStatus('invalid');
        }
      } catch {
        setStatus('error');
      }
    })();
  }, [token]);

  const handleConfirm = async () => {
    if (!token) return;
    setSubmitting(true);
    const { data, error } = await supabase.functions.invoke(
      'handle-email-unsubscribe',
      { body: { token } },
    );
    setSubmitting(false);
    if (error) {
      setStatus('error');
      return;
    }
    if (data?.success) {
      setStatus('success');
    } else if (data?.reason === 'already_unsubscribed') {
      setStatus('already');
    } else {
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4 py-16">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 shadow-xl text-center">
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
            <MailX className="w-7 h-7 text-primary" />
          </div>
        </div>

        {status === 'loading' && (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Checking your link…
            </h1>
            <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground mt-4" />
          </>
        )}

        {status === 'valid' && (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-3">
              Unsubscribe from BuildWithJA?
            </h1>
            <p className="text-muted-foreground mb-6">
              You won't receive further emails from BuildWithJA — including the
              Builder's Blueprint and BuildWithJA Insights newsletter.
            </p>
            <button
              onClick={handleConfirm}
              disabled={submitting}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Processing…
                </>
              ) : (
                'Confirm Unsubscribe'
              )}
            </button>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle2 className="h-10 w-10 text-primary mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-foreground mb-2">
              You've been unsubscribed
            </h1>
            <p className="text-muted-foreground mb-6">
              We're sorry to see you go. You can resubscribe anytime from the
              site.
            </p>
            <Link to="/" className="btn-primary inline-block px-6 py-3">
              Back to home
            </Link>
          </>
        )}

        {status === 'already' && (
          <>
            <CheckCircle2 className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Already unsubscribed
            </h1>
            <p className="text-muted-foreground mb-6">
              This email address is already off our list — no further action
              needed.
            </p>
            <Link to="/" className="btn-primary inline-block px-6 py-3">
              Back to home
            </Link>
          </>
        )}

        {status === 'invalid' && (
          <>
            <AlertCircle className="h-10 w-10 text-destructive mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Invalid or expired link
            </h1>
            <p className="text-muted-foreground mb-6">
              This unsubscribe link is no longer valid. If you keep receiving
              emails, reply to one of them and we'll remove you manually.
            </p>
            <Link to="/" className="btn-primary inline-block px-6 py-3">
              Back to home
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <AlertCircle className="h-10 w-10 text-destructive mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Something went wrong
            </h1>
            <p className="text-muted-foreground mb-6">
              Please try again in a moment.
            </p>
          </>
        )}
      </div>
    </main>
  );
}
