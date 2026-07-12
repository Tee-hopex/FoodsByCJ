import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMenuCategory {
  name: string;
  slug: string;
  description?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMenuCategoryDocument extends IMenuCategory, Document {}

const menuCategorySchema = new Schema<IMenuCategoryDocument>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const MenuCategory: Model<IMenuCategoryDocument> =
  mongoose.model<IMenuCategoryDocument>('MenuCategory', menuCategorySchema);
