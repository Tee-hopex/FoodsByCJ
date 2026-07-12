import { UseFormReturn } from 'react-hook-form';
import { Check } from 'lucide-react';
import { useMenuItems } from '@/hooks/useMenu';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { BookingFormData } from '@/types';

export default function PackageStep({ form }: { form: UseFormReturn<BookingFormData> }) {
  const { watch, setValue } = form;
  const selectedPackage = watch('package');
  const { data: packages, isLoading } = useMenuItems({ featured: true });

  return (
    <div className="space-y-5">
      <div>
        <label className="block font-body text-sm font-semibold text-charcoal mb-1">
          Interested in any of these for your event?
        </label>
        <p className="text-sm text-charcoal/50 mb-4">
          Optional — pick a starting point from our popular picks, or skip and we'll help you decide.
        </p>
      </div>

      {isLoading ? (
        <LoadingSpinner size="sm" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setValue('package', undefined)}
            className={`text-left rounded-2xl border-2 p-5 transition-all ${
              !selectedPackage ? 'border-ember bg-ember/5' : 'border-cream-dark bg-white hover:border-ember/40'
            }`}
          >
            <p className="font-heading text-lg text-charcoal mb-1">Not sure yet</p>
            <p className="text-sm text-charcoal/50">We'll recommend a package based on your event details.</p>
          </button>

          {packages?.map((pkg) => (
            <button
              key={pkg._id}
              type="button"
              onClick={() => setValue('package', pkg._id)}
              className={`text-left rounded-2xl border-2 overflow-hidden transition-all ${
                selectedPackage === pkg._id ? 'border-ember' : 'border-cream-dark hover:border-ember/40'
              }`}
            >
              <div className="relative h-32">
                <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
                {selectedPackage === pkg._id && (
                  <div className="absolute top-2 right-2 bg-ember text-cream rounded-full p-1">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
              <div className="p-4 bg-white">
                <p className="font-heading text-base text-charcoal mb-1">{pkg.name}</p>
                <p className="text-xs text-charcoal/50 mb-2 line-clamp-2">{pkg.description}</p>
                {pkg.price !== undefined ? (
                  <p className="text-sm font-semibold text-ember">
                    ₦{pkg.price.toLocaleString()}
                    {pkg.priceNote && <span className="text-xs text-charcoal/40 font-normal"> · {pkg.priceNote}</span>}
                  </p>
                ) : pkg.variants && pkg.variants.length > 0 ? (
                  <p className="text-sm font-semibold text-ember">
                    From ₦{Math.min(...pkg.variants.map((v) => v.price)).toLocaleString()}
                  </p>
                ) : null}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
