"use client";

import React, { useState } from 'react';
import ProposalForm from '@/components/advisor/ProposalForm';
import ProposalOutput from '@/components/advisor/ProposalOutput';
import { generateProposal } from '@/lib/api';
import { ProposalResponse } from '@/types';
import { motion } from 'framer-motion';

export default function AdvisorDashboard() {
  const [isLoading, setIsLoading] = useState(false);
  const [proposalData, setProposalData] = useState<ProposalResponse | null>(null);

  const handleSubmit = async (data: { raw_notes: string, travel_type: string, budget_tier: string }) => {
    setIsLoading(true);
    try {
      const response = await generateProposal(data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((response as any).error) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        alert("Error generating proposal: " + (response as any).error);
      } else {
        setProposalData(response);
      }
    } catch {
      alert("Failed to generate proposal.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-6 pt-12 print:bg-white print:text-black relative overflow-hidden">
      {/* Animated Background */}
      <motion.div 
        animate={{ opacity: [0.01, 0.03, 0.01] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-[#C9A84C] to-transparent pointer-events-none print:hidden"
      />

      <div className="max-w-6xl mx-auto print:hidden mb-12 z-10 relative">
        <h1 className="text-4xl font-display text-[#E8E8E8] tracking-wide mb-2">Advisor Dashboard</h1>
        <p className="text-[#9A9A9A] font-light">Internal tool for synthesizing structured client proposals.</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 print:block z-10 relative">
        <div className="lg:col-span-1 print:hidden">
          <ProposalForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
        
        <div className="lg:col-span-2">
          {proposalData ? (
            <ProposalOutput data={proposalData} />
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full min-h-[500px] backdrop-blur-xl bg-black/30 border border-[rgba(201,168,76,0.15)] rounded-2xl flex flex-col items-center justify-center text-[#9A9A9A] font-light print:hidden shadow-xl"
            >
              <div className="w-16 h-16 border-t-2 border-l-2 border-[#C9A84C] rounded-full animate-spin mb-4 opacity-50" style={{ animationDuration: '3s' }}></div>
              <p>Awaiting client notes for synthesis...</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
