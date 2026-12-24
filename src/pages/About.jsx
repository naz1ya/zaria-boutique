import { Link } from 'react-router-dom';
import { Sparkles, HeartHandshake, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-[#E8DCCB]/30 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C5A46D] font-semibold">
              Our Heritage
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#40312D] leading-tight">
              Crafted for the Woman Who Wears Grace Effortlessly
            </h1>
            <p className="text-sm sm:text-base text-[#40312D]/80 leading-relaxed">
              Founded in Mumbai, ZARIA BOUTIQUE celebrates the poetry of South Asian craftsmanship reimagined for contemporary wardrobes. From handwoven Banarasi silks and Lucknowi chikankari to fluid modest abayas and tailored linen co-ords, every garment is a tribute to slow, intentional luxury.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-[#40312D] text-[#FFF9F3] px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
            >
              Explore the Atelier
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/5] max-h-[520px] mx-auto w-full">
            <img
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80"
              alt="Zaria Boutique Craftsmanship"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl border border-[#E8DCCB] bg-[#FFF9F3] space-y-3">
            <Sparkles className="w-7 h-7 text-[#C5A46D]" />
            <h3 className="font-serif text-xl text-[#40312D]">Artisanal Weaves</h3>
            <p className="text-sm text-[#40312D]/75 leading-relaxed">
              We partner directly with master weavers in Varanasi, Chanderi, and Lucknow to preserve centuries-old textile traditions.
            </p>
          </div>
          <div className="p-8 rounded-2xl border border-[#E8DCCB] bg-[#FFF9F3] space-y-3">
            <HeartHandshake className="w-7 h-7 text-[#D8A7A7]" />
            <h3 className="font-serif text-xl text-[#40312D]">Ethical Atelier</h3>
            <p className="text-sm text-[#40312D]/75 leading-relaxed">
              Small-batch production ensures zero overstock, fair artisan wages, and meticulous quality control on every seam.
            </p>
          </div>
          <div className="p-8 rounded-2xl border border-[#E8DCCB] bg-[#FFF9F3] space-y-3">
            <Award className="w-7 h-7 text-[#C5A46D]" />
            <h3 className="font-serif text-xl text-[#40312D]">Timeless Tailoring</h3>
            <p className="text-sm text-[#40312D]/75 leading-relaxed">
              Designed to flatter every silhouette with breathable natural fabrics, French seams, and heirloom-grade finishes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
