import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Shield, Key, User, Save } from 'lucide-react';

const SettingsSection = ({ title, icon: Icon, children }) => (
  <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm mb-8">
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
      <div className="p-2 bg-slate-50 text-slate-500 rounded-lg border border-slate-100">
        <Icon className="w-5 h-5" />
      </div>
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
    </div>
    {children}
  </div>
);

const Toggle = ({ label, description, defaultChecked }) => (
  <div className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0 last:pb-0">
    <div>
      <p className="font-bold text-slate-900">{label}</p>
      <p className="text-sm text-slate-500 mt-0.5">{description}</p>
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" defaultChecked={defaultChecked} />
      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
    </label>
  </div>
);

const Settings = () => {
  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Settings</h1>
          <p className="text-slate-500 mt-1">Manage your account preferences and notifications.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <SettingsSection title="Account Settings" icon={User}>
        <div className="space-y-4 max-w-xl">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Display Name</label>
            <input type="text" defaultValue="Rahul Sharma" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Email Address</label>
            <input type="email" defaultValue="rahul@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all" />
          </div>
        </div>
      </SettingsSection>

      <SettingsSection title="Notifications" icon={Bell}>
        <div className="space-y-2">
          <Toggle label="Daily Reminders" description="Get a daily email reminding you to complete your missions." defaultChecked={true} />
          <Toggle label="AI Insights Alerts" description="Notify me when the AI generates a new placement insight." defaultChecked={true} />
          <Toggle label="Weekly Report" description="Receive a weekly summary of your progress and readiness score." defaultChecked={false} />
        </div>
      </SettingsSection>

      <SettingsSection title="Security & Privacy" icon={Shield}>
        <div className="space-y-6">
          <Toggle label="Public Profile" description="Allow recruiters to see your placement readiness score." defaultChecked={true} />
          
          <div className="pt-4 border-t border-slate-100">
            <button className="flex items-center gap-2 text-sm font-bold text-slate-700 bg-slate-100 px-4 py-2 rounded-xl hover:bg-slate-200 transition-colors">
              <Key className="w-4 h-4" /> Change Password
            </button>
          </div>
        </div>
      </SettingsSection>
    </div>
  );
};

export default Settings;
