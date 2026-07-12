import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { useTestimonials } from '@/hooks/useTestimonials';

export default function TestimonialsPreview() {
  const { data: testimonials, isLoading, isError } = useTestimonials(true);

  if (isError || (!isLoading && (!testimonials || testimonials.length === 0))) return null;

  return (
    <section className="section bg-charcoal text-cream">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block font-body text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-4">
            Kind Words
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-balance">
            Loved by hosts, guests, and everyone at the table
          </h2>
        </div>

        {isLoading ? (
          <div className="h-40" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials!.slice(0, 3).map((t, i) => (
              <motion.div
                key={t._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-cream/5 border border-cream/10 rounded-2xl p-7"
              >
                <Quote className="h-6 w-6 text-gold mb-4" />
                <p className="text-cream/80 leading-relaxed mb-6 text-sm">"{t.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-heading text-base">{t.authorName}</p>
                    {t.eventType && <p className="text-xs text-cream/40">{t.eventType}</p>}
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
