import React from 'react';
import { collections } from '../resourcesData';

const CollectionCard = ({ c }) => (
  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-lg font-semibold">{c.title}</p>
        <p className="mt-1 text-sm text-slate-500">{c.items} resources • {c.duration}</p>
      </div>
      <div className="text-right">
        <p className="font-semibold text-slate-900">{c.popularity}/10</p>
        <p className="text-sm text-slate-500">Popularity</p>
      </div>
    </div>
    <div className="mt-4 flex items-center justify-between">
      <div className="rounded-full bg-primary/10 px-3 py-1 text-primary">{c.difficulty}</div>
      <button className="rounded-3xl bg-primary px-4 py-2 text-white">Explore Collection</button>
    </div>
  </div>
);

const Collections = () => {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Popular Resource Collections</h2>
        <p className="text-sm text-slate-500">Curated bundles for targeted goals</p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {collections.map((c) => (
          <CollectionCard key={c.id} c={c} />
        ))}
      </div>
    </section>
  );
};

export default Collections;
