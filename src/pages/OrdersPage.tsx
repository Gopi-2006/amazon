import React from 'react';
import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export const OrdersPage: React.FC = () => {
  const { orders, addToCart, formatPrice } = useStore();

  return (
    <main className="bg-white min-h-[70vh] py-6 px-4">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex items-baseline justify-between border-b border-gray-200 pb-3">
          <h1 className="text-2xl font-medium text-[#0f1111]">Your Orders</h1>
          <span className="text-xs text-[#565959]">{orders.length} orders placed</span>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-14 border border-gray-200 rounded-md">
            <Package size={40} className="mx-auto text-gray-400 mb-3" />
            <p className="text-base font-medium mb-2">You have not placed any orders yet.</p>
            <Link to="/" className="text-xs amz-link">
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-gray-300 rounded-md overflow-hidden"
              >
                {/* Order Header */}
                <div className="bg-[#f0f2f2] px-5 py-3 flex flex-wrap items-center justify-between gap-4 text-xs text-[#565959] border-b border-gray-300">
                  <div className="flex flex-wrap gap-6">
                    <div>
                      <div className="uppercase text-[10px]">Order Placed</div>
                      <div className="text-[#0f1111] font-medium">{order.date}</div>
                    </div>
                    <div>
                      <div className="uppercase text-[10px]">Total</div>
                      <div className="text-[#0f1111] font-medium">
                        {formatPrice(order.total)}
                      </div>
                    </div>
                    <div>
                      <div className="uppercase text-[10px]">Ship To</div>
                      <div className="text-[#007185] font-medium">
                        {order.shippingAddress.fullName}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="uppercase text-[10px]">Order # {order.id}</div>
                    <span className="text-[#007185] font-medium">
                      {order.paymentMethod}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-5 space-y-4 bg-white">
                  <h2
                    className={`text-base font-bold ${
                      order.status === 'Delivered' ? 'text-[#0f1111]' : 'text-[#067d62]'
                    }`}
                  >
                    {order.status}
                  </h2>

                  {order.items.map((item, idx) => {
                    const catalogProduct = PRODUCTS.find((p) => p.id === item.productId);
                    return (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <Link
                            to={`/product/${item.productId}`}
                            className="w-20 h-20 bg-[#f7f7f7] p-1.5 rounded-xs flex items-center justify-center shrink-0"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="max-h-full max-w-full object-contain mix-blend-multiply"
                            />
                          </Link>
                          <div>
                            <Link
                              to={`/product/${item.productId}`}
                              className="text-sm font-medium amz-link line-clamp-2"
                            >
                              {item.title}
                            </Link>
                            <p className="text-xs text-[#565959] mt-0.5">
                              Qty: {item.quantity} • {formatPrice(item.price)}
                            </p>
                          </div>
                        </div>

                        {catalogProduct && (
                          <button
                            type="button"
                            onClick={() => addToCart(catalogProduct, 1, item.selectedVariant)}
                            className="px-4 py-1.5 text-xs amz-btn-primary shrink-0 cursor-pointer"
                          >
                            Buy it again
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
