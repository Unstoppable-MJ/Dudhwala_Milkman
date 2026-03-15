import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const LandingPage = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[75vh] py-20 flex items-center justify-between overflow-hidden rounded-[32px] mx-auto max-w-7xl mt-4 bg-[linear-gradient(135deg,#FEEAC9_0%,#FFCDC9_40%,#FDACAC_100%)] shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-white/20">

        {/* Advanced Decorative Elements */}
        <div className="absolute inset-0 z-0">
          {/* Main Radial Glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,255,255,0.35)_0%,transparent_70%)] opacity-80"></div>

          {/* Soft Blob Right */}
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#FDACAC] opacity-10 blur-[100px] rounded-full"></div>

          {/* Creamy Overlay */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px]"></div>
        </div>

        <div className="relative z-20 px-12 sm:px-24 max-w-2xl space-y-10 animate-fade-in">
          <Badge variant="glass" className="py-1.5 px-6 text-[#FD7979] bg-white/50 border-[#FD7979]/20 shadow-sm backdrop-blur-md">
            🥛 Pure & Fresh Since 2024
          </Badge>

          <div className="space-y-4">
            <h1 className="text-6xl sm:text-8xl font-black text-[#FD7979] leading-[1.05] tracking-tight">
              Freshness, <br />
              <span className="text-[#FDACAC] drop-shadow-sm">Delivered.</span>
            </h1>
            <p className="text-slate-700/80 text-xl sm:text-2xl font-medium leading-relaxed max-w-xl">
              Experience the creamy, farm-fresh goodness delivered right to your doorstep every dawn.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 pt-4">
            <Link to="/shop">
              <Button size="lg" className="rounded-2xl px-10 shadow-coral">Shop Now</Button>
            </Link>
            <Link to="/login">
              <Button variant="glass" size="lg" className="rounded-2xl px-10">Subscribe</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">Explore Categories</h2>
          <p className="text-slate-500 max-w-lg mx-auto">Discover a wide range of organic and fresh diary products curated just for you.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {['Fresh Milk', 'Organic Eggs', 'Artisan Cheese', 'Creamy Yogurt'].map((cat, i) => (
            <Card key={i} className="group cursor-pointer hover:-translate-y-2">
              <div className="aspect-square bg-slate-100 flex items-center justify-center p-8 group-hover:bg-brand-primary/5 transition-colors">
                <span className="text-5xl">{['🥛', '🥚', '🧀', '🍦'][i]}</span>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-slate-800">{cat}</h3>
                <p className="text-xs text-slate-400 mt-1">12+ Products</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-24 rounded-[60px] shadow-sm border border-slate-100 max-w-7xl mx-auto px-12 grid md:grid-cols-3 gap-12">
        {[
          { icon: '🚚', title: 'Free Delivery', desc: 'No extra charges for your daily morning delivery.' },
          { icon: '🌿', title: '100% Organic', desc: 'Products sourced directly from local organic farms.' },
          { icon: '💳', title: 'Secure Payment', desc: 'Multiple secure ways to pay for your orders.' }
        ].map((item, i) => (
          <div key={i} className="text-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto text-3xl shadow-sm border border-slate-100">{item.icon}</div>
            <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
            <p className="text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

// Internal Badge for Landing
const Badge = ({ variant, className, children }) => (
  <span className={`inline-block rounded-full ${className} ${variant === 'glass' ? 'bg-white/10 backdrop-blur-md border border-white/20' : ''}`}>
    {children}
  </span>
);

export default LandingPage;
