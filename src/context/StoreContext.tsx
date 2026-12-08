import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ToastMessage {
  id: number;
  text: string;
  actionLabel?: string;
  actionTo?: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: { name: string; weight: string; quantity: number; price: number }[];
  total: number;
  paymentMethod: string;
  paymentStatus: 'Paid' | 'Pending COD';
  deliveryStatus: 'Delivered' | 'In Transit' | 'Processing';
  region: 'Melbourne' | 'Sydney';
  address: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postcode: string;
  loyaltyPoints: number;
  referralCode: string;
  accountType?: 'Home Kitchen' | 'Wholesale Partner';
  authProvider?: 'email' | 'google' | 'apple' | 'phone' | 'magic-link';
}

export interface DemoAccountPreset {
  id: string;
  label: string;
  role: 'Home Kitchen' | 'Wholesale Partner';
  email: string;
  password: string;
  profile: UserProfile;
}

export const DEMO_ACCOUNTS: DemoAccountPreset[] = [
  {
    id: 'home-demo',
    label: 'Home Kitchen Demo',
    role: 'Home Kitchen',
    email: 'harsh.vardhan@auspure.com.au',
    password: 'PureChakki@2026',
    profile: {
      name: 'Harsh Vardhan',
      email: 'harsh.vardhan@auspure.com.au',
      phone: '+61 412 345 678',
      address: '24 Stud Road',
      city: 'Bayswater',
      postcode: 'Bayswater (3153)',
      loyaltyPoints: 240,
      referralCode: 'AUSPURE240',
      accountType: 'Home Kitchen',
      authProvider: 'email',
    },
  },
  {
    id: 'wholesale-demo',
    label: 'Wholesale Buyer Demo',
    role: 'Wholesale Partner',
    email: 'orders@spicebazaar.com.au',
    password: 'Wholesale#450T',
    profile: {
      name: 'Spice Bazaar Groceries',
      email: 'orders@spicebazaar.com.au',
      phone: '+61 488 920 310',
      address: '118 Foster Street',
      city: 'Dandenong',
      postcode: 'Dandenong (3175)',
      loyaltyPoints: 1850,
      referralCode: 'WHOLESALE450',
      accountType: 'Wholesale Partner',
      authProvider: 'email',
    },
  },
];

interface StoreContextType {
  region: 'Melbourne' | 'Sydney';
  setRegion: (r: 'Melbourne' | 'Sydney') => void;
  cart: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  promoCode: string;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  discountAmount: number;
  deliveryFee: number;
  cartTotal: number;
  orderNotes: string;
  setOrderNotes: (notes: string) => void;
  wishlist: string[];
  toggleWishlist: (product: Product) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;
  toasts: ToastMessage[];
  dismissToast: (id: number) => void;
  pushToast: (text: string, actionLabel?: string, actionTo?: string) => void;
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  isAuthenticated: boolean;
  loginWithCredentials: (
    email: string,
    password: string
  ) => { ok: boolean; message: string };
  loginWithProvider: (
    provider: 'google' | 'apple' | 'phone' | 'magic-link',
    identifier?: string
  ) => void;
  registerAccount: (input: {
    name: string;
    email: string;
    password: string;
    phone: string;
    region: 'Melbourne' | 'Sydney';
    accountType: 'Home Kitchen' | 'Wholesale Partner';
  }) => { ok: boolean; message: string };
  logout: () => void;
  orders: OrderRecord[];
  recordOrder: (order: OrderRecord) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'APF-2026-4821',
    date: '02 Dec 2026',
    items: [
      { name: 'Chakki Atta 10kg', weight: '10 kg', quantity: 2, price: 14.99 },
      { name: 'Pure Chana Dal Besan 1kg', weight: '1 kg', quantity: 1, price: 4.99 },
    ],
    total: 34.97,
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    deliveryStatus: 'Delivered',
    region: 'Melbourne',
    address: '24 Stud Road, Bayswater VIC 3153',
  },
  {
    id: 'APF-2026-4910',
    date: '05 Dec 2026',
    items: [
      { name: 'Fine Chakki Atta', weight: '5 kg', quantity: 2, price: 7.99 },
      { name: 'Besan Laddoo (Coarse Besan) 2kg', weight: '2 kg', quantity: 1, price: 10.99 },
      { name: 'Basmati Rice 5kg', weight: '5 kg', quantity: 1, price: 18.99 },
    ],
    total: 45.96,
    paymentMethod: 'PayID',
    paymentStatus: 'Paid',
    deliveryStatus: 'In Transit',
    region: 'Melbourne',
    address: '24 Stud Road, Bayswater VIC 3153',
  },
];

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [region, setRegion] = useState<'Melbourne' | 'Sydney'>('Melbourne');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState<string>('');
  const [orderNotes, setOrderNotes] = useState<string>('');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [registeredAccounts, setRegisteredAccounts] = useState<
    { email: string; password: string; profile: UserProfile }[]
  >([]);

  const [profile, setProfile] = useState<UserProfile>(DEMO_ACCOUNTS[0].profile);

  const pushToast = useCallback((text: string, actionLabel?: string, actionTo?: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, text, actionLabel, actionTo }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    pushToast(`Added ${product.name} to your cart`, 'View Cart', '/cart');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
    setOrderNotes('');
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        pushToast(`Removed ${product.name} from saved items`);
        return prev.filter((id) => id !== product.id);
      }
      pushToast(`Saved ${product.name} to wishlist`);
      return [...prev, product.id];
    });
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
    pushToast('Profile details updated');
  };

  const loginWithCredentials = (email: string, password: string) => {
    const normEmail = email.trim().toLowerCase();
    const demoMatch = DEMO_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === normEmail && acc.password === password
    );
    if (demoMatch) {
      setProfile(demoMatch.profile);
      setIsAuthenticated(true);
      pushToast(`Welcome back, ${demoMatch.profile.name}!`);
      return { ok: true, message: `Signed in as ${demoMatch.profile.name}` };
    }

    const customMatch = registeredAccounts.find(
      (acc) => acc.email.toLowerCase() === normEmail && acc.password === password
    );
    if (customMatch) {
      setProfile(customMatch.profile);
      setIsAuthenticated(true);
      pushToast(`Welcome back, ${customMatch.profile.name}!`);
      return { ok: true, message: `Signed in as ${customMatch.profile.name}` };
    }

    return {
      ok: false,
      message:
        'Invalid email or password. Use a demo account card or check your credentials.',
    };
  };

  const loginWithProvider = (
    provider: 'google' | 'apple' | 'phone' | 'magic-link',
    identifier?: string
  ) => {
    const cleaned = (identifier || '').trim();
    const providerLabel =
      provider === 'google'
        ? 'Google Mail'
        : provider === 'apple'
        ? 'Apple ID'
        : provider === 'phone'
        ? 'Mobile OTP'
        : 'Email Magic Link';

    const derivedName =
      provider === 'google'
        ? cleaned
          ? cleaned.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
          : 'Aarav Sharma'
        : provider === 'apple'
        ? 'Meera Nair'
        : provider === 'phone'
        ? 'Kiran Patel'
        : cleaned
        ? cleaned.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
        : 'Harsh Vardhan';

    setProfile((prev) => ({
      ...prev,
      name: derivedName,
      email:
        provider === 'phone'
          ? prev.email
          : cleaned || (provider === 'google' ? 'aarav.sharma@gmail.com' : prev.email),
      phone: provider === 'phone' ? cleaned || '+61 423 891 402' : prev.phone,
      authProvider: provider,
      loyaltyPoints: Math.max(prev.loyaltyPoints, 290),
    }));
    setIsAuthenticated(true);
    pushToast(`Signed in via ${providerLabel} as ${derivedName}`);
  };

  const registerAccount = (input: {
    name: string;
    email: string;
    password: string;
    phone: string;
    region: 'Melbourne' | 'Sydney';
    accountType: 'Home Kitchen' | 'Wholesale Partner';
  }) => {
    const cleanEmail = input.email.trim().toLowerCase();
    const existsInDemo = DEMO_ACCOUNTS.some((d) => d.email.toLowerCase() === cleanEmail);
    const existsInCustom = registeredAccounts.some((c) => c.email.toLowerCase() === cleanEmail);
    if (existsInDemo || existsInCustom) {
      return {
        ok: false,
        message: 'An account with this email already exists. Try signing in instead.',
      };
    }

    const shortCode = input.name
      .replace(/[^A-Za-z]/g, '')
      .toUpperCase()
      .slice(0, 6);
    const newProfile: UserProfile = {
      name: input.name.trim(),
      email: cleanEmail,
      phone: input.phone.trim() || '+61 400 000 000',
      address: input.region === 'Melbourne' ? 'Fresh Mill Dispatch Hub' : 'Sydney Metro Zone',
      city: input.region,
      postcode: input.region === 'Melbourne' ? 'Bayswater (3153)' : 'Parramatta (2150)',
      loyaltyPoints: 50,
      referralCode: `${shortCode || 'PURE'}50`,
      accountType: input.accountType,
      authProvider: 'email',
    };

    setRegisteredAccounts((prev) => [
      ...prev,
      { email: cleanEmail, password: input.password, profile: newProfile },
    ]);
    setRegion(input.region);
    setProfile(newProfile);
    setIsAuthenticated(true);
    pushToast(`Account created! +50 Welcome Loyalty Points credited`);
    return { ok: true, message: 'Account created cleanly!' };
  };

  const logout = () => {
    setIsAuthenticated(false);
    pushToast('Signed out of your Aus Pure Foods account');
  };

  const recordOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    const earned = Math.round(order.total * 2);
    setProfile((prev) => ({
      ...prev,
      loyaltyPoints: prev.loyaltyPoints + earned,
    }));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === 'PURE10') {
      setPromoCode('PURE10');
      return { ok: true, message: '10% heritage discount applied (PURE10)!' };
    }
    if (normalized === 'FREESHIP') {
      setPromoCode('FREESHIP');
      return { ok: true, message: 'Free local delivery unlocked (FREESHIP)!' };
    }
    return { ok: false, message: 'Invalid code. Try PURE10 or FREESHIP.' };
  };

  const removePromoCode = () => setPromoCode('');

  const discountAmount = promoCode === 'PURE10' ? cartSubtotal * 0.1 : 0;
  const qualifiesFreeDelivery = cartSubtotal - discountAmount >= 60 || promoCode === 'FREESHIP';
  const deliveryFee = cart.length === 0 ? 0 : qualifiesFreeDelivery ? 0 : 7.99;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + deliveryFee);

  return (
    <StoreContext.Provider
      value={{
        region,
        setRegion,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        promoCode,
        applyPromoCode,
        removePromoCode,
        discountAmount,
        deliveryFee,
        cartTotal,
        orderNotes,
        setOrderNotes,
        wishlist,
        toggleWishlist,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        dismissToast,
        pushToast,
        profile,
        updateProfile,
        isAuthenticated,
        loginWithCredentials,
        loginWithProvider,
        registerAccount,
        logout,
        orders,
        recordOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
