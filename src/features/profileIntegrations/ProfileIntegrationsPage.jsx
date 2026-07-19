import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useProfiles } from './hooks/useProfiles';
import { ProfileConnectPanel } from './components/ProfileConnectPanel';
import { ProfileOverview } from './components/ProfileOverview';
import { GitHubCard } from './components/GitHubCard';
import { LeetCodeCard } from './components/LeetCodeCard';
import { CodeforcesCard } from './components/CodeforcesCard';
import { Github, Code2, Activity } from 'lucide-react';

export const ProfileIntegrationsPage = () => {
  const { user } = useOutletContext();
  const { profiles, intelligence, loading, connectPlatform } = useProfiles(user);

  return (
    <div className="pb-20 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-800 mb-2">Coding Profiles</h1>
        <p className="text-sm text-slate-500 font-medium">Connect your developer profiles to generate your unified intelligence score.</p>
      </div>

      {intelligence && <ProfileOverview intelligence={intelligence} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="space-y-6">
          <ProfileConnectPanel 
            platform="github" 
            icon={<Github className="w-6 h-6 text-slate-800" />}
            color="bg-slate-100"
            onConnect={connectPlatform}
            loading={loading.github}
            isConnected={!!profiles.github}
          />
          {profiles.github && <GitHubCard profile={profiles.github} insights={intelligence?.insights?.github} />}
        </div>
        
        <div className="space-y-6">
          <ProfileConnectPanel 
            platform="leetcode" 
            icon={<Code2 className="w-6 h-6 text-orange-600" />}
            color="bg-orange-100"
            onConnect={connectPlatform}
            loading={loading.leetcode}
            isConnected={!!profiles.leetcode}
          />
          {profiles.leetcode && <LeetCodeCard profile={profiles.leetcode} insights={intelligence?.insights?.leetcode} />}
        </div>

        <div className="space-y-6">
          <ProfileConnectPanel 
            platform="codeforces" 
            icon={<Activity className="w-6 h-6 text-blue-600" />}
            color="bg-blue-100"
            onConnect={connectPlatform}
            loading={loading.codeforces}
            isConnected={!!profiles.codeforces}
          />
          {profiles.codeforces && <CodeforcesCard profile={profiles.codeforces} insights={intelligence?.insights?.codeforces} />}
        </div>
      </div>
    </div>
  );
};
