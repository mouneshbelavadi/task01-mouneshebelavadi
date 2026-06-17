"use client";

import Link from 'next/link';
import GoldButton from '@/components/ui/GoldButton';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0A0A0A] text-center p-6 relative overflow-hidden">
      
      {/* Dynamic Animated Background */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.03, 0.06, 0.03],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C9A84C] blur-[150px] rounded-full pointer-events-none"
      />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-4xl z-10 p-12 backdrop-blur-xl bg-black/20 border border-[rgba(201,168,76,0.15)] rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)]"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-6xl md:text-8xl font-display text-[#E8E8E8] mb-6 tracking-wide"
        >
          The Art of Extraordinary Travel
        </motion.h1>
        
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut" }}
          className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent my-10"
        />
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 mb-12 text-[#9A9A9A] tracking-widest uppercase text-sm font-medium"
        >
          <span className="hover:text-[#C9A84C] transition-colors cursor-default">Virtuoso Access</span>
          <span className="hidden md:inline text-[#C9A84C]">✦</span>
          <span className="hover:text-[#C9A84C] transition-colors cursor-default">Aman Preferred Partner</span>
          <span className="hidden md:inline text-[#C9A84C]">✦</span>
          <span className="hover:text-[#C9A84C] transition-colors cursor-default">24/7 Concierge</span>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-[#E8E8E8] text-lg md:text-xl font-light max-w-2xl mx-auto mb-16 leading-relaxed"
        >
          We curate bespoke journeys for those who seek the exceptional. Our relationships open doors to the world&apos;s most exclusive experiences. Your time is invaluable; allow us to elevate every moment of your journey.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <Link href="/chat">
            <GoldButton>Begin Your Consultation</GoldButton>
          </Link>
        </motion.div>
      </motion.div>
      
    </div>
  );
}
