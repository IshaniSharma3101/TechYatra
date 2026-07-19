import React, { useState } from 'react';
import { motion } from 'framer-motion';

const RoadmapGenerator = () => {
  const [formData, setFormData] = useState({
    language: 'Java',
    skills: '50 LeetCode',
    company: 'Amazon',
    time: '6 Months',
  });
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setGenerated(true);
  };

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Personalized Roadmap Generator</h2>
        <p className="mt-2 text-slate-600">Create a custom roadmap tailored to your goals</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-lg border border-slate-100">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Programming Language</label>
              <select value={formData.language} onChange={(e) => setFormData({...formData, language: e.target.value})} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none">
                <option>Java</option>
                <option>Python</option>
                <option>C++</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Current Level</label>
              <select value={formData.skills} onChange={(e) => setFormData({...formData, skills: e.target.value})} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none">
                <option>Beginner (0-30)</option>
                <option>50 LeetCode</option>
                <option>100 LeetCode</option>
                <option>Advanced (150+)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Target Company/Role</label>
              <select value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none">
                <option>Amazon</option>
                <option>Google</option>
                <option>Microsoft</option>
                <option>Full Stack Dev</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Available Time</label>
              <select value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none">
                <option>3 Months</option>
                <option>6 Months</option>
                <option>9 Months</option>
                <option>1 Year</option>
              </select>
            </div>
            <button onClick={handleGenerate} className="w-full rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white hover:brightness-105">
              Generate My Roadmap
            </button>
          </div>
        </div>

        {generated && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-6 border border-purple-100">
            <p className="font-bold text-slate-900">Your Custom Roadmap</p>
            <div className="mt-4 space-y-3">
              <div className="rounded-lg bg-white p-3">
                <p className="text-sm font-semibold">Duration: 24 weeks</p>
                <p className="text-xs text-slate-600 mt-1">Based on {formData.time} timeline and current level</p>
              </div>
              <div className="rounded-lg bg-white p-3">
                <p className="text-sm font-semibold">Topics: 18</p>
                <p className="text-xs text-slate-600 mt-1">Optimized for {formData.company} interviews</p>
              </div>
              <div className="rounded-lg bg-white p-3">
                <p className="text-sm font-semibold">Daily: 2-3 hours</p>
                <p className="text-xs text-slate-600 mt-1">Consistent pace for best results</p>
              </div>
              <button className="w-full rounded-lg bg-purple-600 px-4 py-2 mt-4 text-white hover:brightness-105">Start This Roadmap</button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default RoadmapGenerator;
