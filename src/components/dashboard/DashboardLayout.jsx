import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  Home, LayoutDashboard, Target, Map, Building2, 
  BookOpen, MessageSquare, User, Settings, LogOut, Menu, X, Calendar, FileText, Code2, Mic
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Logo from '../Logo';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [onboarding, setOnboarding] = useState(null);

  useEffect(() => {
    if (user?._id) {
      const stored = localStorage.getItem(`techyatra_onboarding_${user._id}`);
      if (stored) {
        try {
          setOnboarding(JSON.parse(stored));
        } catch {
          setOnboarding(user.onboardingData || {});
        }
      } else {
        setOnboarding(user.onboardingData || {});
      }
    } else {
      setOnboarding({});
    }
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/dashboard', end: true },
    { icon: <Target size={20} />, label: 'Goals & Missions', path: '/dashboard/goals' },
    { icon: <Map size={20} />, label: 'AI Roadmap', path: '/dashboard/roadmap' },
    { icon: <Building2 size={20} />, label: 'Company Tracker', path: '/dashboard/company-tracker' },
    { icon: <Calendar size={20} />, label: 'Study Planner', path: '/dashboard/study-planner' },
    { icon: <FileText size={20} />, label: 'Resume Analyzer', path: '/dashboard/resume-analyzer' },
    { icon: <Code2 size={20} />, label: 'Coding Profiles', path: '/dashboard/coding-profiles' },
    { icon: <BookOpen size={20} />, label: 'Resources', path: '/dashboard/resources' },
    { icon: <MessageSquare size={20} />, label: 'AI Mentor', path: '/dashboard/mentor' },
    { icon: <Mic size={20} />, label: 'Mock Interviews', path: '/dashboard/mock-interview' },
    { icon: <User size={20} />, label: 'Profile', path: '/dashboard/profile' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 fixed h-full z-20 shadow-sm">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <Logo />
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                  isActive 
                    ? 'bg-primary text-white shadow-md' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100 space-y-2">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors text-left"
          >
            <Home size={20} />
            <span>Home</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-bold text-red-500 hover:bg-red-50 transition-colors text-left"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header & Sidebar */}
      <div className="lg:hidden fixed top-0 w-full bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 z-30">
        <Logo />
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600 p-2">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-20 bg-slate-900/50 pt-16">
          <div className="bg-white w-64 h-full flex flex-col shadow-xl">
            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                      isActive 
                        ? 'bg-primary text-white shadow-md' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
                    }`
                  }
                >
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
            <div className="p-4 border-t border-slate-100 space-y-2">
              <button
                onClick={() => { setIsMobileMenuOpen(false); navigate('/'); }}
                className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-colors text-left"
              >
                <Home size={20} />
                <span>Home</span>
              </button>
              <button
                onClick={() => { setIsMobileMenuOpen(false); handleLogout(); }}
                className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-bold text-red-500 hover:bg-red-50 transition-colors text-left"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 pt-16 lg:pt-0 min-h-screen">
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          <Outlet context={{ user, onboarding: onboarding || user?.onboardingData || {} }} />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
