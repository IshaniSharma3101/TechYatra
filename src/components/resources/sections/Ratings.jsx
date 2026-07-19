import React from 'react';
import { Star } from 'lucide-react';

const Ratings = () => {
  const example = { rating: 9.2, reviews: 1245, popularity: 92 };
  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Community Ratings</h2>
        <p className="text-sm text-slate-500">Student feedback & popularity</p>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary text-lg font-bold">{example.rating}</div>
            <div>
              <p className="text-sm text-slate-500">Community Rating</p>
              <p className="mt-1 font-semibold text-slate-900">{example.rating}/10</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400" />)}
            <p className="text-sm text-slate-500">{example.reviews} reviews</p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Popularity</p>
          <div className="mt-3 flex items-center gap-4">
            <div className="h-3 w-full rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${example.popularity}%` }} />
            </div>
            <p className="font-semibold">{example.popularity}%</p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">Top Review</p>
          <p className="mt-2 text-sm text-slate-700">"Structured, practical and placement-focused. Helped me land my SDE internship."</p>
          <p className="mt-3 text-xs text-slate-500">— Sarthak, 2024</p>
        </div>
      </div>
    </section>
  );
};

export default Ratings;
