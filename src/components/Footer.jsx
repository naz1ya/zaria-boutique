import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#40312D] text-[#FFF9F3] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FFF9F3]/15">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <span className="font-serif text-2xl tracking-[0.2em] text-[#FFF9F3]">
                ZARIA BOUTIQUE
              </span>
            </Link>
            <p className="text-sm text-[#E8DCCB] leading-relaxed mb-6">
              Elegance in every thread. Curating timeless ethnic and contemporary luxury silhouettes crafted for the modern woman.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#C5A46D]/50 flex items-center justify-center text-[#E8DCCB] hover:bg-[#C5A46D] hover:text-[#40312D] transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-[#C5A46D]/50 flex items-center justify-center text-[#E8DCCB] hover:bg-[#C5A46D] hover:text-[#40312D] transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full border border-[#C5A46D]/50 flex items-center justify-center text-[#E8DCCB] hover:bg-[#C5A46D] hover:text-[#40312D] transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-[#C5A46D] mb-4">Boutique</h4>
            <ul className="space-y-2.5 text-sm text-[#E8DCCB]">
              <li><Link to="/shop" className="hover:text-[#D8A7A7] transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="hover:text-[#D8A7A7] transition-colors">Our Story</Link></li>
              <li><Link to="/wishlist" className="hover:text-[#D8A7A7] transition-colors">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-[#D8A7A7] transition-colors">Shopping Bag</Link></li>
              <li><Link to="/faq" className="hover:text-[#D8A7A7] transition-colors">FAQs &amp; Sizing</Link></li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-serif text-lg text-[#C5A46D] mb-4">Collections</h4>
            <ul className="space-y-2.5 text-sm text-[#E8DCCB]">
              <li><Link to="/shop?category=Kurtis" className="hover:text-[#D8A7A7] transition-colors">Kurtis</Link></li>
              <li><Link to="/shop?category=Sarees" className="hover:text-[#D8A7A7] transition-colors">Sarees</Link></li>
              <li><Link to="/shop?category=Salwar Suits" className="hover:text-[#D8A7A7] transition-colors">Salwar Suits</Link></li>
              <li><Link to="/shop?category=Abayas" className="hover:text-[#D8A7A7] transition-colors">Abayas</Link></li>
              <li><Link to="/shop?category=Party Wear" className="hover:text-[#D8A7A7] transition-colors">Party Wear</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-[#C5A46D] mb-4">Visit Us</h4>
            <ul className="space-y-3 text-sm text-[#E8DCCB]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <span>42 Rosewater Lane, Bandra West, Mumbai 400050</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <span>+91 98200 12345</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <span>concierge@zariaboutique.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DCCB]/80">
          <p>&copy; {new Date().getFullYear()} ZARIA BOUTIQUE. All rights reserved.</p>
          <p className="tracking-wider uppercase">Crafted with Grace &amp; Poise</p>
        </div>
      </div>
    </footer>
  );
}
