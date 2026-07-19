import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, Send, Zap, ChevronRight, MessageSquare } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { mentorService } from '../features/mentor/services/mentorService';

const expandedPrompts = [
  { id: 1, text: "Can I crack Amazon in 4 months?", category: "Strategy", color: "text-primary bg-primary/10" },
  { id: 2, text: "Compare Adobe and Microsoft hiring patterns.", category: "Comparison", color: "text-secondary bg-secondary/10" },
  { id: 3, text: "What is Oracle's product role difficulty?", category: "Roles", color: "text-accent bg-accent/10" },
  { id: 4, text: "Show Google interview experiences.", category: "Experience", color: "text-blue-500 bg-blue-100" },
  { id: 5, text: "Build a 3-month roadmap for Atlassian.", category: "Roadmap", color: "text-emerald-500 bg-emerald-100" },
  { id: 6, text: "What are the core skills for TCS Digital?", category: "Skills", color: "text-fuchsia-500 bg-fuchsia-100" }
];

const CompanyAIAssistant = ({ prompts }) => {
  const [query, setQuery] = useState('');
  const [conversation, setConversation] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm your AI Mentor. Choose a question below or ask me anything about your placement preparation."
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleRun = async (customQuery) => {
    const text = customQuery || query;
    if (!text.trim()) return;

    setConversation(prev => [...prev, { role: 'user', content: text }]);
    setQuery('');
    setIsTyping(true);

    const response = await mentorService.sendMessage(text, {
      role: 'Software Engineer',
      weakness: 'DSA & System Design'
    });

    setIsTyping(false);
    if (response.success && response.reply) {
      setConversation(prev => [...prev, {
        role: 'assistant',
        content: response.reply.text
      }]);
    } else {
      setConversation(prev => [...prev, {
        role: 'assistant',
        content: "I'm analyzing your request. Focus on core algorithm patterns and system design trade-offs!"
      }]);
    }
  };

  return (
    <section className="rounded-[2.5rem] bg-white border border-slate-200 p-6 lg:p-10 shadow-2xl shadow-primary/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[300px_1fr]">
        
        {/* Left Sidebar - Suggestions */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white items-center justify-center shadow-lg shadow-primary/20">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Powered by AI</p>
              <h2 className="text-xl font-extrabold text-slate-900">Mentor</h2>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-accent" /> Recommended for you
            </h3>
            <div className="flex flex-col gap-3">
              {expandedPrompts.map((p) => (
                <motion.button
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleRun(p.text)}
                  key={p.id}
                  className="text-left rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-all hover:bg-white hover:shadow-md hover:border-slate-200 group"
                >
                  <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider mb-2 ${p.color}`}>
                    {p.category}
                  </span>
                  <p className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors leading-snug">
                    {p.text}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Area - Chat Interface */}
        <div className="flex flex-col rounded-[2rem] bg-slate-50 border border-slate-200 overflow-hidden h-[600px] shadow-inner">
          {/* Chat header */}
          <div className="bg-white px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="font-bold text-slate-800">Ask Anything</span>
            </div>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              Live Interactive
            </span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <AnimatePresence>
              {conversation.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] rounded-2xl p-5 ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20 rounded-tr-none' 
                      : 'bg-white border border-slate-200 text-slate-700 shadow-sm rounded-tl-none'
                  }`}>
                    {msg.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-100">
                        <Bot className="w-4 h-4 text-primary" />
                        <span className="text-xs font-bold text-slate-900 uppercase">AI Mentor</span>
                      </div>
                    )}
                    <div className="prose prose-sm max-w-none text-sm leading-relaxed">
                      {msg.role === 'assistant' ? <ReactMarkdown>{msg.content}</ReactMarkdown> : msg.content}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl p-4 rounded-tl-none flex gap-1 items-center shadow-sm">
                  <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-primary/80 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </motion.div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="relative flex items-center">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleRun()}
                placeholder="Type your question here..."
                className="w-full bg-slate-50 border border-slate-200 rounded-full py-4 pl-6 pr-16 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
              <button 
                onClick={() => handleRun()}
                disabled={!query.trim() || isTyping}
                className="absolute right-2 w-10 h-10 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-primary/20"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-center text-[10px] text-slate-400 font-medium mt-3 uppercase tracking-widest">
              AI mentor provides guidance, verify facts before interviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyAIAssistant;
