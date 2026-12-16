import React from 'react';
import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { COUNTRIES } from '../../data/countries';

export const Footer: React.FC = () => {
  const { country, setCountry } = useStore();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-auto text-white select-none">
      {/* Back to top */}
      <button
        type="button"
        onClick={scrollToTop}
        className="w-full py-3.5 bg-[#37475a] hover:bg-[#485769] text-xs font-medium text-white text-center transition-colors cursor-pointer"
      >
        Back to top
      </button>

      {/* Main Directory */}
      <div className="bg-[#232f3e] py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          <div>
            <h4 className="font-bold text-sm mb-3">Get to Know Us</h4>
            <ul className="space-y-2 text-[#dddddd]">
              <li><Link to="/" className="hover:underline">Careers</Link></li>
              <li><Link to="/" className="hover:underline">Amazon Newsletter</Link></li>
              <li><Link to="/" className="hover:underline">About Amazon</Link></li>
              <li><Link to="/" className="hover:underline">Sustainability</Link></li>
              <li><Link to="/" className="hover:underline">Investor Relations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-3">Make Money with Us</h4>
            <ul className="space-y-2 text-[#dddddd]">
              <li><Link to="/" className="hover:underline">Sell products on Amazon</Link></li>
              <li><Link to="/" className="hover:underline">Sell apps on Amazon</Link></li>
              <li><Link to="/" className="hover:underline">Supply to Amazon</Link></li>
              <li><Link to="/" className="hover:underline">Become an Affiliate</Link></li>
              <li><Link to="/" className="hover:underline">Advertise Your Products</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-3">Amazon Payment Products</h4>
            <ul className="space-y-2 text-[#dddddd]">
              <li><Link to="/" className="hover:underline">Amazon Visa</Link></li>
              <li><Link to="/" className="hover:underline">Amazon Store Card</Link></li>
              <li><Link to="/" className="hover:underline">Shop with Points</Link></li>
              <li><Link to="/" className="hover:underline">Reload Your Balance</Link></li>
              <li><Link to="/" className="hover:underline">Gift Cards</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-3">Let Us Help You</h4>
            <ul className="space-y-2 text-[#dddddd]">
              <li><Link to="/orders" className="hover:underline">Your Account</Link></li>
              <li><Link to="/orders" className="hover:underline">Your Orders</Link></li>
              <li><Link to="/wishlist" className="hover:underline">Your Wish List</Link></li>
              <li><Link to="/cart" className="hover:underline">Shopping Cart</Link></li>
              <li><Link to="/search?deals=true" className="hover:underline">Today&apos;s Deals</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Logo & Locale */}
      <div className="bg-[#232f3e] border-t border-[#3a4553] py-6 px-6">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-6">
          <Link to="/" className="flex items-baseline">
            <span className="text-xl font-extrabold tracking-tight text-white">amazon</span>
            <span className="text-xs font-semibold text-[#ff9900] ml-0.5">.com</span>
          </Link>
          <div className="flex items-center gap-2 border border-[#848688] rounded-xs px-3 py-1.5 text-xs text-[#cccccc]">
            <Globe size={14} />
            <span>English</span>
          </div>
          <div className="border border-[#848688] rounded-xs px-3 py-1.5 text-xs text-[#cccccc]">
            {country.symbol} {country.currencyCode}
          </div>
          <select
            aria-label="Footer country selector"
            value={country.code}
            onChange={(e) => setCountry(e.target.value)}
            className="bg-[#232f3e] border border-[#848688] rounded-xs px-3 py-1.5 text-xs text-[#cccccc] outline-none cursor-pointer"
          >
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Legal Strip */}
      <div className="bg-[#131921] py-6 px-6 text-center text-[11px] text-[#cccccc] space-y-1.5">
        <div className="flex flex-wrap justify-center gap-4">
          <span className="hover:underline cursor-pointer">Conditions of Use</span>
          <span className="hover:underline cursor-pointer">Privacy Notice</span>
          <span className="hover:underline cursor-pointer">Consumer Health Data Privacy Disclosure</span>
          <span className="hover:underline cursor-pointer">Your Ads Privacy Choices</span>
        </div>
        <p>© 1996-2026, Amazon.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
};
