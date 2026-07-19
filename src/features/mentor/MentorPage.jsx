import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useMentor } from './hooks/useMentor';
import { ChatWindow } from './components/ChatWindow';
import { MentorInsights } from './components/MentorInsights';
import { QuickActions } from './components/QuickActions';
import { CareerSummaryCard } from './components/CareerSummaryCard';
import { Sparkles } from 'lucide-react';

export const MentorPage = () => {
  const outletContext = useOutletContext();
  const auth = useAuth();
  const user = outletContext?.user || auth?.user || {};
  const onboarding = outletContext?.onboarding || user?.onboardingData || {};
  const { context, messages, isTyping, sendMessage } = useMentor(user, onboarding);

  if (!context) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400">
        <Sparkles className="w-8 h-8 animate-pulse text-primary mb-4" />
        <p className="font-bold">Initializing your AI Mentor...</p>
      </div>
    );
  }

  return (
    <div className="pb-20 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-800 mb-2">AI Career Mentor</h1>
        <p className="text-sm text-slate-500 font-medium">Your personalized, context-aware placement coach.</p>
      </div>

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
    </div>
  );
};
