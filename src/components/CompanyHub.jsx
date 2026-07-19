import React from 'react';
import { motion } from 'framer-motion';
import CompanyRoadmap from './CompanyRoadmap';
import CompanyAnalytics from './CompanyAnalytics';
import InterviewExperiences from './InterviewExperiences';
import AICompanyCoach from './AICompanyCoach';

const CompanyHub = ({ company, onClose }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="min-h-screen bg-slate-50 text-slate-900 pb-20"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 lg:px-16">
        <button onClick={onClose} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900 bg-white px-5 py-2.5 rounded-full shadow-sm border border-slate-200 hover:shadow-md">
          ← Back to explorer
        </button>

        <section className="rounded-[2.5rem] border border-slate-200 bg-white p-10 lg:p-14 shadow-2xl shadow-primary/5">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <div className="flex items-center gap-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] bg-gradient-to-br from-primary to-secondary text-4xl font-black text-white shadow-xl shadow-primary/30">
                  {company.logo}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Company Hub</p>
                  <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">{company.name}</h1>
                </div>
              </div>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">{company.overview}</p>
              
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl shadow-slate-900/20 relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-24 h-24 bg-primary/30 rounded-full blur-2xl" />
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 relative z-10">Global Rating</p>
                  <p className="mt-2 text-4xl font-extrabold relative z-10">{company.rating}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-6 border border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Hiring Status</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{company.hiring}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-6 border border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Prep Rhythm</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{company.prep}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-[2rem] bg-gradient-to-br from-primary to-secondary p-8 text-white shadow-2xl shadow-primary/20 relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
              <div className="rounded-2xl bg-white/10 backdrop-blur-md p-5 border border-white/10">
                <p className="text-xs font-bold uppercase tracking-widest text-white/70">Company Type</p>
                <p className="mt-2 text-xl font-bold">{company.type}</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-md p-5 border border-white/10">
                <p className="text-xs font-bold uppercase tracking-widest text-white/70">Headquarters</p>
                <p className="mt-2 text-xl font-bold">{company.details.headquarters}</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-md p-5 border border-white/10">
                <p className="text-xs font-bold uppercase tracking-widest text-white/70">Global Presence</p>
                <p className="mt-2 text-xl font-bold">{company.details.global}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Object.entries(company.details).map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-700 border border-slate-100">
                <p className="font-bold uppercase tracking-widest text-slate-400 text-xs mb-2">{label.replace(/([A-Z])/g, ' $1')}</p>
                <p className="font-bold text-slate-900 text-lg">{value}</p>
              </div>
            ))}
          </div>

        </section>

        <section className="mt-10 rounded-[2.5rem] bg-white p-10 border border-slate-200 shadow-xl shadow-slate-200/50">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-accent mb-2">Offices & locations</p>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Global Footprint</h2>
            </div>
          </div>
          <div className="flex flex-wrap items-stretch gap-6">
            <div className="flex-1 rounded-[2rem] bg-slate-900 p-8 text-white shadow-2xl shadow-slate-900/20 relative overflow-hidden min-h-[250px]">
              <div className="absolute right-0 bottom-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 relative z-10">Map View</p>
              <p className="mt-4 text-3xl font-bold relative z-10">Headquarters + India hubs</p>
              <p className="mt-4 max-w-xl text-slate-300 relative z-10">{company.offices.join(', ')} and worldwide offices seamlessly connected.</p>
            </div>
            <div className="grid gap-3 sm:w-[320px]">
              {company.offices.map((office) => (
                <div key={office} className="rounded-2xl bg-slate-50 px-5 py-4 text-slate-700 border border-slate-100">
                  <p className="font-bold text-slate-900">{office}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-6 xl:grid-cols-[1fr_1fr]">
          <CompanyAnalytics company={company} />
          <CompanyRoadmap roadmap={company.roadmap} />
        </section>

        <section className="mt-10 rounded-[2.5rem] bg-white p-10 border border-slate-200 shadow-xl shadow-slate-200/50">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Roles offered</p>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Role Intelligence</h2>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {company.roles.map((role) => (
              <div key={role.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 hover:shadow-lg hover:border-primary/20 transition-all">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <p className="text-xl font-bold text-slate-900">{role.title}</p>
                    <p className="text-sm font-medium text-slate-500 mt-1">{role.badge}</p>
                  </div>
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">{role.difficulty}</div>
                </div>
                <p className="text-sm text-slate-600 mb-6">{role.focus}</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 border border-slate-100">
                    <span className="text-xs font-bold text-slate-500 uppercase">Skills</span>
                    <span className="text-sm font-semibold text-slate-900 text-right">{role.skills.join(', ')}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 border border-slate-100">
                    <span className="text-xs font-bold text-slate-500 uppercase">Salary</span>
                    <span className="text-sm font-bold text-green-600">{role.salary}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 xl:grid-cols-[1fr_0.95fr]">
          <InterviewExperiences experiences={company.experiences} />
          
          <div className="space-y-6">
            <section className="rounded-[2.5rem] bg-white p-8 border border-slate-200 shadow-xl shadow-slate-200/50">
              <div className="mb-6">
                <p className="text-sm font-bold uppercase tracking-widest text-accent mb-2">Resource center</p>
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Curated Prep Resources</h3>
              </div>
              <div className="space-y-4">
                {company.resources.map((resource) => (
                  <div key={resource.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:bg-slate-100 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-slate-900">{resource.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{resource.subtitle}</p>
                      </div>
                      <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">{resource.badge}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <AICompanyCoach />
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default CompanyHub;
