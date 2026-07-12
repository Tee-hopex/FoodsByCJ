import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const BANNER_IMAGE =
  'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1800&q=80';

export default function CTABanner() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <img
        src={BANNER_IMAGE}
        alt="Guests enjoying a catered event"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/75" />

      <div className="relative container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-6 text-balance max-w-2xl mx-auto">
            Ready to plan a menu your guests won't forget?
          </h2>
          <p className="text-cream/70 mb-10 max-w-lg mx-auto">
            Tell us about your event and we'll put together a menu tailored to your occasion,
            guest count, and budget.
          </p>
          <Link to="/booking" className="btn-primary text-sm px-8 py-4 inline-flex">
            Start Your Booking
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
