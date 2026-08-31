// Fighter
export interface Fighter {
  id: number;
  name: string;
  age: number;
  belt: string;
  weightClass: string;
  specialty: string;
  image: string;
  imageScale?: number;
  imagePosition?: string;
}

// Gallery
export interface GalleryImage {
  id: number;
  image_url: string;
  caption: string | null;
  order_index: number;
}

export interface GallerySection {
  id: number;
  title: string;
  description: string | null;
  order_index: number;
  images: GalleryImage[];
}

// Coach
export interface Coach {
  id: string;
  name: string;
  belt: string;
  years: string;
  specialization: string;
  bio: string;
  achievements: string[];
  image: string;
}

// Contact
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  interest: string;
}

// FAQ
export interface FaqItem {
  question: string;
  answer: string;
}

// Debug Logger
export interface LogEntry {
  id: number;
  timestamp: string;
  type: "info" | "error" | "success" | "warning";
  message: string;
  details?: any;
}

// Admin Context
export interface AdminContextType {
  isAdminMode: boolean;
  setIsAdminMode: (value: boolean) => void;
  verifyPin: (pin: string) => Promise<boolean>;
  getAuthHeaders: () => Record<string, string>;
}

// Pagination
export interface UsePaginationOptions {
  itemsPerPage: number;
}

// SEO
export interface SEOProps {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
}
