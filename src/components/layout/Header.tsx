import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Search,
  ShoppingCart,
  Menu,
  ChevronDown,
  X,
  User,
  ChevronRight,
  Heart,
  Package,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES, PRODUCTS } from '../../data/products';
import { COUNTRIES } from '../../data/countries';

export const Header: React.FC = () => {
  const {
    cartCount,
    user,
    location,
    country,
    setCountry,
    formatPrice,
    setDeliveryLocation,
    signOut,
    setSignInModalOpen,
    wishlist,
  } = useStore();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);

  const [zipInput, setZipInput] = useState(location.zip);
  const [cityInput, setCityInput] = useState(location.city);

  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = searchQuery.trim()
    ? PRODUCTS.filter((p) => {
        const matchesCat = searchCategory === 'all' || p.category === searchCategory;
        const matchesText =
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesText;
      }).slice(0, 6)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (searchCategory !== 'all') params.set('cat', searchCategory);
    navigate(`/search?${params.toString()}`);
  };

  const handleSaveLocation = (e: React.FormEvent) => {
    e.preventDefault();
    setDeliveryLocation({
      city: cityInput.trim() || 'New York',
      zip: zipInput.trim() || '10001',
    });
    setIsLocationModalOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full select-none">
        {/* Top Utility Bar */}
        <div className="bg-[#131921] text-white px-3 md:px-4 py-2 flex items-center gap-2 md:gap-3">
          {/* Logo */}
          <Link
            to="/"
            className="flex flex-col items-start px-2 py-1 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            <div className="flex items-baseline">
              <span className="text-xl md:text-2xl font-extrabold tracking-tight text-white">
                amazon
              </span>
              <span className="text-xs font-semibold text-[#ff9900] ml-0.5">.com</span>
            </div>
            {/* Signature smile curve */}
            <svg
              viewBox="0 0 100 18"
              className="w-20 h-2.5 -mt-1 text-[#ff9900]"
              fill="none"
            >
              <path
                d="M6 4 C 32 18, 68 18, 92 4"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M84 1 L 94 4 L 89 12"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          {/* Deliver to */}
          <button
            type="button"
            onClick={() => setIsLocationModalOpen(true)}
            className="hidden lg:flex items-center gap-1 px-2 py-1 border border-transparent hover:border-white rounded-xs text-left shrink-0 cursor-pointer"
          >
            <MapPin size={17} className="text-white mt-2 shrink-0" />
            <div className="leading-tight">
              <div className="text-[11px] text-[#cccccc]">Deliver to</div>
              <div className="text-xs font-bold text-white">
                {location.city} {location.zip}
              </div>
            </div>
          </button>

          {/* Search Bar */}
          <div ref={searchContainerRef} className="relative flex-1 min-w-0">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center h-10 rounded-md overflow-hidden bg-white focus-within:ring-3 focus-within:ring-[#ff9900]"
            >
              <select
                aria-label="Search category"
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="hidden sm:block h-full bg-[#e6e6e6] hover:bg-[#d4d4d4] text-[#555555] text-xs px-2.5 border-r border-gray-300 outline-none cursor-pointer max-w-[130px] truncate"
              >
                <option value="all">All</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="Search Amazon"
                className="flex-1 h-full px-3 text-sm text-[#0f1111] outline-none placeholder:text-gray-500 min-w-0"
              />

              <button
                type="submit"
                aria-label="Search"
                className="h-full px-3.5 bg-[#febd69] hover:bg-[#f3a847] text-[#131921] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Search size={20} strokeWidth={2.5} />
              </button>
            </form>

            {/* Live Search Autocomplete Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-11 bg-white border border-gray-300 rounded-md shadow-xl z-50 overflow-hidden">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setShowSuggestions(false);
                      setSearchQuery(item.title);
                      navigate(`/product/${item.id}`);
                    }}
                    className="w-full px-3.5 py-2.5 flex items-center gap-3 hover:bg-gray-100 text-left border-b border-gray-100 last:border-b-0 cursor-pointer"
                  >
                    <Search size={14} className="text-gray-400 shrink-0" />
                    <img
                      src={item.images[0]}
                      alt=""
                      className="w-8 h-8 object-contain shrink-0 bg-gray-50 rounded-xs"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-[#0f1111] font-medium truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#007185]">in {item.categoryLabel}</p>
                    </div>
                    <span className="text-xs font-bold text-[#0f1111] shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Country / Currency Selector */}
          <div className="hidden md:flex items-center px-1.5 py-1 border border-transparent hover:border-white rounded-xs shrink-0">
            <span className="text-base mr-1" aria-hidden="true">
              {country.flag}
            </span>
            <select
              aria-label="Select country and currency"
              value={country.code}
              onChange={(e) => {
                const next = COUNTRIES.find((c) => c.code === e.target.value);
                setCountry(e.target.value);
                if (next) {
                  setCityInput(next.defaultCity);
                  setZipInput(next.defaultZip);
                }
              }}
              className="bg-[#131921] text-white text-xs font-bold outline-none cursor-pointer"
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code} className="bg-[#131921] text-white">
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Account & Lists */}
          <div
            className="relative"
            onMouseEnter={() => setIsAccountDropdownOpen(true)}
            onMouseLeave={() => setIsAccountDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => (user ? navigate('/orders') : setSignInModalOpen(true))}
              className="hidden md:flex flex-col items-start px-2 py-1 border border-transparent hover:border-white rounded-xs leading-tight shrink-0 cursor-pointer"
            >
              <span className="text-[11px] text-[#cccccc]">
                Hello, {user ? user.name.split(' ')[0] : 'sign in'}
              </span>
              <span className="text-xs font-bold text-white flex items-center gap-0.5">
                Account & Lists <ChevronDown size={13} />
              </span>
            </button>

            {isAccountDropdownOpen && (
              <div className="absolute right-0 top-full w-64 bg-white text-[#0f1111] rounded-md shadow-2xl border border-gray-200 p-4 z-50">
                {!user ? (
                  <div className="pb-3 mb-3 border-b border-gray-200 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAccountDropdownOpen(false);
                        setSignInModalOpen(true);
                      }}
                      className="w-full py-1.5 text-xs amz-btn-primary cursor-pointer"
                    >
                      Sign in
                    </button>
                    <p className="text-[11px] text-gray-500 mt-1.5">
                      New customer?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setIsAccountDropdownOpen(false);
                          setSignInModalOpen(true);
                        }}
                        className="amz-link cursor-pointer"
                      >
                        Start here.
                      </button>
                    </p>
                  </div>
                ) : (
                  <div className="pb-3 mb-3 border-b border-gray-200 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold">{user.name}</p>
                      <p className="text-[11px] text-gray-500">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={signOut}
                      className="text-xs amz-link cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
                <div className="space-y-2 text-xs">
                  <Link
                    to="/orders"
                    onClick={() => setIsAccountDropdownOpen(false)}
                    className="flex items-center gap-2 hover:text-[#c7511f]"
                  >
                    <Package size={14} /> Your Orders
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setIsAccountDropdownOpen(false)}
                    className="flex items-center gap-2 hover:text-[#c7511f]"
                  >
                    <Heart size={14} /> Your Wish List ({wishlist.length})
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Returns & Orders */}
          <Link
            to="/orders"
            className="hidden sm:flex flex-col items-start px-2 py-1 border border-transparent hover:border-white rounded-xs leading-tight shrink-0"
          >
            <span className="text-[11px] text-[#cccccc]">Returns</span>
            <span className="text-xs font-bold text-white">& Orders</span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="flex items-end gap-1 px-2 py-1 border border-transparent hover:border-white rounded-xs shrink-0 relative"
          >
            <div className="relative">
              <ShoppingCart size={28} strokeWidth={1.8} />
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-[#131921] text-[#f08804] text-xs font-extrabold px-1 rounded-full leading-none">
                {cartCount}
              </span>
            </div>
            <span className="hidden sm:inline text-xs font-bold pb-0.5">Cart</span>
          </Link>
        </div>

        {/* Secondary Sub-Nav */}
        <nav className="bg-[#232f3e] text-white px-3 md:px-4 h-10 flex items-center gap-1 overflow-x-auto no-scrollbar text-[13px] font-medium">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-1 px-2 py-1.5 border border-transparent hover:border-white rounded-xs font-bold shrink-0 cursor-pointer"
          >
            <Menu size={18} />
            All
          </button>

          <Link
            to="/search?deals=true"
            className="px-2.5 py-1.5 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            Today&apos;s Deals
          </Link>
          <Link
            to="/category/electronics"
            className="px-2.5 py-1.5 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            Electronics
          </Link>
          <Link
            to="/category/computers"
            className="px-2.5 py-1.5 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            Computers
          </Link>
          <Link
            to="/category/home"
            className="px-2.5 py-1.5 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            Home & Kitchen
          </Link>
          <Link
            to="/category/fashion"
            className="px-2.5 py-1.5 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            Fashion
          </Link>
          <Link
            to="/category/gaming"
            className="px-2.5 py-1.5 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            Gaming
          </Link>
          <Link
            to="/category/books"
            className="px-2.5 py-1.5 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            Books
          </Link>
          <Link
            to="/wishlist"
            className="px-2.5 py-1.5 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            Wish List
          </Link>
          <Link
            to="/orders"
            className="px-2.5 py-1.5 border border-transparent hover:border-white rounded-xs shrink-0"
          >
            Buy Again
          </Link>
        </nav>
      </header>

      {/* Slide-over All Categories Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/65 transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />
          <aside className="relative w-80 max-w-[85vw] bg-white h-full z-10 flex flex-col shadow-2xl overflow-y-auto">
            <div className="bg-[#232f3e] text-white px-6 py-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setIsDrawerOpen(false);
                  if (!user) setSignInModalOpen(true);
                }}
                className="flex items-center gap-2.5 font-bold text-base cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full bg-white text-[#232f3e] flex items-center justify-center">
                  <User size={16} />
                </div>
                Hello, {user ? user.name : 'sign in'}
              </button>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="p-1 text-white hover:text-gray-300 cursor-pointer"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="py-3 divide-y divide-gray-200 text-[#0f1111]">
              <div className="px-6 py-3">
                <h3 className="font-bold text-sm uppercase tracking-wide text-gray-800 mb-2">
                  Trending
                </h3>
                <ul className="space-y-1 text-sm">
                  <li>
                    <Link
                      to="/search?sort=rating"
                      onClick={() => setIsDrawerOpen(false)}
                      className="block py-1.5 hover:bg-gray-100 rounded px-2 -mx-2"
                    >
                      Best Sellers
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/search?deals=true"
                      onClick={() => setIsDrawerOpen(false)}
                      className="block py-1.5 hover:bg-gray-100 rounded px-2 -mx-2"
                    >
                      Today&apos;s Deals
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="px-6 py-3">
                <h3 className="font-bold text-sm uppercase tracking-wide text-gray-800 mb-2">
                  Shop by Department
                </h3>
                <ul className="space-y-1 text-sm">
                  {CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        to={`/category/${cat.slug}`}
                        onClick={() => setIsDrawerOpen(false)}
                        className="flex items-center justify-between py-2 hover:bg-gray-100 rounded px-2 -mx-2"
                      >
                        <span>{cat.name}</span>
                        <ChevronRight size={16} className="text-gray-400" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="px-6 py-3">
                <h3 className="font-bold text-sm uppercase tracking-wide text-gray-800 mb-2">
                  Your Account
                </h3>
                <ul className="space-y-1 text-sm">
                  <li>
                    <Link
                      to="/orders"
                      onClick={() => setIsDrawerOpen(false)}
                      className="block py-1.5 hover:bg-gray-100 rounded px-2 -mx-2"
                    >
                      Your Orders
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/wishlist"
                      onClick={() => setIsDrawerOpen(false)}
                      className="block py-1.5 hover:bg-gray-100 rounded px-2 -mx-2"
                    >
                      Your Wish List
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/cart"
                      onClick={() => setIsDrawerOpen(false)}
                      className="block py-1.5 hover:bg-gray-100 rounded px-2 -mx-2"
                    >
                      Shopping Cart ({cartCount})
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Delivery Location Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm overflow-hidden">
            <div className="bg-[#f0f2f2] px-5 py-3.5 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-bold text-sm text-[#0f1111]">Choose your location</h3>
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(false)}
                className="text-gray-500 hover:text-black cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveLocation} className="p-5 space-y-4">
              <p className="text-xs text-[#565959]">
                Delivery options, prices, and currency update automatically when you change your country.
              </p>
              <div>
                <label className="block text-xs font-bold text-[#0f1111] mb-1">
                  Country / Region
                </label>
                <select
                  value={country.code}
                  onChange={(e) => {
                    const next = COUNTRIES.find((c) => c.code === e.target.value);
                    setCountry(e.target.value);
                    if (next) {
                      setCityInput(next.defaultCity);
                      setZipInput(next.defaultZip);
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm text-sm bg-white focus:ring-2 focus:ring-[#ff9900] outline-none"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name} ({c.symbol} {c.currencyCode})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0f1111] mb-1">
                  City
                </label>
                <input
                  type="text"
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm text-sm focus:ring-2 focus:ring-[#ff9900] outline-none"
                  placeholder="e.g. Seattle"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0f1111] mb-1">
                  ZIP / Postal Code
                </label>
                <input
                  type="text"
                  value={zipInput}
                  onChange={(e) => setZipInput(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm text-sm focus:ring-2 focus:ring-[#ff9900] outline-none"
                  placeholder="e.g. 98101"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 text-sm amz-btn-primary cursor-pointer"
              >
                Apply
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
