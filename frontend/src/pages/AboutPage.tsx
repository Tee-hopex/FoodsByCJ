import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, Heart, Truck, UtensilsCrossed, Package, Cookie, Gift } from 'lucide-react';
import PageHeader from '@/components/sections/PageHeader';
import CTABanner from '@/components/sections/CTABanner';

const ABOUT_HEADER_IMAGE =
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1800&q=80';

const STORY_IMAGE =
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80';

const VALUES = [
  { icon: Leaf, label: 'Fresh Ingredients' },
  { icon: ShieldCheck, label: 'Hygienic Preparation' },
  { icon: Heart, label: 'Great Taste' },
  { icon: Truck, label: 'On Time Delivery' },
];

const SERVICES = [
  { icon: UtensilsCrossed, label: 'Catering' },
  { icon: Package, label: 'Meal Prep' },
  { icon: Cookie, label: 'Baked Goods' },
  { icon: Gift, label: 'Gift Hampers' },
];

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us — FoodsbyCJ</title>
        <meta
          name="description"
          content="FoodsbyCJ is a homemade treats and full-meal catering brand based in Benin City — freshly baked, made with love."
        />
      </Helmet>

      <PageHeader
        eyebrow="About Us"
        title="Every meal tells a story"
        subtitle="A little spice, a lot of love — in everything we bake and cook."
        image={ABOUT_HEADER_IMAGE}
      />

      <section className="section">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.img
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            src={STORY_IMAGE}
            alt="Freshly baked homemade treats"
            className="w-full h-[420px] md:h-[500px] object-cover rounded-3xl shadow-lg"
          />
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-charcoal/70 leading-relaxed mb-4">
              At FoodsbyCJ, we believe that every meal tells a story. What started as a passion
              for creating delicious homemade meals and snacks has grown into a brand dedicated
              to serving quality food made with love.
            </p>
            <p className="text-charcoal/70 leading-relaxed">
              We specialize in freshly baked treats, tasty snacks, and homemade delights prepared
              with carefully selected ingredients and the highest standards of hygiene. Every
              product is crafted to deliver great taste, freshness, and satisfaction in every
              order.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section pt-0 bg-cream-dark/40">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center text-center gap-3 py-6">
                <div className="h-14 w-14 rounded-full bg-ember/10 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-ember" />
                </div>
                <p className="font-heading text-sm text-charcoal">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-custom text-center">
          <span className="inline-block font-body text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-ember mb-4">
            What We Offer
          </span>
          <h2 className="font-heading text-3xl md:text-4xl text-charcoal mb-12">Our Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SERVICES.map(({ icon: Icon, label }) => (
              <div key={label} className="card p-8 flex flex-col items-center gap-3">
                <Icon className="h-7 w-7 text-ember" />
                <p className="font-heading text-base text-charcoal">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
