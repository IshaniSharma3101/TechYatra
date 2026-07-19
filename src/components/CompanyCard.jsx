import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Activity, Briefcase } from 'lucide-react';

const CompanyCard = ({ company, onSelect }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/50 transition-shadow hover:shadow-2xl hover:shadow-primary/10"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-2xl font-bold text-white shadow-lg shadow-primary/20">
            {company.logo}
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
            {company.difficulty}
          </span>
        </div>
        
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{company.name}</h3>
        <p className="mt-1 text-sm font-medium text-slate-500">{company.type}</p>
        
        <div className="mt-8 space-y-4">
          <div className="flex items-center text-sm">
            <Activity className="w-5 h-5 text-slate-400 mr-3" />
            <span className="text-slate-600 w-28">Hiring Freq:</span>
            <span className="font-semibold text-slate-900">{company.hiring}</span>
          </div>
          <div className="flex items-center text-sm">
            <Clock className="w-5 h-5 text-slate-400 mr-3" />
            <span className="text-slate-600 w-28">Prep Time:</span>
            <span className="font-semibold text-slate-900">{company.prep}</span>
          </div>
          <div className="flex items-center text-sm">
            <Briefcase className="w-5 h-5 text-slate-400 mr-3" />
            <span className="text-slate-600 w-28">Open Roles:</span>
            <span className="font-semibold text-slate-900">{company.openings}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onSelect(company.id)}
        className="mt-10 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-50 py-4 text-sm font-bold text-slate-900 transition-colors group-hover:bg-primary group-hover:text-white"
      >
        Explore Company
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>
    </motion.div>
  );
};

export default CompanyCard;
