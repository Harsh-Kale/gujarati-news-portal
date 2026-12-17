export interface Category {
  slug: string;
  name: string; // Gujarati
  nameEn: string;
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  body: string[]; // paragraphs
  category: string; // category slug
  author: string;
  publishedAt: string; // ISO 8601
  updatedAt?: string;
  imageUrl?: string;
  imageAlt?: string;
  tags?: string[];
}

export interface BookingPackage {
  id: string;
  name: string;
  nameGu: string;
  description: string;
  priceFrom: number; // INR
  unit: string;
}

export interface Slot {
  id: string;
  label: string;
  available: boolean;
}

export interface BookingResult {
  reference: string;
  /** True when the backend has already sent the confirmation email. */
  emailSent?: boolean;
}
