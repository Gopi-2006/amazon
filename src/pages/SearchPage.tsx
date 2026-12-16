import React, { useMemo, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/common/ProductCard';
import { RatingStars } from '../components/common/RatingStars';
import { PrimeBadge } from '../components/common/PrimeBadge';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const SearchPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const catParam = slug ?? searchParams.get('cat') ?? 'all';
  const dealsOnlyParam = searchParams.get('deals') === 'true';

  const [selectedCategory, setSelectedCategory] = useState<string>(catParam);
  const [minRating, setMinRating] = useState<number>(0);
  const [priceRange, setPriceRange] = useState<[number, number] | null>(null);
  const [primeOnly, setPrimeOnly] = useState<boolean>(false);
  const [dealsOnly, setDealsOnly] = useState<boolean>(dealsOnlyParam);
  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'featured'
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL param changes
  React.useEffect(() => {
    setSelectedCategory(slug ?? searchParams.get('cat') ?? 'all');
    setDealsOnly(searchParams.get('deals') === 'true');
  }, [slug, searchParams]);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating);
    }

    if (priceRange) {
      list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    }

    if (primeOnly) {
      list = list.filter((p) => p.isPrime);
    }

    if (dealsOnly) {
      list = list.filter((p) => (p.dealPercentage ?? 0) > 0);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [query, selectedCategory, minRating, priceRange, primeOnly, dealsOnly, sortBy]);

  const activeCategoryName =
    selectedCategory === 'all'
      ? dealsOnly
        ? "Today's Deals"
        : 'All Departments'
      : CATEGORIES.find((c) => c.slug === selectedCategory)?.name ?? 'Department';

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setMinRating(0);
    setPriceRange(null);
    setPrimeOnly(false);
    setDealsOnly(false);
    if (query) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  };

  const SidebarContent = () => (
    <div className="space-y-6 text-sm text-[#0f1111]">
      {/* Prime */}
      <div>
        <h3 className="font-bold text-xs uppercase tracking-wider mb-2">Delivery</h3>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={primeOnly}
            onChange={(e) => setPrimeOnly(e.target.checked)}
            className="accent-[#007185] w-4 h-4"
          />
          <PrimeBadge />
          <span className="text-xs">Eligible</span>
        </label>
      </div>

      {/* Deals */}
      <div>
        <h3 className="font-bold text-xs uppercase tracking-wider mb-2">Deals & Discounts</h3>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={dealsOnly}
            onChange={(e) => setDealsOnly(e.target.checked)}
            className="accent-[#007185] w-4 h-4"
          />
          <span className="text-xs">Today&apos;s Deals</span>
        </label>
      </div>

      {/* Department */}
      <div>
        <h3 className="font-bold text-xs uppercase tracking-wider mb-2">Department</h3>
        <ul className="space-y-1.5 text-xs">
          <li>
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`hover:text-[#c7511f] cursor-pointer ${
                selectedCategory === 'all' ? 'font-bold text-[#c7511f]' : ''
              }`}
            >
              All Departments
            </button>
          </li>
          {CATEGORIES.map((cat) => (
            <li key={cat.slug}>
              <button
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`hover:text-[#c7511f] text-left cursor-pointer ${
                  selectedCategory === cat.slug ? 'font-bold text-[#c7511f]' : ''
                }`}
              >
                {cat.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Customer Review */}
      <div>
        <h3 className="font-bold text-xs uppercase tracking-wider mb-2">Customer Review</h3>
        <ul className="space-y-1.5">
          {[4, 3, 2].map((stars) => (
            <li key={stars}>
              <button
                type="button"
                onClick={() => setMinRating(minRating === stars ? 0 : stars)}
                className={`flex items-center gap-1.5 text-xs hover:text-[#c7511f] cursor-pointer ${
                  minRating === stars ? 'font-bold text-[#c7511f]' : ''
                }`}
              >
                <RatingStars rating={stars} />
                <span>&amp; Up</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-bold text-xs uppercase tracking-wider mb-2">Price</h3>
        <ul className="space-y-1.5 text-xs">
          {[
            { label: 'Under $25', range: [0, 25] as [number, number] },
            { label: '$25 to $100', range: [25, 100] as [number, number] },
            { label: '$100 to $500', range: [100, 500] as [number, number] },
            { label: '$500 & Above', range: [500, 10000] as [number, number] },
          ].map((opt) => {
            const active =
              priceRange &&
              priceRange[0] === opt.range[0] &&
              priceRange[1] === opt.range[1];
            return (
              <li key={opt.label}>
                <button
                  type="button"
                  onClick={() => setPriceRange(active ? null : opt.range)}
                  className={`hover:text-[#c7511f] cursor-pointer ${
                    active ? 'font-bold text-[#c7511f]' : ''
                  }`}
                >
                  {opt.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="text-xs amz-link font-medium cursor-pointer"
      >
        Clear all filters
      </button>
    </div>
  );

  return (
    <main className="bg-white min-h-[70vh]">
      {/* Top Results Summary Bar */}
      <div className="border-b border-gray-200 px-4 md:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 bg-white shadow-2xs">
        <div className="text-xs sm:text-sm text-[#0f1111]">
          <span>
            1-{filteredProducts.length} of {filteredProducts.length} results
          </span>
          {query && (
            <span>
              {' '}
              for <span className="font-bold text-[#c7511f]">&ldquo;{query}&rdquo;</span>
            </span>
          )}
          <span className="text-[#565959]"> in {activeCategoryName}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-md text-xs font-medium bg-[#f0f2f2] cursor-pointer"
          >
            <SlidersHorizontal size={14} /> Filters
          </button>

          <label className="flex items-center gap-1.5 text-xs">
            <span className="text-[#565959] hidden sm:inline">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-[#f0f2f2] border border-gray-300 rounded-md px-2.5 py-1 text-xs font-medium outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Avg. Customer Review</option>
            </select>
          </label>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-4 md:px-6 py-5 flex gap-6">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0 border-r border-gray-200 pr-4">
          <SidebarContent />
        </aside>

        {/* Results Grid */}
        <div className="flex-1 min-w-0">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 border border-gray-200 rounded-md bg-gray-50">
              <p className="text-lg font-bold text-[#0f1111] mb-2">
                No results found
              </p>
              <p className="text-sm text-[#565959] mb-4">
                Try checking your spelling or using more general terms.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-5 py-2 text-xs amz-btn-primary cursor-pointer"
              >
                Reset Filters
              </button>
              <div className="mt-4">
                <Link to="/" className="text-xs amz-link">
                  Return to Amazon Home
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-72 bg-white h-full z-10 p-5 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-200">
              <h3 className="font-bold text-base">Filters</h3>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}
    </main>
  );
};
