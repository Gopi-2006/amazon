import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Lock,
  Heart,
  CheckCircle2,
  ThumbsUp,
  ChevronRight,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { RatingStars } from '../components/common/RatingStars';
import { PrimeBadge } from '../components/common/PrimeBadge';
import { PriceDisplay } from '../components/common/PriceDisplay';
import { ProductCard } from '../components/common/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    location,
    recordProductView,
    customReviews,
    addProductReview,
    user,
    formatPrice,
    country,
  } = useStore();

  const product = PRODUCTS.find((p) => p.id === id);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);

  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revAuthor, setRevAuthor] = useState(user?.name ?? 'Verified Shopper');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setSelectedImageIdx(0);
      setQuantity(1);
      setSelectedVariant(product.variants?.options[0]?.label);
      recordProductView(product);
    }
  }, [id]);

  if (!product) {
    return (
      <main className="bg-white min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
        <p className="text-sm text-[#565959] mb-4">
          We couldn&apos;t find the item you&apos;re looking for.
        </p>
        <Link to="/" className="px-5 py-2 text-sm amz-btn-primary">
          Back to Amazon Home
        </Link>
      </main>
    );
  }

  const variantObj = product.variants?.options.find((o) => o.label === selectedVariant);
  const effectivePrice = product.price + (variantObj?.priceDelta ?? 0);
  const wishlisted = isInWishlist(product.id);

  const allReviews = [...(customReviews[product.id] ?? []), ...product.reviews];
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revTitle.trim() || !revComment.trim()) return;
    addProductReview(product.id, {
      author: revAuthor.trim() || 'Amazon Customer',
      rating: revRating,
      title: revTitle.trim(),
      comment: revComment.trim(),
    });
    setRevTitle('');
    setRevComment('');
    setShowReviewForm(false);
  };

  return (
    <main className="bg-white pb-14">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 pt-3">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-[#565959] mb-4 flex-wrap">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <ChevronRight size={13} />
          <Link to={`/category/${product.category}`} className="hover:underline">
            {product.categoryLabel}
          </Link>
          <ChevronRight size={13} />
          <span className="text-[#0f1111] font-medium truncate max-w-xs">
            {product.brand}
          </span>
        </nav>

        {/* Main 3-Column Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-gray-200">
          {/* Left: Image Gallery (5 cols) */}
          <div className="lg:col-span-5 flex flex-col-reverse sm:flex-row gap-3">
            <div className="flex sm:flex-col gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onMouseEnter={() => setSelectedImageIdx(idx)}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-14 h-14 rounded-sm border p-1 bg-[#f7f7f7] shrink-0 cursor-pointer ${
                    selectedImageIdx === idx
                      ? 'border-[#e77600] ring-2 ring-[#e77600]/30'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} view ${idx + 1}`}
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </button>
              ))}
            </div>

            <div className="flex-1 bg-[#f7f7f7] rounded-md p-6 flex items-center justify-center min-h-[340px] sm:min-h-[420px] overflow-hidden group">
              <img
                src={product.images[selectedImageIdx] ?? product.images[0]}
                alt={product.title}
                className="max-h-[400px] w-auto object-contain group-hover:scale-110 transition-transform duration-300 mix-blend-multiply"
              />
            </div>
          </div>

          {/* Center: Product Details (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div>
              <Link
                to={`/search?q=${encodeURIComponent(product.brand)}`}
                className="text-xs font-medium amz-link"
              >
                Visit the {product.brand} Store
              </Link>
              <h1 className="text-xl sm:text-2xl font-medium text-[#0f1111] leading-snug mt-0.5">
                {product.title}
              </h1>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <RatingStars
                rating={product.rating}
                reviewCount={product.reviewCount}
                size="md"
                showNumber
              />
              {product.badge && (
                <span className="bg-[#232f3e] text-white text-[11px] font-bold px-2 py-0.5 rounded-xs">
                  {product.badge}
                </span>
              )}
            </div>

            <hr className="border-gray-200" />

            {/* Price Block */}
            <div>
              <div className="flex items-baseline gap-2.5">
                {product.dealPercentage && (
                  <span className="text-2xl font-light text-[#cc0c39]">
                    -{product.dealPercentage}%
                  </span>
                )}
                <PriceDisplay price={effectivePrice} size="xl" />
              </div>
              {product.originalPrice && (
                <div className="text-xs text-[#565959] mt-1 space-y-0.5">
                  <p>
                    List Price:{' '}
                    <span className="line-through">{formatPrice(product.originalPrice)}</span>
                  </p>
                  {product.originalPrice > effectivePrice && (
                    <p className="text-[#cc0c39] font-medium">
                      You Save: {formatPrice(product.originalPrice - effectivePrice)} (
                      {Math.round(
                        ((product.originalPrice - effectivePrice) / product.originalPrice) * 100
                      )}
                      %)
                    </p>
                  )}
                </div>
              )}
              <p className="text-[11px] text-[#565959] mt-1">
                Prices shown in {country.name} ({country.currencyCode}). Inclusive of local taxes where applicable.
              </p>
              {product.isPrime && (
                <div className="flex items-center gap-1.5 mt-1.5">
                  <PrimeBadge />
                  <span className="text-xs text-[#565959]">FREE Returns</span>
                </div>
              )}
            </div>

            {/* Variants */}
            {product.variants && (
              <div className="pt-2">
                <p className="text-xs text-[#565959] mb-2">
                  {product.variants.name}:{' '}
                  <span className="font-bold text-[#0f1111]">{selectedVariant}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.options.map((opt) => {
                    const active = opt.label === selectedVariant;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedVariant(opt.label)}
                        className={`px-3 py-1.5 text-xs rounded-sm border flex items-center gap-2 cursor-pointer ${
                          active
                            ? 'border-[#e77600] bg-[#fef8f2] font-bold ring-1 ring-[#e77600]'
                            : 'border-gray-300 hover:border-gray-500 bg-white'
                        }`}
                      >
                        {opt.colorHex && (
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-gray-300"
                            style={{ backgroundColor: opt.colorHex }}
                          />
                        )}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <hr className="border-gray-200" />

            {/* About this item */}
            <div>
              <h2 className="text-sm font-bold text-[#0f1111] mb-2">About this item</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#0f1111]">
                {product.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            {/* Product Description */}
            <div className="pt-2">
              <h3 className="text-sm font-bold text-[#0f1111] mb-1.5">Product Description</h3>
              <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Technical Specs & Additional Info */}
            <div className="pt-2">
              <h3 className="text-sm font-bold text-[#0f1111] mb-2">
                Technical Specifications &amp; Details
              </h3>
              <div className="border border-gray-200 rounded-xs overflow-hidden text-xs">
                {[
                  ...Object.entries(product.specs),
                  ['ASIN', `B0${product.id.replace('prod-', '').padStart(2, '0')}X9Z7K`],
                  ['Warranty', '1-Year Manufacturer Warranty + 30-Day Returns'],
                  ['Ships To', `${country.name} (${country.currencyCode})`],
                  ['In the Box', `${product.brand} Unit, User Manual, Warranty Card`],
                ].map(([k, v], i) => (
                  <div
                    key={k}
                    className={`grid grid-cols-3 px-3 py-2 ${
                      i % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                    }`}
                  >
                    <span className="font-semibold text-[#565959]">{k}</span>
                    <span className="col-span-2 text-[#0f1111]">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Buy Box (3 cols) */}
          <div className="lg:col-span-3">
            <div className="border border-gray-300 rounded-lg p-5 space-y-3.5 sticky top-28 bg-white">
              <PriceDisplay price={effectivePrice} size="lg" />

              {product.isPrime && (
                <div>
                  <PrimeBadge />
                  <p className="text-xs text-[#0f1111] mt-1">
                    FREE delivery <span className="font-bold">{product.deliveryDate}</span>
                  </p>
                </div>
              )}

              <div className="flex items-start gap-1.5 text-xs text-[#007185]">
                <MapPin size={15} className="shrink-0 mt-0.5" />
                <span>
                  Deliver to {location.city} {location.zip}
                </span>
              </div>

              <p className="text-base font-medium text-[#007600]">
                {product.inStock ? 'In Stock' : 'Currently Unavailable'}
              </p>

              {/* Quantity */}
              <div className="flex items-center gap-2 text-xs">
                <label htmlFor="qty-select" className="font-medium">
                  Quantity:
                </label>
                <select
                  id="qty-select"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="bg-[#f0f2f2] border border-gray-300 rounded-md px-2.5 py-1.5 shadow-2xs outline-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => addToCart(product, quantity, selectedVariant)}
                  className="w-full py-2.5 text-sm amz-btn-primary cursor-pointer"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full py-2.5 text-sm amz-btn-buy cursor-pointer"
                >
                  Buy Now
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#565959] pt-1">
                <Lock size={13} />
                <span>Secure transaction</span>
              </div>

              <div className="text-xs space-y-1 text-[#565959] border-t border-gray-200 pt-3">
                <div className="flex justify-between">
                  <span>Ships from</span>
                  <span className="text-[#0f1111]">Amazon.com</span>
                </div>
                <div className="flex justify-between">
                  <span>Sold by</span>
                  <span className="text-[#0f1111]">{product.brand} Official</span>
                </div>
                <div className="flex justify-between">
                  <span>Returns</span>
                  <span className="amz-link">30-day refund/replacement</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className="w-full py-1.5 px-3 border border-gray-300 rounded-md text-xs font-medium hover:bg-gray-50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Heart
                  size={14}
                  fill={wishlisted ? '#ef4444' : 'none'}
                  className={wishlisted ? 'text-red-500' : 'text-gray-600'}
                />
                {wishlisted ? 'In Your Wish List' : 'Add to List'}
              </button>
            </div>
          </div>
        </div>

        {/* Compare with similar items */}
        {relatedProducts.length > 0 && (
          <section className="py-8 border-b border-gray-200">
            <h2 className="text-xl font-bold text-[#0f1111] mb-4">
              Compare with similar items
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border border-gray-200 text-xs text-left">
                <thead>
                  <tr className="bg-[#f7f7f7] border-b border-gray-200">
                    <th className="p-3 w-40 font-bold text-[#565959]">Feature</th>
                    {[product, ...relatedProducts.slice(0, 3)].map((item, idx) => (
                      <th key={item.id} className="p-3 align-top">
                        <Link to={`/product/${item.id}`} className="block group">
                          <img
                            src={item.images[0]}
                            alt={item.title}
                            className="w-20 h-20 object-contain mx-auto mb-2 bg-white p-1 rounded-xs"
                          />
                          <p className="font-medium text-[#007185] group-hover:underline line-clamp-2">
                            {idx === 0 ? `This item: ${item.title}` : item.title}
                          </p>
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="p-3 font-semibold bg-[#f7f7f7]">Price</td>
                    {[product, ...relatedProducts.slice(0, 3)].map((item) => (
                      <td key={item.id} className="p-3 font-bold text-[#b12704]">
                        {formatPrice(item.price)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold bg-[#f7f7f7]">Customer Rating</td>
                    {[product, ...relatedProducts.slice(0, 3)].map((item) => (
                      <td key={item.id} className="p-3">
                        <RatingStars rating={item.rating} reviewCount={item.reviewCount} />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold bg-[#f7f7f7]">Brand</td>
                    {[product, ...relatedProducts.slice(0, 3)].map((item) => (
                      <td key={item.id} className="p-3">{item.brand}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold bg-[#f7f7f7]">Prime Delivery</td>
                    {[product, ...relatedProducts.slice(0, 3)].map((item) => (
                      <td key={item.id} className="p-3">
                        {item.isPrime ? <PrimeBadge /> : 'Standard'}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Customer Questions & Answers */}
        <section className="py-8 border-b border-gray-200">
          <h2 className="text-xl font-bold text-[#0f1111] mb-4">
            Customer questions &amp; answers
          </h2>
          <div className="space-y-4 text-xs sm:text-sm max-w-4xl">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <span className="sm:col-span-2 font-bold text-[#0f1111]">Question:</span>
              <span className="sm:col-span-10 font-medium text-[#007185]">
                Does this ship internationally to {country.name} with warranty coverage?
              </span>
              <span className="sm:col-span-2 font-bold text-[#0f1111]">Answer:</span>
              <span className="sm:col-span-10 text-[#333333]">
                Yes! AmazonGlobal ships directly to {country.name} with full 1-year manufacturer warranty and 30-day hassle-free returns.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 pt-2 border-t border-gray-100">
              <span className="sm:col-span-2 font-bold text-[#0f1111]">Question:</span>
              <span className="sm:col-span-10 font-medium text-[#007185]">
                Is this brand new and factory sealed?
              </span>
              <span className="sm:col-span-2 font-bold text-[#0f1111]">Answer:</span>
              <span className="sm:col-span-10 text-[#333333]">
                Yes, sold by {product.brand} Official and fulfilled by Amazon in original factory-sealed packaging.
              </span>
            </div>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="py-10 border-b border-gray-200 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-xl font-bold text-[#0f1111]">Customer reviews</h2>
            <div className="flex items-center gap-2">
              <RatingStars rating={product.rating} size="lg" />
              <span className="text-base font-bold text-[#0f1111]">
                {product.rating} out of 5
              </span>
            </div>
            <p className="text-xs text-[#565959]">
              {product.reviewCount.toLocaleString()} global ratings
            </p>

            {/* Rating breakdown bars */}
            <div className="space-y-2 text-xs">
              {[
                { star: 5, pct: 78 },
                { star: 4, pct: 14 },
                { star: 3, pct: 5 },
                { star: 2, pct: 2 },
                { star: 1, pct: 1 },
              ].map((row) => (
                <div key={row.star} className="flex items-center gap-3">
                  <span className="w-12 amz-link">{row.star} star</span>
                  <div className="flex-1 h-4 bg-[#f0f2f2] rounded-xs overflow-hidden border border-gray-200">
                    <div
                      className="h-full bg-[#ffa41c]"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-[#565959]">{row.pct}%</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-base font-bold text-[#0f1111] mb-1">
                Review this product
              </h3>
              <p className="text-xs text-[#565959] mb-3">
                Share your thoughts with other customers
              </p>
              <button
                type="button"
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="w-full py-1.5 border border-gray-300 rounded-md text-xs font-medium hover:bg-gray-50 cursor-pointer"
              >
                {showReviewForm ? 'Cancel review' : 'Write a customer review'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {showReviewForm && (
              <form
                onSubmit={handleReviewSubmit}
                className="border border-gray-300 rounded-md p-5 bg-[#f7f7f7] space-y-3"
              >
                <h3 className="font-bold text-sm">Create Review</h3>
                <div>
                  <label className="block text-xs font-bold mb-1">Overall rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setRevRating(s)}
                        className="cursor-pointer"
                      >
                        <Star
                          size={22}
                          fill={s <= revRating ? '#ffa41c' : '#e5e7eb'}
                          className={s <= revRating ? 'text-[#de7921]' : 'text-gray-300'}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Your name</label>
                  <input
                    type="text"
                    value={revAuthor}
                    onChange={(e) => setRevAuthor(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-xs text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Add a headline</label>
                  <input
                    type="text"
                    required
                    placeholder="What's most important to know?"
                    value={revTitle}
                    onChange={(e) => setRevTitle(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-xs text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Add a written review</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="What did you like or dislike?"
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-xs text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-1.5 text-xs amz-btn-primary cursor-pointer"
                >
                  Submit
                </button>
              </form>
            )}

            <h3 className="text-base font-bold text-[#0f1111]">
              Top reviews from the United States
            </h3>

            {allReviews.length === 0 ? (
              <p className="text-sm text-[#565959]">
                No written reviews yet. Be the first to write a review above!
              </p>
            ) : (
              <div className="space-y-5">
                {allReviews.map((rev) => (
                  <div key={rev.id} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 text-xs font-bold flex items-center justify-center">
                        {rev.author.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-xs font-medium text-[#0f1111]">
                        {rev.author}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <RatingStars rating={rev.rating} />
                      <span className="text-sm font-bold text-[#0f1111]">{rev.title}</span>
                    </div>
                    <p className="text-xs text-[#565959]">
                      Reviewed in the United States on {rev.date}
                    </p>
                    {rev.verified && (
                      <p className="text-xs font-bold text-[#c45500] flex items-center gap-1">
                        <CheckCircle2 size={12} /> Verified Purchase
                      </p>
                    )}
                    <p className="text-sm text-[#0f1111] leading-relaxed">{rev.comment}</p>
                    <p className="text-xs text-[#565959] flex items-center gap-1.5 pt-1">
                      <ThumbsUp size={12} /> {rev.helpfulCount} people found this helpful
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-8">
            <h2 className="text-xl font-bold text-[#0f1111] mb-4">
              Customers who viewed this item also viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((rp) => (
                <ProductCard key={rp.id} product={rp} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};
