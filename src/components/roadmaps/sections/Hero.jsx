import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const DestinationCard = ({ dest, onClick }) => (
  <motion.div whileHover={{ y: -8 }} onClick={() => onClick(dest)} className="cursor-pointer rounded-2xl border border-slate-100 bg-white p-6 shadow-lg">
    <div className="text-4xl">{dest.emoji}</div>
    <h3 className="mt-3 text-xl font-bold">{dest.title}</h3>
    <p className="mt-1 text-sm text-slate-600">{dest.desc}</p>
    <div className="mt-4 flex items-center justify-between">
      <div className="text-sm text-slate-500">
        <p>{dest.difficulty}</p>
        <p>{dest.duration}</p>
      </div>
      <div className="text-right">
        <p className="text-2xl font-bold text-purple-600">{dest.progress}%</p>
        <div className="mt-1 h-2 w-24 rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-gradient-to-r from-purple-600 to-pink-500" style={{ width: `${dest.progress}%` }} />
        </div>
      </div>
    </div>
    <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-white hover:brightness-105">
      Continue Journey <ArrowRight className="h-4 w-4" />
    </button>
  </motion.div>
);

const Hero = ({ destinations = [], onSelectDestination = () => {} }) => {
  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-semibold text-purple-600">Roadmaps</p>
        <h1 className="mt-2 text-4xl font-extrabold">Choose Your Destination</h1>
        <p className="mt-3 max-w-2xl text-slate-600">Select your target career path and start your journey towards placement success.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {destinations.map((d) => (
          <DestinationCard key={d.id} dest={d} onClick={onSelectDestination} />
        ))}
      </div>
    </section>
  );
};

export default Hero;
