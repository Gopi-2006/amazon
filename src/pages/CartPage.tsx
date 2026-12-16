import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PrimeBadge } from '../components/common/PrimeBadge';
import { PriceDisplay } from '../components/common/PriceDisplay';

export const CartPage: React.FC = () => {
  const {
    cart,
    savedForLater,
    cartCount,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    toggleCartGift,
    saveForLater,
    moveToCartFromSaved,
    removeFromSaved,
    formatPrice,
  } = useStore();
  const navigate = useNavigate();

  return (
    <main className="max-w-[1440px] mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Cart Items + Saved for Later */}
        <div className="lg:col-span-9 space-y-5">
          <div className="bg-white p-5 sm:p-6 shadow-xs">
            <div className="flex items-baseline justify-between border-b border-gray-200 pb-3 mb-4">
              <h1 className="text-2xl font-medium text-[#0f1111]">
                {cart.length === 0 ? 'Your Amazon Cart is empty.' : 'Shopping Cart'}
              </h1>
              {cart.length > 0 && (
                <span className="text-xs text-[#565959] hidden sm:inline">Price</span>
              )}
            </div>

            {cart.length === 0 ? (
              <div className="py-8 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-[#f0f2f2] flex items-center justify-center text-gray-400 shrink-0">
                  <ShoppingCart size={40} />
                </div>
                <div>
                  <p className="text-sm text-[#565959] mb-3">
                    Your Shopping Cart lives to serve. Give it purpose — fill it with
                    electronics, home essentials, books, and more.
                  </p>
                  <Link
                    to="/search?deals=true"
                    className="inline-block px-5 py-2 text-xs amz-btn-primary"
                  >
                    Shop today&apos;s deals
                  </Link>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {cart.map((item) => {
                  const variantObj = item.product.variants?.options.find(
                    (o) => o.label === item.selectedVariant
                  );
                  const unitPrice = item.product.price + (variantObj?.priceDelta ?? 0);

                  return (
                    <div
                      key={`${item.product.id}-${item.selectedVariant ?? 'default'}`}
                      className="py-4 flex flex-col sm:flex-row gap-4"
                    >
                      <Link
                        to={`/product/${item.product.id}`}
                        className="w-32 h-32 bg-[#f7f7f7] p-2 rounded-xs flex items-center justify-center shrink-0"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="max-h-full max-w-full object-contain mix-blend-multiply"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex justify-between gap-4">
                          <Link
                            to={`/product/${item.product.id}`}
                            className="text-base font-medium text-[#0f1111] hover:text-[#c7511f] line-clamp-2"
                          >
                            {item.product.title}
                          </Link>
                          <div className="shrink-0 hidden sm:block">
                            <PriceDisplay price={unitPrice * item.quantity} size="md" />
                          </div>
                        </div>

                        <p className="text-xs text-[#007600] font-medium">In Stock</p>

                        {item.product.isPrime && (
                          <div className="flex items-center gap-1.5">
                            <PrimeBadge />
                            <span className="text-xs text-[#565959]">
                              FREE delivery {item.product.deliveryDate}
                            </span>
                          </div>
                        )}

                        {item.selectedVariant && (
                          <p className="text-xs text-[#565959]">
                            Option: <span className="font-bold text-[#0f1111]">{item.selectedVariant}</span>
                          </p>
                        )}

                        <label className="inline-flex items-center gap-1.5 text-xs text-[#0f1111] pt-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(item.isGift)}
                            onChange={() =>
                              toggleCartGift(item.product.id, item.selectedVariant)
                            }
                            className="accent-[#007185]"
                          />
                          This is a gift
                        </label>

                        {/* Mobile price */}
                        <div className="sm:hidden pt-1">
                          <PriceDisplay price={unitPrice * item.quantity} size="md" />
                        </div>

                        {/* Actions row */}
                        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
                          <select
                            aria-label="Quantity"
                            value={item.quantity}
                            onChange={(e) =>
                              updateCartQuantity(
                                item.product.id,
                                Number(e.target.value),
                                item.selectedVariant
                              )
                            }
                            className="bg-[#f0f2f2] border border-gray-300 rounded-md px-2.5 py-1 shadow-2xs outline-none cursor-pointer"
                          >
                            <option value={0}>0 (Delete)</option>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                              <option key={n} value={n}>
                                Qty: {n}
                              </option>
                            ))}
                          </select>

                          <span className="text-gray-300">|</span>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.product.id, item.selectedVariant)
                            }
                            className="amz-link cursor-pointer"
                          >
                            Delete
                          </button>

                          <span className="text-gray-300">|</span>
                          <button
                            type="button"
                            onClick={() =>
                              saveForLater(item.product.id, item.selectedVariant)
                            }
                            className="amz-link cursor-pointer"
                          >
                            Save for later
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {cart.length > 0 && (
              <div className="border-t border-gray-200 pt-3 text-right text-lg">
                Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'}):{' '}
                <span className="font-bold">{formatPrice(cartSubtotal)}</span>
              </div>
            )}
          </div>

          {/* Saved for Later */}
          {savedForLater.length > 0 && (
            <div className="bg-white p-5 sm:p-6 shadow-xs">
              <h2 className="text-xl font-bold text-[#0f1111] border-b border-gray-200 pb-3 mb-4">
                Saved for later ({savedForLater.length}{' '}
                {savedForLater.length === 1 ? 'item' : 'items'})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {savedForLater.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedVariant ?? 'default'}`}
                    className="border border-gray-200 rounded-sm p-3.5 flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        to={`/product/${item.product.id}`}
                        className="block bg-[#f7f7f7] h-40 p-2 rounded-xs flex items-center justify-center mb-2"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="max-h-full max-w-full object-contain mix-blend-multiply"
                        />
                      </Link>
                      <Link
                        to={`/product/${item.product.id}`}
                        className="text-sm font-medium text-[#0f1111] hover:text-[#c7511f] line-clamp-2 mb-1"
                      >
                        {item.product.title}
                      </Link>
                      <PriceDisplay price={item.product.price} size="sm" />
                      <p className="text-xs text-[#007600] mt-1 mb-3">In Stock</p>
                    </div>
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          moveToCartFromSaved(item.product.id, item.selectedVariant)
                        }
                        className="w-full py-1.5 text-xs border border-gray-300 rounded-full hover:bg-gray-50 font-medium cursor-pointer"
                      >
                        Move to cart
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromSaved(item.product.id, item.selectedVariant)
                        }
                        className="w-full text-center text-xs amz-link cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Subtotal & Proceed to Checkout */}
        <aside className="lg:col-span-3 bg-white p-5 shadow-xs space-y-4">
          {cart.length > 0 ? (
            <>
              <div className="flex items-start gap-2 text-xs text-[#067d62]">
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                <span>
                  Your order qualifies for <span className="font-bold">FREE Shipping</span>.
                  Choose this option at checkout.
                </span>
              </div>

              <div className="text-lg">
                Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'}):{' '}
                <div className="font-bold text-xl">{formatPrice(cartSubtotal)}</div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full py-2.5 text-sm amz-btn-primary cursor-pointer"
              >
                Proceed to checkout
              </button>
            </>
          ) : (
            <div className="text-xs text-[#565959] space-y-2">
              <p className="font-bold text-sm text-[#0f1111]">No items selected</p>
              <p>Add items to your cart to proceed to checkout.</p>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
};
