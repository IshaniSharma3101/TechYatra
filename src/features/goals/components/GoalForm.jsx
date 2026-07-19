import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export const GoalForm = ({ onAddGoal }) => {
  const [text, setText] = useState('');
  const [type, setType] = useState('Daily');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAddGoal(text, type);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-ui-border shadow-sm flex flex-col sm:flex-row gap-4 items-end">
      <div className="flex-1 w-full">
        <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">New Goal</label>
        <input 
          type="text" 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="E.g., Complete 5 LeetCode Arrays" 
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div className="w-full sm:w-48">
        <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">Frequency</label>
        <select 
          value={type} 
          onChange={(e) => setType(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
          <option value="Custom">Custom</option>
        </select>
      </div>
      <button type="submit" disabled={!text.trim()} className="w-full sm:w-auto px-6 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
        <Plus className="w-4 h-4" /> Add
      </button>
    </form>
  );
};
