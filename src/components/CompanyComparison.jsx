import React from 'react';
import { companyList } from './companyData';

const statMap = {
  dsa: 'DSA Difficulty',
  oa: 'OA Difficulty',
  interview: 'Interview Difficulty',
  design: 'System Design Weightage',
  frequency: 'Hiring Frequency',
  prepTime: 'Prep Time',
  salary: 'Salary Range',
};

const CompanyComparison = ({ pair }) => {
  const left = companyList.find((company) => company.id === pair.left);
  const right = companyList.find((company) => company.id === pair.right);

  if (!left || !right) {
    return null;
  }

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Company comparison</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">{pair.title}</h3>
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Visual benchmark</div>
      </div>
      <div className="mt-8 space-y-4">
        {Object.keys(statMap).map((key) => {
          const leftValue = left.metric[key];
          const rightValue = right.metric[key];
          const leftWidth = Math.min(100, typeof leftValue === 'number' ? leftValue : 70);
          const rightWidth = Math.min(100, typeof rightValue === 'number' ? rightValue : 70);
          return (
            <div key={key} className="space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>{statMap[key]}</span>
                <span className="font-semibold text-slate-900">{typeof leftValue === 'number' ? `${leftValue}%` : leftValue}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-100 p-3">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{left.name}</p>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-gradient-to-r from-purple-600 to-pink-500" style={{ width: `${leftWidth}%` }} />
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-100 p-3">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{right.name}</p>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-gradient-to-r from-slate-900 to-cyan-500" style={{ width: `${rightWidth}%` }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CompanyComparison;
