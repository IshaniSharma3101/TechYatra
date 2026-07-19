import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Mail, Building, MapPin, Calendar, BookOpen, Target, Code, Edit2, Save
} from 'lucide-react';

const ProfileField = ({ label, value, icon: Icon, isEditing, onChange }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
      <Icon className="w-3.5 h-3.5" /> {label}
    </label>
    {isEditing ? (
      <input 
        type="text" 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
      />
    ) : (
      <p className="text-sm font-semibold text-slate-900 px-3 py-2 bg-slate-50/50 border border-transparent rounded-lg">
        {value}
      </p>
    )}
  </div>
);

const Profile = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || 'Rahul Sharma',
    email: user?.email || 'rahul@example.com',
    college: 'IIT Bombay',
    branch: 'Computer Science',
    year: '3rd Year',
    graduation: '2025',
    cgpa: '8.8',
    skills: 'React, Node.js, C++, Python',
    targetCompanies: 'Amazon, Adobe, Microsoft',
    targetRoles: 'SDE, Full Stack Developer',
    projects: '4',
    leetcode: '350',
    linkedin: 'linkedin.com/in/rahulsharma',
    github: 'github.com/rahul123',
    leetcodeProfile: 'leetcode.com/rahul_codes',
    gfg: 'auth.geeksforgeeks.org/user/rahul',
    resume: 'drive.google.com/resume.pdf'
  });

  const handleChange = (field) => (val) => setProfile(p => ({ ...p, [field]: val }));

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Profile</h1>
          <p className="text-slate-500 mt-1">Manage your academic details and targets.</p>
        </div>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-colors ${
            isEditing ? 'bg-primary text-white hover:bg-primary/90 shadow-primary/20' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          {isEditing ? <><Save className="w-4 h-4" /> Save Profile</> : <><Edit2 className="w-4 h-4" /> Edit Profile</>}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        {/* Left Side - User Avatar Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary p-1 mb-6 shadow-xl shadow-primary/20">
            <div className="w-full h-full rounded-full border-4 border-white bg-slate-100 flex items-center justify-center overflow-hidden">
              <span className="text-4xl font-extrabold text-slate-300">
                {profile.name.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">{profile.name}</h2>
          <p className="text-sm text-slate-500 mt-1">{profile.email}</p>
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
              {profile.year}
            </span>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-xs font-bold uppercase tracking-wider">
              CGPA {profile.cgpa}
            </span>
          </div>
        </motion.div>

        {/* Right Side - Details */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-6">
          <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Academic Background</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <ProfileField label="College / University" value={profile.college} icon={Building} isEditing={isEditing} onChange={handleChange('college')} />
              <ProfileField label="Branch / Major" value={profile.branch} icon={BookOpen} isEditing={isEditing} onChange={handleChange('branch')} />
              <ProfileField label="Current Year" value={profile.year} icon={Calendar} isEditing={isEditing} onChange={handleChange('year')} />
              <ProfileField label="Graduation Year" value={profile.graduation} icon={Calendar} isEditing={isEditing} onChange={handleChange('graduation')} />
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Placement Targets</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <ProfileField label="Target Companies" value={profile.targetCompanies} icon={Target} isEditing={isEditing} onChange={handleChange('targetCompanies')} />
              <ProfileField label="Target Roles" value={profile.targetRoles} icon={MapPin} isEditing={isEditing} onChange={handleChange('targetRoles')} />
              <ProfileField label="Core Skills" value={profile.skills} icon={Code} isEditing={isEditing} onChange={handleChange('skills')} />
              <div className="flex gap-4">
                <div className="flex-1">
                  <ProfileField label="Projects" value={profile.projects} icon={BookOpen} isEditing={isEditing} onChange={handleChange('projects')} />
                </div>
                <div className="flex-1">
                  <ProfileField label="LeetCode Solved" value={profile.leetcode} icon={Code} isEditing={isEditing} onChange={handleChange('leetcode')} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Professional Profiles</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <ProfileField label="LinkedIn Profile" value={profile.linkedin} icon={User} isEditing={isEditing} onChange={handleChange('linkedin')} />
              <ProfileField label="GitHub Profile" value={profile.github} icon={Code} isEditing={isEditing} onChange={handleChange('github')} />
              <ProfileField label="LeetCode Profile" value={profile.leetcodeProfile} icon={Code} isEditing={isEditing} onChange={handleChange('leetcodeProfile')} />
              <ProfileField label="GeeksForGeeks" value={profile.gfg} icon={Code} isEditing={isEditing} onChange={handleChange('gfg')} />
              <div className="sm:col-span-2">
                <ProfileField label="Resume Link" value={profile.resume} icon={BookOpen} isEditing={isEditing} onChange={handleChange('resume')} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
