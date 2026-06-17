"use client";

import React, { useEffect, useState } from 'react';
import { useChatStore } from '@/lib/store';

export default function RightContextPanel({ onClose }: { onClose: () => void }) {
  const { getActiveSession } = useChatStore();
  const session = getActiveSession();
  
  const [context, setContext] = useState({
    type: 'Detecting...',
    destination: 'Detecting...',
    budget: 'Detecting...',
    city: ''
  });

  // Client-side parser for keywords
  useEffect(() => {
    if (!session || !session.messages) return;
    
    let dest = 'Detecting...';
    let type = 'Leisure';
    let budget = 'Uncapped';
    let city = '';

    const text = session.messages.map(m => m.content).join(' ').toLowerCase();

    // Naive parsing logic for demonstration
    if (text.includes('paris') || text.includes('france')) { dest = 'Paris, France'; city = 'Paris'; }
    else if (text.includes('maldives')) { dest = 'Maldives'; city = 'Malé'; }
    else if (text.includes('tokyo') || text.includes('japan')) { dest = 'Tokyo, Japan'; city = 'Tokyo'; }

    if (text.includes('business') || text.includes('meeting')) type = 'Business';
    if (text.includes('150k') || text.includes('uncapped') || text.includes('reserve')) budget = 'UHNW';

    setContext({ type, destination: dest, budget, city });
  }, [session?.messages]);

  const handleExport = () => {
    window.print();
  };

  return (
    <div className="h-full flex flex-col p-6 overflow-y-auto scrollbar-hide">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-display text-xl text-voyra-gold tracking-wide">Journey Context</h2>
        <button onClick={onClose} className="text-voyra-silver hover:text-voyra-platinum transition-colors">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="space-y-6 mb-10">
        <div className="glass-card p-4 rounded-lg border border-voyra-gold/10">
          <p className="text-[10px] uppercase tracking-widest text-voyra-silver mb-1">Destination</p>
          <p className="font-sans text-sm text-voyra-platinum">{context.destination}</p>
        </div>
        
        <div className="glass-card p-4 rounded-lg border border-voyra-gold/10">
          <p className="text-[10px] uppercase tracking-widest text-voyra-silver mb-1">Travel Type</p>
          <div className="inline-block px-2 py-1 bg-voyra-gold/10 text-voyra-gold border border-voyra-gold/20 text-xs rounded">
            {context.type}
          </div>
        </div>

        <div className="glass-card p-4 rounded-lg border border-voyra-gold/10">
          <p className="text-[10px] uppercase tracking-widest text-voyra-silver mb-1">Budget Tier</p>
          <p className="font-sans text-sm text-voyra-platinum">{context.budget}</p>
        </div>
      </div>

      <div className="mt-auto">
        <h3 className="text-xs uppercase tracking-widest text-voyra-gold mb-4 border-b border-voyra-gold/20 pb-2">Emergency One-Sheet</h3>
        <div className="space-y-3 mb-8">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-voyra-silver">Nearest Consulate</p>
            <p className="text-xs text-voyra-platinum font-light">{context.city ? `${context.city} Embassy District` : 'Awaiting location'}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-voyra-silver">Medical Facility</p>
            <p className="text-xs text-voyra-platinum font-light">{context.city ? `Premium Care - ${context.city}` : 'Awaiting location'}</p>
          </div>
        </div>

        <button 
          onClick={handleExport}
          className="w-full py-3 glass-card border border-voyra-gold/30 hover:border-voyra-gold text-voyra-platinum text-sm uppercase tracking-widest transition-colors duration-300 flex items-center justify-center gap-2"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-4 h-4">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Export Consultation
        </button>
      </div>
    </div>
  );
}
