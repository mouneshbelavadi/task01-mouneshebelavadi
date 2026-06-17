import React from 'react';

interface LuxuryInputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  multiline?: boolean;
  rows?: number;
}

export default function LuxuryInput({ multiline, className = '', ...props }: LuxuryInputProps) {
  const baseClasses = `w-full bg-[#141414] border border-[rgba(201,168,76,0.3)] text-[#E8E8E8] placeholder-[#9A9A9A] px-4 py-3 focus:outline-none focus:border-[#C9A84C] transition-colors duration-300 ${className}`;
  
  if (multiline) {
    return <textarea className={baseClasses} {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} />;
  }
  
  return <input className={baseClasses} {...(props as React.InputHTMLAttributes<HTMLInputElement>)} />;
}
