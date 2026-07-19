import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, User, Building2, Map, 
  BookOpen, Bot, TrendingUp, Settings, LogOut 
} from 'lucide-react';
import Logo from '../Logo';

const navItems = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'companies', label: 'My Companies', icon: Building2 },
  { id: 'roadmaps', label: 'My Roadmaps', icon: Map },
  { id: 'resources', label: 'My Resources', icon: BookOpen },
  { id: 'ai-mentor', label: 'AI Mentor', icon: Bot },
  { id: 'tracker', label: 'Progress Tracker', icon: TrendingUp },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const Sidebar = ({ activeView, onViewChange, onLogout, isOpen, setIsOpen }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-30 lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <motion.aside 
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        className="fixed lg:sticky top-0 left-0 z-40 w-64 h-screen bg-white border-r border-slate-200 flex flex-col transition-transform lg:translate-x-0 shadow-2xl lg:shadow-none"
      >
        <div className="h-20 border-b border-slate-100 flex items-center px-6">
          <Logo />
        </div>
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onViewChange(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-5 h-5 text-slate-400 group-hover:text-red-500" />
            Logout
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
