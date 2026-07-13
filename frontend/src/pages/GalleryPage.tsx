import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import PageHeader from '@/components/sections/PageHeader';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useGalleryImages } from '@/hooks/useGallery';
import { GalleryImage } from '@/types';

const GALLERY_HEADER_IMAGE =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80';

export default function GalleryPage() {
  const { data: images, isLoading } = useGalleryImages();
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  return (
    <>
      <Helmet>
        <title>Gallery — FoodsbyCJ</title>
        <meta name="description" content="A look at what we've made — dishes, boxes, and moments from FoodsbyCJ." />
      </Helmet>

      <PageHeader
        eyebrow="Gallery"
        title="A taste of what we've made"
        subtitle="Dishes, boxes, and moments — straight from the kitchen."
        image={GALLERY_HEADER_IMAGE}
      />

      <section className="section">
        <div className="container-custom">
          {isLoading ? (
            <LoadingSpinner />
          ) : !images?.length ? (
            <p className="text-center text-charcoal/40 py-16">More photos coming soon.</p>
          ) : (
            <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
              {images.map((img, i) => (
                <motion.button
                  key={img._id}
                  type="button"
                  onClick={() => setSelected(img)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
                  className="block w-full break-inside-avoid rounded-2xl overflow-hidden shadow-sm group relative"
                >
                  <img
                    src={img.image}
                    alt={img.caption ?? 'FoodsbyCJ gallery photo'}
                    loading="lazy"
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {img.caption && (
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent text-cream text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity text-left">
                      {img.caption}
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 text-cream/80 hover:text-cream p-2"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              src={selected.image}
              alt={selected.caption ?? ''}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
