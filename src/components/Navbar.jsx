import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About Us' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9F3]/95 backdrop-blur-md border-b border-[#E8DCCB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-[#40312D] hover:text-[#C5A46D] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Boutique Logo */}
        <Link to="/" className="flex flex-col items-center md:items-start group">
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.18em] text-[#40312D] group-hover:text-[#C5A46D] transition-colors">
            ZARIA
          </span>
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A46D] -mt-1">
            Boutique
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm uppercase tracking-[0.14em] transition-colors relative py-1 ${
                  isActive
                    ? 'text-[#C5A46D] font-medium after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[#C5A46D]'
                    : 'text-[#40312D] hover:text-[#C5A46D]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            to="/shop"
            aria-label="Search boutique"
            className="p-2 text-[#40312D] hover:text-[#C5A46D] transition-colors hidden sm:inline-flex"
          >
            <Search className="w-5 h-5" />
          </Link>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative p-2 text-[#40312D] hover:text-[#D8A7A7] transition-colors"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#D8A7A7] text-[#FFF9F3] text-[10px] font-semibold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping Bag"
            className="relative p-2 text-[#40312D] hover:text-[#C5A46D] transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#C5A46D] text-[#FFF9F3] text-[10px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FFF9F3] border-t border-[#E8DCCB] px-6 py-5 space-y-4 animate-fade-in">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block text-sm uppercase tracking-[0.15em] py-1.5 ${
                  isActive ? 'text-[#C5A46D] font-semibold' : 'text-[#40312D]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
