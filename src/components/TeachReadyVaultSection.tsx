import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Library, CheckCircle2, Bell, ArrowRight, Loader2, User, School, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const waitlistSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email address').max(255, 'Email must be less than 255 characters'),
});

const features = [
  'Lesson plans mapped to new curriculum objectives',
  'Ready-to-use assessment templates and rubrics',
  'Digital-first teaching resources and multimedia guides',
  'Quarterly updates as curriculum evolves',
  'Subject-specific resource packs (STEM, Arts, Languages)',
];

const pricingTiers = [
  {
    icon: User,
    name: 'Individual Teacher',
    description: 'Perfect for single classroom educators',
    highlight: false,
  },
  {
    icon: School,
    name: 'School License',
    description: 'Unlimited access for your entire school',
    highlight: true,
  },
  {
    icon: Building2,
    name: 'District License',
    description: 'Enterprise solution for education districts',
    highlight: false,
  },
];

export function TeachReadyVaultSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = waitlistSchema.safeParse({ name, email });
    if (!result.success) {
      const fieldErrors: { name?: string; email?: string } = {};
      result.error.errors.forEach((err) => {
        if (err.path[0] === 'name') fieldErrors.name = err.message;
        if (err.path[0] === 'email') fieldErrors.email = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call - replace with actual waitlist submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setName('');
    setEmail('');
    
    toast({
      title: "You're on the list! 🎉",
      description: "We'll notify you as soon as TeachReady Vault launches.",
    });
  };

  return (
    <section ref={ref} id="teachready-vault" className="py-20">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border-2 border-accent/30 bg-gradient-to-br from-card via-card to-accent/5"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 p-8 md:p-12 lg:p-16">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-12">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center"
                  >
                    <Library className="w-7 h-7 text-accent" />
                  </motion.div>
                  <Badge className="bg-accent/20 text-accent border-accent/30 hover:bg-accent/30">
                    Coming Soon
                  </Badge>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                  TeachReady Vault
                </h2>
                <p className="text-lg text-accent font-medium mb-4">
                  Ready-Made Teaching Resources for Nigeria's Updated Curriculum
                </p>
                <p className="text-muted-foreground max-w-2xl">
                  Curriculum updates shouldn't mean starting from scratch. Access a curated bank of 
                  lesson plans, assessment templates, activity guides, and digital resources—all 
                  aligned with the latest national curriculum standards. Built by educators, for educators.
                </p>
              </div>

              {/* Pricing Tiers Preview */}
              <div className="lg:w-80 space-y-3">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
                  Pricing Tiers (Coming Soon)
                </p>
                {pricingTiers.map((tier, index) => (
                  <motion.div
                    key={tier.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                      tier.highlight
                        ? 'bg-accent/10 border-accent/30'
                        : 'bg-muted/50 border-border hover:border-accent/20'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      tier.highlight ? 'bg-accent/20' : 'bg-muted'
                    }`}>
                      <tier.icon className={`w-5 h-5 ${tier.highlight ? 'text-accent' : 'text-muted-foreground'}`} />
                    </div>
                    <div>
                      <p className={`font-medium ${tier.highlight ? 'text-accent' : 'text-foreground'}`}>
                        {tier.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{tier.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-muted/30 border border-border/50"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Waitlist Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="max-w-xl mx-auto"
            >
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Be the First to Know
                </h3>
                <p className="text-muted-foreground">
                  Join the waitlist and get exclusive early access when we launch.
                </p>
              </div>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-accent/10 border border-accent/30 rounded-2xl p-8 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                    <Bell className="w-8 h-8 text-accent" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    You're on the waitlist!
                  </h4>
                  <p className="text-muted-foreground">
                    We'll send you an email as soon as TeachReady Vault is ready.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <Input
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`h-12 bg-background/80 border-border focus:border-accent ${
                          errors.name ? 'border-destructive' : ''
                        }`}
                        disabled={isSubmitting}
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive mt-1">{errors.name}</p>
                      )}
                    </div>
                    <div className="flex-1">
                      <Input
                        type="email"
                        placeholder="Your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`h-12 bg-background/80 border-border focus:border-accent ${
                          errors.email ? 'border-destructive' : ''
                        }`}
                        disabled={isSubmitting}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Joining...
                      </>
                    ) : (
                      <>
                        Notify Me When It Launches
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    No spam, ever. We'll only email you about TeachReady Vault updates.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
