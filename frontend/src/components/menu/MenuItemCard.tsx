import { motion } from 'framer-motion';
import { MenuItem } from '@/types';

const DIETARY_LABELS: Record<string, string> = {
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  'gluten-free': 'Gluten-Free',
  spicy: 'Spicy',
};

export default function MenuItemCard({ item }: { item: MenuItem }) {
  const hasVariants = item.variants && item.variants.length > 0;
  const hasIncludes = item.includes && item.includes.length > 0;
  const hasAddOns = item.addOns && item.addOns.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="card group"
    >
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {item.isFeatured && (
          <span className="absolute top-3 left-3 bg-ember text-cream text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Featured
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-heading text-lg font-semibold text-charcoal mb-1.5">{item.name}</h3>
        <p className="text-sm text-charcoal/60 leading-relaxed mb-3 line-clamp-2">{item.description}</p>

        {item.dietaryTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {item.dietaryTags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-olive/10 text-olive-dark uppercase tracking-wide"
              >
                {DIETARY_LABELS[tag] ?? tag}
              </span>
            ))}
          </div>
        )}

        {hasIncludes && (
          <ul className="text-xs text-charcoal/60 space-y-0.5 mb-3">
            {item.includes!.slice(0, 4).map((inc, i) => (
              <li key={i} className="flex gap-1.5">
                <span className="text-ember">•</span>
                {inc}
              </li>
            ))}
            {item.includes!.length > 4 && (
              <li className="text-charcoal/40 pl-3">+{item.includes!.length - 4} more</li>
            )}
          </ul>
        )}

        {hasVariants ? (
          <div className="space-y-1 mb-3 pt-2 border-t border-cream-dark">
            {item.variants!.map((v) => (
              <div key={v.label} className="flex items-center justify-between text-sm">
                <span className="text-charcoal/60">{v.label}</span>
                <span className="font-semibold text-ember">₦{v.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
        ) : item.price !== undefined ? (
          <div className="flex items-baseline gap-1.5 mb-1">
            <span className="font-semibold text-ember">₦{item.price.toLocaleString()}</span>
            {item.priceNote && <span className="text-xs text-charcoal/40">{item.priceNote}</span>}
          </div>
        ) : (
          <p className="text-xs text-charcoal/40 italic">Ask for pricing</p>
        )}

        {hasAddOns && (
          <p className="text-xs text-charcoal/50 mt-2 pt-2 border-t border-cream-dark">
            <span className="font-medium text-charcoal/70">Add-ons: </span>
            {item.addOns!.map((a) => `${a.name} (₦${a.price.toLocaleString()})`).join(' · ')}
          </p>
        )}
      </div>
    </motion.div>
  );
}
