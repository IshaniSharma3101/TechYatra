import { useState, useEffect } from 'react';
import { profileAggregationService } from '../services/profileAggregationService';

export const useProfiles = (user) => {
  const [profiles, setProfiles] = useState({ github: null, leetcode: null, codeforces: null });
  const [intelligence, setIntelligence] = useState(null);
  const [loading, setLoading] = useState({ github: false, leetcode: false, codeforces: false });
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProfiles = async () => {
      if (!user?._id) return;
      try {
        const stored = await profileAggregationService.getStoredProfiles();
        setProfiles(stored || { github: null, leetcode: null, codeforces: null });
        if (stored) {
          setIntelligence(profileAggregationService.aggregateIntelligence(stored));
        }
      } catch (err) {
        console.error('Error loading coding profiles from API:', err);
      }
    };

    loadProfiles();
  }, [user]);

  const connectPlatform = async (platform, url) => {
    if (!url || !user?._id) return;

    setLoading((prev) => ({ ...prev, [platform]: true }));
    setError(null);

    const result = await profileAggregationService.connectPlatform(user._id, platform, url);

    if (result.success) {
      setProfiles(result.profiles);
      setIntelligence(result.intelligence);
    } else {
      setError(result.error);
    }

    setLoading((prev) => ({ ...prev, [platform]: false }));
  };

  return { profiles, intelligence, loading, error, connectPlatform };
};
