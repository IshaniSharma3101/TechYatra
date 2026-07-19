import React, { useState } from 'react';
import { Bot, Send, Sparkles } from 'lucide-react';

const AICompanyCoach = () => {
  const [query, setQuery] = useState('');
  
  const suggestedPrompts = [
    "Can I crack Amazon in 4 months?",
    "Which companies should I target?",
    "Compare Product Based and Service Based companies.",
    "Create a roadmap for Adobe.",
    "What skills should I learn for startups?"
  ];

  const handlePromptClick = (prompt) => {
    setQuery(prompt);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/20">
          <Bot className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">AI Company Coach</h2>
          <p className="text-sm text-slate-500">Ask anything about hiring, companies, or preparation strategies.</p>
        </div>
      </div>

      <div className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100 min-h-[160px] flex items-center justify-center text-slate-400">
        <div className="text-center">
          <Sparkles className="w-8 h-8 mx-auto mb-3 text-primary/40" />
          <p>I'm your dedicated AI coach. How can I help you today?</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {suggestedPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handlePromptClick(prompt)}
            className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask a question..."
          className="w-full pl-6 pr-14 py-4 rounded-full border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-900"
        />
        <button className="absolute right-2 top-2 bottom-2 w-10 h-10 flex items-center justify-center rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AICompanyCoach;
