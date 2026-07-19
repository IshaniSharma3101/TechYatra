import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AIRoadmapCoach = () => {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const ask = async () => {
    if (!query) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const response = {
      query,
      suggestions: [
        'Complete Graphs (1-2 weeks)',
        'Revise Trees fundamentals',
        'Start Dynamic Programming',
      ],
    };
    setHistory((h) => [response, ...h].slice(0, 5));
    setQuery('');
    setLoading(false);
  };

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold">AI Roadmap Coach</h2>
        <p className="mt-2 text-slate-600">Get personalized guidance based on your progress</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-lg border border-slate-100">
          <div className="flex gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && ask()}
              placeholder="What should I do next?"
              className="flex-1 rounded-lg border border-slate-200 px-4 py-2 outline-none focus:ring-2 focus:ring-purple-400"
            />
            <button onClick={ask} className="rounded-lg bg-purple-600 px-4 py-2 text-white hover:brightness-105">
              {loading ? 'Thinking...' : 'Ask'}
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {history.map((h, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg bg-slate-50 p-4 border border-slate-100">
                <p className="font-semibold text-slate-900">Q: {h.query}</p>
                <div className="mt-3 space-y-2">
                  <p className="text-sm font-semibold text-slate-700">Suggested Next Steps:</p>
                  {h.suggestions.map((s, idx) => (
                    <div key={idx} className="text-sm text-slate-600">✓ {s}</div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-6 border border-purple-100 h-fit">
          <p className="font-semibold text-slate-900">Quick Tips</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>✨ Ask about your next topic</li>
            <li>📊 Request progress analysis</li>
            <li>🎯 Get pacing recommendations</li>
            <li>💡 Learn interview strategies</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AIRoadmapCoach;
