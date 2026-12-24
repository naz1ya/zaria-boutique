import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Instagram, ArrowRight, CheckCircle2 } from 'lucide-react';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { categories } from '../data/categories';
import { products } from '../data/products';

const reviews = [
  {
    name: 'Aisha Khan',
    city: 'Mumbai',
    quote:
      'The Banarasi tissue saree I ordered felt like heirloom couture. The drape, packaging, and attention to detail are unmatched.',
  },
  {
    name: 'Meera Kapoor',
    city: 'New Delhi',
    quote:
      'Zaria Boutique is my go-to for festive Kurtis and Anarkalis. Every stitch speaks of quiet luxury.',
  },
  {
    name: 'Sana Mirza',
    city: 'Hyderabad',
    quote:
      'The pearl-trimmed Nidha Abaya is breathtaking. Breathable fabric and such a graceful silhouette.',
  },
];

const igGallery = [
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80',
];

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="animate-fade-in">
      <Hero />

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-2">
              Curated Edits
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#40312D]">
              Featured Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#40312D] hover:text-[#C5A46D] transition-colors"
          >
            View All Collections <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {categories.slice(0, 4).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-[#E8DCCB]/25 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-2">
              Just Landed
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#40312D]">
              New Arrivals
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Discount Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative rounded-3xl overflow-hidden bg-[#40312D] text-[#FFF9F3] p-8 sm:p-14 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-xl space-y-4 text-center lg:text-left">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-[#C5A46D] font-semibold">
              Limited Atelier Offer
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Festive Couture — Enjoy 15% Off Your First Order
            </h2>
            <p className="text-sm sm:text-base text-[#E8DCCB]">
              Use code <span className="text-[#C5A46D] font-semibold">ZARIA15</span> at checkout. Complimentary silk garment bag included with every saree &amp; anarkali.
            </p>
          </div>
          <Link
            to="/shop"
            className="shrink-0 bg-[#C5A46D] text-[#40312D] px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#D8A7A7] hover:text-[#FFF9F3] transition-colors shadow-md"
          >
            Claim Offer Now
          </Link>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-2">
            Most Coveted
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#40312D]">
            Best Sellers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-[#E8DCCB]/30 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-2">
              Clientele Love
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#40312D]">
              Words of Grace
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.name}
                className="bg-[#FFF9F3] border border-[#E8DCCB] rounded-2xl p-7 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-[#C5A46D] mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#40312D]/85 leading-relaxed italic">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E8DCCB]">
                  <p className="font-serif text-base text-[#40312D]">{rev.name}</p>
                  <p className="text-xs text-[#C5A46D]">{rev.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-1">
              @ZariaBoutique
            </p>
            <h2 className="font-serif text-3xl text-[#40312D]">
              Styled by Our Muse
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#40312D] hover:text-[#C5A46D]"
          >
            <Instagram className="w-4 h-4" /> Follow Us
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {igGallery.map((img, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden bg-[#E8DCCB]/40"
            >
              <img
                src={img}
                alt={`Zaria Boutique Instagram ${i + 1}`}
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#40312D]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-6 h-6 text-[#FFF9F3]" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#D8A7A7]/20 border-t border-[#E8DCCB] py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-2">
            The Atelier Letter
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#40312D] mb-3">
            Join the Zaria Circle
          </h2>
          <p className="text-sm text-[#40312D]/80 mb-7">
            Receive private invitations to trunk shows, early access to seasonal weaves, and bespoke styling notes.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 bg-[#FFF9F3] border border-[#C5A46D] text-[#40312D] px-6 py-3 rounded-full text-sm">
              <CheckCircle2 className="w-4 h-4 text-[#C5A46D]" />
              Thank you for joining the Zaria Circle.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 rounded-full bg-[#FFF9F3] border border-[#E8DCCB] text-sm text-[#40312D] focus:outline-none focus:border-[#C5A46D]"
              />
              <button
                type="submit"
                className="bg-[#40312D] text-[#FFF9F3] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
