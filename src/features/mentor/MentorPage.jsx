import React, { useState, useEffect } from 'react';
import { useOutletContext, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useMentor } from './hooks/useMentor';
import { ChatWindow } from './components/ChatWindow';
import { MentorInsights } from './components/MentorInsights';
import { QuickActions } from './components/QuickActions';
import { CareerSummaryCard } from './components/CareerSummaryCard';
import { MockInterviewArena } from './components/MockInterviewArena';
import { Sparkles, MessageSquare, Mic } from 'lucide-react';

export const MentorPage = () => {
  const location = useLocation();
  const outletContext = useOutletContext();
  const auth = useAuth();
  const user = outletContext?.user || auth?.user || {};
  const onboarding = outletContext?.onboarding || user?.onboardingData || {};
  const { context, messages, isTyping, sendMessage } = useMentor(user, onboarding);
  
  const [activeTab, setActiveTab] = useState(() => 
    location.pathname.includes('mock-interview') ? 'arena' : 'chat'
  );

  useEffect(() => {
    if (location.pathname.includes('mock-interview')) {
      setActiveTab('arena');
    } else if (location.pathname.includes('mentor')) {
      setActiveTab('chat');
    }
  }, [location.pathname]);

  if (!context) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400">
        <Sparkles className="w-8 h-8 animate-pulse text-primary mb-4" />
        <p className="font-bold">Initializing your AI Mentor Studio...</p>
      </div>
    );
  }

  return (
    <div className="pb-20 max-w-7xl mx-auto space-y-6">
      {/* Header & Mode Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 mb-1">AI Placement Studio</h1>
          <p className="text-sm text-slate-500 font-medium">
            Your personalized career advisor and real-time technical interview evaluation arena.
          </p>
        </div>

        {/* Studio Mode Selector Tabs */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200/80 self-start sm:self-center">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-5 py-2.5 rounded-xl font-extrabold text-sm transition-all flex items-center gap-2 ${
              activeTab === 'chat'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquare size={16} />
            <span>💬 Career Mentor Chat</span>
          </button>
          <button
            onClick={() => setActiveTab('arena')}
            className={`px-5 py-2.5 rounded-xl font-extrabold text-sm transition-all flex items-center gap-2 ${
              activeTab === 'arena'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Mic size={16} />
            <span>🎙️ Mock Interview Arena</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Career Mentor Chat */}
      {activeTab === 'chat' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ChatWindow 
              messages={messages} 
              isTyping={isTyping} 
              onSendMessage={sendMessage} 
            />
          </div>
          
          <div className="space-y-6">
            <MentorInsights context={context} />
            <CareerSummaryCard context={context} />
            <QuickActions onActionClick={sendMessage} />
          </div>
        </div>
      ) : (
        /* Tab 2: Mock Interview Arena */
        <MockInterviewArena user={user} onboarding={onboarding} />
      )}
    </div>
  );
};

export default MentorPage;
