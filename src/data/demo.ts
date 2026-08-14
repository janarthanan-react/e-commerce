// ===== Demo / portfolio seed data =====
// Lightweight fallback data used when the store is empty so the
// portfolio still looks alive for US/UK clients (USD pricing).

import { Product, Order, Address } from '@/types';
import { demoImage, demoImages, PROFILE_IMAGE } from '@/utils/images';

export const formatUSD = (amount: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

const mkDemoProduct = (
  id: string,
  name: string,
  brand: string,
  price: number,
  category: string,
  rating = 4.5,
  reviewCount = 120,
): Product => {
  const images = demoImages(id);
  return {
    id,
    name,
    brand,
    category,
    description: `Premium ${name.toLowerCase()} crafted for everyday use. High quality, reliable and backed by a full warranty.`,
    images,
    imageUrl: demoImage(id),
    mrp: Math.round(price * 1.25),
    price,
    discount: 20,
    rating,
    reviewCount,
    stock: 42,
    deliveryTime: '2-3 days',
    returnPolicy: '30-Day Returns',
    warranty: '1 Year Warranty',
    weight: '1 Unit',
    quantity: '1 Unit',
    specifications: [
      { label: 'Brand', value: brand },
      { label: 'Model', value: name },
      { label: 'Condition', value: 'Brand New' },
      { label: 'Warranty', value: '1 Year' },
    ],
    highlights: ['Premium build quality', 'Fast free shipping', '30-day returns', '1-year warranty'],
    tags: [category, brand, name.split(' ')[0]],
    isFeatured: true,
    isBestSeller: true,
    fastDelivery: true,
    freeDelivery: true,
  };
};

export const DEMO_CART_PRODUCTS: Product[] = [
  mkDemoProduct('demo-headphones', 'Wireless Headphones', 'AudioTech', 49.99, 'electronics', 4.7, 842),
  mkDemoProduct('demo-smartwatch', 'Smart Watch', 'TimeWave', 129.99, 'watches', 4.6, 1_204),
];

export const DEMO_WISHLIST_PRODUCTS: Product[] = [
  mkDemoProduct('demo-sneakers', 'Classic Running Sneakers', 'Stride', 89.99, 'shoes-footwear', 4.8, 2_310),
  mkDemoProduct('demo-backpack', 'Travel Backpack 40L', 'Nomad', 64.99, 'bags', 4.5, 640),
  mkDemoProduct('demo-glasses', 'Polarized Sunglasses', 'SunStyle', 39.99, 'fashion-men', 4.4, 512),
];

export const DEMO_ORDERS: Order[] = [
  {
    id: 'ORD-2024-8842',
    items: [
      {
        productId: 'demo-headphones',
        name: 'Wireless Headphones',
        image: demoImage('demo-headphones'),
        price: 49.99,
        quantity: 1,
      },
    ],
    status: 'Delivered',
    placedAt: '2024-12-18T10:30:00.000Z',
    total: 54.99,
    discount: 0,
    deliveryFee: 5.0,
    paymentMethod: 'Visa •••• 4242',
    address: {
      id: 'addr-demo',
      name: 'Home',
      phone: '+1 555 0100',
      line1: '221B Baker Street',
      city: 'London',
      state: 'Greater London',
      pincode: 'NW1 6XE',
      type: 'Home',
      isDefault: true,
    },
    estimatedDelivery: '2024-12-20T10:30:00.000Z',
    trackingSteps: [
      { label: 'Order Confirmed', done: true, date: '2024-12-18T10:30:00.000Z' },
      { label: 'Packed', done: true, date: '2024-12-18T14:00:00.000Z' },
      { label: 'Shipped', done: true, date: '2024-12-19T08:00:00.000Z' },
      { label: 'Delivered', done: true, date: '2024-12-20T11:15:00.000Z' },
    ],
  },
  {
    id: 'ORD-2025-2217',
    items: [
      {
        productId: 'demo-smartwatch',
        name: 'Smart Watch',
        image: demoImage('demo-smartwatch'),
        price: 129.99,
        quantity: 1,
      },
    ],
    status: 'Shipped',
    placedAt: '2025-01-06T16:45:00.000Z',
    total: 134.99,
    discount: 0,
    deliveryFee: 5.0,
    paymentMethod: 'PayPal',
    address: {
      id: 'addr-demo',
      name: 'Home',
      phone: '+1 555 0100',
      line1: '221B Baker Street',
      city: 'London',
      state: 'Greater London',
      pincode: 'NW1 6XE',
      type: 'Home',
      isDefault: true,
    },
    estimatedDelivery: '2025-01-09T18:00:00.000Z',
    trackingSteps: [
      { label: 'Order Confirmed', done: true, date: '2025-01-06T16:45:00.000Z' },
      { label: 'Packed', done: true, date: '2025-01-07T09:00:00.000Z' },
      { label: 'Shipped', done: true, date: '2025-01-08T07:30:00.000Z' },
      { label: 'Out for Delivery', done: false },
    ],
  },
];

export const DEMO_ADDRESSES: Address[] = [
  {
    id: 'addr-demo',
    name: 'Home',
    phone: '+1 555 0100',
    line1: '221B Baker Street',
    city: 'London',
    state: 'Greater London',
    pincode: 'NW1 6XE',
    type: 'Home',
    isDefault: true,
  },
];

export const DEMO_PROFILE = {
  name: 'Janarthanan J',
  email: 'janarthanan.debug@gmail.com',
  phone: '+91 90877 57323',
avatar: PROFILE_IMAGE,
  joinedAt: '2006-03-12T00:00:00.000Z',
};

