import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { User, Edit2 } from 'lucide-react';

const Profile = () => {
  const { user, onboarding } = useOutletContext();
  const profileName = onboarding?.profileName || user?.fullName || 'Learner';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-extrabold text-slate-800">My Profile</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors">
          <Edit2 className="w-4 h-4" /> Edit Profile
        </button>
      </div>
      
      <section className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm max-w-4xl">
        <div className="flex items-center gap-6 mb-8">
           <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-slate-400" />
           </div>
           <div>
             <h2 className="text-2xl font-bold text-slate-900">{profileName}</h2>
             <p className="text-slate-500 font-medium">{user?.email}</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div>
             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Academic Info</h3>
             <div className="space-y-4">
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-1">College</label>
                   <p className="font-medium text-slate-800">{onboarding?.college || 'Not specified'}</p>
                </div>
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-1">Branch & Semester</label>
                   <p className="font-medium text-slate-800">{onboarding?.branch || 'N/A'} • Sem {onboarding?.semester || 'N/A'}</p>
                </div>
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-1">CGPA</label>
                   <p className="font-medium text-slate-800">{onboarding?.cgpa || 'N/A'}</p>
                </div>
             </div>
           </div>
           <div>
             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Career Info</h3>
             <div className="space-y-4">
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-1">Target Roles</label>
                   <p className="font-medium text-slate-800">{onboarding?.careerGoals?.join(', ') || 'Not specified'}</p>
                </div>
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-1">Dream Companies</label>
                   <p className="font-medium text-slate-800">{onboarding?.dreamCompanies?.join(', ') || 'Not specified'}</p>
                </div>
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-1">Placement Status</label>
                   <p className="font-medium text-slate-800">{onboarding?.placementStatus || 'Not specified'}</p>
                </div>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
