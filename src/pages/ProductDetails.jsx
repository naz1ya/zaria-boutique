import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Minus, Plus, Star, ArrowLeft, Check } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const product = products.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedSize(product.sizes[0] || 'M');
      setSelectedColor(product.colors?.[0]?.name || '');
      setQuantity(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#40312D] mb-4">Piece Not Found</h1>
        <Link
          to="/shop"
          className="inline-block bg-[#40312D] text-[#FFF9F3] px-7 py-3 rounded-full text-xs uppercase tracking-widest"
        >
          Return to Boutique
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, { size: selectedSize, color: selectedColor, quantity });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, { size: selectedSize, color: selectedColor, quantity });
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#40312D]/70 hover:text-[#C5A46D] mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#E8DCCB]/30 border border-[#E8DCCB]">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === idx
                      ? 'border-[#C5A46D]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-2">
            {product.category}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#40312D] mb-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-1 text-[#C5A46D]">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium text-[#40312D]">{product.rating}</span>
            </div>
            <span className="text-xs text-[#40312D]/60">({product.reviews} reviews)</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-2xl font-semibold text-[#40312D]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-base text-[#40312D]/50 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
            {product.discount > 0 && (
              <span className="bg-[#D8A7A7]/25 text-[#40312D] text-xs font-semibold px-3 py-1 rounded-full">
                {product.discount}% OFF
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base text-[#40312D]/80 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Size Selection */}
          <div className="mb-6">
            <p className="text-xs uppercase tracking-wider text-[#40312D]/70 mb-2.5">
              Select Size: <span className="font-semibold text-[#40312D]">{selectedSize}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 text-xs rounded-full border transition-colors ${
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

          {/* Color Selection */}
          {product.colors?.length > 0 && (
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-[#40312D]/70 mb-2.5">
                Color: <span className="font-semibold text-[#40312D]">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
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

          {/* Quantity */}
          <div className="mb-8">
            <p className="text-xs uppercase tracking-wider text-[#40312D]/70 mb-2.5">
              Quantity
            </p>
            <div className="inline-flex items-center border border-[#E8DCCB] rounded-full bg-[#FFF9F3]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3 text-[#40312D] hover:text-[#C5A46D]"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-5 text-sm font-medium">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-3 text-[#40312D] hover:text-[#C5A46D]"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 min-w-[180px] bg-[#40312D] text-[#FFF9F3] py-4 px-6 rounded-full text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 min-w-[160px] bg-[#C5A46D] text-[#40312D] py-4 px-6 rounded-full text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#D8A7A7] hover:text-[#FFF9F3] transition-colors"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className={`w-13 h-13 rounded-full border flex items-center justify-center transition-colors ${
                wishlisted
                  ? 'bg-[#D8A7A7] border-[#D8A7A7] text-[#FFF9F3]'
                  : 'border-[#E8DCCB] text-[#40312D] hover:border-[#D8A7A7]'
              }`}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 pt-14 border-t border-[#E8DCCB]">
          <h2 className="font-serif text-3xl text-[#40312D] mb-8 text-center">
            You May Also Adore
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
