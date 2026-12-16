import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, CheckCircle2, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Order, ShippingAddress } from '../types';

export const CheckoutPage: React.FC = () => {
  const { cart, cartCount, cartSubtotal, location, user, placeOrder, formatPrice } = useStore();

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: user?.name ?? 'Alex Mercer',
    street: '350 Fifth Avenue, Apt 42B',
    city: location.city,
    state: 'NY',
    zip: location.zip,
    country: 'United States',
    phone: '(212) 555-0194',
  });

  const [paymentMethod, setPaymentMethod] = useState('Visa ending in 4242');
  const [shippingOption, setShippingOption] = useState<'free' | 'express'>('free');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const shippingCost = shippingOption === 'express' ? 9.99 : 0;
  const discount = promoApplied ? cartSubtotal * 0.1 : 0;
  const estimatedTax = (cartSubtotal - discount) * 0.08;
  const orderTotal = Math.max(0, cartSubtotal - discount + shippingCost + estimatedTax);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AMAZON10') {
      setPromoApplied(true);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const order = placeOrder(address, paymentMethod, Number(orderTotal.toFixed(2)));
    setPlacedOrder(order);
  };

  if (placedOrder) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white p-6 sm:p-8 rounded-md shadow-xs border border-gray-200 space-y-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={28} className="text-[#067d62] shrink-0 mt-0.5" />
            <div>
              <h1 className="text-2xl font-bold text-[#067d62]">
                Order placed, thank you!
              </h1>
              <p className="text-sm text-[#0f1111] mt-1">
                Confirmation will be sent to your email. Order #{' '}
                <span className="font-bold">{placedOrder.id}</span>
              </p>
            </div>
          </div>

          <div className="bg-[#f7f7f7] p-4 rounded-sm border border-gray-200 text-sm space-y-1">
            <p className="font-bold text-[#0f1111] flex items-center gap-2">
              <Truck size={16} className="text-[#007185]" />
              Estimated delivery: Tomorrow, Dec 16
            </p>
            <p className="text-xs text-[#565959]">
              Shipping to {placedOrder.shippingAddress.fullName},{' '}
              {placedOrder.shippingAddress.street}, {placedOrder.shippingAddress.city}{' '}
              {placedOrder.shippingAddress.zip}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/orders" className="px-5 py-2 text-xs amz-btn-primary">
              Review or edit your order
            </Link>
            <Link
              to="/"
              className="px-5 py-2 text-xs border border-gray-300 rounded-full hover:bg-gray-50 font-medium"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-12 text-center">
        <div className="bg-white p-8 rounded-md shadow-xs">
          <h1 className="text-xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-sm text-[#565959] mb-4">
            Add items to your cart before checking out.
          </p>
          <Link to="/" className="inline-block px-6 py-2 text-xs amz-btn-primary">
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white min-h-screen pb-14">
      {/* Focused Checkout Top Bar */}
      <div className="bg-[#f7f7f7] border-b border-gray-200 py-4 px-4 mb-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-baseline">
            <span className="text-xl font-extrabold tracking-tight text-[#0f1111]">
              amazon
            </span>
            <span className="text-xs font-semibold text-[#ff9900]">.com</span>
          </Link>
          <h1 className="text-lg sm:text-2xl font-medium text-[#0f1111]">
            Checkout (<Link to="/cart" className="amz-link">{cartCount} items</Link>)
          </h1>
          <Lock size={18} className="text-gray-500" />
        </div>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Steps 1, 2, 3 */}
        <div className="lg:col-span-8 space-y-6">
          {/* Step 1: Shipping Address */}
          <section className="border border-gray-300 rounded-md p-5 space-y-4">
            <h2 className="text-base font-bold text-[#0f1111]">
              1 &nbsp; Shipping address
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="block text-xs font-bold mb-1">Full name</label>
                <input
                  type="text"
                  required
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Phone number</label>
                <input
                  type="text"
                  required
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">Street address</label>
                <input
                  type="text"
                  required
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">City</label>
                <input
                  type="text"
                  required
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold mb-1">State</label>
                  <input
                    type="text"
                    required
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">ZIP Code</label>
                  <input
                    type="text"
                    required
                    value={address.zip}
                    onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-xs"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Step 2: Payment Method */}
          <section className="border border-gray-300 rounded-md p-5 space-y-3">
            <h2 className="text-base font-bold text-[#0f1111]">
              2 &nbsp; Payment method
            </h2>
            <div className="space-y-2 text-sm">
              {[
                'Visa ending in 4242',
                'Amazon Prime Rewards Visa ending in 8819',
                'Cash on Delivery (COD)',
              ].map((method) => (
                <label
                  key={method}
                  className={`flex items-center gap-2.5 p-3 border rounded-sm cursor-pointer ${
                    paymentMethod === method
                      ? 'border-[#e77600] bg-[#fef8f2]'
                      : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="accent-[#007185]"
                  />
                  <span className="font-medium">{method}</span>
                </label>
              ))}
            </div>

            {/* Promo code */}
            <div className="pt-2 border-t border-gray-200">
              <p className="text-xs font-bold mb-1.5">
                Add a gift card or promotional code (try <code className="bg-gray-100 px-1">AMAZON10</code>)
              </p>
              <div className="flex gap-2 max-w-xs">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 px-3 py-1.5 border border-gray-300 rounded-xs text-xs"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-3 py-1.5 border border-gray-300 rounded-md text-xs font-medium hover:bg-gray-50 cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <p className="text-xs text-[#067d62] font-medium mt-1">
                  10% promotional discount applied!
                </p>
              )}
            </div>
          </section>

          {/* Step 3: Review Items & Shipping */}
          <section className="border border-gray-300 rounded-md p-5 space-y-4">
            <h2 className="text-base font-bold text-[#0f1111]">
              3 &nbsp; Review items and shipping
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label
                className={`p-3 border rounded-sm cursor-pointer ${
                  shippingOption === 'free'
                    ? 'border-[#e77600] bg-[#fef8f2]'
                    : 'border-gray-200'
                }`}
              >
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingOption === 'free'}
                  onChange={() => setShippingOption('free')}
                  className="mr-2 accent-[#007185]"
                />
                <span className="font-bold text-[#007600]">FREE Prime Delivery</span>
                <p className="text-[#565959] ml-5 mt-0.5">Arrives Tomorrow, Dec 16</p>
              </label>

              <label
                className={`p-3 border rounded-sm cursor-pointer ${
                  shippingOption === 'express'
                    ? 'border-[#e77600] bg-[#fef8f2]'
                    : 'border-gray-200'
                }`}
              >
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingOption === 'express'}
                  onChange={() => setShippingOption('express')}
                  className="mr-2 accent-[#007185]"
                />
                <span className="font-bold">Same-Day Priority ({formatPrice(9.99)})</span>
                <p className="text-[#565959] ml-5 mt-0.5">Arrives Today by 9 PM</p>
              </label>
            </div>

            <div className="divide-y divide-gray-200">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedVariant ?? 'def'}`}
                  className="py-3 flex gap-3 items-center"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-16 h-16 object-contain bg-[#f7f7f7] p-1 rounded-xs shrink-0"
                  />
                  <div className="flex-1 min-w-0 text-xs">
                    <p className="font-bold text-[#0f1111] line-clamp-1">
                      {item.product.title}
                    </p>
                    <p className="text-[#b12704] font-bold mt-0.5">
                      {formatPrice(item.product.price)} × {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-4 border border-gray-300 rounded-md p-5 space-y-4 sticky top-6 bg-white">
          <button
            type="submit"
            className="w-full py-2.5 text-sm amz-btn-primary cursor-pointer"
          >
            Place your order
          </button>

          <p className="text-[11px] text-[#565959] text-center leading-snug border-b border-gray-200 pb-3">
            By placing your order, you agree to Amazon&apos;s privacy notice and conditions of use.
          </p>

          <h3 className="text-base font-bold text-[#0f1111]">Order Summary</h3>

          <div className="space-y-1.5 text-xs text-[#0f1111]">
            <div className="flex justify-between">
              <span>Items ({cartCount}):</span>
              <span>{formatPrice(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping &amp; handling:</span>
              <span>{formatPrice(shippingCost)}</span>
            </div>
            {promoApplied && (
              <div className="flex justify-between text-[#067d62] font-medium">
                <span>Promo (AMAZON10):</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Estimated tax to be collected:</span>
              <span>{formatPrice(estimatedTax)}</span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-[#b12704]">
            <span>Order total:</span>
            <span>{formatPrice(orderTotal)}</span>
          </div>
        </aside>
      </form>
    </main>
  );
};
