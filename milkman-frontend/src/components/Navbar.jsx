import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { authService } from '../services/api';
import Button from './Button';

import mjLogo from '../assets/mj_logo.png';

const Navbar = () => {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();

  return (
    <nav className="h-16 bg-white/70 backdrop-blur-md border-b border-pastel-peach/30 fixed w-full z-50 flex items-center justify-between px-6 sm:px-12 shadow-sm">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white font-black shadow-coral/20 shadow-lg transform group-hover:rotate-6 transition-transform">
          MJ
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black text-brand-primary tracking-tighter">
            MJ
          </span>
          <img src={mjLogo} alt="MJ Logo" className="h-8 w-auto object-contain animate-pulse-slow" />
        </div>
      </Link>

      <div className="hidden md:flex flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search fresh milk, cheese..."
            className="w-full bg-white border border-[#FDACAC] rounded-full py-2 px-10 focus:ring-4 focus:ring-[#FD7979]/10 focus:border-[#FD7979] transition-all outline-none text-sm placeholder:text-slate-400"
          />
          <span className="absolute left-3 top-2 text-slate-400">🔍</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/cart" className="relative p-2 text-slate-600 hover:text-[#FD7979] transition-colors">
          <span className="text-xl">🛒</span>
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-[#FD7979] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
              {cartCount}
            </span>
          )}
        </Link>

        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <Link to="/profile">
              <Button variant="ghost" size="sm">Profile</Button>
            </Link>
            <Button variant="primary" size="sm" onClick={authService.logout}>Logout</Button>
          </div>
        ) : (
          <Link to="/login">
            <Button variant="primary" size="sm">Login</Button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
