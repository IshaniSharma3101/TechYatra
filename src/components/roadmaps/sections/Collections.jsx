import React from 'react';
import { collections } from '../roadmapsData';

const Collections = () => {
  return (
    <section>
      <h2 className="text-2xl font-bold">Roadmap Collections</h2>
      <div className="mt-6 space-y-8">
        {collections.map((c, idx) => (
          <div key={idx}>
            <h3 className="font-bold text-slate-900 mb-4">{c.category}</h3>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {c.items.map((item) => (
                <div key={item} className="rounded-xl border border-slate-100 bg-white p-4 hover:shadow-lg transition cursor-pointer">
                  <p className="font-semibold text-slate-900">{item}</p>
                  <button className="mt-3 text-sm text-purple-600 hover:text-purple-700">Explore →</button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Collections;
