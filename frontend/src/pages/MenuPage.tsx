import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '@/components/sections/PageHeader';
import MenuItemCard from '@/components/menu/MenuItemCard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useMenuItems, useCategories } from '@/hooks/useMenu';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';

const MENU_HEADER_IMAGE =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string | undefined>(undefined);
  const [searchInput, setSearchInput] = useState('');
  const search = useDebouncedValue(searchInput, 300);

  const { data: categories } = useCategories();
  const {
    data: items,
    isLoading,
    isError,
  } = useMenuItems({ category: activeCategory, search: search || undefined });

  const sortedCategories = useMemo(
    () => [...(categories ?? [])].sort((a, b) => a.order - b.order),
    [categories]
  );

  return (
    <>
      <Helmet>
        <title>Menu — Foods by CJ</title>
        <meta
          name="description"
          content="Explore our catering menu — starters, mains, desserts, drinks, and complete event packages."
        />
      </Helmet>

      <PageHeader
        eyebrow="Our Menu"
        title="Dishes worth gathering for"
        subtitle="From small plates to full event packages — every dish is made to order for your occasion."
        image={MENU_HEADER_IMAGE}
      />

      <section className="section">
        <div className="container-custom">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-10">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory(undefined)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  !activeCategory
                    ? 'bg-ember text-cream'
                    : 'bg-white text-charcoal/70 hover:bg-ember/10 hover:text-ember'
                }`}
              >
                All
              </button>
              {sortedCategories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat.slug
                      ? 'bg-ember text-cream'
                      : 'bg-white text-charcoal/70 hover:bg-ember/10 hover:text-ember'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search dishes..."
                className="input pl-10 pr-9 py-2.5 text-sm"
              />
              {searchInput && (
                <button
                  onClick={() => setSearchInput('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Results */}
          {isLoading ? (
            <LoadingSpinner />
          ) : isError ? (
            <p className="text-center text-charcoal/50 py-12">
              We couldn't load the menu right now. Please try again shortly.
            </p>
          ) : items && items.length > 0 ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}-${search}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {items.map((item) => (
                  <MenuItemCard key={item._id} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="text-center py-16">
              <p className="text-charcoal/60 mb-1">No dishes match your search.</p>
              <p className="text-charcoal/40 text-sm">Try a different category or keyword.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
