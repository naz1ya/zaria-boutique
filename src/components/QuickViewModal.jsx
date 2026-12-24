import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0]?.name || ''
  );

  if (!product) return null;
  const wishlisted = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(product, { size: selectedSize, color: selectedColor, quantity: 1 });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#40312D]/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#FFF9F3] border border-[#E8DCCB] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[3/4] bg-[#E8DCCB]/30">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-4 right-4 p-2 rounded-full text-[#40312D] hover:bg-[#E8DCCB]/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#C5A46D] mb-1">
              {product.category}
            </p>
            <h2 className="font-serif text-2xl text-[#40312D] mb-2">
              {product.name}
            </h2>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl font-semibold text-[#40312D]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-[#40312D]/50 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              {product.discount > 0 && (
                <span className="text-xs bg-[#D8A7A7]/25 text-[#40312D] px-2.5 py-0.5 rounded-full font-medium">
                  Save {product.discount}%
                </span>
              )}
            </div>

            <p className="text-sm text-[#40312D]/80 leading-relaxed mb-5">
              {product.description}
            </p>

            {/* Size */}
            <div className="mb-4">
              <p className="text-xs uppercase tracking-wider text-[#40312D]/70 mb-2">
                Size: <span className="font-semibold text-[#40312D]">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3.5 py-1.5 text-xs rounded-full border transition-colors ${
                      selectedSize === size
                        ? 'bg-[#40312D] text-[#FFF9F3] border-[#40312D]'
                        : 'border-[#E8DCCB] text-[#40312D] hover:border-[#C5A46D]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            {product.colors?.length > 0 && (
              <div className="mb-6">
                <p className="text-xs uppercase tracking-wider text-[#40312D]/70 mb-2">
                  Color: <span className="font-semibold text-[#40312D]">{selectedColor}</span>
                </p>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      className={`w-7 h-7 rounded-full border-2 transition-transform ${
                        selectedColor === c.name
                          ? 'border-[#C5A46D] scale-110'
                          : 'border-[#E8DCCB]'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 bg-[#40312D] text-[#FFF9F3] py-3 rounded-full text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                  wishlisted
                    ? 'bg-[#D8A7A7] border-[#D8A7A7] text-[#FFF9F3]'
                    : 'border-[#E8DCCB] text-[#40312D] hover:border-[#D8A7A7]'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="block text-center text-xs uppercase tracking-[0.18em] text-[#C5A46D] hover:underline pt-1"
            >
              View Full Product Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
