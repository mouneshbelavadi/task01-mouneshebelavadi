"use client";

import React, { useEffect } from 'react';
import ChatWindow from '@/components/chat/ChatWindow';
import Sidebar from '@/components/chat/Sidebar';
import { useChatStore } from '@/lib/store';
import { motion } from 'framer-motion';

export default function ChatPage() {
  const { sessions, createSession, activeSessionId } = useChatStore();

  useEffect(() => {
    if (sessions.length === 0 && !activeSessionId) {
      createSession();
    }
  }, [sessions, activeSessionId, createSession]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-6 pt-12 flex flex-col relative overflow-hidden">
      
      {/* Dynamic Animated Background */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.02, 0.04, 0.02],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C9A84C] blur-[150px] rounded-full pointer-events-none"
      />

      <div className="max-w-6xl w-full mx-auto mb-6 flex justify-between items-end border-b border-[rgba(201,168,76,0.3)] pb-4 z-10">
        <div>
          <h1 className="text-4xl font-display text-[#E8E8E8] tracking-wide">Consultation</h1>
          <p className="text-[#9A9A9A] text-sm mt-2 uppercase tracking-widest">Elara • Senior Travel Advisor</p>
        </div>
      </div>
      
      <div className="max-w-6xl w-full mx-auto flex gap-6 z-10">
        <Sidebar />
        <ChatWindow />
      </div>
    </div>
  );
}
