import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Map, Target, Building2, Code2, CheckCircle, Clock, 
  TrendingUp, Award, Zap, BookOpen, MessageSquare, Plus, Check, Play,
  Github, Linkedin, Briefcase, ChevronRight, Activity, Globe, MonitorSmartphone, Trash2
} from 'lucide-react';

const DashboardOverview = ({ user }) => {
  const [onboarding, setOnboarding] = useState(null);
  const [missions, setMissions] = useState([]);
  const [newMissionText, setNewMissionText] = useState('');
  const [showAddMission, setShowAddMission] = useState(false);
  
  useEffect(() => {
    if (user?._id) {
      const stored = localStorage.getItem(`techyatra_onboarding_${user._id}`);
      if (stored) {
        const data = JSON.parse(stored);
        setOnboarding(data);
        
        const storedMissions = localStorage.getItem(`techyatra_goals_${user._id}`);
        if (storedMissions) {
          setMissions(JSON.parse(storedMissions));
        } else {
          const initialMissions = (data.interests || ['Web Dev']).slice(0, 2).map(c => ({
            id: Math.random().toString(36).substring(7), text: `Master ${c} fundamentals`, completed: false
          }));
          initialMissions.push({ id: Math.random().toString(36).substring(7), text: `Improve ${data.weakness || 'DSA'}`, completed: false });
          initialMissions.push({ id: Math.random().toString(36).substring(7), text: `Solve 50 ${data.dreamCompanies?.[0] || 'Target Company'} questions`, completed: false });
          setMissions(initialMissions);
          localStorage.setItem(`techyatra_goals_${user._id}`, JSON.stringify(initialMissions));
        }
      }
    }
  }, [user]);

  const saveMissions = (newMissions) => {
    setMissions(newMissions);
    localStorage.setItem(`techyatra_goals_${user._id}`, JSON.stringify(newMissions));
  };

  // Derived Data mapped from onboarding
  const profileName = onboarding?.profileName || user?.fullName || 'Learner';
  const displayName = onboarding?.displayName || profileName.split(' ')[0];
  const targetRoles = onboarding?.careerGoals?.length ? onboarding.careerGoals : ['Software Engineer'];
  const targetCompanies = onboarding?.dreamCompanies?.length ? onboarding.dreamCompanies : ['Top Tech'];
  const placementStatus = onboarding?.placementStatus || 'Preparing';
  const weakness = onboarding?.weakness || 'DSA';
  const studyHours = onboarding?.studyHours || '2-4';
  
  // Placement Readiness Engine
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

  // Calculate Profile Score (20 points per connected profile, max 100)
  const connectedProfilesCount = onboarding?.profiles ? Object.values(onboarding.profiles).filter(v => v && v.trim() !== '').length : 0;
  const profileScore = Math.min(100, connectedProfilesCount * 20);

  // Weighting the readiness score
  const readinessScoreRaw = (baseSkillScore * 0.5) + (studyHoursScore * 0.15) + (statusScore * 0.15) + (profileScore * 0.2);
  const readinessScore = Math.round(readinessScoreRaw);

  let readinessLabel = 'Beginner';
  if (readinessScore >= 31 && readinessScore <= 60) readinessLabel = 'Intermediate';
  if (readinessScore >= 61 && readinessScore <= 80) readinessLabel = 'Placement Ready';
  if (readinessScore > 80) readinessLabel = 'Interview Ready';

  // SECTION 1 & 2: LEFT PROFILE PANEL & PROFILE INTELLIGENCE
  const SectionProfile = () => (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* LEFT PROFILE PANEL */}
      <div className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center border-4 border-white shadow-md mb-4 relative z-10">
           <User className="w-10 h-10 text-primary" />
        </div>
        
        <div className="relative z-10 w-full">
          <h1 className="text-2xl font-extrabold text-text-primary mb-1">{profileName}</h1>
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
                <p className="text-lg font-extrabold text-emerald-400">{missions.filter(m=>m.completed).length}</p>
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
                    {onboarding?.profiles?.github && (
                      <a href={onboarding.profiles.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-700 text-white rounded-md text-xs font-bold border border-slate-600 hover:opacity-80 transition-opacity"><Github className="w-3 h-3"/> GitHub</a>
                    )}
                    {onboarding?.profiles?.leetcode && (
                      <a href={onboarding.profiles.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-yellow-500/20 text-yellow-600 rounded-md text-xs font-bold border border-yellow-500/30 hover:opacity-80 transition-opacity"><Code2 className="w-3 h-3"/> LeetCode</a>
                    )}
                    {onboarding?.profiles?.gfg && (
                      <a href={onboarding.profiles.gfg} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-500/20 text-emerald-600 rounded-md text-xs font-bold border border-emerald-500/30 hover:opacity-80 transition-opacity"><Code2 className="w-3 h-3"/> GFG</a>
                    )}
                    {onboarding?.profiles?.codeforces && (
                      <a href={onboarding.profiles.codeforces} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-blue-500/20 text-blue-600 rounded-md text-xs font-bold border border-blue-500/30 hover:opacity-80 transition-opacity"><Code2 className="w-3 h-3"/> Codeforces</a>
                    )}
                    {onboarding?.profiles?.codechef && (
                      <a href={onboarding.profiles.codechef} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-2.5 py-1.5 bg-orange-500/20 text-orange-600 rounded-md text-xs font-bold border border-orange-500/30 hover:opacity-80 transition-opacity"><Code2 className="w-3 h-3"/> CodeChef</a>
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
  );

  // SECTION 3 & 4: RECOMMENDATIONS & MISSION TRACKER
  const SectionRecommendationsAndMission = () => {
    const handleToggleMission = (id) => {
      saveMissions(missions.map(m => m.id === id ? { ...m, completed: !m.completed } : m));
    };

    const handleDeleteMission = (id) => {
      saveMissions(missions.filter(m => m.id !== id));
    };

    const handleAddMission = (e) => {
      e.preventDefault();
      if (newMissionText.trim()) {
        saveMissions([...missions, { id: Math.random().toString(36).substring(7), text: newMissionText, completed: false }]);
        setNewMissionText('');
        setShowAddMission(false);
      }
    };
    
    // Dynamic recommendations
    const recommendations = [
      { title: `${targetRoles[0]} Masterclass`, type: 'Recommended Course', time: '40 Hrs' },
      { title: `${weakness} Revision`, type: 'Practice Sheet', time: '150 Qs' },
      { title: `Top 50 ${targetCompanies[0]} Questions`, type: 'Assessment', time: '10 Hrs' },
      { title: `${targetRoles[0].split(' ')[0]} Real-world Project`, type: 'Recommended Project', time: '2 Weeks' }
    ];

    const completedMissions = missions.filter(m => m.completed).length;
    const missionProgress = missions.length > 0 ? Math.round((completedMissions / missions.length) * 100) : 0;
    const currentStreak = Math.max(1, Math.floor(completedMissions / 2)); // Mock streak

    return (
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* RECOMMENDATION ENGINE */}
        <section className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm">
           <h3 className="text-xl font-bold text-text-primary mb-2 flex items-center gap-2"><MonitorSmartphone className="text-primary w-6 h-6" /> Smart Recommendations</h3>
           <p className="text-sm text-text-secondary font-medium mb-6">Tailored for {targetRoles[0]} • {studyHours} hrs/day.</p>
           
           <div className="space-y-4">
             {recommendations.map((rec, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                         <Play className="w-4 h-4 text-primary ml-0.5" />
                      </div>
                      <div>
                         <h4 className="font-bold text-slate-800 text-sm">{rec.title}</h4>
                         <p className="text-xs font-bold text-slate-400 mt-0.5 uppercase tracking-wide">{rec.type} • {rec.time}</p>
                      </div>
                   </div>
                   <ChevronRight className="w-5 h-5 text-slate-300" />
                </div>
             ))}
           </div>
        </section>

        {/* MISSION TRACKER */}
        <section className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm flex flex-col h-[450px]">
           <div className="flex justify-between items-center mb-6">
             <div>
               <h3 className="text-xl font-bold text-text-primary flex items-center gap-2"><Award className="text-accent w-6 h-6" /> Goal Tracker</h3>
               <p className="text-sm text-text-secondary font-medium mt-1">Streak: {currentStreak} 🔥 • Goals: {completedMissions}</p>
             </div>
             <button 
                onClick={() => setShowAddMission(!showAddMission)}
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-colors">
                <Plus className={`w-5 h-5 transition-transform ${showAddMission ? 'rotate-45' : ''}`} />
             </button>
           </div>
           
           <div className="mb-4">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-slate-500">Mission Progress</span>
                <span className="text-primary">{missionProgress}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all duration-500" style={{width: `${missionProgress}%`}}></div>
              </div>
           </div>

           {showAddMission && (
             <form onSubmit={handleAddMission} className="mb-4 flex gap-2">
               <input 
                 type="text" 
                 value={newMissionText} 
                 onChange={(e) => setNewMissionText(e.target.value)} 
                 placeholder="E.g., Complete Arrays, Learn OOPs" 
                 className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-medium focus:outline-none focus:border-primary"
                 autoFocus
               />
               <button type="submit" className="bg-primary text-white px-4 rounded-xl text-sm font-bold hover:bg-primary-dark">Add</button>
             </form>
           )}

           <div className="space-y-3 flex-1 overflow-y-auto pr-2">
             {missions.length === 0 && <p className="text-center text-slate-400 text-sm py-4">No goals yet. Add one!</p>}
             {missions.map(mission => (
                <div key={mission.id} className={`flex items-center justify-between p-4 rounded-xl border transition-all ${mission.completed ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-white border-slate-200 hover:border-primary/40'}`}>
                   <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => handleToggleMission(mission.id)}>
                     <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${mission.completed ? 'bg-primary border-primary text-white' : 'border-slate-300 text-transparent'}`}>
                        <Check className="w-4 h-4" />
                     </div>
                     <span className={`font-bold text-sm ${mission.completed ? 'line-through text-slate-500' : 'text-slate-800'}`}>{mission.text}</span>
                   </div>
                   <button onClick={() => handleDeleteMission(mission.id)} className="text-slate-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors">
                     <Trash2 className="w-4 h-4" />
                   </button>
                </div>
             ))}
           </div>
        </section>
      </div>
    );
  };

  // SECTION 5: AI GENERATED ROADMAP
  const SectionRoadmap = () => {
    // Hardcoded phases for Phase A completion
    const phases = [
      { phase: 'Phase 1', title: `Core ${targetRoles[0].split(' ')[0]}`, items: ['Language Fundamentals', 'Data Structures', 'Basic Algorithms'] },
      { phase: 'Phase 2', title: 'Advanced Concepts', items: ['Object Oriented Programming', 'System Design Basics', 'Databases'] },
      { phase: 'Phase 3', title: `Mastering ${weakness}`, items: [`${weakness} Deep Dive`, 'Practice 50+ Questions', 'Mock Assessments'] },
      { phase: 'Phase 4', title: 'Projects & Portfolio', items: ['Build 2 Core Projects', 'Deploy to Production', 'GitHub Profile Review'] },
      { phase: 'Phase 5', title: `${targetCompanies[0]} Preparation`, items: ['Company Specific Questions', 'Mock Interviews', 'Resume Polish'] }
    ];

    return (
      <section className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm overflow-hidden">
         <h3 className="text-xl font-bold text-text-primary mb-2 flex items-center gap-2"><Map className="text-primary w-6 h-6" /> AI Roadmap Generator</h3>
         <p className="text-sm text-text-secondary font-medium mb-8">Dynamically generated path for {targetRoles[0]} focusing on your weakness in {weakness}.</p>
         
         <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0 hidden lg:block"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
               {phases.map((phase, i) => (
                  <div key={i} className="flex flex-col items-center lg:items-start text-center lg:text-left relative">
                     <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center mb-4 mx-auto lg:mx-0 bg-white ${i === 0 ? 'border-primary text-primary shadow-lg shadow-primary/20' : i < 0 ? 'border-emerald-500 text-emerald-500' : 'border-slate-200 text-slate-300'}`}>
                        {i < 0 ? <Check className="w-5 h-5" /> : <span className="font-bold">{i+1}</span>}
                     </div>
                     <div className={`p-4 rounded-2xl w-full border ${i === 0 ? 'bg-primary/5 border-primary shadow-sm' : 'bg-slate-50 border-slate-100'}`}>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{phase.phase}</p>
                        <h4 className="font-bold text-slate-800 text-xs mb-3">{phase.title}</h4>
                        <ul className="space-y-2 text-xs font-medium text-slate-600 text-left">
                           {phase.items.map((item, j) => (
                             <li key={j} className="flex items-center gap-2">
                               <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${i < 0 ? 'bg-emerald-500' : 'bg-slate-300'}`}></div> <span className="truncate">{item}</span>
                             </li>
                           ))}
                        </ul>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>
    );
  };

  // SECTION 6: TARGET COMPANY TRACKER
  const SectionCompanyTracker = () => (
    <section className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm">
       <h3 className="text-xl font-bold text-text-primary mb-2 flex items-center gap-2"><Building2 className="text-primary w-6 h-6" /> Target Company Tracker</h3>
       <p className="text-sm text-text-secondary font-medium mb-8">Preparation progress across your dream companies.</p>
       
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {targetCompanies.slice(0, 3).map((company, i) => {
            const rScore = Math.max(20, readinessScore - (i * 15));
            return (
             <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-primary/30 hover:shadow-md transition-all">
                <div className="flex justify-between items-center mb-4">
                   <h4 className="text-lg font-extrabold text-slate-900">{company}</h4>
                   <span className={`text-sm font-bold px-3 py-1 rounded-full ${rScore > 70 ? 'bg-emerald-100 text-emerald-700' : rScore > 40 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>Readiness: {rScore}%</span>
                </div>
                
                <div className="space-y-4">
                   <div>
                      <p className="text-xs font-bold text-slate-400 uppercase mb-2">Missing Skills</p>
                      <div className="flex flex-wrap gap-1.5">
                         <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">{weakness}</span>
                         <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">System Design</span>
                      </div>
                   </div>
                   <div className="pt-4 border-t border-slate-100">
                      <p className="text-xs font-bold text-slate-400 uppercase mb-2">Preparation Progress</p>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className={`h-full ${rScore > 70 ? 'bg-emerald-500' : rScore > 40 ? 'bg-amber-500' : 'bg-red-500'}`} style={{width: `${rScore}%`}}></div>
                      </div>
                   </div>
                </div>
             </div>
          )})}
       </div>
    </section>
  );

  // SECTION 7: PERSONAL AI MENTOR
  const SectionAIMentor = () => (
    <section className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-1 md:p-1.5 shadow-lg relative overflow-hidden">
       <div className="bg-white rounded-[1.35rem] md:rounded-[1.25rem] p-6 md:p-8 relative z-10 flex flex-col md:flex-row gap-8 items-center h-full">
          <div className="md:w-1/3 flex flex-col items-center text-center">
             <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="w-10 h-10 text-primary" />
             </div>
             <h3 className="text-xl font-extrabold text-slate-900 mb-2">Personal AI Mentor</h3>
             <p className="text-sm font-medium text-slate-500 mb-6">Available 24/7 to guide your {targetRoles[0]} journey.</p>
          </div>
          
          <div className="md:w-2/3 w-full bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between h-full">
             <div className="space-y-3 mb-6">
                <div className="bg-white p-4 rounded-xl rounded-tl-none shadow-sm border border-slate-100 max-w-lg self-start">
                   <p className="text-sm font-medium text-slate-700">Hey {displayName}! Based on your recent onboarding, I see you want to improve your {weakness} and target {targetCompanies[0]}. How can I help you today?</p>
                </div>
             </div>
             
             <div className="space-y-3">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">Suggested Actions</p>
                <div className="flex flex-wrap gap-2">
                   <button className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-700 hover:border-primary hover:text-primary transition-colors">Create 30 Day {weakness} Plan</button>
                   <button className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-700 hover:border-primary hover:text-primary transition-colors">Generate {targetCompanies[0]} Questions</button>
                   <button className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-700 hover:border-primary hover:text-primary transition-colors">Mock Interview</button>
                   <button className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-700 hover:border-primary hover:text-primary transition-colors">Resume Review</button>
                </div>
                <div className="relative mt-4">
                   <input type="text" placeholder="Chat with your mentor..." className="w-full bg-white border border-slate-200 rounded-xl pl-4 pr-12 py-3 text-sm font-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                   <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-primary-dark">
                      <ChevronRight className="w-5 h-5" />
                   </button>
                </div>
             </div>
          </div>
       </div>
    </section>
  );

  return (
    <div className="space-y-8 pb-12">
      <SectionProfile />
      <SectionRecommendationsAndMission />
      <SectionRoadmap />
      <SectionCompanyTracker />
      <SectionAIMentor />
    </div>
  );
};

export default DashboardOverview;
