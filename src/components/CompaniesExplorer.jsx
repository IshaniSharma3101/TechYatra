import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, Target, BookOpen, MessageSquare, Building2 } from 'lucide-react';
import CompanyCard from './CompanyCard';
import CategoryComparison from './CategoryComparison';
import AICompanyCoach from './AICompanyCoach';
import { companyList } from './companyData';

const categories = ['Product Based', 'Service Based', 'Startup', 'Remote Friendly', 'High Package', 'Beginner Friendly'];

const CompaniesExplorer = ({ onSelectCompany, onBack }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const visibleCompanies = useMemo(() => {
    return companyList.filter((company) => {
      const matchesSearch = company.name.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === 'All' || company.categories.includes(filter) || company.badge === filter;
      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-16 pt-10">
        
        {/* SECTION 1: HERO */}
        <section className="relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 p-10 lg:p-16 shadow-2xl shadow-primary/5 mb-16">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 relative z-10">
            <div>
              <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-wide uppercase mb-6">
                <Compass className="w-4 h-4" /> Company Intelligence
              </p>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                Explore Companies.<br/>
                <span className="text-gradient">Prepare Smarter.</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl">
                Discover hiring patterns, interview processes, preparation roadmaps, company insights, and AI-powered guidance for your dream companies.
              </p>
              
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary"><Building2 className="w-5 h-5"/></div>
                  <div><p className="font-bold text-slate-900">50+</p><p className="text-xs text-slate-500 font-semibold uppercase">Companies</p></div>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
                  <div className="p-2 bg-secondary/10 rounded-xl text-secondary"><BookOpen className="w-5 h-5"/></div>
                  <div><p className="font-bold text-slate-900">100+</p><p className="text-xs text-slate-500 font-semibold uppercase">Resources</p></div>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
                  <div className="p-2 bg-accent/10 rounded-xl text-accent"><MessageSquare className="w-5 h-5"/></div>
                  <div><p className="font-bold text-slate-900">10k+</p><p className="text-xs text-slate-500 font-semibold uppercase">Experiences</p></div>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center justify-center relative">
               <div className="absolute w-64 h-64 bg-gradient-primary rounded-full blur-3xl opacity-20 animate-pulse" />
               <div className="w-48 h-48 bg-white rounded-3xl shadow-2xl flex items-center justify-center floating-card border border-slate-100 z-10">
                 <Target className="w-20 h-20 text-primary opacity-80" />
               </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: READINESS & PREPARATION INSIGHTS */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Readiness Insights</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-lg shadow-slate-200/50 flex items-center gap-6">
              <div className="relative w-24 h-24 flex items-center justify-center rounded-full bg-slate-50 border-8 border-primary/20">
                <div className="absolute inset-0 rounded-full border-8 border-primary border-t-transparent border-r-transparent transform -rotate-45" />
                <span className="text-2xl font-bold text-slate-900">68%</span>
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">Placement Readiness</p>
                <p className="text-slate-900 font-medium">On track for Service-Based.</p>
                <p className="text-xs text-primary mt-2 font-semibold">Needs +15% for Product roles.</p>
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-lg shadow-slate-200/50 flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-green-500/30">
                <Target className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-1">Company Match</p>
                <p className="text-slate-900 font-medium">Top Match: Accenture</p>
                <p className="text-xs text-emerald-600 mt-2 font-semibold">Based on your SQL & Aptitude skills.</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 shadow-xl shadow-slate-900/20 text-white flex flex-col justify-center relative overflow-hidden">
               <div className="absolute right-0 top-0 w-32 h-32 bg-primary/30 rounded-full blur-2xl" />
               <p className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 relative z-10">Skill Coverage</p>
               <div className="space-y-3 relative z-10">
                 <div>
                   <div className="flex justify-between text-xs font-semibold mb-1"><span>DSA</span><span>45%</span></div>
                   <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-primary w-[45%]" /></div>
                 </div>
                 <div>
                   <div className="flex justify-between text-xs font-semibold mb-1"><span>System Design</span><span>20%</span></div>
                   <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-secondary w-[20%]" /></div>
                 </div>
                 <div>
                   <div className="flex justify-between text-xs font-semibold mb-1"><span>Aptitude</span><span>85%</span></div>
                   <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-accent w-[85%]" /></div>
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: COMPANY EXPLORER */}
        <section className="mb-12">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-slate-200/50">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="relative w-full md:w-96 flex-shrink-0">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search companies, roles..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-900 font-medium"
                />
              </div>
              <div className="flex flex-wrap gap-2 w-full">
                <button
                  onClick={() => setFilter('All')}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${filter === 'All' ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${filter === cat ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: TOP COMPANIES */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Featured Companies</h2>
              <p className="text-slate-500 mt-2">Discover hiring patterns and roadmaps.</p>
            </div>
            <div className="px-4 py-2 bg-slate-100 rounded-full text-sm font-bold text-slate-600">
              {visibleCompanies.length} Results
            </div>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleCompanies.map((company) => (
              <CompanyCard key={company.id} company={company} onSelect={onSelectCompany} />
            ))}
          </div>
        </section>

        {/* SECTION 5 & 6: CATEGORY COMPARISON & AI COACH */}
        <div className="grid xl:grid-cols-[1.2fr_0.8fr] gap-8">
          <section>
            <CategoryComparison />
          </section>
          
          <section>
            <AICompanyCoach />
          </section>
        </div>

      </div>
    </div>
  );
};

export default CompaniesExplorer;
