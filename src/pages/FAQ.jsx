import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How do I choose the right size?',
    a: 'Each garment follows standard Indian boutique sizing (XS to XL). For sarees, all pieces are Free Size (5.5m drape + 0.8m unstitched blouse). If you are between sizes, we recommend sizing up for a relaxed, fluid drape.',
  },
  {
    q: 'Do you offer complimentary shipping?',
    a: 'Yes, we offer complimentary insured shipping across India on all orders above ₹4,999. Orders below ₹4,999 carry a flat ₹250 shipping fee.',
  },
  {
    q: 'How should I care for handwoven silks and embroidered pieces?',
    a: 'We recommend dry-cleaning only for Banarasi, Kanjeevaram, Chanderi silk, and zardozi-embroidered garments. Store them in the complimentary muslin garment bag provided with your order.',
  },
  {
    q: 'What is your return and exchange policy?',
    a: 'Unworn, unwashed garments with original tags may be exchanged within 7 days of delivery. Custom-tailored pieces are final sale.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 lg:py-20 animate-fade-in">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-2">
          Assistance
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#40312D] mb-3">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-[#40312D]/75">
          Everything you need to know about sizing, shipping, and garment care.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="border border-[#E8DCCB] rounded-2xl bg-[#FFF9F3] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
              >
                <span className="font-serif text-lg text-[#40312D]">{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#C5A46D] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-[#40312D]/80 leading-relaxed border-t border-[#E8DCCB]/60 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
