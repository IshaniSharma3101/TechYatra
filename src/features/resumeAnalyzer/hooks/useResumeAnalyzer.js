import { useState, useEffect } from 'react';
import { resumeAnalyzerService } from '../services/resumeAnalyzerService';
import { resumeAnalyzerEngine } from '../utils/resumeAnalyzerEngine';

export const useResumeAnalyzer = (user, onboarding) => {
  const [analysis, setAnalysis] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const loadAnalysis = async () => {
      if (!user?._id) return;
      try {
        const stored = await resumeAnalyzerService.getAnalysis();
        if (stored) setAnalysis(stored);
      } catch (error) {
        console.error('Error loading resume analysis from API:', error);
      }
    };

    loadAnalysis();
  }, [user]);

  const handleFileUpload = async (file) => {
    if (!file) return;

    setIsScanning(true);
    const result = await resumeAnalyzerEngine.analyzeResume(file.name, onboarding || {});

    setAnalysis(result);
    if (user?._id) {
      try {
        await resumeAnalyzerService.saveAnalysis(result);
      } catch (error) {
        console.error('Error saving resume analysis:', error);
      }
    }
    setIsScanning(false);
  };

  const clearAnalysis = async () => {
    setAnalysis(null);
    if (user?._id) {
      try {
        await resumeAnalyzerService.saveAnalysis(null);
      } catch (error) {
        console.error('Error clearing resume analysis:', error);
      }
    }
  };

  return { analysis, isScanning, handleFileUpload, clearAnalysis };
};
