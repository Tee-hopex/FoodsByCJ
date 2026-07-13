import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISiteSettings {
  // Contact
  phone: string;
  whatsappNumber: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  tiktokHandle: string;
  tiktokUrl: string;
  location: string;
  // Bank / payment
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  // Homepage content
  heroHeadline: string;
  heroSubtext: string;
  heroTagline: string;
  brandStoryHeading: string;
  brandStoryText: string;
  updatedAt: Date;
}

export interface ISiteSettingsDocument extends ISiteSettings, Document {}

const siteSettingsSchema = new Schema<ISiteSettingsDocument>(
  {
    phone: { type: String, default: '' },
    whatsappNumber: { type: String, default: '' },
    email: { type: String, default: '' },
    instagramHandle: { type: String, default: '' },
    instagramUrl: { type: String, default: '' },
    tiktokHandle: { type: String, default: '' },
    tiktokUrl: { type: String, default: '' },
    location: { type: String, default: '' },
    bankName: { type: String, default: '' },
    bankAccountName: { type: String, default: '' },
    bankAccountNumber: { type: String, default: '' },
    heroHeadline: { type: String, default: '' },
    heroSubtext: { type: String, default: '' },
    heroTagline: { type: String, default: '' },
    brandStoryHeading: { type: String, default: '' },
    brandStoryText: { type: String, default: '' },
  },
  { timestamps: true }
);

export const SiteSettings: Model<ISiteSettingsDocument> =
  mongoose.model<ISiteSettingsDocument>('SiteSettings', siteSettingsSchema);
