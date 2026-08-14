import { LocationInfo, SortOption } from '@/types';

export const BRAND_NAME = 'JANZO';
export const BRAND_TAGLINE = 'Everything You Need, Delivered Faster.';

export const DEFAULT_LOCATION: LocationInfo = {
  address: '15, Palanganatham Main Road',
  city: 'Madurai',
  state: 'Tamil Nadu',
  pincode: '625003',
  lat: 9.9252,
  lng: 78.1198,
  label: 'Palanganatham, Madurai',
};

export const SUPPORTED_PINCODES = ['625001', '625002', '625003', '625009', '625014', '625020', '625021', '625022', '625023', '625106'];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'discount', label: 'Biggest Discount' },
];

export const PRICE_RANGES = [
  { label: 'Under ₹199', min: 0, max: 199 },
  { label: '₹199 – ₹499', min: 199, max: 499 },
  { label: '₹499 – ₹999', min: 499, max: 999 },
  { label: '₹999 – ₹1,999', min: 999, max: 1999 },
  { label: '₹1,999 – ₹4,999', min: 1999, max: 4999 },
  { label: 'Above ₹4,999', min: 4999, max: 99999 },
];

export const DISCOUNT_OPTIONS = [10, 20, 30, 40, 50, 60];

export const DELIVERY_SLOTS = [
  'Today, 8:00 – 9:00 AM',
  'Today, 10:00 – 11:00 AM',
  'Today, 1:00 – 2:00 PM',
  'Today, 4:00 – 5:00 PM',
  'Today, 6:00 – 7:00 PM',
  'Tomorrow, 8:00 – 9:00 AM',
  'Tomorrow, 12:00 – 1:00 PM',
  'Tomorrow, 5:00 – 6:00 PM',
];

export const PAYMENT_METHODS = [
  { id: 'upi', name: 'UPI', description: 'GPay, PhonePe, Paytm & more', icon: 'QrCode' },
  { id: 'card', name: 'Credit / Debit Card', description: 'Visa, Mastercard, RuPay, Amex', icon: 'CreditCard' },
  { id: 'netbanking', name: 'Net Banking', description: 'All major banks', icon: 'Landmark' },
  { id: 'cod', name: 'Cash on Delivery', description: 'Pay when order arrives', icon: 'Banknote' },
  { id: 'wallet', name: 'JANZO Wallet', description: 'Instant & secure', icon: 'Wallet' },
  { id: 'giftcard', name: 'Gift Card', description: 'Redeem JANZO gift cards', icon: 'Gift' },
];

export const ORDER_STATUS_STEPS = [
  'Order Confirmed',
  'Order Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Categories', path: '/categories' },
  { label: 'Products', path: '/products' },
  { label: 'Flash Sale', path: '/flash-sale' },
  { label: 'Offers', path: '/offers' },
  { label: 'Brands', path: '/brands' },
  { label: 'Blog', path: '/blog' },
];

export const _LINKS = {
  about: [
    { label: 'About JANZO', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Become a Seller', path: '/become-seller' },
    { label: 'Blog', path: '/blog' },
    { label: 'Press Kit', path: '/coming-soon' },
  ],
  help: [
    { label: 'Help Center', path: '/help' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Live Chat', path: '/live-chat' },
    { label: 'Track Order', path: '/track-order' },
  ],
  policies: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'Refund Policy', path: '/refund' },
    { label: 'Shipping Policy', path: '/shipping' },
    { label: 'Cancellation Policy', path: '/cancellation' },
  ],
  account: [
    { label: 'My Profile', path: '/profile' },
    { label: 'My Orders', path: '/orders' },
    { label: 'Wishlist', path: '/wishlist' },
    { label: 'Wallet', path: '/wallet' },
    { label: 'Rewards', path: '/rewards' },
  ],
};

export const FOOTER_LINKS: Record<string, { label: string; path: string }[]> = _LINKS;

export const CATEGORY_ICONS: Record<string, string> = {
  electronics: 'Cpu',
  'mobiles-accessories': 'Smartphone',
  'computers-laptops': 'Laptop',
  'fashion-men': 'Shirt',
  'fashion-women': 'Gem',
  'fashion-kids': 'Baby',
  'shoes-footwear': 'Footprints',
  'beauty-personal-care': 'Sparkles',
  'health-wellness': 'HeartPulse',
  skincare: 'Droplets',
  haircare: 'Scissors',
  makeup: 'Brush',
  fragrances: 'SprayCan',
  grocery: 'ShoppingBasket',
  'fresh-fruits': 'Apple',
  'fresh-vegetables': 'Carrot',
  dairy: 'Milk',
  snacks: 'Cookie',
  beverages: 'CupSoda',
  'home-kitchen': 'Home',
  furniture: 'Armchair',
  'home-decor': 'Lamp',
  lighting: 'Lightbulb',
  'sports-fitness': 'Dumbbell',
  'toys-games': 'Gamepad2',
  'baby-products': 'Baby',
  books: 'BookOpen',
  stationery: 'PenTool',
  'office-supplies': 'Briefcase',
  automotive: 'Car',
  'pet-supplies': 'PawPrint',
  jewelry: 'Diamond',
  watches: 'Watch',
  bags: 'ShoppingBag',
  luggage: 'Backpack',
  gardening: 'Flower2',
  'musical-instruments': 'Music',
  'gift-store': 'Gift',
  'party-supplies': 'PartyPopper',
  'travel-essentials': 'Plane',
  'smart-home': 'Home',
  gaming: 'Gamepad2',
  accessories: 'Watch',
  'seasonal-offers': 'Sun',
  'festival-specials': 'Sparkles',
};

export const FREE_DELIVERY_THRESHOLD = 499;
export const DELIVERY_FEE = 49;
export const WELCOME_BONUS = 100;

export const NAVY_BLUE = '#2563EB';
export const BRAND_GREEN = '#16A34A';
export const BRAND_YELLOW = '#F59E0B';

