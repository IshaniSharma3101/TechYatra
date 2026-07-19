import React from 'react';
import { roadmaps } from '../resourcesData';

const RoadmapCard = ({ r }) => (
  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-lg font-semibold">{r.title}</p>
        <p className="mt-1 text-sm text-slate-500">{r.topics.join(' • ')}</p>
      </div>
      <div className="text-right">
        <p className="font-semibold">{r.duration}</p>
        <p className="text-sm text-slate-500">{r.difficulty}</p>
      </div>
    </div>
    <div className="mt-4 flex items-center justify-between">
      <button className="rounded-3xl bg-primary px-4 py-2 text-white">Explore Roadmap</button>
      <p className="text-sm text-slate-500">{r.topics.length} topics</p>
    </div>
  </div>
);

const Roadmaps = () => {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Featured Roadmaps</h2>
        <p className="text-sm text-slate-500">Structured paths to skill mastery</p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {roadmaps.map((r) => (
          <RoadmapCard key={r.id} r={r} />
        ))}
      </div>
    </section>
  );
};

export default Roadmaps;
