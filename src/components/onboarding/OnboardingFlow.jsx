import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  User, GraduationCap, Target, Building2, Code2, 
  Lightbulb, Clock, Map, CheckCircle2, 
  ChevronRight, ChevronLeft, ArrowRight, Loader2
} from 'lucide-react';
import Logo from '../Logo';

const OnboardingFlow = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const step = parseInt(searchParams.get('step')) || 1;
  const setStep = (newStep) => setSearchParams({ step: newStep });
  const [direction, setDirection] = useState(1);
  const [loading, setLoading] = useState(false);
  const { user, completeOnboarding } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState({
    profileName: user?.fullName || '',
    displayName: '',
    gender: '',
    dob: '',
    college: '',
    branch: '',
    semester: '',
    gradYear: '',
    cgpa: '',
    careerGoals: [],
    dreamCompanies: [],
    customCompany: '',
    skills: {
      dsa: 'Beginner',
      java: 'Beginner',
      oops: 'Beginner',
      dbms: 'Beginner',
      os: 'Beginner',
      cn: 'Beginner',
      webDev: 'Beginner'
    },
    interests: [],
    studyHours: '',
    weakness: '',
    placementStatus: '',
    profiles: {
      leetcode: '',
      gfg: '',
      codeforces: '',
      codechef: '',
      github: ''
    }
  });

  const nextStep = () => {
    setDirection(1);
    setStep(step + 1);
  };

  const prevStep = () => {
    setDirection(-1);
    setStep(step - 1);
  };

  const handleFinish = async () => {
    setLoading(true);
    await completeOnboarding(data);
    navigate('/dashboard', { replace: true });
  };

  const variants = {
    initial: (direction) => ({ x: direction > 0 ? 50 : -50, opacity: 0 }),
    animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: (direction) => ({ x: direction < 0 ? 50 : -50, opacity: 0, transition: { duration: 0.3, ease: 'easeIn' } })
  };

  const toggleArrayItem = (key, val) => {
    setData(prev => {
      const arr = prev[key];
      if (arr.includes(val)) return { ...prev, [key]: arr.filter(i => i !== val) };
      return { ...prev, [key]: [...arr, val] };
    });
  };

  const Step1Profile = () => (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
        <User className="text-primary" /> Profile Information
      </h2>
      <div className="space-y-6">
        <div className="p-6 bg-secondary/30 rounded-2xl border border-secondary border-dashed flex flex-col items-center justify-center text-center cursor-pointer hover:bg-secondary/50 transition-colors">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
            <User className="w-8 h-8 text-text-secondary" />
          </div>
          <span className="text-sm font-bold text-text-primary">Upload Profile Photo</span>
        </div>
        <div>
          <label className="block text-sm font-bold text-text-primary mb-2">Full Name</label>
          <input type="text" value={data.profileName} onChange={(e) => setData({...data, profileName: e.target.value})} className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium focus:border-primary focus:ring-2 focus:ring-primary/20" />
        </div>
        <div>
          <label className="block text-sm font-bold text-text-primary mb-2">Preferred Display Name</label>
          <input type="text" value={data.displayName} onChange={(e) => setData({...data, displayName: e.target.value})} className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium focus:border-primary focus:ring-2 focus:ring-primary/20" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Gender (Optional)</label>
            <select value={data.gender} onChange={(e) => setData({...data, gender: e.target.value})} className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium">
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Date Of Birth (Optional)</label>
            <input type="date" value={data.dob} onChange={(e) => setData({...data, dob: e.target.value})} className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium" />
          </div>
        </div>
      </div>
    </div>
  );

  const Step2Education = () => (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
        <GraduationCap className="text-primary" /> Education Details
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-text-primary mb-2">College Name</label>
          <input type="text" value={data.college} onChange={(e) => setData({...data, college: e.target.value})} className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium" />
        </div>
        <div>
          <label className="block text-sm font-bold text-text-primary mb-2">Branch</label>
          <input type="text" value={data.branch} onChange={(e) => setData({...data, branch: e.target.value})} className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Semester</label>
            <input type="number" value={data.semester} onChange={(e) => setData({...data, semester: e.target.value})} className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium" />
          </div>
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Grad Year</label>
            <input type="number" value={data.gradYear} onChange={(e) => setData({...data, gradYear: e.target.value})} className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium" />
          </div>
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">CGPA</label>
            <input type="number" step="0.1" value={data.cgpa} onChange={(e) => setData({...data, cgpa: e.target.value})} className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium" />
          </div>
        </div>
      </div>
    </div>
  );

  const Step3CareerGoals = () => {
    const goals = ['Software Engineer', 'Full Stack Developer', 'Backend Developer', 'Frontend Developer', 'Java Developer', 'Cloud Engineer', 'DevOps Engineer', 'AI/ML Engineer'];
    return (
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary mb-2 flex items-center gap-3">
          <Target className="text-primary" /> Career Goals
        </h2>
        <p className="text-text-secondary mb-6 text-sm">Select all that apply.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {goals.map(g => (
            <button key={g} onClick={() => toggleArrayItem('careerGoals', g)} className={`p-4 rounded-xl border text-left flex items-center justify-between font-bold transition-all ${data.careerGoals.includes(g) ? 'border-primary bg-secondary text-primary-dark shadow-sm' : 'border-ui-border bg-white text-text-primary hover:border-primary/50'}`}>
              {g}
              {data.careerGoals.includes(g) && <CheckCircle2 className="w-5 h-5" />}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const Step4DreamCompanies = () => {
    const companies = ['Amazon', 'Microsoft', 'Google', 'Adobe', 'Flipkart', 'OneBanc', 'Infosys', 'TCS'];
    const handleAddCustom = () => {
      if (data.customCompany && !data.dreamCompanies.includes(data.customCompany)) {
        setData(prev => ({ ...prev, dreamCompanies: [...prev.dreamCompanies, prev.customCompany], customCompany: '' }));
      }
    };
    return (
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary mb-2 flex items-center gap-3">
          <Building2 className="text-primary" /> Dream Companies
        </h2>
        <p className="text-text-secondary mb-6 text-sm">Select your target companies.</p>
        <div className="flex flex-wrap gap-3 mb-6">
          {companies.map(c => (
            <button key={c} onClick={() => toggleArrayItem('dreamCompanies', c)} className={`px-5 py-3 rounded-full border font-bold transition-all ${data.dreamCompanies.includes(c) ? 'bg-primary border-primary text-white shadow-sm' : 'bg-white border-ui-border text-text-primary hover:border-primary/50'}`}>
              {c}
            </button>
          ))}
          {data.dreamCompanies.filter(c => !companies.includes(c)).map(c => (
            <button key={c} onClick={() => toggleArrayItem('dreamCompanies', c)} className="px-5 py-3 rounded-full border font-bold transition-all bg-primary border-primary text-white shadow-sm">
              {c}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input type="text" value={data.customCompany} onChange={(e) => setData({...data, customCompany: e.target.value})} placeholder="Other company..." className="flex-1 bg-background border border-ui-border rounded-xl px-4 py-3 font-medium" />
          <button onClick={handleAddCustom} className="px-6 py-3 bg-slate-800 text-white rounded-xl font-bold">Add</button>
        </div>
      </div>
    );
  };

  const Step5Skills = () => {
    const subjects = [
      { id: 'dsa', label: 'DSA' },
      { id: 'java', label: 'Java' },
      { id: 'oops', label: 'OOPs' },
      { id: 'dbms', label: 'DBMS' },
      { id: 'os', label: 'Operating Systems' },
      { id: 'cn', label: 'Computer Networks' },
      { id: 'webDev', label: 'Web Development' }
    ];
    const levels = ['Beginner', 'Intermediate', 'Advanced'];
    
    return (
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
          <Code2 className="text-primary" /> Skill Assessment
        </h2>
        <div className="space-y-4">
          {subjects.map(sub => (
            <div key={sub.id} className="bg-white p-4 rounded-xl border border-ui-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-bold text-text-primary">{sub.label}</span>
              <div className="flex gap-2 bg-slate-50 p-1 rounded-lg">
                {levels.map(level => (
                  <button 
                    key={level} 
                    onClick={() => setData({...data, skills: {...data.skills, [sub.id]: level}})}
                    className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${data.skills[sub.id] === level ? 'bg-white shadow-sm text-primary border border-ui-border' : 'text-text-secondary hover:text-text-primary'}`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const Step6Interests = () => {
    const areas = ['Frontend', 'Backend', 'Full Stack', 'Cloud', 'DevOps', 'AI/ML', 'Cybersecurity'];
    return (
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
          <Lightbulb className="text-primary" /> Interest Mapping
        </h2>
        <div className="flex flex-wrap gap-3">
          {areas.map(a => (
            <button key={a} onClick={() => toggleArrayItem('interests', a)} className={`px-5 py-3 rounded-xl border font-bold transition-all ${data.interests.includes(a) ? 'bg-secondary border-primary text-primary-dark shadow-sm' : 'bg-white border-ui-border text-text-primary hover:border-primary/50'}`}>
              {a}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const Step7Study = () => {
    const weaknesses = ['DSA', 'Projects', 'Communication', 'Core Subjects', 'Interviews', 'Resume'];
    return (
      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
          <Clock className="text-primary" /> Study Availability
        </h2>
        <div className="space-y-8">
          <div>
            <label className="block text-sm font-bold text-text-primary mb-3">Daily Study Hours</label>
            <div className="grid grid-cols-4 gap-2">
              {['1-2', '2-4', '4-6', '6+'].map(val => (
                <button key={val} onClick={() => setData({...data, studyHours: val})} className={`py-3 rounded-xl border font-bold transition-all ${data.studyHours === val ? 'bg-primary border-primary text-white shadow-sm' : 'bg-white border-ui-border text-text-primary hover:border-primary/50'}`}>
                  {val}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-text-primary mb-3">Biggest Weakness</label>
            <div className="flex flex-wrap gap-2">
              {weaknesses.map(w => (
                <button key={w} onClick={() => setData({...data, weakness: w})} className={`px-4 py-2 rounded-full border text-sm font-bold transition-all ${data.weakness === w ? 'bg-red-50 border-red-200 text-red-700' : 'bg-white border-ui-border text-text-primary hover:border-primary/50'}`}>
                  {w}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const Step8Profiles = () => {
    return (
      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
          <Code2 className="text-primary" /> Coding Profiles
        </h2>
        <p className="text-sm text-text-secondary mb-6">Connect your coding profiles to boost your Readiness Score. (Optional)</p>
        <div className="space-y-4">
          {['leetcode', 'gfg', 'codeforces', 'codechef', 'github'].map(platform => (
            <div key={platform}>
              <label className="block text-sm font-bold text-text-primary mb-2 capitalize">{platform === 'gfg' ? 'GeeksForGeeks' : platform}</label>
              <input 
                type="text" 
                value={data.profiles[platform]} 
                onChange={(e) => setData({...data, profiles: {...data.profiles, [platform]: e.target.value}})} 
                className="w-full bg-background border border-ui-border rounded-xl px-4 py-3 font-medium focus:border-primary focus:ring-2 focus:ring-primary/20" 
                placeholder={platform === 'github' ? 'https://github.com/username' : `https://${platform === 'gfg' ? 'auth.geeksforgeeks.org/user' : platform + '.com'}/username`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const Step9Status = () => {
    const statuses = ['Just Started', 'Preparing', 'Placement Season', 'Interviewing', 'Already Placed'];
    return (
      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
          <Map className="text-primary" /> Placement Status
        </h2>
        <div className="space-y-3">
          {statuses.map(s => (
            <button key={s} onClick={() => setData({...data, placementStatus: s})} className={`w-full p-5 rounded-xl border text-left font-bold transition-all flex items-center justify-between ${data.placementStatus === s ? 'bg-primary border-primary text-white shadow-md transform scale-[1.02]' : 'bg-white border-ui-border text-text-primary hover:border-primary/50 hover:bg-secondary/20'}`}>
              {s}
              {data.placementStatus === s && <CheckCircle2 className="w-6 h-6" />}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const steps = [Step1Profile, Step2Education, Step3CareerGoals, Step4DreamCompanies, Step5Skills, Step6Interests, Step7Study, Step8Profiles, Step9Status];
  const CurrentStepComponent = steps[step - 1];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="w-full bg-white border-b border-ui-border sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo />
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-text-secondary mb-1">Step {step} of 9</span>
            <div className="w-32 h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-status-progress transition-all duration-500" style={{ width: `${(step/9)*100}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center py-10 px-6 relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div key={step} custom={direction} variants={variants} initial="initial" animate="animate" exit="exit" className="w-full">
            <CurrentStepComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="w-full bg-white border-t border-ui-border pb-safe">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={prevStep} disabled={step === 1 || loading} className={`px-6 py-3 rounded-xl font-bold text-text-secondary hover:bg-slate-100 transition-colors flex items-center gap-2 ${step === 1 ? 'opacity-0' : ''}`}>
            <ChevronLeft className="w-5 h-5" /> Back
          </button>
          <button onClick={step === 9 ? handleFinish : nextStep} disabled={loading} className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors flex items-center gap-2 shadow-sm disabled:opacity-70">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (step === 9 ? 'Finish & Build Dashboard' : 'Continue')}
            {!loading && step !== 9 && <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;
