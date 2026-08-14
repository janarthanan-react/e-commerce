import { Coupon } from '@/types';

export const coupons: Coupon[] = [
{ id: 'cp1', code: 'WELCOME100', title: 'First Order Welcome', description: 'Flat ₹100 off on your first order above ₹499', discountType: 'flat', discountValue: 100, minOrder: 499, validTill: '31 Dec 2025', icon: 'Gift', color: 'from-primary to-primary-800' },
  { id: 'cp2', code: 'SAVE50', title: 'Save ₹50 Instantly', description: 'Flat ₹50 off on orders above ₹299', discountType: 'flat', discountValue: 50, minOrder: 299, validTill: '31 Dec 2025', icon: 'Tag', color: 'from-accent to-blue-700' },
  { id: 'cp3', code: 'MEGA500', title: 'Mega Electronics Cashback', description: '10% cashback up to ₹500 on electronics', discountType: 'percent', discountValue: 10, minOrder: 4999, maxDiscount: 500, validTill: 'This week', icon: 'Cpu', color: 'from-indigo-500 to-purple-700' },
  { id: 'cp4', code: 'FREESHIP', title: 'Free Delivery', description: 'Free delivery on all orders above ₹499', discountType: 'flat', discountValue: 49, minOrder: 499, validTill: 'Always', icon: 'Truck', color: 'from-sky-500 to-blue-600' },
  { id: 'cp5', code: 'FIRSTORDER', title: 'First Order Special', description: '20% off up to ₹150 on your first order', discountType: 'percent', discountValue: 20, minOrder: 699, maxDiscount: 150, validTill: '31 Dec 2025', icon: 'Sparkles', color: 'from-pink-500 to-rose-600' },
  { id: 'cp6', code: 'SUPER20', title: 'Super Sunday', description: 'Flat 20% off up to ₹200 every Sunday', discountType: 'percent', discountValue: 20, minOrder: 999, maxDiscount: 200, validTill: 'Every Sunday', icon: 'Sun', color: 'from-amber-500 to-orange-600' },
  { id: 'cp7', code: 'BIGSALE', title: 'Big Sale Bonanza', description: '30% off up to ₹300 on fashion & lifestyle', discountType: 'percent', discountValue: 30, minOrder: 1499, maxDiscount: 300, validTill: 'This weekend', icon: 'ShoppingBag', color: 'from-fuchsia-500 to-purple-700' },
  { id: 'cp8', code: 'FLASH10', title: 'Flash Sale Extra', description: 'Extra 10% off on flash sale items', discountType: 'percent', discountValue: 10, minOrder: 499, maxDiscount: 200, validTill: 'Today', icon: 'Zap', color: 'from-red-500 to-rose-600' },
  { id: 'cp9', code: 'JANZO100', title: 'JANZO Loyalty', description: 'Flat ₹100 off on orders above ₹799', discountType: 'flat', discountValue: 100, minOrder: 799, validTill: '31 Dec 2025', icon: 'Crown', color: 'from-secondary to-amber-600' },
  { id: 'cp10', code: 'DAILY50', title: 'Daily Essentials', description: '₹50 off on daily essentials above ₹399', discountType: 'flat', discountValue: 50, minOrder: 399, validTill: 'Daily', icon: 'ShoppingBasket', color: 'from-lime-500 to-green-600' },
{ id: 'cp11', code: 'GROCERY30', title: 'Grocery Saver', description: '30% off up to ₹150 on grocery', discountType: 'percent', discountValue: 30, minOrder: 599, maxDiscount: 150, validTill: '15 days', icon: 'Apple', color: 'from-success to-success' },
  { id: 'cp12', code: 'FASHION40', title: 'Fashion Frenzy', description: '40% off up to ₹400 on fashion', discountType: 'percent', discountValue: 40, minOrder: 1999, maxDiscount: 400, validTill: 'This weekend', icon: 'Shirt', color: 'from-pink-500 to-rose-600' },
];

export const getCoupon = (code: string): Coupon | undefined =>
  coupons.find((c) => c.code.toLowerCase() === code.toLowerCase());

export const getApplicableCoupons = (subtotal: number): Coupon[] =>
  coupons.filter((c) => subtotal >= c.minOrder);

