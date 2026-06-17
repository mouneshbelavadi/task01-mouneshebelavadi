import React from 'react';

export default function TypingIndicator() {
  return (
    <div className="flex items-center space-x-2 p-4 max-w-[100px] bg-[#0A0A0A] border border-[rgba(201,168,76,0.5)] rounded-sm">
      <div className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse"></div>
      <div className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse delay-75"></div>
      <div className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse delay-150"></div>
    </div>
  );
}
