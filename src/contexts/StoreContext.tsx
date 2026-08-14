import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Product, CartItem, Address, Order, Coupon, WalletTransaction, NotificationItem, User } from '@/types';
import { useLocalStorage } from '@/hooks';
import { DEFAULT_LOCATION, FREE_DELIVERY_THRESHOLD, DELIVERY_FEE, WELCOME_BONUS } from '@/constants';
import { getCoupon } from '@/data/coupons';
import { idGenerator } from '@/utils/formatters';
import { PROFILE_IMAGE } from '@/utils/images';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface StoreState {
  // auth
  user: User | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  // cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  // wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  // compare
  compare: string[];
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  // coupon
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  // wallet
  walletBalance: number;
  rewardCoins: number;
  transactions: WalletTransaction[];
  addCoins: (amount: number, desc: string) => void;
  redeemCoins: (amount: number) => boolean;
  // location
  location: typeof DEFAULT_LOCATION;
  setLocation: (l: typeof DEFAULT_LOCATION) => void;
  // addresses / orders
  addresses: Address[];
  addAddress: (a: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  orders: Order[];
  placeOrder: (o: Omit<Order, 'id' | 'placedAt'>) => Order;
  // notifications
  notifications: NotificationItem[];
  markAllRead: () => void;
  pushNotification: (n: Omit<NotificationItem, 'id' | 'date' | 'read'>) => void;
  // ui
  toasts: Toast[];
  showToast: (message: string, type?: Toast['type']) => void;
  dismissToast: (id: string) => void;
  // recently viewed
  recentlyViewed: string[];
  addRecentlyViewed: (id: string) => void;
  // cart drawer
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  deliveryFee: number;
  checkoutTotal: number;
}

const StoreContext = createContext<StoreState | null>(null);

const DEFAULT_ADDRESS: Address = {
  id: 'addr-1',
  name: 'Home',
  phone: '9876543210',
  line1: '15, Palanganatham Main Road',
  city: 'Madurai',
  state: 'Tamil Nadu',
  pincode: '625003',
  type: 'Home',
  isDefault: true,
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useLocalStorage<User | null>('janzo_user', null);
  const [cart, setCart] = useLocalStorage<CartItem[]>('janzo_cart', []);
  const [wishlist, setWishlist] = useLocalStorage<string[]>('janzo_wishlist', []);
  const [compare, setCompare] = useLocalStorage<string[]>('janzo_compare', []);
  const [appliedCoupon, setAppliedCoupon] = useLocalStorage<Coupon | null>('janzo_coupon', null);
  const [walletBalance, setWalletBalance] = useLocalStorage<number>('janzo_wallet', 250);
  const [rewardCoins, setRewardCoins] = useLocalStorage<number>('janzo_coins', 120);
  const [transactions, setTransactions] = useLocalStorage<WalletTransaction[]>('janzo_txn', [
    { id: 't1', type: 'credit', amount: 250, description: 'Welcome bonus to your wallet', date: new Date().toISOString(), icon: 'Gift' },
    { id: 't2', type: 'credit', amount: 120, description: 'Sign-up reward coins', date: new Date().toISOString(), icon: 'Coins' },
  ]);
  const [location, setLocation] = useLocalStorage('janzo_loc', DEFAULT_LOCATION);
  const [addresses, setAddresses] = useLocalStorage<Address[]>('janzo_addresses', [DEFAULT_ADDRESS]);
  const [orders, setOrders] = useLocalStorage<Order[]>('janzo_orders', []);
  const [notifications, setNotifications] = useLocalStorage<NotificationItem[]>('janzo_notifications', [
    { id: 'n1', title: 'Welcome to JANZO!', message: 'You\'ve earned 120 reward coins. Start shopping!', date: new Date().toISOString(), type: 'system', read: false },
  ]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage<string[]>('janzo_recent', []);
  const [cartOpen, setCartOpen] = useState(false);

  const showToast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = idGenerator();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const login = useCallback((email: string, name?: string) => {
    setUser({
      id: idGenerator(),
      name: name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
phone: '9876543210',
      avatar: PROFILE_IMAGE,
      joinedAt: new Date().toISOString(),
      isLoggedIn: true,
    });
    showToast('Welcome to JANZO! 🎉');
  }, [setUser, showToast]);

  const logout = useCallback(() => {
    setUser(null);
    showToast('Logged out successfully', 'info');
  }, [setUser, showToast]);

  const addToCart = useCallback((product: Product, qty = 1) => {
    setCart((c) => {
      const existing = c.find((i) => i.product.id === product.id);
      if (existing) {
        return c.map((i) =>
          i.product.id === product.id ? { ...i, quantity: Math.min(i.quantity + qty, 99) } : i
        );
      }
      return [...c, { product, quantity: qty }];
    });
    setCartOpen(true);
    showToast(`${product.name} added to cart`);
  }, [setCart, showToast]);

  const removeFromCart = useCallback((productId: string) => {
    setCart((c) => c.filter((i) => i.product.id !== productId));
  }, [setCart]);

  const updateQuantity = useCallback((productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((c) => c.filter((i) => i.product.id !== productId));
      return;
    }
    setCart((c) => c.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i)));
  }, [setCart]);

  const clearCart = useCallback(() => setCart([]), [setCart]);

  const cartCount = useMemo(() => cart.reduce((a, i) => a + i.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((a, i) => a + i.product.price * i.quantity, 0), [cart]);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((w) => {
      const has = w.includes(productId);
      showToast(has ? 'Removed from wishlist' : 'Added to wishlist ❤', has ? 'info' : 'success');
      return has ? w.filter((id) => id !== productId) : [...w, productId];
    });
  }, [setWishlist, showToast]);

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const toggleCompare = useCallback((productId: string) => {
    setCompare((com) => {
      if (com.includes(productId)) return com.filter((id) => id !== productId);
      if (com.length >= 4) {
        showToast('You can compare up to 4 products', 'warning');
        return com;
      }
      return [...com, productId];
    });
  }, [setCompare, showToast]);

  const clearCompare = useCallback(() => setCompare([]), [setCompare]);

  const applyCoupon = useCallback((code: string) => {
    const coupon = getCoupon(code);
    if (!coupon) return { success: false, message: 'Invalid coupon code' };
    setAppliedCoupon(coupon);
    showToast(`Coupon ${coupon.code} applied! 🎉`);
    return { success: true, message: `Coupon ${coupon.code} applied!` };
  }, [setAppliedCoupon, showToast]);

  const removeCoupon = useCallback(() => setAppliedCoupon(null), [setAppliedCoupon]);

  const addCoins = useCallback((amount: number, desc: string) => {
    setRewardCoins((c) => c + amount);
    setTransactions((t) => [
      { id: idGenerator(), type: 'credit', amount, description: desc, date: new Date().toISOString(), icon: 'Coins' },
      ...t,
    ]);
  }, [setRewardCoins, setTransactions]);

  const redeemCoins = useCallback((amount: number) => {
    if (amount > 0) {
      setRewardCoins((c) => c - amount);
      setTransactions((t) => [
        { id: idGenerator(), type: 'debit', amount, description: 'Redeemed reward coins', date: new Date().toISOString(), icon: 'ShoppingBag' },
        ...t,
      ]);
      return true;
    }
    return false;
  }, [setRewardCoins, setTransactions]);

  const addAddress = useCallback((a: Omit<Address, 'id'>) => {
    setAddresses((prev) => [...prev, { ...a, id: idGenerator() }]);
  }, [setAddresses]);

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, [setAddresses]);

  const setDefaultAddress = useCallback((id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  }, [setAddresses]);

  const placeOrder = useCallback((o: Omit<Order, 'id' | 'placedAt'>) => {
    const order: Order = { ...o, id: `ZYN${Math.floor(10000 + Math.random() * 89999)}`, placedAt: new Date().toISOString() };
    setOrders((prev) => [order, ...prev]);
    return order;
  }, [setOrders]);

  const pushNotification = useCallback((n: Omit<NotificationItem, 'id' | 'date' | 'read'>) => {
    setNotifications((prev) => [
      { ...n, id: idGenerator(), date: new Date().toISOString(), read: false },
      ...prev,
    ]);
  }, [setNotifications]);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, [setNotifications]);

  const addRecentlyViewed = useCallback((id: string) => {
    setRecentlyViewed((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 12));
  }, [setRecentlyViewed]);

  const deliveryFee = useMemo(() => {
    if (cartSubtotal >= FREE_DELIVERY_THRESHOLD) return 0;
    return DELIVERY_FEE;
  }, [cartSubtotal]);

  const checkoutTotal = useMemo(() => {
    let total = cartSubtotal + deliveryFee;
    if (appliedCoupon) {
      if (appliedCoupon.discountType === 'flat') {
        total -= appliedCoupon.discountValue;
      } else {
        const disc = Math.min((cartSubtotal * appliedCoupon.discountValue) / 100, appliedCoupon.maxDiscount ?? cartSubtotal);
        total -= disc;
      }
    }
    return Math.max(0, total);
  }, [cartSubtotal, deliveryFee, appliedCoupon]);

  const value: StoreState = {
    user,
    login,
    logout,
    cart,
    cartCount,
    cartSubtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted,
    compare,
    toggleCompare,
    clearCompare,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    walletBalance,
    rewardCoins,
    transactions,
    addCoins,
    redeemCoins,
    location,
    setLocation,
    addresses,
    addAddress,
    removeAddress,
    setDefaultAddress,
    orders,
    placeOrder,
    notifications,
    markAllRead,
    pushNotification,
    toasts,
    showToast,
    dismissToast,
    recentlyViewed,
    addRecentlyViewed,
    cartOpen,
    setCartOpen,
    deliveryFee,
    checkoutTotal,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreState {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
