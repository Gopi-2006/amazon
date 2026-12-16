import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  CartItem,
  DeliveryLocation,
  Order,
  Product,
  ProductReview,
  ShippingAddress,
  UserProfile,
} from '../types';
import { PRODUCTS } from '../data/products';
import { COUNTRIES, type CountryConfig } from '../data/countries';

interface StoreContextValue {
  cart: CartItem[];
  savedForLater: CartItem[];
  wishlist: Product[];
  orders: Order[];
  user: UserProfile | null;
  location: DeliveryLocation;
  country: CountryConfig;
  setCountry: (countryCode: string) => void;
  convertPrice: (usdAmount: number) => number;
  formatPrice: (usdAmount: number) => string;
  browsingHistory: Product[];
  customReviews: Record<string, ProductReview[]>;
  toastMessage: string | null;
  isSignInModalOpen: boolean;
  setSignInModalOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, selectedVariant?: string) => void;
  removeFromCart: (productId: string, selectedVariant?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, selectedVariant?: string) => void;
  toggleCartGift: (productId: string, selectedVariant?: string) => void;
  saveForLater: (productId: string, selectedVariant?: string) => void;
  moveToCartFromSaved: (productId: string, selectedVariant?: string) => void;
  removeFromSaved: (productId: string, selectedVariant?: string) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  placeOrder: (address: ShippingAddress, paymentMethod: string, total: number) => Order;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  setDeliveryLocation: (loc: DeliveryLocation) => void;
  recordProductView: (product: Product) => void;
  addProductReview: (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verified' | 'helpfulCount'>) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEY = 'amz_clone_store_v1';

const INITIAL_ORDERS: Order[] = [
  {
    id: '114-8923410-4421902',
    date: 'November 28, 2026',
    total: 129.0,
    status: 'Delivered',
    shippingAddress: {
      fullName: 'Alex Mercer',
      street: '350 Fifth Avenue, Apt 42B',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'United States',
      phone: '(212) 555-0194',
    },
    paymentMethod: 'Visa ending in 4242',
    items: [
      {
        productId: 'prod-13',
        title: PRODUCTS[12].title,
        image: PRODUCTS[12].images[0],
        price: PRODUCTS[12].price,
        quantity: 1,
      },
    ],
  },
];

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).cart ?? [];
    } catch {
      // ignore
    }
    return [];
  });

  const [savedForLater, setSavedForLater] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).savedForLater ?? [];
    } catch {
      // ignore
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).wishlist ?? [PRODUCTS[0], PRODUCTS[2]];
    } catch {
      // ignore
    }
    return [PRODUCTS[0], PRODUCTS[2]];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).orders ?? INITIAL_ORDERS;
    } catch {
      // ignore
    }
    return INITIAL_ORDERS;
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).user ?? null;
    } catch {
      // ignore
    }
    return null;
  });

  const [location, setLocation] = useState<DeliveryLocation>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).location ?? { city: 'Seattle', zip: '98103' };
    } catch {
      // ignore
    }
    return { city: 'Seattle', zip: '98103' };
  });

  const [countryCode, setCountryCode] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).countryCode ?? 'US';
    } catch {
      // ignore
    }
    return 'US';
  });

  const country = COUNTRIES.find((c) => c.code === countryCode) ?? COUNTRIES[0];

  const [browsingHistory, setBrowsingHistory] = useState<Product[]>([
    PRODUCTS[0],
    PRODUCTS[1],
    PRODUCTS[3],
    PRODUCTS[5],
  ]);

  const [customReviews, setCustomReviews] = useState<Record<string, ProductReview[]>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSignInModalOpen, setSignInModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ cart, savedForLater, wishlist, orders, user, location, countryCode })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [cart, savedForLater, wishlist, orders, user, location, countryCode]);

  const setCountry = (code: string) => {
    const found = COUNTRIES.find((c) => c.code === code);
    if (!found) return;
    setCountryCode(found.code);
    setLocation({ city: found.defaultCity, zip: found.defaultZip });
    showToast(`Country changed to ${found.name} (${found.symbol} ${found.currencyCode})`);
  };

  const convertPrice = (usdAmount: number) => {
    const converted = usdAmount * country.rate;
    return country.decimals === 0
      ? Math.round(converted)
      : Number(converted.toFixed(country.decimals));
  };

  const formatPrice = (usdAmount: number) => {
    const val = convertPrice(usdAmount);
    return `${country.symbol}${val.toLocaleString(undefined, {
      minimumFractionDigits: country.decimals,
      maximumFractionDigits: country.decimals,
    })}`;
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const matchItem = (item: CartItem, productId: string, variant?: string) =>
    item.product.id === productId && (item.selectedVariant ?? '') === (variant ?? '');

  const addToCart = (product: Product, quantity = 1, selectedVariant?: string) => {
    const variant = selectedVariant ?? product.variants?.options[0]?.label;
    setCart((prev) => {
      const existing = prev.find((i) => matchItem(i, product.id, variant));
      if (existing) {
        return prev.map((i) =>
          matchItem(i, product.id, variant)
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { product, quantity, selectedVariant: variant, isGift: false }];
    });
    showToast(`Added "${product.title.slice(0, 36)}..." to Cart`);
  };

  const removeFromCart = (productId: string, selectedVariant?: string) => {
    setCart((prev) => prev.filter((i) => !matchItem(i, productId, selectedVariant)));
  };

  const updateCartQuantity = (productId: string, quantity: number, selectedVariant?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedVariant);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (matchItem(i, productId, selectedVariant) ? { ...i, quantity } : i))
    );
  };

  const toggleCartGift = (productId: string, selectedVariant?: string) => {
    setCart((prev) =>
      prev.map((i) =>
        matchItem(i, productId, selectedVariant) ? { ...i, isGift: !i.isGift } : i
      )
    );
  };

  const saveForLater = (productId: string, selectedVariant?: string) => {
    const target = cart.find((i) => matchItem(i, productId, selectedVariant));
    if (!target) return;
    removeFromCart(productId, selectedVariant);
    setSavedForLater((prev) => {
      if (prev.some((i) => matchItem(i, productId, selectedVariant))) return prev;
      return [target, ...prev];
    });
    showToast('Saved for later');
  };

  const moveToCartFromSaved = (productId: string, selectedVariant?: string) => {
    const target = savedForLater.find((i) => matchItem(i, productId, selectedVariant));
    if (!target) return;
    setSavedForLater((prev) => prev.filter((i) => !matchItem(i, productId, selectedVariant)));
    addToCart(target.product, target.quantity, target.selectedVariant);
  };

  const removeFromSaved = (productId: string, selectedVariant?: string) => {
    setSavedForLater((prev) => prev.filter((i) => !matchItem(i, productId, selectedVariant)));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast('Removed from your List');
        return prev.filter((p) => p.id !== product.id);
      }
      showToast('Added to your List');
      return [product, ...prev];
    });
  };

  const isInWishlist = (productId: string) => wishlist.some((p) => p.id === productId);

  const placeOrder = (address: ShippingAddress, paymentMethod: string, total: number): Order => {
    const randomSeg1 = Math.floor(100 + Math.random() * 900);
    const randomSeg2 = Math.floor(1000000 + Math.random() * 9000000);
    const randomSeg3 = Math.floor(1000000 + Math.random() * 9000000);
    const newOrder: Order = {
      id: `${randomSeg1}-${randomSeg2}-${randomSeg3}`,
      date: 'December 15, 2026',
      total,
      status: 'Arriving Tomorrow',
      shippingAddress: address,
      paymentMethod,
      items: cart.map((item) => ({
        productId: item.product.id,
        title: item.product.title,
        image: item.product.images[0],
        price: item.product.price,
        quantity: item.quantity,
        selectedVariant: item.selectedVariant,
      })),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const signIn = (name: string, email: string) => {
    setUser({ name: name.trim() || 'Shopper', email: email.trim(), isPrimeMember: true });
    setSignInModalOpen(false);
    showToast(`Welcome back, ${name.trim() || 'Shopper'}!`);
  };

  const signOut = () => {
    setUser(null);
    showToast('Signed out');
  };

  const setDeliveryLocation = (loc: DeliveryLocation) => {
    setLocation(loc);
    showToast(`Delivering to ${loc.city} ${loc.zip}`);
  };

  const recordProductView = (product: Product) => {
    setBrowsingHistory((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  };

  const addProductReview = (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verified' | 'helpfulCount'>
  ) => {
    const newRev: ProductReview = {
      ...review,
      id: `custom-rev-${Date.now()}`,
      date: 'December 15, 2026',
      verified: true,
      helpfulCount: 0,
    };
    setCustomReviews((prev) => ({
      ...prev,
      [productId]: [newRev, ...(prev[productId] ?? [])],
    }));
    showToast('Thank you! Your review has been posted.');
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const variantObj = item.product.variants?.options.find(
      (o) => o.label === item.selectedVariant
    );
    const unitPrice = item.product.price + (variantObj?.priceDelta ?? 0);
    return sum + unitPrice * item.quantity;
  }, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        savedForLater,
        wishlist,
        orders,
        user,
        location,
        country,
        setCountry,
        convertPrice,
        formatPrice,
        browsingHistory,
        customReviews,
        toastMessage,
        isSignInModalOpen,
        setSignInModalOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleCartGift,
        saveForLater,
        moveToCartFromSaved,
        removeFromSaved,
        toggleWishlist,
        isInWishlist,
        placeOrder,
        signIn,
        signOut,
        setDeliveryLocation,
        recordProductView,
        addProductReview,
        clearCart,
        cartCount,
        cartSubtotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
