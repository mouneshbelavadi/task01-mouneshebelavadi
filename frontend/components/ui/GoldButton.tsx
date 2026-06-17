import React from 'react';

interface GoldButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function GoldButton({ children, className = '', ...props }: GoldButtonProps) {
  return (
    <button
      className={`px-8 py-4 bg-transparent border border-[rgba(201,168,76,0.5)] text-[#C9A84C] uppercase tracking-widest text-sm font-medium transition-all duration-300 hover:bg-[#C9A84C] hover:text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:ring-offset-2 focus:ring-offset-[#0A0A0A] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
