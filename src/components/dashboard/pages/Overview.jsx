import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { User, Activity, Github, Linkedin, Code2 } from 'lucide-react';
import { goalService } from '../../../features/goals/services/goalService';
import { profileAggregationService } from '../../../features/profileIntegrations/services/profileAggregationService';

const Overview = () => {
  const { user, onboarding } = useOutletContext();
  const [missions, setMissions] = useState([]);
  const [dbProfiles, setDbProfiles] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const goals = await goalService.getGoals();
        setMissions(goals || []);
        const profiles = await profileAggregationService.getStoredProfiles();
        setDbProfiles(profiles || {});
      } catch (err) {
        console.error('Error loading overview data:', err);
      }
    };
    fetchData();
  }, [user]);

  const profileName = onboarding?.profileName || user?.fullName || 'Learner';
  const displayName = onboarding?.displayName || profileName.split(' ')[0];
  const targetRoles = onboarding?.careerGoals?.length ? onboarding.careerGoals : ['Software Engineer'];
  const targetCompanies = onboarding?.dreamCompanies?.length ? onboarding.dreamCompanies : ['Top Tech'];
  const placementStatus = onboarding?.placementStatus || 'Preparing';
  const weakness = onboarding?.weakness || 'DSA';
  const studyHours = onboarding?.studyHours || '2-4';
  
  const mapLevelToScore = (lvl) => {
    if (lvl === 'Advanced') return 100;
    if (lvl === 'Intermediate') return 66;
    return 33;
  };

  const skillEntries = onboarding?.skills ? Object.entries(onboarding.skills).map(([k,v]) => ({ name: k, val: mapLevelToScore(v) })) : [];
  skillEntries.sort((a,b) => b.val - a.val);
  
  const strongestSkills = skillEntries.slice(0, 3).map(s => s.name.toUpperCase());
  const weakestSkills = skillEntries.slice(-3).reverse().map(s => s.name.toUpperCase());
  
  let baseSkillScore = skillEntries.length > 0 ? skillEntries.reduce((acc, curr) => acc + curr.val, 0) / skillEntries.length : 50;
  
  let studyHoursScore = 50;
  if (studyHours === '1-2') studyHoursScore = 40;
  if (studyHours === '2-4') studyHoursScore = 60;
  if (studyHours === '4-6') studyHoursScore = 80;
  if (studyHours === '6+') studyHoursScore = 100;

  let statusScore = 50;
  if (placementStatus === 'Just Started') statusScore = 20;
  if (placementStatus === 'Preparing') statusScore = 50;
  if (placementStatus === 'Placement Season') statusScore = 70;
  if (placementStatus === 'Interviewing') statusScore = 90;
  if (placementStatus === 'Already Placed') statusScore = 100;

  const mergedProfiles = {
    ...onboarding?.profiles,
    github: dbProfiles?.github?.profile?.html_url || dbProfiles?.github || onboarding?.profiles?.github,
    leetcode: dbProfiles?.leetcode?.profile?.username ? `https://leetcode.com/${dbProfiles.leetcode.profile.username}` : dbProfiles?.leetcode || onboarding?.profiles?.leetcode,
    codeforces: dbProfiles?.codeforces?.profile?.handle ? `https://codeforces.com/profile/${dbProfiles.codeforces.profile.handle}` : dbProfiles?.codeforces || onboarding?.profiles?.codeforces,
  };

  const connectedProfilesCount = Object.values(mergedProfiles).filter(v => v && typeof v === 'string' && v.trim() !== '').length;
  const profileScore = Math.min(100, connectedProfilesCount * 20);

  const readinessScoreRaw = (baseSkillScore * 0.5) + (studyHoursScore * 0.15) + (statusScore * 0.15) + (profileScore * 0.2);
  const readinessScore = Math.round(readinessScoreRaw);

  let readinessLabel = 'Beginner';
  if (readinessScore >= 31 && readinessScore <= 60) readinessLabel = 'Intermediate';
  if (readinessScore >= 61 && readinessScore <= 80) readinessLabel = 'Placement Ready';
  if (readinessScore > 80) readinessLabel = 'Interview Ready';

  const completedMissionsCount = missions.filter(m => m.status === 'Completed' || m.completed).length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-slate-800 mb-6">Dashboard Overview</h1>
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT PROFILE PANEL */}
        <div className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center border-4 border-white shadow-md mb-4 relative z-10">
             <User className="w-10 h-10 text-primary" />
          </div>
          
          <div className="relative z-10 w-full">
            <h2 className="text-2xl font-extrabold text-text-primary mb-1">{profileName}</h2>
            <p className="text-sm font-bold text-primary mb-2">@{displayName}</p>
            
            <div className="bg-slate-50 rounded-xl p-4 mb-4 border border-ui-border text-left space-y-2">
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Education</p>
               <p className="text-sm font-bold text-slate-800">{onboarding?.college || 'University'}</p>
               <p className="text-sm text-slate-600">{onboarding?.branch || 'Computer Science'} • Sem {onboarding?.semester || '1'}</p>
            </div>

            <div className="flex flex-col gap-2 mb-4">
               <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Placement Status</span>
                  <span className="font-bold text-slate-800">{placementStatus}</span>
               </div>
               <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Target Role</span>
                  <span className="font-bold text-primary">{targetRoles[0]}</span>
               </div>
               <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Profile Completion</span>
                  <span className="font-bold text-emerald-600">100%</span>
               </div>
            </div>
            
            <p className="text-xs text-slate-500 italic mt-4">"Dedicated to cracking {targetCompanies[0]}."</p>
          </div>
        </div>
        
        {/* PROFILE INTELLIGENCE PANEL */}
        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-lg flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          
          <div className="relative z-10">
             <div className="flex justify-between items-start mb-6">
               <h3 className="text-lg font-bold flex items-center gap-2"><Activity className="w-5 h-5 text-emerald-400" /> Career Intelligence</h3>
               <div className="text-right">
                 <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Readiness Status</span>
                 <div className="text-lg font-extrabold text-emerald-400">{readinessLabel}</div>
               </div>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-1">Target</p>
                  <p className="text-lg font-extrabold truncate">{targetCompanies[0]}</p>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-1">Study Hrs</p>
                  <p className="text-lg font-extrabold">{studyHours}/day</p>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-1">Completed</p>
                  <p className="text-lg font-extrabold text-emerald-400">{completedMissionsCount}</p>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/5 relative overflow-hidden">
                  <p className="text-xs text-slate-400 font-bold uppercase mb-1 relative z-10">Score</p>
                  <p className="text-2xl font-extrabold text-primary-200 relative z-10">{readinessScore}%</p>
                  <div className="absolute bottom-0 left-0 h-1 bg-primary-200" style={{width: `${readinessScore}%`}}></div>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <p className="text-xs text-slate-400 font-bold uppercase mb-2">Topic Analysis</p>
                   <div className="space-y-2">
                      <div className="flex justify-between items-center bg-white/5 px-3 py-2 rounded-lg">
                         <span className="text-sm font-medium text-slate-300">Strongest Topics</span>
                         <span className="text-xs font-bold text-emerald-400">{strongestSkills.slice(0,2).join(', ') || 'HTML'}</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/5 px-3 py-2 rounded-lg">
                         <span className="text-sm font-medium text-slate-300">Current Weakness</span>
                         <span className="text-xs font-bold text-red-400">{weakness}</span>
                      </div>
                   </div>
                </div>
                
                <div>
                   <p className="text-xs text-slate-400 font-bold uppercase mb-2">Connected Profiles</p>
                   <div className="flex flex-wrap gap-2">
                      {mergedProfiles.github && (
                        <a href={mergedProfiles.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-700 text-white rounded-md text-xs font-bold border border-slate-600 hover:opacity-80 transition-opacity"><Github className="w-3 h-3"/> GitHub</a>
                      )}
                      {mergedProfiles.leetcode && (
                        <a href={mergedProfiles.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-yellow-500/20 text-yellow-500 rounded-md text-xs font-bold border border-yellow-500/30 hover:opacity-80 transition-opacity"><Code2 className="w-3 h-3"/> LeetCode</a>
                      )}
                      {mergedProfiles.gfg && (
                        <a href={mergedProfiles.gfg} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-500/20 text-emerald-600 rounded-md text-xs font-bold border border-emerald-500/30 hover:opacity-80 transition-opacity"><Code2 className="w-3 h-3"/> GFG</a>
                      )}
                      {mergedProfiles.codeforces && (
                        <a href={mergedProfiles.codeforces} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-blue-500/20 text-blue-600 rounded-md text-xs font-bold border border-blue-500/30 hover:opacity-80 transition-opacity"><Code2 className="w-3 h-3"/> Codeforces</a>
                      )}
                      {mergedProfiles.codechef && (
                        <a href={mergedProfiles.codechef} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-orange-500/20 text-orange-600 rounded-md text-xs font-bold border border-orange-500/30 hover:opacity-80 transition-opacity"><Code2 className="w-3 h-3"/> CodeChef</a>
                      )}
                      {connectedProfilesCount === 0 && (
                        <span className="text-xs font-medium text-slate-500 italic">No profiles connected</span>
                      )}
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Overview;
