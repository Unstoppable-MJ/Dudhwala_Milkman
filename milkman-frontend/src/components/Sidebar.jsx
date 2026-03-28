import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

import mjLogo from '../assets/mj_logo.png';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: '📊' },
    { name: 'Products', path: '/admin/products', icon: '📦' },
    { name: 'Orders', path: '/admin/orders', icon: '🚚' },
    { name: 'Customers', path: '/admin/customers', icon: '👥' },
    { name: 'Category', path: '/admin/categories', icon: '📁' },
  ];

  return (
    <aside className="w-64 bg-[linear-gradient(180deg,#C2E2FA_0%,#B7A3E3_100%)] text-[#2A2A2A] flex flex-col sticky top-0 h-screen shadow-2xl z-40 border-r border-black/5">
      <div className="p-6 flex items-center gap-3 group">
        <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white font-black shadow-lg transform group-hover:scale-110 transition-transform">MJ</div>
        <div className="flex flex-col">
          <span className="text-xl font-black text-[#2A2A2A] tracking-tighter">MJ Admin</span>
          <img src={mjLogo} alt="MJ Logo" className="h-6 w-auto object-contain mt-1" />
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={twMerge(
                'flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 group',
                isActive
                  ? 'bg-[#FF8F8F] text-white shadow-lg shadow-[#FF8F8F]/30 scale-[1.02]'
                  : 'hover:bg-white/40 text-[#2A2A2A] hover:translate-x-1'
              )}
            >
              <span className="text-xl group-hover:scale-110 transition-transform">{item.icon}</span>
              <span className="font-bold">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6">
        <div className="bg-white/30 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-sm">
          <p className="text-[10px] font-black text-[#2A2A2A]/50 uppercase tracking-[0.2em] mb-2">Status</p>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#2ecc71] rounded-full animate-pulse shadow-[0_0_8px_rgba(46,204,113,0.5)]"></span>
            <span className="text-sm font-bold text-[#2A2A2A]">System Live</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
