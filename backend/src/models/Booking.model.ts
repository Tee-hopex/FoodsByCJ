import mongoose, { Schema, Document, Model } from 'mongoose';

export type EventType =
  | 'wedding'
  | 'birthday'
  | 'corporate'
  | 'funeral'
  | 'private-party'
  | 'other';

export type BookingStatus = 'new' | 'contacted' | 'confirmed' | 'completed' | 'cancelled';

export interface IBooking {
  bookingRef: string;
  eventType: EventType;
  eventDate: Date;
  guestCount: number;
  location: string;
  package?: mongoose.Types.ObjectId;
  fullName: string;
  email: string;
  phone: string;
  message?: string;
  status: BookingStatus;
  adminNotes?: string;
  emailConfirmationSent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBookingDocument extends IBooking, Document {}

const bookingSchema = new Schema<IBookingDocument>(
  {
    bookingRef: { type: String, required: true, unique: true },
    eventType: {
      type: String,
      enum: ['wedding', 'birthday', 'corporate', 'funeral', 'private-party', 'other'],
      required: true,
    },
    eventDate: { type: Date, required: true },
    guestCount: { type: Number, required: true, min: 1 },
    location: { type: String, required: true, trim: true },
    package: { type: Schema.Types.ObjectId, ref: 'MenuItem' },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    message: { type: String, trim: true },
    status: {
      type: String,
      enum: ['new', 'contacted', 'confirmed', 'completed', 'cancelled'],
      default: 'new',
    },
    adminNotes: { type: String, trim: true },
    emailConfirmationSent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

bookingSchema.index({ email: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ eventDate: 1 });
bookingSchema.index({ createdAt: -1 });

export const Booking: Model<IBookingDocument> =
  mongoose.model<IBookingDocument>('Booking', bookingSchema);
