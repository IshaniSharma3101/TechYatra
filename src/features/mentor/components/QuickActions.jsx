import React from 'react';
import { Calendar, AlertCircle, Building2, Terminal } from 'lucide-react';

export const QuickActions = ({ onActionClick }) => {
  const actions = [
    { id: 1, label: 'Create 30 Day DSA Plan', query: 'Create 30 Day DSA Plan', icon: <Calendar className="w-4 h-4 text-emerald-500" /> },
    { id: 2, label: 'Analyze My Weaknesses', query: 'Analyze my weaknesses', icon: <AlertCircle className="w-4 h-4 text-orange-500" /> },
    { id: 3, label: 'Review Company Readiness', query: 'Review company readiness', icon: <Building2 className="w-4 h-4 text-blue-500" /> },
    { id: 4, label: 'Generate Interview Questions', query: 'Generate interview questions based on my profile', icon: <Terminal className="w-4 h-4 text-purple-500" /> }
  ];

  return (
    <div className="bg-white rounded-3xl p-6 border border-ui-border shadow-sm">
      <h3 className="text-sm font-bold text-slate-800 mb-4">Quick Actions</h3>
      <div className="space-y-3">
        {actions.map(action => (
          <button
            key={action.id}
            onClick={() => onActionClick(action.query)}
            className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-primary/30 hover:bg-slate-50 transition-all text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              {action.icon}
            </div>
            <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
