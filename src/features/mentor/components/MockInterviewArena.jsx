import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Sparkles, Send, CheckCircle2, AlertTriangle, 
  HelpCircle, RefreshCw, Trophy, Award, BookOpen, ChevronRight, Check
} from 'lucide-react';
import api from '../../../services/api';

const COMPANIES = [
  { id: 'Amazon', name: 'Amazon', color: 'bg-amber-500 text-white border-amber-500' },
  { id: 'Google', name: 'Google', color: 'bg-blue-600 text-white border-blue-600' },
  { id: 'Microsoft', name: 'Microsoft', color: 'bg-cyan-600 text-white border-cyan-600' },
  { id: 'Atlassian', name: 'Atlassian', color: 'bg-indigo-600 text-white border-indigo-600' },
  { id: 'Stripe', name: 'Stripe', color: 'bg-purple-600 text-white border-purple-600' },
  { id: 'Adobe', name: 'Adobe', color: 'bg-red-600 text-white border-red-600' },
];

const ROUNDS = [
  { id: 'DSA', label: 'DSA & Algorithms' },
  { id: 'System Design', label: 'System Design & Architecture' },
  { id: 'Behavioral', label: 'Behavioral STAR Method' },
  { id: 'Core Fundamentals', label: 'OS, DBMS & Networking' },
];

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export const MockInterviewArena = ({ user, onboarding }) => {
  const [selectedCompany, setSelectedCompany] = useState('Amazon');
  const [selectedRound, setSelectedRound] = useState('DSA');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Medium');

  const [questionData, setQuestionData] = useState(null);
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [answerText, setAnswerText] = useState('');
  
  const [evaluating, setEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [error, setError] = useState('');

  const targetRole = onboarding?.careerGoals?.[0] || onboarding?.targetRole || user?.role || 'Software Engineer';

  // 1. Generate Question from AI
  const handleGenerateQuestion = async () => {
    setLoadingQuestion(true);
    setError('');
    setEvaluation(null);
    setAnswerText('');

    try {
      const response = await api.post('/ai/questions', {
        role: targetRole,
        company: selectedCompany,
        difficulty: selectedDifficulty,
      });

      const list = response.data?.data || response.data;
      if (Array.isArray(list) && list.length > 0) {
        // Pick the first question matching category or first overall
        const match = list.find((q) => q.category?.toLowerCase() === selectedRound.toLowerCase()) || list[0];
        setQuestionData(match);
      } else {
        setError('Could not fetch interview questions at this time.');
      }
    } catch (err) {
      console.error('Error generating mock question:', err);
      setError(err.response?.data?.message || 'Failed to generate interview question.');
    } finally {
      setLoadingQuestion(false);
    }
  };

  // 2. Submit Answer for AI Evaluation
  const handleSubmitAnswer = async () => {
    if (!answerText || answerText.trim().length < 10) {
      setError('Please provide a more detailed answer (at least 10 characters) before evaluating.');
      return;
    }

    setEvaluating(true);
    setError('');
    setEvaluation(null);

    try {
      const response = await api.post('/ai/evaluate-answer', {
        question: questionData.question,
        answerText: answerText,
        company: selectedCompany,
        role: targetRole,
        category: selectedRound,
      });

      const evalResult = response.data?.data || response.data;
      if (evalResult && typeof evalResult.score === 'number') {
        setEvaluation(evalResult);
      } else {
        setError('Invalid evaluation format returned from AI server.');
      }
    } catch (err) {
      console.error('Error evaluating interview answer:', err);
      setError(err.response?.data?.message || 'Failed to evaluate your answer.');
    } finally {
      setEvaluating(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 70) return 'text-blue-600 bg-blue-50 border-blue-200';
    return 'text-amber-600 bg-amber-50 border-amber-200';
  };

  const getVerdictBadge = (verdict = '') => {
    if (verdict.includes('Strong')) return 'bg-emerald-600 text-white';
    if (verdict.includes('Hire') && !verdict.includes('Needs')) return 'bg-blue-600 text-white';
    return 'bg-amber-500 text-white';
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner Studio Configuration */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 flex items-center gap-2.5">
              <span className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600">🎙️</span>
              Interactive AI Mock Interview Studio
            </h2>
            <p className="text-sm font-medium text-slate-500 mt-1">
              Select your target company bar and round type to simulate real technical evaluations.
            </p>
          </div>
          <span className="self-start sm:self-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
            Targeting: <strong className="text-slate-800">{targetRole}</strong>
          </span>
        </div>

        {/* Company Selector Pills */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            1. Select Target Company Bar
          </label>
          <div className="flex flex-wrap gap-2.5">
            {COMPANIES.map((comp) => {
              const active = selectedCompany === comp.id;
              return (
                <button
                  key={comp.id}
                  onClick={() => setSelectedCompany(comp.id)}
                  className={`px-4 py-2.5 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 border ${
                    active
                      ? `${comp.color} shadow-md scale-[1.02]`
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Building2 size={16} />
                  <span>{comp.name}</span>
                  {active && <Check size={14} className="ml-0.5 animate-in zoom-in" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Round & Difficulty Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              2. Interview Round Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {ROUNDS.map((rnd) => {
                const active = selectedRound === rnd.id;
                return (
                  <button
                    key={rnd.id}
                    onClick={() => setSelectedRound(rnd.id)}
                    className={`p-3 rounded-2xl text-xs font-bold transition-all text-left border ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {rnd.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              3. Difficulty Bar
            </label>
            <div className="flex gap-2.5">
              {DIFFICULTIES.map((diff) => {
                const active = selectedDifficulty === diff;
                return (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`flex-1 py-3 px-4 rounded-2xl text-xs font-bold transition-all text-center border ${
                      active
                        ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {diff}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                onClick={handleGenerateQuestion}
                disabled={loadingQuestion}
                className="w-full py-3.5 px-6 rounded-2xl font-extrabold text-sm bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-indigo-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2.5 disabled:opacity-60"
              >
                {loadingQuestion ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Crafting {selectedCompany} Question...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate {selectedCompany} {selectedRound} Question</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-600 text-sm font-bold flex items-center gap-3"
        >
          <AlertTriangle size={18} className="shrink-0" />
          <span>{error}</span>
        </motion.div>
      )}

      {/* Question Prompt Card */}
      {questionData && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-500/20 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                {selectedCompany} Bar Raiser
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-purple-500/20 text-purple-300 border border-purple-400/30">
                {selectedRound} • {selectedDifficulty}
              </span>
            </div>
            <button
              onClick={handleGenerateQuestion}
              className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw size={14} />
              <span>Next Question</span>
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-widest">
              Interview Question Prompt
            </h3>
            <p className="text-lg sm:text-xl font-bold leading-relaxed text-slate-100">
              "{questionData.question}"
            </p>
          </div>

          {questionData.tip && (
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex items-start gap-3 text-sm">
              <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold text-amber-300 block mb-0.5">Interviewer Bar Raiser Hint:</span>
                <span className="text-slate-300 font-medium leading-relaxed">{questionData.tip}</span>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Candidate Answer Workspace */}
      {questionData && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Your Solution / STAR Method Explanation
            </h3>
            <span className="text-xs font-bold text-slate-400">
              {answerText.length} characters
            </span>
          </div>

          <textarea
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            placeholder={`Type your solution or architectural trade-offs here...\n\n• For DSA: Explain time/space complexity O(n), your data structure choice, and edge cases before coding.\n• For System Design: List capacity estimates, API endpoints, database schema, and caching layers.\n• For Behavioral: Structure clearly using STAR (Situation, Task, Action, Result).`}
            className="w-full min-h-[220px] p-5 rounded-2xl border border-slate-200 bg-slate-50/50 text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm leading-relaxed resize-y"
          />

          <div className="flex justify-end">
            <button
              onClick={handleSubmitAnswer}
              disabled={evaluating || !answerText.trim()}
              className="py-3.5 px-8 rounded-2xl font-extrabold text-sm bg-indigo-600 text-white shadow-md hover:bg-indigo-700 transition-all flex items-center gap-2.5 disabled:opacity-50"
            >
              {evaluating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Evaluating against {selectedCompany} Standards...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Answer for AI Evaluation</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      )}

      {/* Evaluation Breakdown Card */}
      {evaluation && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg space-y-6 overflow-hidden relative"
        >
          {/* Top Decorative bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-indigo-600 to-purple-600" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                AI Evaluation Report
              </span>
              <h3 className="text-xl font-extrabold text-slate-800 flex items-center gap-2.5">
                <Trophy className="w-6 h-6 text-amber-500" />
                {selectedCompany} {selectedRound} Scorecard
              </h3>
            </div>

            <div className="flex items-center gap-4">
              <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wide ${getVerdictBadge(evaluation.verdict)}`}>
                Verdict: {evaluation.verdict || 'Hire'}
              </span>
              <div className={`px-5 py-2.5 rounded-2xl border font-extrabold text-2xl flex items-center gap-1.5 shadow-sm ${getScoreColor(evaluation.score)}`}>
                <span>{evaluation.score}</span>
                <span className="text-xs opacity-70 font-bold">/ 100</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100 space-y-3">
              <h4 className="text-sm font-extrabold text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Key Technical Strengths
              </h4>
              <ul className="space-y-2">
                {(evaluation.strengths || []).map((item, idx) => (
                  <li key={idx} className="text-xs font-bold text-slate-700 flex items-start gap-2 leading-relaxed">
                    <span className="text-emerald-600 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Missing Points */}
            <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-100 space-y-3">
              <h4 className="text-sm font-extrabold text-amber-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                Missing Points & Architectural Gaps
              </h4>
              <ul className="space-y-2">
                {(evaluation.missingPoints || []).map((item, idx) => (
                  <li key={idx} className="text-xs font-bold text-slate-700 flex items-start gap-2 leading-relaxed">
                    <span className="text-amber-600 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Company Specific Tip */}
          {evaluation.companySpecificTip && (
            <div className="bg-indigo-50/60 rounded-2xl p-5 border border-indigo-100 flex items-start gap-3">
              <Award className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wide text-indigo-900 block mb-1">
                  🎯 {selectedCompany} Bar Raiser Strategy Check:
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                  {evaluation.companySpecificTip}
                </p>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default MockInterviewArena;
