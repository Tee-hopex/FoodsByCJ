import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useMenuItems } from '@/hooks/useMenu';
import MenuItemCard from '@/components/menu/MenuItemCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function MenuPreview() {
  const { data: items, isLoading, isError } = useMenuItems({ featured: true });

  if (isError) return null;

  return (
    <section className="section bg-cream-dark/40">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block font-body text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-ember mb-4"
          >
            Signature Dishes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="font-heading text-3xl md:text-4xl lg:text-5xl text-charcoal text-balance"
          >
            A taste of what we serve
          </motion.h2>
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : items && items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {items.slice(0, 4).map((item) => (
              <MenuItemCard key={item._id} item={item} />
            ))}
          </div>
        ) : (
          <p className="text-center text-charcoal/50 mb-12">Menu items coming soon.</p>
        )}

        <div className="text-center">
          <Link to="/menu" className="btn-dark text-sm px-7 py-3.5">
            View Full Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
