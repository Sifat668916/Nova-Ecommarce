import React, { useState, useEffect, useMemo } from 'react';
import { Layout } from '../components/Layout';
import { ProductCard, Skeleton } from '../components/ProductCard';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, Grid3X3, List as ListIcon, X } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { cn } from '../lib/utils';

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState(1000);

  const currentCategory = searchParams.get('category') || 'all';
  const currentSearch = searchParams.get('search') || '';

  useEffect(() => {
    setLoading(true);
    const url = currentCategory !== 'all' 
      ? `https://fakestoreapi.com/products/category/${currentCategory}`
      : 'https://fakestoreapi.com/products';

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, [currentCategory]);

  const filteredProducts = useMemo(() => {
    let result = products;

    // Search filter
    if (currentSearch) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(currentSearch.toLowerCase())
      );
    }

    // Price filter
    result = result.filter(p => p.price <= priceRange);

    // Sorting
    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result = [...result].sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }, [products, currentSearch, priceRange, sortBy]);

  const handleCategoryChange = (cat) => {
    if (cat === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
          <div>
            <h1 className="text-5xl font-black text-slate-900 mb-3 tracking-tighter">
              {currentCategory === 'all' ? 'The Collective' : CATEGORIES.find(c => c.id === currentCategory)?.name}
            </h1>
            <p className="text-slate-400 font-medium">Analyzing {filteredProducts.length} high-performance items in the Nexus stream</p>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="flex items-center bg-white border border-slate-200 shadow-sm rounded-2xl p-1.5">
               <button className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-500/20"><Grid3X3 className="w-5 h-5" /></button>
               <button className="p-2.5 text-slate-400 hover:text-indigo-600 transition-colors"><ListIcon className="w-5 h-5" /></button>
             </div>
             
             <div className="relative">
               <select 
                 value={sortBy}
                 onChange={(e) => setSortBy(e.target.value)}
                 className="appearance-none bg-white border border-slate-200 shadow-sm rounded-2xl px-6 py-3.5 pr-12 text-xs font-black uppercase tracking-widest text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer"
               >
                 <option value="featured">Featured</option>
                 <option value="price-low">Price: Low-High</option>
                 <option value="price-high">Price: High-Low</option>
                 <option value="rating">Top Rated</option>
               </select>
               <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
             </div>
             
             <button 
               onClick={() => setIsFilterOpen(!isFilterOpen)}
               className="md:hidden p-3.5 bg-white border border-slate-200 rounded-2xl text-slate-700 shadow-sm"
             >
               <Filter className="w-5 h-5" />
             </button>
          </div>
        </div>

        <div className="flex gap-12">
          {/* Sidebar Filters */}
          <aside className={cn(
            "fixed inset-0 z-50 bg-white p-8 md:relative md:inset-auto md:bg-transparent md:p-0 md:block transition-all duration-300 md:w-72",
            isFilterOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          )}>
            <div className="flex justify-between items-center mb-10 md:hidden">
              <span className="text-2xl font-black text-slate-900">Nexus Filter</span>
              <button 
                onClick={() => setIsFilterOpen(false)}
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center"
              ><X className="w-6 h-6" /></button>
            </div>

            <div className="space-y-12">
              {/* Category Filter */}
              <div>
                <h3 className="font-black text-slate-400 uppercase tracking-[0.25em] text-[10px] mb-8">Classification</h3>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => handleCategoryChange('all')}
                    className={cn(
                      "flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 font-bold text-sm",
                      currentCategory === 'all' ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/20 translate-x-2" : "hover:bg-indigo-50 text-slate-600 hover:text-indigo-600"
                    )}
                  >
                    <div className={cn("w-2 h-2 rounded-full", currentCategory === 'all' ? "bg-white" : "bg-slate-200")} />
                    <span>All Collections</span>
                  </button>
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={cn(
                        "flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-300 font-bold text-sm",
                        currentCategory === cat.id ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/20 translate-x-2" : "hover:bg-indigo-50 text-slate-600 hover:text-indigo-600"
                      )}
                    >
                      <div className={cn("w-2 h-2 rounded-full", currentCategory === cat.id ? "bg-white" : "bg-slate-200")} />
                      <span className="capitalize">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <div className="flex items-center justify-between mb-8">
                   <h3 className="font-black text-slate-400 uppercase tracking-[0.25em] text-[10px]">Price Ceiling</h3>
                  <span className="text-sm font-black text-indigo-600 tracking-tight">${priceRange}</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="1000" 
                  value={priceRange} 
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between mt-4 text-[10px] font-black text-slate-300 tracking-widest">
                  <span>$10 MIN</span>
                  <span>$1000 MAX</span>
                </div>
              </div>

              {/* Promotion UI from theme */}
              <div className="p-6 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[2rem] text-white shadow-2xl shadow-indigo-500/20">
                <p className="text-[10px] font-black opacity-60 uppercase tracking-widest mb-1">Nexus Prime</p>
                <p className="text-sm font-bold mb-4 leading-tight">Free teleport delivery on all orders over $50</p>
                <button className="w-full bg-white text-indigo-600 text-[10px] font-black py-3 rounded-xl uppercase tracking-widest hover:bg-indigo-50 transition-colors">Upgrade Hub</button>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="aspect-square rounded-2xl" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <X className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">No products found</h3>
                <p className="text-slate-500 mt-2">Try adjusting your filters or search query</p>
                <button 
                  onClick={() => {
                    setPriceRange(1000);
                    setSearchParams({});
                  }}
                  className="mt-8 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductListing;
