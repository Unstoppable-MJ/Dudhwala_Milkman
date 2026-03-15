import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ className, variant = 'primary', size = 'md', children, ...props }) => {
  const variants = {
    primary: 'bg-[#FD7979] text-white hover:bg-[#FDACAC] shadow-coral/20',
    secondary: 'bg-[#FDACAC] text-white hover:bg-[#FD7979] shadow-coral/10',
    outline: 'border-2 border-[#FFCDC9] text-slate-700 hover:bg-[#FEEAC9]',
    ghost: 'text-slate-600 hover:bg-[#FFCDC9]/30',
    glass: 'bg-white/40 backdrop-blur-md border border-white/30 text-[#FD7979] hover:bg-white/60',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg font-semibold',
  };

  return (
    <button
      className={twMerge(
        'inline-flex items-center justify-center rounded-xl transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-sm',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
