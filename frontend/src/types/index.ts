// ── API Response shapes ────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// ── Domain Types ───────────────────────────────────────────────────────────
export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  order: number;
}

export interface MenuItemVariant {
  label: string;
  price: number;
}

export interface MenuItemAddOn {
  name: string;
  price: number;
}

export interface MenuItem {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price?: number;
  priceNote?: string;
  variants?: MenuItemVariant[];
  includes?: string[];
  addOns?: MenuItemAddOn[];
  image: string;
  category: Category | string;
  dietaryTags: string[];
  isFeatured: boolean;
  isAvailable: boolean;
}

export interface Testimonial {
  _id: string;
  authorName: string;
  eventType?: string;
  rating: number;
  quote: string;
  image?: string;
  isFeatured: boolean;
}

export type EventType = 'wedding' | 'birthday' | 'corporate' | 'funeral' | 'private-party' | 'other';

// ── Booking Form ───────────────────────────────────────────────────────────
export interface BookingFormData {
  eventType: EventType;
  eventDate: Date | undefined;
  guestCount: number;
  location: string;
  package?: string;
  fullName: string;
  email: string;
  phone: string;
  message?: string;
}

export interface BookingConfirmation {
  bookingRef: string;
  eventType: EventType;
  eventDate: string;
  status: string;
}

export type BookingStatus = 'new' | 'contacted' | 'confirmed' | 'completed' | 'cancelled';

// ── Admin: full booking record ────────────────────────────────────────────
export interface Booking {
  _id: string;
  bookingRef: string;
  eventType: EventType;
  eventDate: string;
  guestCount: number;
  location: string;
  package?: MenuItem | string;
  fullName: string;
  email: string;
  phone: string;
  message?: string;
  status: BookingStatus;
  emailConfirmationSent: boolean;
  createdAt: string;
  updatedAt: string;
}
