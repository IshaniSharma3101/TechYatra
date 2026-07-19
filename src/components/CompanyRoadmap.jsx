import React from 'react';

const CompanyRoadmap = ({ roadmap }) => {
  return (
    <section className="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-purple-600">Company roadmap</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">Preparation path</h3>
        </div>
        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Progress nodes</span>
      </div>
      <div className="mt-8 grid gap-4">
        {roadmap.map((item, index) => (
          <div key={item} className="group relative overflow-hidden rounded-[1.8rem] border border-slate-200 bg-slate-50 p-5 transition hover:border-purple-500">
            <div className="absolute left-5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-purple-500" />
            <div className="ml-12 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Step {index + 1}</p>
                <p className="mt-2 text-lg font-semibold text-slate-950">{item}</p>
              </div>
              <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-purple-700">{index < 2 ? 'Now' : index === roadmap.length - 1 ? 'Mastery' : 'Next'}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompanyRoadmap;
