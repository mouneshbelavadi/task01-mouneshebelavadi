import { create } from 'zustand';
import { ChatMessage } from '@/types';

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: Date;
}

interface ChatState {
  sessions: ChatSession[];
  activeSessionId: string | null;
  isTyping: boolean;
  
  createSession: () => void;
  setActiveSession: (id: string) => void;
  addMessage: (message: ChatMessage) => void;
  updateLastMessage: (content: string) => void;
  setTyping: (typing: boolean) => void;
  
  getActiveSession: () => ChatSession | undefined;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

export const useChatStore = create<ChatState>((set, get) => ({
  sessions: [],
  activeSessionId: null,
  isTyping: false,

  createSession: () => {
    const newSession: ChatSession = {
      id: generateId(),
      title: 'New Consultation',
      messages: [],
      updatedAt: new Date()
    };
    set((state) => ({
      sessions: [newSession, ...state.sessions],
      activeSessionId: newSession.id
    }));
  },

  setActiveSession: (id) => set({ activeSessionId: id }),

  addMessage: (message) => set((state) => {
    let currentSessions = [...state.sessions];
    let activeId = state.activeSessionId;

    if (!activeId) {
      const newSession: ChatSession = {
        id: generateId(),
        title: message.role === 'user' ? message.content.substring(0, 30) + '...' : 'New Consultation',
        messages: [message],
        updatedAt: new Date()
      };
      currentSessions = [newSession, ...currentSessions];
      activeId = newSession.id;
    } else {
      currentSessions = currentSessions.map(session => {
        if (session.id === activeId) {
          let title = session.title;
          if (session.messages.length === 0 && message.role === 'user') {
            title = message.content.substring(0, 30) + '...';
          }
          return {
            ...session,
            title,
            messages: [...session.messages, message],
            updatedAt: new Date()
          };
        }
        return session;
      });
    }

    currentSessions.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

    return { sessions: currentSessions, activeSessionId: activeId };
  }),

  updateLastMessage: (content) => set((state) => {
    if (!state.activeSessionId) return state;
    
    const currentSessions = state.sessions.map(session => {
      if (session.id === state.activeSessionId) {
        const newMessages = [...session.messages];
        if (newMessages.length > 0) {
          newMessages[newMessages.length - 1] = {
            ...newMessages[newMessages.length - 1],
            content
          };
        }
        return { ...session, messages: newMessages, updatedAt: new Date() };
      }
      return session;
    });

    return { sessions: currentSessions };
  }),

  setTyping: (typing) => set({ isTyping: typing }),

  getActiveSession: () => {
    const state = get();
    return state.sessions.find(s => s.id === state.activeSessionId);
  }
}));
