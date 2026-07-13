import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { Plus, Trash2 } from 'lucide-react';
import { useCategories } from '@/hooks/useMenu';
import { MenuItemInput } from '@/hooks/admin/useAdminMenu';
import { MenuItem } from '@/types';
import ImageUploader from './ImageUploader';

const DIETARY_OPTIONS = ['vegetarian', 'vegan', 'gluten-free', 'spicy'];

interface FormValues {
  name: string;
  description: string;
  image: string;
  category: string;
  dietaryTags: string[];
  isFeatured: boolean;
  isAvailable: boolean;
  pricingMode: 'single' | 'variants';
  price: number | undefined;
  priceNote: string;
  variants: { label: string; price: number }[];
  hasIncludes: boolean;
  includes: { value: string }[];
  hasAddOns: boolean;
  addOns: { name: string; price: number }[];
}

function toFormValues(item?: MenuItem): FormValues {
  const hasVariants = !!item?.variants && item.variants.length > 0;
  return {
    name: item?.name ?? '',
    description: item?.description ?? '',
    image: item?.image ?? '',
    category: typeof item?.category === 'object' ? item.category._id : (item?.category ?? ''),
    dietaryTags: item?.dietaryTags ?? [],
    isFeatured: item?.isFeatured ?? false,
    isAvailable: item?.isAvailable ?? true,
    pricingMode: hasVariants ? 'variants' : 'single',
    price: item?.price,
    priceNote: item?.priceNote ?? '',
    variants: hasVariants ? item!.variants! : [{ label: '', price: 0 }],
    hasIncludes: !!item?.includes && item.includes.length > 0,
    includes: item?.includes?.length ? item.includes.map((value) => ({ value })) : [{ value: '' }],
    hasAddOns: !!item?.addOns && item.addOns.length > 0,
    addOns: item?.addOns?.length ? item.addOns : [{ name: '', price: 0 }],
  };
}

interface Props {
  item?: MenuItem;
  onSubmit: (input: MenuItemInput) => void;
  isSubmitting: boolean;
}

export default function MenuItemForm({ item, onSubmit, isSubmitting }: Props) {
  const { data: categories } = useCategories();
  const [pricingMode, setPricingMode] = useState<'single' | 'variants'>(
    item?.variants && item.variants.length > 0 ? 'variants' : 'single'
  );
  const [showIncludes, setShowIncludes] = useState(!!item?.includes && item.includes.length > 0);
  const [showAddOns, setShowAddOns] = useState(!!item?.addOns && item.addOns.length > 0);

  const { register, control, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm<FormValues>({
    defaultValues: toFormValues(item),
  });
  const image = watch('image');

  useEffect(() => {
    reset(toFormValues(item));
    setPricingMode(item?.variants && item.variants.length > 0 ? 'variants' : 'single');
    setShowIncludes(!!item?.includes && item.includes.length > 0);
    setShowAddOns(!!item?.addOns && item.addOns.length > 0);
  }, [item, reset]);

  const variantsArray = useFieldArray({ control, name: 'variants' });
  const includesArray = useFieldArray({ control, name: 'includes' });
  const addOnsArray = useFieldArray({ control, name: 'addOns' });

  function submit(values: FormValues) {
    const input: MenuItemInput = {
      name: values.name,
      description: values.description,
      image: values.image,
      category: values.category,
      dietaryTags: values.dietaryTags,
      isFeatured: values.isFeatured,
      isAvailable: values.isAvailable,
    };

    if (pricingMode === 'single') {
      input.price = Number(values.price);
      if (values.priceNote) input.priceNote = values.priceNote;
      input.variants = [];
    } else {
      input.variants = values.variants
        .filter((v) => v.label.trim())
        .map((v) => ({ label: v.label.trim(), price: Number(v.price) }));
    }

    if (showIncludes) {
      input.includes = values.includes.map((i) => i.value.trim()).filter(Boolean);
    } else {
      input.includes = [];
    }

    if (showAddOns) {
      input.addOns = values.addOns
        .filter((a) => a.name.trim())
        .map((a) => ({ name: a.name.trim(), price: Number(a.price) }));
    } else {
      input.addOns = [];
    }

    onSubmit(input);
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Name</label>
        <input className="input" {...register('name', { required: true })} />
        {errors.name && <p className="text-red-500 text-xs mt-1">Name is required.</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Description</label>
        <textarea rows={3} className="input resize-none" {...register('description', { required: true })} />
        {errors.description && <p className="text-red-500 text-xs mt-1">Description is required.</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Category</label>
        <select className="input" {...register('category', { required: true })}>
          <option value="">Select...</option>
          {categories?.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div>
        <ImageUploader
          images={image ? [image] : []}
          onChange={(urls) => setValue('image', urls[0] ?? '', { shouldValidate: true })}
          folder="menu"
          maxImages={1}
          label="Item Image"
        />
        <input type="hidden" {...register('image', { required: true })} />
        {errors.image && <p className="text-red-500 text-xs mt-1">An image is required.</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal mb-2">Dietary Tags</label>
        <div className="flex flex-wrap gap-3">
          {DIETARY_OPTIONS.map((tag) => (
            <label key={tag} className="flex items-center gap-1.5 text-sm text-charcoal/70">
              <input type="checkbox" value={tag} {...register('dietaryTags')} className="rounded" />
              {tag}
            </label>
          ))}
        </div>
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm text-charcoal/70">
          <input type="checkbox" {...register('isFeatured')} className="rounded" />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm text-charcoal/70">
          <input type="checkbox" {...register('isAvailable')} className="rounded" />
          Available
        </label>
      </div>

      {/* Pricing mode */}
      <div className="border-t border-cream-dark pt-5">
        <label className="block text-sm font-medium text-charcoal mb-2">Pricing</label>
        <div className="flex gap-2 mb-4">
          {(['single', 'variants'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setPricingMode(mode)}
              className={`px-3.5 py-1.5 rounded-xl text-sm font-medium transition-colors ${
                pricingMode === mode ? 'bg-ember text-cream' : 'bg-cream text-charcoal/60'
              }`}
            >
              {mode === 'single' ? 'Single Price' : 'Size Variants'}
            </button>
          ))}
        </div>

        {pricingMode === 'single' ? (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-charcoal/50 mb-1">Price (₦)</label>
              <input type="number" step="1" className="input" {...register('price', { valueAsNumber: true })} />
            </div>
            <div>
              <label className="block text-xs text-charcoal/50 mb-1">Note (optional)</label>
              <input className="input" placeholder="e.g. per plate" {...register('priceNote')} />
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {variantsArray.fields.map((field, i) => (
              <div key={field.id} className="flex gap-2 items-center">
                <input
                  className="input flex-1"
                  placeholder="Label (e.g. 2.5L)"
                  {...register(`variants.${i}.label` as const)}
                />
                <input
                  type="number"
                  className="input w-32"
                  placeholder="Price"
                  {...register(`variants.${i}.price` as const, { valueAsNumber: true })}
                />
                <button
                  type="button"
                  onClick={() => variantsArray.remove(i)}
                  className="p-2 text-charcoal/40 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => variantsArray.append({ label: '', price: 0 })}
              className="flex items-center gap-1.5 text-sm text-ember hover:text-ember-dark"
            >
              <Plus className="h-3.5 w-3.5" /> Add size
            </button>
          </div>
        )}
      </div>

      {/* Includes (bundle contents) */}
      <div className="border-t border-cream-dark pt-5">
        <label className="flex items-center gap-2 text-sm font-medium text-charcoal mb-2">
          <input
            type="checkbox"
            checked={showIncludes}
            onChange={(e) => setShowIncludes(e.target.checked)}
            className="rounded"
          />
          Bundle contents (for boxes/packs)
        </label>
        {showIncludes && (
          <div className="space-y-2">
            {includesArray.fields.map((field, i) => (
              <div key={field.id} className="flex gap-2 items-center">
                <input
                  className="input flex-1"
                  placeholder="e.g. 4 Mini Donuts"
                  {...register(`includes.${i}.value` as const)}
                />
                <button
                  type="button"
                  onClick={() => includesArray.remove(i)}
                  className="p-2 text-charcoal/40 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => includesArray.append({ value: '' })}
              className="flex items-center gap-1.5 text-sm text-ember hover:text-ember-dark"
            >
              <Plus className="h-3.5 w-3.5" /> Add item
            </button>
          </div>
        )}
      </div>

      {/* Add-ons */}
      <div className="border-t border-cream-dark pt-5">
        <label className="flex items-center gap-2 text-sm font-medium text-charcoal mb-2">
          <input
            type="checkbox"
            checked={showAddOns}
            onChange={(e) => setShowAddOns(e.target.checked)}
            className="rounded"
          />
          Add-ons
        </label>
        {showAddOns && (
          <div className="space-y-2">
            {addOnsArray.fields.map((field, i) => (
              <div key={field.id} className="flex gap-2 items-center">
                <input
                  className="input flex-1"
                  placeholder="e.g. Extra Banana Bread"
                  {...register(`addOns.${i}.name` as const)}
                />
                <input
                  type="number"
                  className="input w-32"
                  placeholder="Price"
                  {...register(`addOns.${i}.price` as const, { valueAsNumber: true })}
                />
                <button
                  type="button"
                  onClick={() => addOnsArray.remove(i)}
                  className="p-2 text-charcoal/40 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addOnsArray.append({ name: '', price: 0 })}
              className="flex items-center gap-1.5 text-sm text-ember hover:text-ember-dark"
            >
              <Plus className="h-3.5 w-3.5" /> Add extra
            </button>
          </div>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-60">
        {isSubmitting ? 'Saving...' : item ? 'Save Changes' : 'Create Item'}
      </button>
    </form>
  );
}
