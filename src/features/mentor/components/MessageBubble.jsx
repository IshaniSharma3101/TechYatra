import React from 'react';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const MessageBubble = ({ message }) => {
  const isMentor = message.sender === 'mentor';

  return (
    <div className={`flex gap-4 ${isMentor ? 'flex-row' : 'flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isMentor ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'}`}>
        {isMentor ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
      </div>
      
      <div className={`max-w-[80%] rounded-2xl p-4 ${isMentor ? 'bg-white border border-slate-100 shadow-sm text-slate-700' : 'bg-primary text-white'}`}>
        {isMentor ? (
          <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-li:my-0">
            <ReactMarkdown>{message.text}</ReactMarkdown>
          </div>
        ) : (
          <p className="text-sm font-medium leading-relaxed">{message.text}</p>
        )}
        <span className={`text-[10px] mt-2 block ${isMentor ? 'text-slate-400' : 'text-primary-100 text-right'}`}>
          {(message.timestamp ? new Date(message.timestamp) : new Date()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};
