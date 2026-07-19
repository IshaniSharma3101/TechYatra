import React from 'react';
import { trending } from '../resourcesData';

const Trending = () => {
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Trending Resources</h2>
        <p className="text-sm text-slate-500">What students are viewing</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {trending.map((t) => (
          <div key={t.id} className="rounded-2xl bg-white p-4 shadow">
            <p className="font-semibold">{t.label}</p>
            <div className="mt-3 flex gap-3 text-sm text-slate-600">
              {t.items.map((it) => (
                <div key={it} className="rounded-md bg-slate-50 px-3 py-2">{it}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Trending;
