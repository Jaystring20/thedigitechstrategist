import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What is The DigiTech Strategist?',
    answer: 'The DigiTech Strategist is a strategic consulting practice focused on helping professionals, business owners, and educators navigate the AI age. I provide guidance, resources, and actionable frameworks to help you build agency, adapt to change, and thrive in an increasingly digital world.',
  },
  {
    question: 'Who is this for?',
    answer: 'My services are designed for multi-domain professionals who want to future-proof their careers, business owners looking to leverage AI for growth and efficiency, and educators seeking to integrate emerging technologies into their practice. If you\'re ready to stop consuming and start building, you\'re in the right place.',
  },
  {
    question: 'What\'s included in the Professional Builder\'s Blueprint?',
    answer: 'The Professional Builder\'s Blueprint is a free 7-day mini-guide delivered to your inbox. It includes daily actionable insights on reframing your career strategy, identifying your unique value proposition, leveraging AI tools, building a personal brand, and taking the first steps toward career agency in the AI age.',
  },
  {
    question: 'How do I get started?',
    answer: 'The best way to start is by downloading the free Professional Builder\'s Blueprint. This will give you immediate, actionable insights while introducing you to my approach. From there, you can explore my services, book a consultation, or join the BuildWithJA community for ongoing support and resources.',
  },
  {
    question: 'Do you offer custom consulting?',
    answer: 'Yes! Beyond the free resources and group programs, I offer personalized 1:1 consulting for professionals seeking tailored career strategies, businesses needing custom AI implementation roadmaps, and organizations looking for team training and workshops. Reach out to discuss your specific needs.',
  },
  {
    question: 'What makes your approach different?',
    answer: 'I combine multi-domain expertise across technology, strategy, education, and community building into one integrated practice. Rather than offering generic advice, I focus on practical, actionable frameworks that acknowledge the unique challenges of navigating career and business transitions in the AI age.',
  },
];

export function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container-wide max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-primary font-medium text-sm">FAQ</span>
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Got questions? I've got answers. Here's what people usually want to know.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary transition-colors py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
