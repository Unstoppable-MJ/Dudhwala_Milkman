import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/product/'),
          api.get('/category/')
        ]);
        setProducts(prodRes.data);
        setCategories(catRes.data);
      } catch (err) {
        console.error("Failed to fetch shop data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = selectedCat === 'All'
    ? products
    : products.filter(p => (p.category_name || 'General') === selectedCat);

  return (
    <div className="min-h-screen pb-24">
      {/* Aesthetic Top Banner */}
      <div className="relative overflow-hidden rounded-[32px] p-12 md:p-20 mb-16 bg-[linear-gradient(135deg,#FEEAC9_0%,#FFCDC9_40%,#FDACAC_100%)] shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-white/20">

        {/* Background Enhancements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,255,255,0.35)_0%,transparent_70%)]"></div>
          <div className="absolute -right-12 -bottom-12 w-80 h-80 bg-[#FDACAC] opacity-10 blur-[80px] rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-3xl space-y-8">
          <Badge variant="glass" className="bg-white/50 border-[#FD7979]/20 text-[#FD7979] py-2 px-6 shadow-sm">
            Premium Selection
          </Badge>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-[0.95]">
              <span className="text-[#FD7979]">Freshness,</span> <br />
              <span className="text-[#FDACAC] drop-shadow-sm">Delivered.</span>
            </h1>
            <p className="text-slate-700/80 text-xl md:text-2xl font-medium max-w-xl">
              Straight from the farm to your door. Explore our handpicked dairy and daily essentials.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-10">
        {/* Sticky Filters Ribbon */}
        <div className="glass-header -mx-6 px-6 py-4 md:mx-0 md:px-0 md:py-0 md:bg-transparent md:backdrop-blur-none md:border-none md:shadow-none flex items-center justify-between gap-6 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-3 w-max">
            <button
              onClick={() => setSelectedCat('All')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${selectedCat === 'All'
                ? 'bg-[#FD7979] text-white shadow-coral active:scale-95'
                : 'bg-[#FFCDC9] text-slate-700 hover:bg-[#FDACAC] hover:text-white'
                }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.name)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${selectedCat === cat.name
                  ? 'bg-[#FD7979] text-white shadow-coral active:scale-95'
                  : 'bg-[#FFCDC9] text-slate-700 hover:bg-[#FDACAC] hover:text-white'
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2 text-sm font-bold text-slate-400 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
            <span>Showing {filteredProducts.length} Results</span>
          </div>
        </div>

        {loading ? (
          /* Loading Skeletons - Advanced */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="advanced-card p-4 space-y-6">
                <div className="aspect-[4/3] bg-slate-100 rounded-2xl animate-pulse"></div>
                <div className="space-y-3 px-2">
                  <div className="h-3 bg-slate-100 rounded w-1/3 animate-pulse"></div>
                  <div className="h-5 bg-slate-200 rounded w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-slate-50 rounded w-full animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Advanced Product Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-12 pt-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}

            {filteredProducts.length === 0 && (
              <div className="col-span-full py-32 flex flex-col items-center justify-center space-y-6">
                <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center text-6xl shadow-inner">
                  🔍
                </div>
                <h3 className="text-2xl font-black text-slate-800">No products found</h3>
                <p className="text-slate-500 font-medium text-lg text-center max-w-md">We couldn't find anything in this category right now. Check back later!</p>
                <button onClick={() => setSelectedCat('All')} className="btn-primary mt-4">Browse All</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;