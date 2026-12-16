import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { RatingStars } from './RatingStars';
import { PrimeBadge } from './PrimeBadge';
import { PriceDisplay } from './PriceDisplay';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, compact = false }) => {
  const { addToCart, toggleWishlist, isInWishlist, formatPrice } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group bg-white border border-gray-200 rounded-sm flex flex-col justify-between p-3.5 hover:shadow-md transition-shadow relative">
      {/* Wishlist heart */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product);
        }}
        title={wishlisted ? 'Remove from List' : 'Add to List'}
        className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full bg-white/85 hover:bg-white shadow-sm border border-gray-100 text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
      >
        <Heart size={16} fill={wishlisted ? '#ef4444' : 'none'} className={wishlisted ? 'text-red-500' : ''} />
      </button>

      <div>
        {/* Badge */}
        <div className="h-6 mb-1.5 flex items-center">
          {product.badge && (
            <span
              className={`text-[11px] font-bold px-2 py-0.5 rounded-xs ${
                product.badge === 'Limited time deal'
                  ? 'bg-[#cc0c39] text-white'
                  : product.badge === '#1 Best Seller'
                  ? 'bg-[#e67a00] text-white'
                  : product.badge === "Amazon's Choice"
                  ? 'bg-[#232f3e] text-white'
                  : 'bg-[#007185] text-white'
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Image */}
        <Link
          to={`/product/${product.id}`}
          className="block bg-[#f7f7f7] rounded-xs overflow-hidden mb-3 aspect-square flex items-center justify-center p-3"
        >
          <img
            src={product.images[0]}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 mix-blend-multiply"
          />
        </Link>

        {/* Title */}
        <Link
          to={`/product/${product.id}`}
          className="text-sm font-medium text-[#0f1111] hover:text-[#c7511f] line-clamp-2 leading-snug mb-1.5"
        >
          {product.title}
        </Link>

        {/* Rating */}
        <div className="mb-1.5">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        {/* Price */}
        <div className="flex items-baseline flex-wrap gap-1.5 mb-1">
          {product.dealPercentage && (
            <span className="text-sm font-medium text-[#cc0c39]">-{product.dealPercentage}%</span>
          )}
          <PriceDisplay price={product.price} size={compact ? 'sm' : 'md'} />
          {product.originalPrice && (
            <span className="text-xs text-[#565959] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Prime & Delivery */}
        {product.isPrime && (
          <div className="flex items-center gap-1.5 mb-1">
            <PrimeBadge />
            <span className="text-xs text-[#565959]">FREE delivery</span>
          </div>
        )}
        <p className="text-xs text-[#0f1111] mb-3">
          Get it by <span className="font-bold">{product.deliveryDate}</span>
        </p>
      </div>

      {/* Add to Cart */}
      <button
        type="button"
        onClick={() => addToCart(product, 1)}
        className="w-full py-1.5 px-3 text-xs amz-btn-primary cursor-pointer"
      >
        Add to Cart
      </button>
    </div>
  );
};
