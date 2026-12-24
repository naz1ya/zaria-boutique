import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category.name)}`}
      className="group relative rounded-2xl overflow-hidden bg-[#E8DCCB]/40 aspect-[3/4] block shadow-sm hover:shadow-xl transition-all duration-500"
    >
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#40312D]/80 via-[#40312D]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5 text-[#FFF9F3]">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#E8DCCB] mb-1">
          {category.count} Pieces
        </p>
        <h3 className="font-serif text-xl font-semibold tracking-wide group-hover:text-[#D8A7A7] transition-colors">
          {category.name}
        </h3>
        <p className="text-xs text-[#FFF9F3]/80 mt-0.5">{category.tagline}</p>
      </div>
    </Link>
  );
}
