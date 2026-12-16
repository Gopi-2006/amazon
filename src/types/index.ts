export type CategorySlug =
  | 'electronics'
  | 'computers'
  | 'home'
  | 'fashion'
  | 'gaming'
  | 'books'
  | 'beauty'
  | 'sports';

export interface ProductVariant {
  label: string;
  priceDelta?: number;
  colorHex?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  helpfulCount: number;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  isPrime: boolean;
  badge?: "Amazon's Choice" | '#1 Best Seller' | 'Limited time deal' | 'Top Rated';
  dealPercentage?: number;
  inStock: boolean;
  stockCount?: number;
  deliveryDate: string;
  images: string[];
  description: string;
  bullets: string[];
  specs: Record<string, string>;
  variants?: {
    name: string;
    options: ProductVariant[];
  };
  reviews: ProductReview[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
  isGift?: boolean;
}

export interface OrderItem {
  productId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  selectedVariant?: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Arriving Tomorrow' | 'Shipped' | 'Delivered';
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  items: OrderItem[];
}

export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

export interface UserProfile {
  name: string;
  email: string;
  isPrimeMember: boolean;
}

export interface DeliveryLocation {
  city: string;
  zip: string;
}
