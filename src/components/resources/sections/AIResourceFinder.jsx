import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AIResourceFinder = () => {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const ask = async () => {
    if (!query) return;
    setLoading(true);
    // Mock response - replace with real LLM integration later
    await new Promise((r) => setTimeout(r, 700));
    const response = {
      query,
      recommendations: [
        'Striver Trees Playlist',
        'LeetCode Tree Problems',
        'DBMS Revision Notes',
        'Graph Practice Set',
      ],
    };
    setHistory((h) => [response, ...h].slice(0, 6));
    setLoading(false);
  };

  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">AI Resource Finder</h2>
        <p className="text-sm text-slate-500">Ask the AI what to study next</p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 rounded-2xl bg-white p-6 shadow-lg">
          <div className="flex gap-3">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="I know Java and Arrays. What should I study next?" className="flex-1 rounded-3xl border border-slate-200 px-4 py-3" />
            <button onClick={ask} className="rounded-3xl bg-primary px-4 py-2 text-white">{loading ? 'Thinking...' : 'Ask AI'}</button>
          </div>

          <div className="mt-6 space-y-4">
            {history.map((h, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm text-slate-600">Q: {h.query}</p>
                <div className="mt-2 grid gap-2">
                  <p className="text-sm font-semibold">Recommended Resources</p>
                  {h.recommendations.map((r, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <p className="text-sm">{idx + 1}. {r}</p>
                      <div className="text-xs text-slate-500">Confidence: High</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <p className="text-sm text-slate-500">Tips</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>Be specific: include languages, topics and timelines.</li>
            <li>Use "I know" to tell the AI your background.</li>
            <li>Try prompts like: "I have 3 months to prepare for SDE"</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AIResourceFinder;
