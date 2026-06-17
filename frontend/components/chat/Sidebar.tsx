"use client";

import React from 'react';
import { useChatStore } from '@/lib/store';
import { PlusCircle, MessageSquare } from 'lucide-react';

export default function Sidebar() {
  const { sessions, activeSessionId, setActiveSession, createSession } = useChatStore();

  return (
    <div className="w-64 flex flex-col border-r border-[rgba(201,168,76,0.3)] bg-[#0A0A0A]/50 backdrop-blur-xl rounded-l-2xl">
      <div className="p-6 border-b border-[rgba(201,168,76,0.3)]">
        <button 
          onClick={() => createSession()}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-300 font-medium tracking-wide shadow-[0_0_15px_rgba(201,168,76,0.15)] hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]"
        >
          <PlusCircle size={18} />
          NEW JOURNEY
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
        <div className="text-[#9A9A9A] text-xs font-semibold mb-4 ml-2 tracking-widest uppercase">
          History
        </div>
        
        {sessions.length === 0 ? (
          <div className="text-[#9A9A9A] text-sm italic ml-2 opacity-50">No recent journeys</div>
        ) : (
          <div className="flex flex-col gap-2">
            {sessions.map((session) => {
              const isActive = session.id === activeSessionId;
              
              // Get the first user message for the title, or default to "New Consultation"
              const firstUserMsg = session.messages.find(m => m.role === 'user');
              const title = firstUserMsg 
                ? (firstUserMsg.content.length > 25 ? firstUserMsg.content.substring(0, 25) + '...' : firstUserMsg.content)
                : 'New Consultation';
                
              return (
                <button
                  key={session.id}
                  onClick={() => setActiveSession(session.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 text-left ${
                    isActive 
                      ? 'bg-[#1a1a1a] border border-[#C9A84C] text-[#C9A84C] shadow-[0_0_10px_rgba(201,168,76,0.1)]' 
                      : 'border border-transparent text-[#9A9A9A] hover:bg-[#1a1a1a] hover:text-[#E8E8E8]'
                  }`}
                >
                  <MessageSquare size={16} className={isActive ? "text-[#C9A84C]" : "text-[#9A9A9A]"} />
                  <span className="text-sm truncate w-full font-light">{title}</span>
                  {isActive && <span className="text-[#C9A84C] ml-auto text-xs">❯</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
