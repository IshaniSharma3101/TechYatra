import React, { useState } from 'react';
import { Github, Code2, Link as LinkIcon, Loader2 } from 'lucide-react';

export const ProfileConnectPanel = ({ platform, icon, color, onConnect, loading, isConnected }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url) onConnect(platform, url);
  };

  return (
    <div className={`bg-white rounded-3xl p-6 border ${isConnected ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-100'} shadow-sm`}>
      <div className="flex items-center gap-4 mb-6">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-slate-800 capitalize">{platform}</h3>
          <p className="text-xs font-medium text-slate-400">
            {isConnected ? 'Successfully connected' : 'Connect your profile'}
          </p>
        </div>
      </div>

      {!isConnected ? (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="url" 
              placeholder={`Paste ${platform} URL`}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-sm font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              required
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="bg-slate-900 text-white font-bold text-sm px-4 py-2 rounded-xl hover:bg-slate-800 disabled:opacity-50 transition-colors flex items-center justify-center min-w-[90px]">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Connect'}
          </button>
        </form>
      ) : (
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">
          Profile Synced
        </div>
      )}
    </div>
  );
};
