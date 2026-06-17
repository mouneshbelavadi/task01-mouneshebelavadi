/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { ChatMessage } from '@/types';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import TripDetailsForm from './TripDetailsForm';

interface MessageBubbleProps {
  message: ChatMessage;
  isLatest?: boolean;
  onFormSubmit?: (formattedMessage: string) => void;
}

export default function MessageBubble({ message, isLatest, onFormSubmit }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  
  // Simple heuristic: If it's the assistant, asks for specific details, and is the latest message, show the form
  const shouldShowForm = !isUser && isLatest && 
    message.content.toLowerCase().includes('mode of transportation') && 
    message.content.toLowerCase().includes('origin');
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} mb-6 w-full`}
    >
      <div 
        className={`max-w-[85%] p-5 rounded-2xl border backdrop-blur-md shadow-lg ${
          isUser 
            ? 'bg-[#141414]/80 border-[rgba(201,168,76,0.15)] text-[#E8E8E8] rounded-tr-sm' 
            : 'bg-[#0A0A0A]/90 border-[rgba(201,168,76,0.4)] text-[#C9A84C] font-light tracking-wide leading-relaxed rounded-tl-sm w-full'
        }`}
      >
        <div className="markdown-content">
          <ReactMarkdown
            components={{
              p: ({node: _, ...props}) => <p className="mb-4 last:mb-0" {...props} />,
              strong: ({node: _, ...props}) => <strong className="font-semibold text-white" {...props} />,
              ul: ({node: _, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
              ol: ({node: _, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-2" {...props} />,
              li: ({node: _, ...props}) => <li className="pl-2" {...props} />,
              a: ({node: _, ...props}) => <a className="text-[#C9A84C] hover:text-[#E8E8E8] underline" {...props} />,
            }}
          >
            {message.content}
          </ReactMarkdown>
        </div>
        
        {shouldShowForm && onFormSubmit && (
          <TripDetailsForm onSubmit={onFormSubmit} />
        )}
      </div>
      <div className="text-[#5A5A5A] text-xs mt-2 font-medium tracking-wider px-1">
        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </motion.div>
  );
}
