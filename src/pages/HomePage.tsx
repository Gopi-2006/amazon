import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, HERO_SLIDES, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/common/ProductCard';
import { PriceDisplay } from '../components/common/PriceDisplay';

export const HomePage: React.FC = () => {
  const { user, setSignInModalOpen, browsingHistory, formatPrice } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const dealsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const dealProducts = PRODUCTS.filter((p) => (p.dealPercentage ?? 0) >= 10);
  const bestSellers = PRODUCTS.slice(0, 8);

  const scrollDeals = (dir: 'left' | 'right') => {
    if (!dealsScrollRef.current) return;
    dealsScrollRef.current.scrollBy({
      left: dir === 'left' ? -500 : 500,
      behavior: 'smooth',
    });
  };

  return (
    <main className="max-w-[1500px] mx-auto pb-10">
      {/* Hero Banner Carousel */}
      <section className="relative w-full h-[320px] sm:h-[380px] md:h-[440px] overflow-hidden">
        {currentSlide.isDeviceShowcase && currentSlide.showcaseItems ? (
          <div
            className={`w-full h-full bg-gradient-to-b ${currentSlide.bgGradient} transition-colors duration-700 flex items-center`}
          >
            <div className="max-w-7xl mx-auto w-full px-10 md:px-16 flex flex-col md:flex-row items-center justify-between gap-6 -mt-10 md:-mt-20">
              <div className="text-center md:text-left shrink-0 z-10">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0f1111] tracking-tight mb-1">
                  Off to{' '}
                  <span className="bg-[#ffe169] px-1.5 py-0.5 rounded-xs">
                    College
                  </span>{' '}
                  Deals
                </h1>
                <p className="text-sm sm:text-base text-[#0f1111] font-medium mb-1">
                  {currentSlide.subtitle}
                </p>
                <p className="text-[11px] text-[#565959] mb-3">{currentSlide.note}</p>
              </div>

              <div className="hidden sm:grid grid-cols-4 gap-4 lg:gap-8 items-end flex-1 max-w-3xl z-10">
                {currentSlide.showcaseItems.map((device) => (
                  <Link
                    key={device.name}
                    to={device.link}
                    className="group flex flex-col items-center text-center"
                  >
                    <div className="h-24 md:h-28 lg:h-32 flex items-center justify-center mb-1.5">
                      <img
                        src={device.image}
                        alt={device.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform drop-shadow-md"
                      />
                    </div>
                    <span className="text-xs md:text-sm font-medium text-[#0f1111] tracking-tight">
                      {device.name}
                    </span>
                    <div className="flex items-baseline gap-1 text-xs">
                      <span className="line-through text-[#565959] text-[11px]">
                        {formatPrice(device.oldPriceUsd)}
                      </span>
                      <span className="font-bold text-[#0f1111]">
                        {formatPrice(device.priceUsd)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-r ${currentSlide.bgGradient} transition-colors duration-700 flex items-center`}
          >
            <div className="max-w-7xl mx-auto w-full px-12 md:px-16 flex items-center justify-between gap-6 -mt-12 md:-mt-20">
              <div className="max-w-xl text-white z-10">
                <span
                  className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs mb-3 text-[#131921]"
                  style={{ backgroundColor: currentSlide.accentColor ?? '#febd69' }}
                >
                  Featured Event
                </span>
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-3">
                  {currentSlide.title}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-5">
                  {currentSlide.subtitle}
                </p>
                <Link
                  to={currentSlide.link}
                  className="inline-block px-6 py-2.5 text-sm font-bold bg-[#ffd814] hover:bg-[#f7ca00] text-[#0f1111] rounded-full shadow-md transition-colors"
                >
                  {currentSlide.cta}
                </Link>
              </div>

              {currentSlide.image && (
                <div className="hidden md:flex w-[320px] lg:w-[380px] h-[240px] rounded-lg bg-white/10 backdrop-blur-xs p-4 items-center justify-center shrink-0">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    className="max-h-full max-w-full object-contain drop-shadow-xl"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom fade into #eaeded */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 md:h-36 bg-gradient-to-t from-[#eaeded] via-[#eaeded]/75 to-transparent" />

        {/* Left / Right Arrows */}
        <button
          type="button"
          onClick={() =>
            setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous slide"
          className={`absolute left-2 top-1/3 -translate-y-1/2 p-2 md:p-3 rounded-sm hover:bg-black/10 border border-transparent hover:border-white/60 transition cursor-pointer ${
            currentSlide.textDark ? 'text-[#0f1111]' : 'text-white/90'
          }`}
        >
          <ChevronLeft size={32} strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next slide"
          className={`absolute right-2 top-1/3 -translate-y-1/2 p-2 md:p-3 rounded-sm hover:bg-black/10 border border-transparent hover:border-white/60 transition cursor-pointer ${
            currentSlide.textDark ? 'text-[#0f1111]' : 'text-white/90'
          }`}
        >
          <ChevronRight size={32} strokeWidth={1.5} />
        </button>
      </section>

      {/* Overlapping 4-Column Bento Cards */}
      <section className="relative z-10 -mt-20 sm:-mt-28 md:-mt-32 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Card 1: Bargain finds */}
        <div className="bg-white p-5 flex flex-col justify-between shadow-xs">
          <div>
            <h2 className="text-lg font-bold text-[#0f1111] mb-3">Bargain finds</h2>
            <Link to="/category/electronics" className="block mb-2 overflow-hidden rounded-xs bg-[#f7f7f7]">
              <img
                src="https://cdn.dummyjson.com/product-images/mobile-accessories/iphone-12-silicone-case-with-magsafe-plum/1.webp"
                alt="Device accessories"
                className="w-full h-56 object-contain p-3 hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <p className="text-xs text-[#0f1111] mb-3">Device accessories</p>
          </div>
          <Link to="/category/electronics" className="text-xs font-medium amz-link">
            See more
          </Link>
        </div>

        {/* Card 2: Stock up for college */}
        <div className="bg-white p-5 flex flex-col justify-between shadow-xs">
          <div>
            <h2 className="text-lg font-bold text-[#0f1111] mb-3">Stock up for college</h2>
            <Link to="/product/prod-15" className="block mb-2 overflow-hidden rounded-xs bg-[#f7f7f7]">
              <img
                src="https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/1.webp"
                alt="Minimalist White Faux Leather College Backpack"
                className="w-full h-56 object-contain p-3 hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <p className="text-xs text-[#0f1111] mb-3">
              Everything you need, on campus and off
            </p>
          </div>
          <Link to="/product/prod-15" className="text-xs font-medium amz-link">
            Shop all Off to College
          </Link>
        </div>

        {/* Card 3: Men's must-have shoes (2x2) */}
        <div className="bg-white p-5 flex flex-col justify-between shadow-xs">
          <div>
            <h2 className="text-lg font-bold text-[#0f1111] mb-3">Men&apos;s must-have shoes</h2>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                {
                  label: 'Athletic sneakers',
                  img: 'https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp',
                },
                {
                  label: 'Running trainers',
                  img: 'https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp',
                },
                {
                  label: 'Sports cleats',
                  img: 'https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/1.webp',
                },
                {
                  label: 'Casual sneakers',
                  img: 'https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/1.webp',
                },
              ].map((shoe) => (
                <Link key={shoe.label} to="/category/fashion" className="group block">
                  <div className="bg-[#f7f7f7] aspect-square p-2 rounded-xs flex items-center justify-center mb-1">
                    <img
                      src={shoe.img}
                      alt={shoe.label}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <p className="text-[11px] text-[#0f1111] truncate">{shoe.label}</p>
                </Link>
              ))}
            </div>
          </div>
          <Link to="/category/fashion" className="text-xs font-medium amz-link">
            See more men&apos;s styles
          </Link>
        </div>

        {/* Card 4: Sign in & Promo */}
        <div className="flex flex-col gap-4">
          <div className="bg-white p-5 shadow-xs">
            {user ? (
              <>
                <h2 className="text-lg font-bold text-[#0f1111] mb-2">
                  Welcome back, {user.name.split(' ')[0]}
                </h2>
                <p className="text-xs text-[#565959] mb-4">
                  Prime Member • Free Next-Day Delivery active
                </p>
                <div className="flex gap-2">
                  <Link
                    to="/orders"
                    className="flex-1 py-2 text-center text-xs amz-btn-primary"
                  >
                    Your Orders
                  </Link>
                  <Link
                    to="/wishlist"
                    className="flex-1 py-2 text-center text-xs border border-gray-300 rounded-full hover:bg-gray-50 font-medium"
                  >
                    Wish List
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-lg font-bold text-[#0f1111] mb-3">
                  Sign in for the best experience
                </h2>
                <button
                  type="button"
                  onClick={() => setSignInModalOpen(true)}
                  className="w-full py-2 text-xs amz-btn-primary cursor-pointer"
                >
                  Sign in securely
                </button>
              </>
            )}
          </div>

          <div className="bg-[#00a8e1] text-white p-5 flex-1 flex flex-col justify-between shadow-xs rounded-xs overflow-hidden">
            <div>
              <p className="text-xs font-bold tracking-tight opacity-90 mb-1">
                amazon <span className="font-normal">essentials</span>
              </p>
              <h3 className="text-base font-bold leading-snug mb-1">
                Everyday Tech &amp; Home Supplies
              </h3>
              <Link
                to="/search?deals=true"
                className="text-xs font-semibold underline hover:text-gray-100"
              >
                Shop now &rsaquo;
              </Link>
            </div>
            <div className="mt-3 flex items-center justify-center bg-white/15 rounded-xs p-2 h-28">
              <img
                src="https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/1.webp"
                alt="Home & Kitchen Essentials"
                className="max-h-full max-w-full object-contain drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Today's Deals Horizontal Carousel */}
      <section className="mx-4 mb-6 bg-white p-5 shadow-xs relative">
        <div className="flex items-baseline justify-between mb-4">
          <div className="flex items-baseline gap-3">
            <h2 className="text-xl font-bold text-[#0f1111]">Today&apos;s Deals</h2>
            <Link to="/search?deals=true" className="text-xs font-medium amz-link">
              See all deals
            </Link>
          </div>
          <div className="hidden sm:flex gap-1.5">
            <button
              type="button"
              onClick={() => scrollDeals('left')}
              aria-label="Scroll left"
              className="p-1.5 border border-gray-300 rounded-sm hover:bg-gray-100 cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollDeals('right')}
              aria-label="Scroll right"
              className="p-1.5 border border-gray-300 rounded-sm hover:bg-gray-100 cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={dealsScrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar pb-2"
        >
          {dealProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="w-48 sm:w-52 shrink-0 group flex flex-col"
            >
              <div className="bg-[#f7f7f7] h-44 rounded-xs p-3 flex items-center justify-center mb-2.5">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform mix-blend-multiply"
                />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-[#cc0c39] text-white text-[11px] font-bold px-2 py-0.5 rounded-xs">
                  Up to {product.dealPercentage}% off
                </span>
                <span className="text-[11px] font-bold text-[#cc0c39]">Limited time deal</span>
              </div>
              <div className="flex items-baseline gap-1.5 mb-1">
                <PriceDisplay price={product.price} size="sm" />
                {product.originalPrice && (
                  <span className="text-xs text-[#565959] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#0f1111] group-hover:text-[#c7511f] line-clamp-2">
                {product.title}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Shop by Category Strip */}
      <section className="mx-4 mb-6 bg-white p-5 shadow-xs">
        <h2 className="text-xl font-bold text-[#0f1111] mb-4">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group flex flex-col items-center text-center"
            >
              <div className="w-full aspect-square rounded-full overflow-hidden bg-[#f7f7f7] border border-gray-100 mb-2 p-1">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="text-xs font-medium text-[#0f1111] group-hover:text-[#c7511f]">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="mx-4 mb-6">
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-xl font-bold text-[#0f1111]">Best Sellers & Top Picks</h2>
          <Link to="/search" className="text-xs font-medium amz-link">
            Explore all products
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Browsing History */}
      {browsingHistory.length > 0 && (
        <section className="mx-4 bg-white p-5 shadow-xs">
          <h2 className="text-lg font-bold text-[#0f1111] mb-3">
            Inspired by your browsing history
          </h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1">
            {browsingHistory.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="w-36 shrink-0 group"
              >
                <div className="bg-[#f7f7f7] h-32 rounded-xs p-2 flex items-center justify-center mb-1.5">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform mix-blend-multiply"
                  />
                </div>
                <p className="text-xs text-[#007185] group-hover:text-[#c7511f] line-clamp-2 mb-0.5">
                  {item.title}
                </p>
                <PriceDisplay price={item.price} size="sm" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
