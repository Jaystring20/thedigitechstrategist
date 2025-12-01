import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ArrowRight, Video, Users, Mic } from 'lucide-react';
import { Layout } from '@/components/Layout';

const upcomingEvents = [
  {
    title: 'AI for Career Professionals: Navigating the New Landscape',
    type: 'Webinar',
    date: 'January 15, 2025',
    time: '2:00 PM EST',
    location: 'Online (Zoom)',
    description: 'Learn practical AI tools and strategies to future-proof your career in the evolving job market.',
    icon: Video,
  },
  {
    title: 'Digital Transformation Workshop for SMBs',
    type: 'Workshop',
    date: 'January 28, 2025',
    time: '10:00 AM EST',
    location: 'Online (Zoom)',
    description: 'A hands-on workshop for small and medium business owners looking to modernize their operations.',
    icon: Users,
  },
  {
    title: 'BuildWithJA Community Meetup',
    type: 'Meetup',
    date: 'February 5, 2025',
    time: '6:00 PM EST',
    location: 'Virtual',
    description: 'Connect with fellow builders, share progress, and get feedback on your projects.',
    icon: Users,
  },
];

const pastEvents = [
  {
    title: 'The Future of Work: AI Edition',
    type: 'Speaking',
    date: 'December 2024',
    location: 'Tech Conference 2024',
    description: 'Keynote presentation on how AI is reshaping careers and what professionals need to know.',
    icon: Mic,
  },
  {
    title: 'Personal Branding in the AI Age',
    type: 'Webinar',
    date: 'November 2024',
    location: 'Online',
    description: 'Strategies for building a standout personal brand using AI-powered tools.',
    icon: Video,
  },
];

const Events = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        
        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Events & Speaking
            </h1>
            <p className="text-xl text-muted-foreground">
              Join me at upcoming webinars, workshops, and speaking engagements. 
              Learn, connect, and grow with the BuildWithJA community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Upcoming Events
            </h2>
            <p className="text-lg text-muted-foreground">
              Don't miss these opportunities to learn and connect.
            </p>
          </motion.div>

          <div className="space-y-6">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                      <event.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <span className="text-xs font-medium text-primary uppercase tracking-wide">
                      {event.type}
                    </span>
                    <h3 className="text-xl font-semibold text-foreground mt-1 mb-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {event.date}
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {event.time}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {event.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <button className="btn-primary w-full lg:w-auto">
                      Register Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-20 bg-muted/30">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Past Events
            </h2>
            <p className="text-lg text-muted-foreground">
              Catch up on previous sessions and presentations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {pastEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                    <event.icon className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      {event.type}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground mt-1 mb-2">
                      {event.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {event.description}
                    </p>
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <span>{event.date}</span>
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Speaking CTA */}
      <section className="py-20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent/80 p-12 md:p-16 text-center"
          >
            <Mic className="h-16 w-16 text-accent-foreground/20 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-accent-foreground mb-4">
              Book Me to Speak
            </h2>
            <p className="text-lg text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
              Looking for a speaker on AI, digital transformation, or career development? 
              I'd love to share insights with your audience.
            </p>
            <button className="inline-flex items-center px-8 py-4 bg-background text-foreground font-semibold rounded-xl hover:bg-background/90 transition-colors">
              Inquire About Speaking
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Events;
