import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

const sizesList = ['All', 'XS', 'S', 'M', 'L', 'XL', 'Free Size'];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSize, setSelectedSize] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedSize !== 'All') {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      list.sort((a, b) => b.discount - a.discount);
    }

    return list;
  }, [selectedCategory, selectedSize, sortBy, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-2">
          Zaria Atelier
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#40312D] mb-3">
          The Boutique Collection
        </h1>
        <p className="text-sm text-[#40312D]/75">
          Explore handcrafted kurtis, heirloom sarees, modest abayas, and contemporary couture.
        </p>
      </div>

      {/* Search & Sort Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 bg-[#E8DCCB]/30 p-4 rounded-2xl border border-[#E8DCCB]">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#40312D]/50 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search kurtis, sarees, abayas..."
            className="w-full pl-11 pr-9 py-2.5 rounded-full bg-[#FFF9F3] border border-[#E8DCCB] text-sm text-[#40312D] focus:outline-none focus:border-[#C5A46D]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#40312D]/50 hover:text-[#40312D]"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#40312D]/70">
            <SlidersHorizontal className="w-4 h-4 text-[#C5A46D]" />
            <span>Sort:</span>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-full bg-[#FFF9F3] border border-[#E8DCCB] text-sm text-[#40312D] focus:outline-none focus:border-[#C5A46D]"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Highest Discount</option>
          </select>
        </div>
      </div>

      {/* Category & Size Filters */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {['All', ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#40312D] text-[#FFF9F3]'
                  : 'bg-[#FFF9F3] border border-[#E8DCCB] text-[#40312D] hover:border-[#C5A46D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-[#40312D]/60 mr-1">
            Size:
          </span>
          {sizesList.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`px-3 py-1 rounded-full text-xs transition-colors ${
                selectedSize === size
                  ? 'bg-[#D8A7A7] text-[#FFF9F3] font-medium'
                  : 'bg-[#FFF9F3] border border-[#E8DCCB] text-[#40312D] hover:border-[#D8A7A7]'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-[#E8DCCB]/20 rounded-2xl border border-[#E8DCCB]">
          <p className="font-serif text-2xl text-[#40312D] mb-2">
            No pieces match your selection
          </p>
          <p className="text-sm text-[#40312D]/70 mb-6">
            Try clearing your filters or searching for another silhouette.
          </p>
          <button
            type="button"
            onClick={() => {
              handleCategoryChange('All');
              setSelectedSize('All');
              setSearchQuery('');
            }}
            className="bg-[#40312D] text-[#FFF9F3] px-6 py-2.5 rounded-full text-xs uppercase tracking-widest hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
