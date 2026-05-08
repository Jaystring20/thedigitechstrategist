import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Mail, Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import blueprintCover from '@/assets/blueprint-cover.jpg';
import { submitBlueprintLead } from '@/lib/blueprintLead';

const formSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email address').max(255, 'Email must be less than 255 characters'),
});

const outcomes = [
  'Understand why traditional career strategies are failing in the AI age',
  'Identify your unique value proposition that AI cannot replicate',
  'Learn the 3 Shifts framework for building career agency',
  'Get actionable steps to start your transformation today',
  'Access exclusive resources and community insights',
];

const designedFor = [
  'Professionals feeling stuck or undervalued in their careers',
  'Business owners navigating digital transformation',
  'Educators preparing students for an AI-driven workforce',
  'Anyone ready to stop being a consumer and start being a builder',
];

export function HomeOfferSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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
      'home-offer-form',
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
        ? 'Welcome back to BuildWithJA! 👋'
        : 'Welcome to BuildWithJA!',
      description: "Check your email for the Professional Builder's Blueprint.",
    });

    setName('');
    setEmail('');
    setIsSubmitting(false);
  };

  return (
    <section id="offer" className="section-padding bg-muted/30" ref={ref}>
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 mb-6"
            >
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-accent font-medium text-sm">Free 7-Day Mini-Guide</span>
            </motion.span>

            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Professional Builder's <span className="text-primary">Blueprint</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8">
              A 7-day email series designed to help you start building career agency in the AI age. 
              No fluff, just actionable insights delivered to your inbox.
            </p>

            <div className="mb-8">
              <h3 className="font-semibold text-foreground mb-4">What You'll Learn:</h3>
              <ul className="space-y-3">
                {outcomes.map((outcome, index) => (
                  <motion.li
                    key={outcome}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{outcome}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Designed For:</h3>
              <ul className="space-y-2">
                {designedFor.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <ArrowRight className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
              <div className="text-center mb-6">
                <div className="relative mx-auto mb-4 w-48" style={{ perspective: '1000px' }}>
                  <motion.div 
                    className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl"
                    animate={{ 
                      y: [0, -8, 0],
                      boxShadow: [
                        '0 25px 50px -12px rgba(0, 82, 204, 0.25), 0 0 30px rgba(245, 158, 11, 0.2)',
                        '0 35px 60px -15px rgba(0, 82, 204, 0.35), 0 0 50px rgba(245, 158, 11, 0.35)',
                        '0 25px 50px -12px rgba(0, 82, 204, 0.25), 0 0 30px rgba(245, 158, 11, 0.2)'
                      ]
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                    whileHover={{ 
                      rotateY: 15,
                      rotateX: -5,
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
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Get Your Free Blueprint
                </h3>
                <p className="text-sm text-muted-foreground">
                  Join 500+ professionals who are building agency in the AI age.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your first name"
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                    disabled={isSubmitting}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Me the Blueprint
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>
              </form>

              <p className="text-xs text-muted-foreground text-center mt-4">
                No spam, ever. Unsubscribe anytime.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
