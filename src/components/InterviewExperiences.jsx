import React from 'react';

const InterviewExperiences = ({ experiences }) => {
  return (
    <section className="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-purple-600">Interview experiences</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">Real candidate journeys</h3>
        </div>
        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Learn from outcomes</span>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {experiences.map((experience) => (
          <div key={experience.role} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-slate-950">{experience.role}</p>
                <p className="text-sm text-slate-500">Rounds: {experience.rounds}</p>
              </div>
              <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-purple-700">{experience.outcome}</span>
            </div>
            <p className="mt-4 text-sm text-slate-600">{experience.questions}</p>
            <div className="mt-5 rounded-3xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm">Tip: {experience.tips}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InterviewExperiences;
