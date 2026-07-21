import { AIService } from '../services/AIService.js';

/**
 * @file aiController.js
 * @description Controller for TechYatra (`Phases 1-4, Study Planner & Mock Arena`).
 * Maps incoming HTTP requests to our centralized `AIService.js` gateway.
 */

// @desc    Send chat query to AI Mentor with optional student context
// @route   POST /api/ai/chat
// @access  Private
export const aiChat = async (req, res) => {
  try {
    const { prompt, context } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Prompt text is required and must be a valid string.',
      });
    }

    const aiResult = await AIService.sendMessage(prompt, context || {});
    res.status(200).json(aiResult);
  } catch (error) {
    console.error('AI Controller [aiChat] Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to process AI chat request.',
      error: error.message,
    });
  }
};

// @desc    Generate customized placement roadmap phases via AI
// @route   POST /api/ai/roadmap
// @access  Private
export const aiGenerateRoadmap = async (req, res) => {
  try {
    const userProfile = req.body || {};
    const aiResult = await AIService.generateRoadmap(userProfile);
    res.status(200).json(aiResult);
  } catch (error) {
    console.error('AI Controller [aiGenerateRoadmap] Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to generate AI roadmap.',
      error: error.message,
    });
  }
};

// @desc    Analyze resume content against target role & companies via AI
// @route   POST /api/ai/resume
// @access  Private
export const aiAnalyzeResume = async (req, res) => {
  try {
    const { resumeText, onboardingContext } = req.body;

    if (!resumeText || typeof resumeText !== 'string' || resumeText.trim().length < 20) {
      return res.status(400).json({
        success: false,
        message: 'Resume text is required and must be at least 20 characters.',
      });
    }

    const aiResult = await AIService.analyzeResume(resumeText, onboardingContext || {});
    res.status(200).json(aiResult);
  } catch (error) {
    console.error('AI Controller [aiAnalyzeResume] Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to analyze resume via AI.',
      error: error.message,
    });
  }
};

// @desc    Recommend priority placement study topics via AI
// @route   POST /api/ai/topics
// @access  Private
export const aiRecommendTopics = async (req, res) => {
  try {
    const { userSkills, targetRole } = req.body;
    const aiResult = await AIService.recommendTopics(userSkills || [], targetRole || 'Software Engineer');
    res.status(200).json(aiResult);
  } catch (error) {
    console.error('AI Controller [aiRecommendTopics] Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to recommend study topics via AI.',
      error: error.message,
    });
  }
};

// @desc    Generate role-specific mock interview questions via AI
// @route   POST /api/ai/questions
// @access  Private
export const aiInterviewQuestions = async (req, res) => {
  try {
    const { role, company, difficulty } = req.body;
    const aiResult = await AIService.generateInterviewQuestions(
      role || 'Software Engineer',
      company || 'Amazon',
      difficulty || 'Medium'
    );
    res.status(200).json(aiResult);
  } catch (error) {
    console.error('AI Controller [aiInterviewQuestions] Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to generate interview questions via AI.',
      error: error.message,
    });
  }
};

// @desc    Summarize student dashboard progress via AI
// @route   POST /api/ai/progress
// @access  Private
export const aiSummarizeProgress = async (req, res) => {
  try {
    const { progressData } = req.body;
    const aiResult = await AIService.summarizeProgress(progressData || {});
    res.status(200).json(aiResult);
  } catch (error) {
    console.error('AI Controller [aiSummarizeProgress] Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to summarize progress via AI.',
      error: error.message,
    });
  }
};

// @desc    Generate customized 7-day study plan and daily missions via AI (`Study Planner Wiring`)
// @route   POST /api/ai/study-plan or /api/ai/daily-missions
// @access  Private
export const aiGenerateStudyPlan = async (req, res) => {
  try {
    const userProfile = req.body || {};
    const aiResult = await AIService.generateStudyPlan(userProfile);
    res.status(200).json(aiResult);
  } catch (error) {
    console.error('AI Controller [aiGenerateStudyPlan] Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to generate AI study plan and daily missions.',
      error: error.message,
    });
  }
};

// @desc    Evaluate candidate answer for Mock Interview Arena via AI (`Mock Interview Arena`)
// @route   POST /api/ai/evaluate-answer
// @access  Private
export const aiEvaluateAnswer = async (req, res) => {
  try {
    const { question, answerText, company, role, category } = req.body;

    if (!question || !answerText || typeof answerText !== 'string' || answerText.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Question and valid answer text (at least 10 characters) are required.',
      });
    }

    const aiResult = await AIService.evaluateAnswer({ question, answerText, company, role, category });
    res.status(200).json(aiResult);
  } catch (error) {
    console.error('AI Controller [aiEvaluateAnswer] Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to evaluate interview answer via AI.',
      error: error.message,
    });
  }
};
