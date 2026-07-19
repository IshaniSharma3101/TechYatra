import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Target, Star, ChevronRight } from 'lucide-react';

const CompanyCard = ({ name, role, score, focus, type }) => (
  <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-all group">
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-black text-xl shadow-md shadow-primary/20">
          {name.charAt(0)}
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">{name}</h3>
          <p className="text-sm text-slate-500 font-medium">{role}</p>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <span className="text-2xl font-black text-emerald-500">{score}%</span>
        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Readiness</span>
      </div>
    </div>
    
    <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100">
      <p className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Current Focus</p>
      <p className="text-sm font-semibold text-slate-700">{focus}</p>
    </div>

    <div className="flex items-center justify-between">
      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
        type === 'Target' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'
      }`}>
        {type}
      </span>
      <button className="flex items-center gap-1 text-sm font-bold text-primary group-hover:text-secondary transition-colors">
        Continue Prep <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  </motion.div>
);

const MyCompanies = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Companies</h1>
          <p className="text-slate-500 mt-1">Track your target companies and preparation readiness.</p>
        </div>
        <button className="bg-primary text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
          + Add Target Company
        </button>
      </div>

      <section>
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-accent" /> Target Companies
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <CompanyCard name="Amazon" role="SDE I" score={72} focus="Graph Algorithms, System Design" type="Target" />
          <CompanyCard name="Adobe" role="MTS" score={65} focus="Dynamic Programming, OOP" type="Target" />
          <CompanyCard name="Microsoft" role="Software Engineer" score={58} focus="Trees, Operating Systems" type="Target" />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-primary" /> Recommended based on your profile
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 opacity-90">
          <CompanyCard name="Oracle" role="Server Technology" score={45} focus="DBMS, SQL, Core Java" type="Recommended" />
          <CompanyCard name="Atlassian" role="Backend Developer" score={40} focus="System Design, React" type="Recommended" />
        </div>
      </section>
    </div>
  );
};

export default MyCompanies;
