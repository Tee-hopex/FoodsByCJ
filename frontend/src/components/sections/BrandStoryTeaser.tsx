import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const STORY_IMAGE =
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80';

export default function BrandStoryTeaser() {
  return (
    <section className="section bg-cream">
      <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src={STORY_IMAGE}
            alt="Freshly baked homemade treats"
            className="w-full h-[420px] md:h-[500px] object-cover rounded-3xl shadow-lg"
          />
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-ember text-cream rounded-2xl px-6 py-5 shadow-xl">
            <p className="font-script text-3xl leading-none">100%</p>
            <p className="text-xs uppercase tracking-wide text-cream/80 mt-1">Homemade</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="inline-block font-body text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-ember mb-4">
            Our Story
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-charcoal mb-6 text-balance">
            Every meal tells a story.
          </h2>
          <p className="text-charcoal/70 leading-relaxed mb-4">
            What started as a passion for creating delicious homemade meals and snacks has grown
            into a brand dedicated to serving quality food made with love. We specialize in
            freshly baked treats, tasty snacks, and homemade delights.
          </p>
          <p className="text-charcoal/70 leading-relaxed mb-8">
            Every product is prepared with carefully selected ingredients and the highest
            standards of hygiene — crafted to deliver great taste, freshness, and satisfaction in
            every order.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 font-body font-semibold text-sm text-ember hover:text-ember-dark transition-colors"
          >
            Read Our Full Story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
