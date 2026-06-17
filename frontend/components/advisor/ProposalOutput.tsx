import React from 'react';
import { ProposalResponse } from '@/types';
import { motion } from 'framer-motion';

interface ProposalOutputProps {
  data: ProposalResponse;
}

export default function ProposalOutput({ data }: ProposalOutputProps) {
  const { proposal } = data;

  const handlePrint = () => {
    window.print();
  };

  const Section = ({ title, content, delay }: { title: string, content: string, delay: number }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8 }}
      className="mb-8"
    >
      <h3 className="text-[#C9A84C] font-display text-2xl mb-4 border-b border-[rgba(201,168,76,0.3)] pb-2">{title}</h3>
      <p className="text-[#E8E8E8] font-light leading-relaxed whitespace-pre-wrap">{content}</p>
    </motion.div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="backdrop-blur-xl bg-black/40 border border-[#C9A84C] p-12 rounded-2xl shadow-[0_0_40px_rgba(201,168,76,0.1)] print:border-none print:p-0 print:shadow-none print:bg-transparent text-left"
    >
      <div className="flex justify-between items-start mb-12">
        <div>
          <h2 className="text-4xl font-display text-[#E8E8E8]">Bespoke Itinerary Proposal</h2>
          <p className="text-[#9A9A9A] tracking-widest uppercase text-sm mt-2">Curated by Elara</p>
        </div>
        <button 
          onClick={handlePrint}
          className="print:hidden text-[#C9A84C] border border-[#C9A84C] px-4 py-2 rounded-md hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-colors uppercase tracking-widest text-xs"
        >
          Export PDF
        </button>
      </div>

      <Section title="Executive Summary" content={proposal.executive_summary} delay={0.2} />
      <Section title="Destination Highlights" content={proposal.destination_highlights} delay={0.4} />
      <Section title="Accommodation" content={proposal.accommodation} delay={0.6} />
      <Section title="Exclusive Experiences" content={proposal.experiences} delay={0.8} />
      <Section title="Ground Logistics" content={proposal.logistics} delay={1.0} />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mb-8"
      >
        <h3 className="text-[#C9A84C] font-display text-2xl mb-4 border-b border-[rgba(201,168,76,0.3)] pb-2">Estimated Investment Range</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 rounded-xl border border-[rgba(201,168,76,0.2)] bg-[#141414]/50">
            <h4 className="text-[#9A9A9A] uppercase tracking-widest text-xs mb-2">Comfort</h4>
            <p className="text-[#E8E8E8]">{proposal.investment_range.comfort}</p>
          </div>
          <div className="p-6 rounded-xl border border-[rgba(201,168,76,0.5)] bg-[#C9A84C]/10 shadow-[0_0_20px_rgba(201,168,76,0.15)] transform scale-105">
            <h4 className="text-[#C9A84C] uppercase tracking-widest text-xs mb-2 font-bold">Luxury</h4>
            <p className="text-[#E8E8E8]">{proposal.investment_range.luxury}</p>
          </div>
          <div className="p-6 rounded-xl border border-[rgba(201,168,76,0.2)] bg-[#141414]/50">
            <h4 className="text-[#9A9A9A] uppercase tracking-widest text-xs mb-2">Ultra</h4>
            <p className="text-[#E8E8E8]">{proposal.investment_range.ultra}</p>
          </div>
        </div>
      </motion.div>

      <Section title="Why Book Through Us" content={proposal.why_advisor} delay={1.4} />
    </motion.div>
  );
}
