import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, Moon } from 'lucide-react';

const Settings = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-slate-800 mb-6">Settings</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
         <section className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
               <Shield className="text-primary w-5 h-5" /> Account Security
            </h3>
            <div className="space-y-4">
               <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Change Password</label>
                  <input type="password" placeholder="Current Password" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm mb-3" />
                  <input type="password" placeholder="New Password" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm mb-3" />
                  <button className="px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-dark transition-colors">Update Password</button>
               </div>
            </div>
         </section>

         <section className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
               <Bell className="text-primary w-5 h-5" /> Notifications
            </h3>
            <div className="space-y-4">
               <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Email Updates</span>
                  <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                     <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
               </div>
               <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Goal Reminders</span>
                  <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                     <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
               </div>
            </div>
         </section>

         <section className="bg-white rounded-3xl p-8 border border-ui-border shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
               <Moon className="text-primary w-5 h-5" /> Preferences
            </h3>
            <div className="space-y-4">
               <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Dark Mode</span>
                  <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                     <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                  </div>
               </div>
            </div>
         </section>
      </div>
    </div>
  );
};

export default Settings;
