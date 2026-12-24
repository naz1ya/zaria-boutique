import { Sparkles } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#40312D] text-[#FFF9F3] text-xs sm:text-sm py-2.5 px-4 text-center tracking-wide">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
        <p>
          Complimentary Luxury Gift Wrapping &amp; Free Shipping on Orders Above ₹4,999 — Use Code{' '}
          <span className="text-[#C5A46D] font-semibold tracking-wider">ZARIA15</span> for 15% Off
        </p>
        <Sparkles className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 hidden sm:inline" />
      </div>
    </div>
  );
}
