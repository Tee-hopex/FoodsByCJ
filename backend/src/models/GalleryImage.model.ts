import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IGalleryImage {
  image: string;
  publicId?: string;
  caption?: string;
  category?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IGalleryImageDocument extends IGalleryImage, Document {}

const galleryImageSchema = new Schema<IGalleryImageDocument>(
  {
    image: { type: String, required: true },
    publicId: { type: String },
    caption: { type: String, trim: true },
    category: { type: String, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

galleryImageSchema.index({ order: 1 });

export const GalleryImage: Model<IGalleryImageDocument> =
  mongoose.model<IGalleryImageDocument>('GalleryImage', galleryImageSchema);
