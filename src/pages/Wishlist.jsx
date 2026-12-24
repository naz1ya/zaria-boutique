import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-[#D8A7A7]/20 flex items-center justify-center mx-auto mb-6 text-[#D8A7A7]">
          <Heart className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#40312D] mb-3">
          Your Wishlist is Empty
        </h1>
        <p className="text-sm text-[#40312D]/70 mb-8">
          Save your favourite silhouettes and heirloom weaves here for later.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-[#40312D] text-[#FFF9F3] px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
        >
          Discover Pieces <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-1">
          Saved Treasures
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#40312D]">
          My Wishlist ({wishlistItems.length})
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlistItems.map((product) => (
          <div
            key={product.id}
            className="bg-[#FFF9F3] border border-[#E8DCCB] rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <Link
              to={`/product/${product.id}`}
              className="aspect-[3/4] bg-[#E8DCCB]/30 overflow-hidden block"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </Link>

            <div className="p-4 space-y-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A46D]">
                  {product.category}
                </p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-serif text-lg text-[#40312D] hover:text-[#C5A46D] line-clamp-1">
                    {product.name}
                  </h3>
                </Link>
                <p className="font-semibold text-[#40312D] mt-1">
                  ₹{product.price.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleMoveToCart(product)}
                  className="flex-1 bg-[#40312D] text-[#FFF9F3] py-2.5 px-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Move to Cart
                </button>
                <button
                  type="button"
                  onClick={() => removeFromWishlist(product.id)}
                  aria-label="Remove from wishlist"
                  className="w-10 h-10 rounded-full border border-[#E8DCCB] flex items-center justify-center text-[#40312D]/60 hover:text-[#D8A7A7] hover:border-[#D8A7A7] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
