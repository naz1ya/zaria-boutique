import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();

  const shipping = subtotal >= 4999 || subtotal === 0 ? 0 : 250;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-[#E8DCCB]/50 flex items-center justify-center mx-auto mb-6 text-[#C5A46D]">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#40312D] mb-3">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-sm text-[#40312D]/70 mb-8">
          Explore our curated collections and discover pieces crafted to perfection.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-[#40312D] text-[#FFF9F3] px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
        >
          Explore Boutique <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="flex items-center justify-between mb-10">
        <h1 className="font-serif text-3xl sm:text-4xl text-[#40312D]">
          Shopping Bag
        </h1>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs uppercase tracking-widest text-[#40312D]/60 hover:text-[#D8A7A7] transition-colors"
        >
          Clear Bag
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.key}
              className="flex gap-4 sm:gap-6 p-4 sm:p-5 bg-[#FFF9F3] border border-[#E8DCCB] rounded-2xl items-center"
            >
              <Link
                to={`/product/${item.id}`}
                className="w-24 h-32 rounded-xl overflow-hidden bg-[#E8DCCB]/30 shrink-0"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-top"
                />
              </Link>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A46D]">
                  {item.category}
                </p>
                <Link to={`/product/${item.id}`}>
                  <h3 className="font-serif text-lg text-[#40312D] hover:text-[#C5A46D] truncate">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-xs text-[#40312D]/70 mt-1">
                  Size: {item.size} &middot; Color: {item.color}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center border border-[#E8DCCB] rounded-full">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, -1)}
                      className="p-2 text-[#40312D] hover:text-[#C5A46D]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, 1)}
                      className="p-2 text-[#40312D] hover:text-[#C5A46D]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-[#40312D]">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="p-2 text-[#40312D]/50 hover:text-[#D8A7A7] transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="bg-[#E8DCCB]/30 border border-[#E8DCCB] rounded-2xl p-6 sm:p-8 sticky top-28">
            <h2 className="font-serif text-2xl text-[#40312D] mb-6">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm border-b border-[#E8DCCB] pb-5 mb-5">
              <div className="flex justify-between text-[#40312D]/80">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#40312D]/80">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Complimentary' : `₹${shipping}`}</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-lg font-semibold text-[#40312D] mb-6">
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>

            <button
              type="button"
              onClick={() =>
                alert(
                  'Thank you for shopping with ZARIA BOUTIQUE! This is a frontend-only showcase.'
                )
              }
              className="w-full bg-[#40312D] text-[#FFF9F3] py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
