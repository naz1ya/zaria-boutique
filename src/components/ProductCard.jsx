import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group bg-[#FFF9F3] border border-[#E8DCCB] rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#E8DCCB]/30">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
          />
        </Link>

        {/* Discount Badge */}
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 bg-[#C5A46D] text-[#FFF9F3] text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
            -{product.discount}%
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
            wishlisted
              ? 'bg-[#D8A7A7] text-[#FFF9F3]'
              : 'bg-[#FFF9F3]/85 text-[#40312D] hover:bg-[#D8A7A7] hover:text-[#FFF9F3]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Actions */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex-1 bg-[#40312D] text-[#FFF9F3] py-2.5 px-3 rounded-full text-xs uppercase tracking-wider font-medium flex items-center justify-center gap-1.5 hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </button>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label="Quick view"
              className="w-9 h-9 rounded-full bg-[#FFF9F3] text-[#40312D] flex items-center justify-center hover:bg-[#D8A7A7] hover:text-[#FFF9F3] transition-colors shadow"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A46D] mb-1">
            {product.category}
          </p>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-serif text-base sm:text-lg text-[#40312D] hover:text-[#C5A46D] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 flex items-center gap-2.5">
          <span className="font-semibold text-[#40312D]">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-[#40312D]/50 line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
