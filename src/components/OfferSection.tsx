import { motion } from 'framer-motion';
import { useSectionInView } from '@/hooks/useSectionInView';
import { useState } from 'react';
import { Check, Mail, User, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import blueprintCover from '@/assets/blueprint-cover.jpg';
import { submitBlueprintLead } from '@/lib/blueprintLead';

const formSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email address').max(255, 'Email must be less than 255 characters'),
});

const outcomes = [
  'Identify the single biggest barrier holding your career back in an AI world',
  'Apply the 10-Year Question to your current role',
  'Run a simple AI Capability Audit to choose tools that move the needle',
  'Clarify your positioning statement as a multi-domain professional',
  'Design one simple system that makes progress non-negotiable',
];

const designedFor = [
  'Professionals feeling stuck or undervalued',
  'Multi-domain talents who don\'t fit neatly into one box',
  'Builders of color and emerging-market professionals',
  'Anyone who refuses to be displaced by AI',
];

export function OfferSection() {
  const { ref, isInView } = useSectionInView();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = formSchema.safeParse({ name, email });
    
    if (!result.success) {
      const errorMessage = result.error.errors[0]?.message || 'Please check your input';
      toast({
        title: 'Validation Error',
        description: errorMessage,
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    const validatedData = result.data;
    const outcome = await submitBlueprintLead(
      validatedData.name,
      validatedData.email,
      'offer-section',
    );

    if (!outcome.ok) {
      toast({
        title: 'Something went wrong',
        description: outcome.error ?? 'Please try again in a moment.',
        variant: 'destructive',
      });
      setIsSubmitting(false);
      return;
    }

    toast({
      title: outcome.alreadySubscribed
        ? 'Welcome back, Builder! ðŸ‘‹'
        : 'Welcome, Builder! ðŸŽ‰',
      description: "Check your inbox for the Professional Builder's Blueprint.",
    });

    setName('');
    setEmail('');
    setIsSubmitting(false);
  };

  return (
    <section id="offer" className="section-padding bg-[hsl(var(--background))]" ref={ref}>
      <div className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Start with the{' '}
            <span className="text-[hsl(var(--accent))]">Professional Builder's Blueprint</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Before you pivot careers, sign up for a course, or chase the latest AI trend, 
            you need clarity and agency.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Book Cover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3 flex justify-center lg:justify-start lg:sticky lg:top-24"
          >
            <div className="relative w-64" style={{ perspective: '1000px' }}>
              <motion.div 
                className="relative aspect-[3/4] rounded-lg overflow-hidden"
                animate={{ 
                  y: [0, -10, 0],
                  boxShadow: [
                    '0 25px 50px -12px rgba(0, 82, 204, 0.3), 0 0 40px rgba(245, 158, 11, 0.25)',
                    '0 40px 70px -15px rgba(0, 82, 204, 0.45), 0 0 60px rgba(245, 158, 11, 0.4)',
                    '0 25px 50px -12px rgba(0, 82, 204, 0.3), 0 0 40px rgba(245, 158, 11, 0.25)'
                  ]
                }}
                transition={{ 
                  duration: 3.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                whileHover={{ 
                  rotateY: -15,
                  rotateX: 5,
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img 
                  src={blueprintCover} 
                  alt="The Professional Builder's Blueprint - 7 Days to Start Building Agency in the AI Age" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </motion.div>
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-4"
          >
            <h3 className="text-xl font-semibold text-white mb-4">
              In this free 7-day mini-guide, you'll:
            </h3>
            <ul className="space-y-3 mb-8">
              {outcomes.map((outcome, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[hsl(var(--accent))] flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-[hsl(var(--background))]" />
                  </div>
                  <span className="text-white/90">{outcome}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-white mb-4">
              Designed for:
            </h3>
            <ul className="space-y-2">
              {designedFor.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[hsl(var(--accent))]" />
                  <span className="text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-5 bg-card rounded-2xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-foreground mb-2 text-center">
              Get Your Free Blueprint
            </h3>
            <p className="text-muted-foreground text-center mb-6">
              Start building career agency in just 7 days
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                  Your Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jeremiah"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary text-lg py-4 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Get the Professional Builder\'s Blueprint (Free)'
                )}
              </button>
            </form>

            <p className="text-xs text-muted-foreground text-center mt-4">
              You'll also receive BuildWithJA Insights, my newsletter on building agency 
              and future-proof careers in the AI age. You can unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
