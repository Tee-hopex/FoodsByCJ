import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITestimonial {
  authorName: string;
  eventType?: string;
  rating: number;
  quote: string;
  image?: string;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITestimonialDocument extends ITestimonial, Document {}

const testimonialSchema = new Schema<ITestimonialDocument>(
  {
    authorName: { type: String, required: true, trim: true },
    eventType: { type: String, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    quote: { type: String, required: true },
    image: { type: String },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

testimonialSchema.index({ isFeatured: 1 });

export const Testimonial: Model<ITestimonialDocument> =
  mongoose.model<ITestimonialDocument>('Testimonial', testimonialSchema);
