import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=1800&q=80';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center overflow-hidden">
      {/* Background image with slow Ken Burns zoom */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={HERO_IMAGE}
          alt="Freshly baked homemade treats"
          className="w-full h-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Content */}
      <div className="relative container-custom">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl"
        >
          <span className="inline-block font-body text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-5">
            Homemade Treats &amp; Full Meals
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream leading-[1.05] mb-3 text-balance">
            Every bite, made with love.
          </h1>
          <p className="font-script text-3xl md:text-4xl text-gold mb-6">A little spice, a lot of love.</p>
          <p className="text-cream/80 text-base md:text-lg leading-relaxed mb-10 max-w-lg">
            Craving Boxes, banana bread, chin chin, pancakes, and full Nigerian meals — freshly
            made in Benin City and ready for pickup, delivery, or your next event.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/menu" className="btn-primary text-sm px-7 py-3.5">
              Explore Our Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/booking" className="btn-secondary text-sm px-7 py-3.5">
              Book Catering
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/70"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}
