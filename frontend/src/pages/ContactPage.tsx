import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, Music2 } from 'lucide-react';
import PageHeader from '@/components/sections/PageHeader';
import { CONTACT } from '@/lib/contact';

const CONTACT_HEADER_IMAGE =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80';

const CARDS = [
  {
    icon: Phone,
    label: 'Call or WhatsApp',
    value: CONTACT.phoneDisplay,
    href: `https://wa.me/${CONTACT.whatsappNumber}`,
  },
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: CONTACT.instagramHandle,
    href: CONTACT.instagram,
  },
  {
    icon: Music2,
    label: 'TikTok',
    value: CONTACT.tiktokHandle,
    href: CONTACT.tiktok,
  },
];

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact Us — FoodsbyCJ</title>
        <meta
          name="description"
          content="Get in touch with FoodsbyCJ — call, WhatsApp, email, or find us on Instagram and TikTok. Based in Benin City, Edo State."
        />
      </Helmet>

      <PageHeader
        eyebrow="Contact"
        title="We'd love to hear from you"
        subtitle="Questions about an order, bulk pricing, or an upcoming event? Reach out any way that's easiest."
        image={CONTACT_HEADER_IMAGE}
      />

      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {CARDS.map(({ icon: Icon, label, value, href }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="card p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform"
              >
                <div className="h-12 w-12 rounded-full bg-ember/10 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-ember" />
                </div>
                <div>
                  <p className="text-xs text-charcoal/50 mb-0.5">{label}</p>
                  <p className="font-heading text-sm text-charcoal">{value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="card p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-5 w-5 text-ember shrink-0" />
                <h2 className="font-heading text-xl text-charcoal">{CONTACT.location}</h2>
              </div>
              <p className="text-charcoal/60 leading-relaxed">
                We prepare everything fresh from our kitchen in Benin City. Reach out via
                WhatsApp for the fastest response on orders and availability.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm h-72 lg:h-auto">
              <iframe
                title="FoodsbyCJ location — Benin City, Edo State"
                src="https://www.google.com/maps?q=Benin+City,+Edo+State,+Nigeria&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
