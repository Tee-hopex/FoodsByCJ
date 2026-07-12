import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMenuItemVariant {
  label: string; // e.g. "2.5L", "Mini", "10pcs"
  price: number;
}

export interface IMenuItemAddOn {
  name: string;
  price: number;
}

export interface IMenuItem {
  name: string;
  slug: string;
  description: string;
  price?: number; // used when the item has a single flat price
  priceNote?: string; // e.g. "per plate", "per 10pcs", "per pack"
  variants?: IMenuItemVariant[]; // used instead of price when sizes/quantities are priced separately
  includes?: string[]; // itemized contents, for bundles like Craving Box / Banana Bread Packs
  addOns?: IMenuItemAddOn[]; // optional extras for a bundle
  image: string;
  category: mongoose.Types.ObjectId;
  dietaryTags: string[]; // e.g. "vegetarian", "vegan", "gluten-free", "spicy"
  isFeatured: boolean;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMenuItemDocument extends IMenuItem, Document {}

const menuItemVariantSchema = new Schema<IMenuItemVariant>(
  {
    label: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const menuItemAddOnSchema = new Schema<IMenuItemAddOn>(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const menuItemSchema = new Schema<IMenuItemDocument>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, min: 0 },
    priceNote: { type: String, trim: true },
    variants: { type: [menuItemVariantSchema], default: undefined },
    includes: [{ type: String }],
    addOns: { type: [menuItemAddOnSchema], default: undefined },
    image: { type: String, required: true },
    category: { type: Schema.Types.ObjectId, ref: 'MenuCategory', required: true },
    dietaryTags: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

menuItemSchema.index({ category: 1 });
menuItemSchema.index({ isFeatured: 1 });
menuItemSchema.index({ name: 'text', description: 'text' });

export const MenuItem: Model<IMenuItemDocument> =
  mongoose.model<IMenuItemDocument>('MenuItem', menuItemSchema);
