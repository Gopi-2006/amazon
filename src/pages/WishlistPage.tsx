import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PriceDisplay } from '../components/common/PriceDisplay';
import { PrimeBadge } from '../components/common/PrimeBadge';

export const WishlistPage: React.FC = () => {
  const { wishlist, addToCart, toggleWishlist } = useStore();

  return (
    <main className="bg-white min-h-[70vh] py-6 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline justify-between border-b border-gray-200 pb-3 mb-5">
          <h1 className="text-2xl font-medium text-[#0f1111]">Your Wish List</h1>
          <span className="text-xs text-[#565959]">{wishlist.length} items</span>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-16 border border-gray-200 rounded-md">
            <Heart size={40} className="mx-auto text-gray-300 mb-3" />
            <p className="text-base font-medium mb-2">Your Wish List is empty</p>
            <p className="text-xs text-[#565959] mb-4">
              Tap the heart icon on any product to save it here for later.
            </p>
            <Link to="/" className="inline-block px-5 py-2 text-xs amz-btn-primary">
              Explore products
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 border border-gray-200 rounded-md">
            {wishlist.map((product) => (
              <div
                key={product.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <Link
                    to={`/product/${product.id}`}
                    className="w-24 h-24 bg-[#f7f7f7] p-2 rounded-xs flex items-center justify-center shrink-0"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="max-h-full max-w-full object-contain mix-blend-multiply"
                    />
                  </Link>
                  <div className="space-y-1">
                    <Link
                      to={`/product/${product.id}`}
                      className="text-sm sm:text-base font-medium amz-link line-clamp-2"
                    >
                      {product.title}
                    </Link>
                    <div className="flex items-center gap-2">
                      <PriceDisplay price={product.price} size="sm" />
                      {product.isPrime && <PrimeBadge />}
                    </div>
                    <p className="text-xs text-[#007600]">In Stock</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => addToCart(product, 1)}
                    className="flex-1 sm:flex-initial px-5 py-1.5 text-xs amz-btn-primary cursor-pointer"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    title="Remove from list"
                    className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
