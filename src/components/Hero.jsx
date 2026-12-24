import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#E8DCCB]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Content */}
        <div className="lg:col-span-6 space-y-6 animate-fade-in">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-[#C5A46D] font-semibold border-b border-[#C5A46D]/40 pb-1">
            Atelier Collection 2026
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#40312D] leading-[1.12]">
            Elegance in Every Thread.
          </h1>
          <p className="text-base sm:text-lg text-[#40312D]/80 max-w-lg leading-relaxed">
            Discover timeless fashion, designed for you. Handcrafted silks, delicate embroideries, and modern silhouettes tailored for every cherished occasion.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#40312D] text-[#FFF9F3] px-7 py-3.5 rounded-full text-sm uppercase tracking-[0.15em] hover:bg-[#C5A46D] hover:text-[#40312D] transition-all duration-300 shadow-sm"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/shop?category=Sarees"
              className="inline-flex items-center gap-2 border border-[#40312D] text-[#40312D] px-7 py-3.5 rounded-full text-sm uppercase tracking-[0.15em] hover:bg-[#D8A7A7]/20 transition-all duration-300"
            >
              Explore Collection
            </Link>
          </div>
        </div>

        {/* Right Fashion Photography */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/5] max-h-[600px] mx-auto">
            <img
              src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
              alt="Zaria Boutique luxury fashion model"
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#40312D]/30 via-transparent to-transparent" />
          </div>
          {/* Floating Accent Card */}
          <div className="hidden sm:block absolute -bottom-4 -left-4 bg-[#FFF9F3] border border-[#E8DCCB] rounded-xl p-4 shadow-lg max-w-[220px]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A46D] font-semibold">
              Curated Craft
            </p>
            <p className="font-serif text-sm text-[#40312D] mt-1">
              100% Artisanal Handloom &amp; Fine Couture
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
