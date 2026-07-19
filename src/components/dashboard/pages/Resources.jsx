import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { BookOpen, MonitorSmartphone, Play, ChevronRight } from 'lucide-react';

const Resources = () => {
  const { onboarding } = useOutletContext();
  const targetRoles = onboarding?.careerGoals?.length ? onboarding.careerGoals : ['Software Engineer'];
  const targetCompanies = onboarding?.dreamCompanies?.length ? onboarding.dreamCompanies : ['Top Tech'];
  const weakness = onboarding?.weakness || 'DSA';
  const studyHours = onboarding?.studyHours || '2-4';

  const recommendations = [
    { title: `${targetRoles[0]} Masterclass`, type: 'Recommended Course', time: '40 Hrs' },
    { title: `${weakness} Revision`, type: 'Practice Sheet', time: '150 Qs' },
    { title: `Top 50 ${targetCompanies[0]} Questions`, type: 'Assessment', time: '10 Hrs' },
    { title: `${targetRoles[0].split(' ')[0]} Real-world Project`, type: 'Recommended Project', time: '2 Weeks' }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-slate-800 mb-6">Resources</h1>
      <section className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm max-w-4xl">
         <h3 className="text-xl font-bold text-text-primary mb-2 flex items-center gap-2"><MonitorSmartphone className="text-primary w-6 h-6" /> Smart Recommendations</h3>
         <p className="text-sm text-text-secondary font-medium mb-8">Tailored for {targetRoles[0]} • {studyHours} hrs/day.</p>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {recommendations.map((rec, i) => (
              <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                       <Play className="w-5 h-5 text-primary ml-0.5" />
                    </div>
                    <div>
                       <h4 className="font-bold text-slate-800 text-base">{rec.title}</h4>
                       <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wide">{rec.type} • {rec.time}</p>
                    </div>
                 </div>
                 <ChevronRight className="w-5 h-5 text-slate-300" />
              </div>
           ))}
         </div>
      </section>
    </div>
  );
};

export default Resources;
