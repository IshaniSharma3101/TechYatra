import React from 'react';

const CompanyAnalytics = ({ company }) => {
  return (
    <section className="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-purple-600">Preparation analytics</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">Readiness dashboard</h3>
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Score {company.metric.dsa}%</div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-[2rem] bg-gradient-to-br from-purple-950 to-pink-600 p-6 text-white shadow-2xl shadow-purple-500/20">
          <p className="text-sm uppercase tracking-[0.35em] text-purple-200">Company readiness</p>
          <p className="mt-4 text-5xl font-extrabold">{company.metric.dsa}%</p>
          <p className="mt-3 text-sm text-purple-200">Preparation momentum based on AI signals and hiring trends.</p>
        </div>
        <div className="rounded-[2rem] bg-slate-50 p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Strengths</p>
          <ul className="mt-4 space-y-3 text-slate-700">
            {company.focus.strengths.map((item) => (
              <li key={item} className="rounded-3xl bg-white px-4 py-3 shadow-sm">{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[2rem] bg-slate-50 p-6">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Weaknesses to fix</p>
          <ul className="mt-4 space-y-3 text-slate-700">
            {company.focus.weaknesses.map((item) => (
              <li key={item} className="rounded-3xl bg-white px-4 py-3 shadow-sm">{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CompanyAnalytics;
