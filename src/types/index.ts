// ===== Core Domain Types =====

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subCategory?: string;
  description: string;
  images: string[];
  /** Deterministic primary image URL (never changes per product). */
  imageUrl?: string;
  mrp: number;
  price: number;
  discount: number;
  rating: number;
  reviewCount: number;
  stock: number;
  deliveryTime: string;
  returnPolicy: string;
  warranty: string;
  weight: string;
  quantity: string;
  specifications: { label: string; value: string }[];
  highlights: string[];
  colors?: string[];
  sizes?: string[];
  tags: string[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  isTrending?: boolean;
  isFlashSale?: boolean;
  isTopRated?: boolean;
  isDailyEssential?: boolean;
  isPremium?: boolean;
  fastDelivery?: boolean;
  freeDelivery?: boolean;
  ratingSummary?: { star: number; count: number }[];
  reviews?: Review[];
  frequentlyBoughtWith?: string[];
  relatedProducts?: string[];
  createdAt?: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpful: number;
  verified: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  description: string;
  subCategories: string[];
  productCount: number;
  popular?: boolean;
  color: string;
  banner?: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  description: string;
  productCount: number;
  rating: number;
  established: number;
  tagline: string;
}

export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discountType: 'percent' | 'flat';
  discountValue: number;
  minOrder: number;
  maxDiscount?: number;
  validTill: string;
  category?: string;
  icon: string;
  color: string;
  isUsed?: boolean;
  isExpired?: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  badge?: string;
  cta: string;
  link: string;
  gradient: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  content: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  code: string;
  image: string;
  gradient: string;
  validTill: string;
  discount: string;
  tag?: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  type: 'Home' | 'Work' | 'Other';
  isDefault?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  giftWrap?: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  status: 'Confirmed' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  placedAt: string;
  total: number;
  discount: number;
  deliveryFee: number;
  paymentMethod: string;
  address: Address;
  estimatedDelivery: string;
  trackingSteps: { label: string; done: boolean; date?: string }[];
  invoiceUrl?: string;
}

export interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
  icon: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'order' | 'offer' | 'wallet' | 'system';
  read: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  joinedAt: string;
  isLoggedIn: boolean;
}

// ===== UI / Helper Types =====

export type SortOption =
  | 'popularity'
  | 'price-low'
  | 'price-high'
  | 'rating'
  | 'discount'
  | 'newest';

export interface FilterState {
  categories: string[];
  brands: string[];
  priceRange: [number, number];
  minRating: number;
  discounts: number[];
  inStockOnly: boolean;
  fastDeliveryOnly: boolean;
  freeDeliveryOnly: boolean;
  colors: string[];
  sizes: string[];
  sortBy: SortOption;
}

export interface LocationInfo {
  address: string;
  city: string;
  state: string;
  pincode: string;
  lat: number;
  lng: number;
  label: string;
}

export interface QuickViewProduct {
  product: Product;
  open: boolean;
}

