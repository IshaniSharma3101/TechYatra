import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, ChevronDown, Rocket, Building2, Briefcase } from 'lucide-react';

const comparisonData = {
  'Product Based': {
    icon: <Rocket className="w-6 h-6 text-primary" />,
    description: 'Companies that build and sell their own products (e.g., Google, Amazon, Atlassian).',
    hiringProcess: 'DSA focused, 4-5 rounds of technical interviews.',
    difficulty: 'High',
    focus: { dsa: 95, projects: 80, communication: 70, systemDesign: 90 },
    pros: ['High Salary', 'Deep Engineering', 'Stock Options (ESOPs)'],
    cons: ['Very competitive', 'Long interview process'],
    prepAdvice: 'Master Data Structures and Algorithms (LeetCode Medium/Hard). Focus heavily on System Design for experienced roles.'
  },
  'Service Based': {
    icon: <Building2 className="w-6 h-6 text-secondary" />,
    description: 'Companies that provide IT services and consulting to other businesses (e.g., TCS, Accenture).',
    hiringProcess: 'Aptitude test, basic coding, HR interview. Mass hiring events.',
    difficulty: 'Low-Medium',
    focus: { dsa: 60, projects: 65, communication: 90, systemDesign: 40 },
    pros: ['Job Security', 'Easier to crack', 'Vast training programs'],
    cons: ['Slower growth', 'Lower starting salary'],
    prepAdvice: 'Focus on Quantitative Aptitude, logical reasoning, verbal ability, and core CS fundamentals (OS, DBMS, SQL).'
  },
  'Startups': {
    icon: <Briefcase className="w-6 h-6 text-accent" />,
    description: 'Fast-growing emerging companies solving specific problems.',
    hiringProcess: 'Take-home assignments, practical coding, cultural fit interviews.',
    difficulty: 'Medium-High',
    focus: { dsa: 65, projects: 95, communication: 85, systemDesign: 70 },
    pros: ['Fast growth', 'Broad learning', 'High impact'],
    cons: ['Less stability', 'Chaotic environment'],
    prepAdvice: 'Build end-to-end projects. Have a live portfolio or GitHub to show. Show passion, ownership, and ability to learn fast.'
  }
};

const CategoryComparison = () => {
  const [activeCategory, setActiveCategory] = useState('Product Based');

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Compare Categories</h2>
        <p className="mt-2 text-slate-500">Understand the difference to align your preparation strategy.</p>
      </div>

      <div className="flex flex-wrap gap-4 mb-8 border-b border-slate-100 pb-4">
        {Object.keys(comparisonData).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              activeCategory === cat ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-slate-50 rounded-2xl">
              {comparisonData[activeCategory].icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{activeCategory} Companies</h3>
              <p className="text-sm text-slate-600">{comparisonData[activeCategory].description}</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-2">Hiring Process</p>
                <p className="text-slate-900 font-medium">{comparisonData[activeCategory].hiringProcess}</p>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3">Skill Importance</p>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">DSA & Algorithms</span>
                    <span className="font-bold text-slate-900">{comparisonData[activeCategory].focus.dsa}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Projects & Dev</span>
                    <span className="font-bold text-slate-900">{comparisonData[activeCategory].focus.projects}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Communication</span>
                    <span className="font-bold text-slate-900">{comparisonData[activeCategory].focus.communication}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-5 bg-green-50/50 rounded-2xl border border-green-100">
                <p className="text-xs uppercase tracking-wider text-green-700 font-bold mb-3">Why choose them?</p>
                <ul className="space-y-2">
                  {comparisonData[activeCategory].pros.map((pro, i) => (
                    <li key={i} className="flex items-center text-sm text-green-900">
                      <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" /> {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-5 bg-orange-50/50 rounded-2xl border border-orange-100">
                <p className="text-xs uppercase tracking-wider text-orange-700 font-bold mb-3">The Trade-offs</p>
                <ul className="space-y-2">
                  {comparisonData[activeCategory].cons.map((con, i) => (
                    <li key={i} className="flex items-center text-sm text-orange-900">
                      <AlertCircle className="w-4 h-4 mr-2 text-orange-600" /> {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-br from-primary to-secondary rounded-2xl text-white shadow-lg shadow-primary/20">
            <h4 className="font-bold text-lg mb-2">How to prepare?</h4>
            <p className="text-sm text-white/90 leading-relaxed">{comparisonData[activeCategory].prepAdvice}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default CategoryComparison;
