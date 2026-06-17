"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useChatStore } from '@/lib/store';
import { classifyInput } from '@/lib/api';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import LuxuryInput from '../ui/LuxuryInput';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatWindow() {
  const { getActiveSession, isTyping, addMessage, updateLastMessage, setTyping } = useChatStore();
  const activeSession = getActiveSession();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = activeSession?.messages || [];
  const sessionId = activeSession?.id || 'default';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const submitMessage = async (text: string) => {
    if (!text.trim()) return;

    addMessage({
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    });

    setTyping(true);

    try {
      const classification = await classifyInput(text);
      
      if (!classification.safe) {
        setTyping(false);
        addMessage({
          id: Date.now().toString(),
          role: 'assistant',
          content: "I am unable to assist with that particular request.",
          timestamp: new Date()
        });
        return;
      }

      const responseMessageId = Date.now().toString();
      addMessage({
        id: responseMessageId,
        role: 'assistant',
        content: '',
        timestamp: new Date()
      });

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: sessionId,
          message: text,
          history: messages.map(m => ({ role: m.role, content: m.content }))
        })
      });

      if (!response.body) throw new Error('No readable stream');
      setTyping(false);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullContent = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.replace('data: ', '');
            try {
              const data = JSON.parse(dataStr);
              if (data.delta) {
                fullContent += data.delta;
                updateLastMessage(fullContent);
              } else if (data.error) {
                 fullContent += `\n[Error: ${data.error}]`;
                 updateLastMessage(fullContent);
              }
            } catch {
              // Ignore partial JSON chunks
            }
          }
        }
      }

    } catch {
      setTyping(false);
      addMessage({
        id: Date.now().toString(),
        role: 'assistant',
        content: "I apologize, but I am currently unable to process your request. Please try again later.",
        timestamp: new Date()
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    const userMessage = input.trim();
    setInput('');
    await submitMessage(userMessage);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col flex-1 h-[calc(100vh-100px)] border border-[rgba(201,168,76,0.3)] bg-black/40 backdrop-blur-xl rounded-2xl relative overflow-hidden"
    >
      <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
            <h2 className="font-display text-2xl text-[#C9A84C] mb-2">Welcome</h2>
            <p className="text-[#E8E8E8] font-light">How may I elevate your journey today?</p>
          </div>
        )}
        
        {messages.map((msg, index) => (
          <MessageBubble 
            key={msg.id} 
            message={msg} 
            isLatest={index === messages.length - 1}
            onFormSubmit={(formattedMsg) => submitMessage(formattedMsg)}
          />
        ))}
        
        {isTyping && <TypingIndicator />}
        
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-4 border-t border-[rgba(201,168,76,0.3)] bg-[#0A0A0A]/80 backdrop-blur-md">
        <form onSubmit={handleSubmit} className="flex gap-4">
          <LuxuryInput 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your ideal journey..."
            className="flex-1 rounded-xl bg-[#1a1a1a]/50 border-[rgba(201,168,76,0.2)]"
          />
          <button 
            type="submit" 
            disabled={!input.trim() || isTyping}
            className="px-6 rounded-xl bg-[#C9A84C] text-[#0A0A0A] hover:bg-[#E8E8E8] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-[0_0_15px_rgba(201,168,76,0.3)]"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
