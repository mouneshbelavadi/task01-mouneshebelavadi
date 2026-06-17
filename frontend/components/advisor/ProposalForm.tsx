import React, { useState } from 'react';
import LuxuryInput from '../ui/LuxuryInput';
import GoldButton from '../ui/GoldButton';

interface ProposalFormProps {
  onSubmit: (data: { raw_notes: string, travel_type: string, budget_tier: string }) => void;
  isLoading: boolean;
}

export default function ProposalForm({ onSubmit, isLoading }: ProposalFormProps) {
  const [notes, setNotes] = useState('');
  const [type, setType] = useState('Leisure');
  const [budget, setBudget] = useState('Luxury');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ raw_notes: notes, travel_type: type, budget_tier: budget });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-[#141414] p-8 border border-[rgba(201,168,76,0.2)]">
      <div>
        <label className="block text-[#9A9A9A] text-sm uppercase tracking-widest mb-2">Travel Type</label>
        <select 
          value={type} 
          onChange={(e) => setType(e.target.value)}
          className="w-full bg-[#0A0A0A] border border-[rgba(201,168,76,0.3)] text-[#E8E8E8] px-4 py-3 focus:outline-none focus:border-[#C9A84C]"
        >
          <option>Leisure</option>
          <option>Business</option>
          <option>UHNW Expedition</option>
        </select>
      </div>
      
      <div>
        <label className="block text-[#9A9A9A] text-sm uppercase tracking-widest mb-2">Budget Tier</label>
        <select 
          value={budget} 
          onChange={(e) => setBudget(e.target.value)}
          className="w-full bg-[#0A0A0A] border border-[rgba(201,168,76,0.3)] text-[#E8E8E8] px-4 py-3 focus:outline-none focus:border-[#C9A84C]"
        >
          <option>Comfort</option>
          <option>Luxury</option>
          <option>Ultra-Luxury</option>
          <option>Uncapped</option>
        </select>
      </div>

      <div>
        <label className="block text-[#9A9A9A] text-sm uppercase tracking-widest mb-2">Raw Client Notes</label>
        <LuxuryInput 
          multiline 
          rows={6}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Paste raw unstructured notes here..."
          required
        />
      </div>

      <GoldButton type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'Synthesizing...' : 'Generate Proposal'}
      </GoldButton>
    </form>
  );
}
