/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SimulatedUser } from '../types';
import { 
  Award, 
  Flame, 
  Trophy, 
  Sparkles, 
  BookOpen, 
  HelpCircle, 
  Gamepad2, 
  Compass, 
  Clock, 
  Calendar,
  CheckCircle2, 
  ArrowRight,
  ChevronRight,
  BookmarkCheck,
  TrendingUp,
  History,
  Info,
  Zap,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EnhancedInteractiveHubProps {
  user: SimulatedUser;
  onUpdateUser: (fields: Partial<SimulatedUser>) => void;
  completedStories: string[];
  completedQuizzes: string[];
  completedGames: string[];
  onNavigateToTab: (tabId: string) => void;
}

interface Recommendation {
  id: string;
  type: 'story' | 'quiz' | 'game';
  title: string;
  reason: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  tabKey: string;
}

interface HistoricalChallenge {
  weekLabel: string;
  status: 'Completed' | 'Partially Completed';
  progress: string;
  xpAwarded: number;
}

export default function EnhancedInteractiveHub({
  user,
  onUpdateUser,
  completedStories,
  completedQuizzes,
  completedGames,
  onNavigateToTab
}: EnhancedInteractiveHubProps) {
  
  const [toast, setToast] = useState<{ title: string; desc: string; reward: string } | null>(null);

  const triggerAchievementToast = (title: string, desc: string, reward: string) => {
    setToast({ title, desc, reward });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  // 1. Personalized Insights & Recommendations
  const getPersonalizedRecommendations = (): Recommendation[] => {
    const list: Recommendation[] = [];

    if (completedStories.length === 0) {
      list.push({
        id: 'rec_story_1',
        type: 'story',
        title: 'Public Wi-Fi Lateral Threats',
        reason: 'Recommended for mapping lateral connection paths and core security frameworks.',
        difficulty: 'Beginner',
        duration: '5 min',
        tabKey: 'stories'
      });
    } else if (completedStories.length < 3) {
      list.push({
        id: 'rec_story_2',
        type: 'story',
        title: 'Advanced Phishing Infiltration',
        reason: 'Recommended matching your completed Public Wi-Fi stories.',
        difficulty: 'Intermediate',
        duration: '8 min',
        tabKey: 'stories'
      });
    }

    if (completedQuizzes.length === 0) {
      list.push({
        id: 'rec_quiz_1',
        type: 'quiz',
        title: 'NIST Standards Diagnostic',
        reason: 'Lock in your understanding of core NIST cyber matrix safeguards.',
        difficulty: 'Intermediate',
        duration: '10 min',
        tabKey: 'quizzes'
      });
    }

    if (completedGames.length === 0) {
      list.push({
        id: 'rec_game_1',
        type: 'game',
        title: 'Firewall Simulator sandbox',
        reason: 'Build real-time interactive packet flow routes on the firewall grid.',
        difficulty: 'Intermediate',
        duration: '12 min',
        tabKey: 'games'
      });
    }

    if (list.length === 0) {
      list.push({
        id: 'rec_default',
        type: 'quiz',
        title: 'Global Cybersecurity Excellence Diagnostic',
        reason: 'Prove outstanding readiness by undertaking advanced master challenges.',
        difficulty: 'Advanced',
        duration: '15 min',
        tabKey: 'quizzes'
      });
    }

    return list.slice(0, 3);
  };

  // 2. Weekly Challenge Settings
  const storyTarget = 2;
  const quizTarget = 3;
  const gameTarget = 1;

  const currentStoriesCount = completedStories.length;
  const currentQuizzesCount = completedQuizzes.length;
  const currentGamesCount = completedGames.length;

  const isStoriesDone = currentStoriesCount >= storyTarget;
  const isQuizzesDone = currentQuizzesCount >= quizTarget;
  const isGamesDone = currentGamesCount >= gameTarget;

  const totalTasksTarget = 3; 
  const completedSegments = (isStoriesDone ? 1 : 0) + (isQuizzesDone ? 1 : 0) + (isGamesDone ? 1 : 0);
  const challengePercentage = Math.round((completedSegments / totalTasksTarget) * 100);
  const allChallengeDone = completedSegments === totalTasksTarget;

  const isChallengeClaimed = user.badges.includes("Weekly Alpha Challenge Gold Medal");

  const historicalChallenges: HistoricalChallenge[] = [
    { weekLabel: 'Week 24 (Secure DNS Routing)', status: 'Completed', progress: '3/3 tasks', xpAwarded: 250 },
    { weekLabel: 'Week 23 (Phishing Recognition)', status: 'Completed', progress: '3/3 tasks', xpAwarded: 250 },
    { weekLabel: 'Week 22 (NIST Compliance Prep)', status: 'Partially Completed', progress: '2/3 tasks', xpAwarded: 100 }
  ];

  const handleClaimWeeklyReward = () => {
    if (!allChallengeDone) return;
    if (isChallengeClaimed) return;

    onUpdateUser({
      xpPoints: user.xpPoints + 250,
      badges: [...user.badges, "Weekly Alpha Challenge Gold Medal"]
    });

    triggerAchievementToast(
      "Challenge Concluded!",
      "You finished all 2 Stories, 3 Quizzes, and Sandbox Firewalls.",
      "+250 XP Credential added!"
    );
  };

  const getPersonalizedAdvice = () => {
    if (completedQuizzes.length === 0 && completedStories.length === 0) {
      return "Start your pathway by analyzing the primary Wi-Fi storytelling scenarios to map compliance rules.";
    }
    if (completedQuizzes.length > 0 && completedGames.length === 0) {
      return "Excellent quiz performance detected. Master real firewall operations in the Sandbox Game lab.";
    }
    return "Consistently log in daily and coordinate with SPARC advisors inside the Professional Mentors tab.";
  };

  return (
    <div className="space-y-8 animate-fadeIn text-slate-100 font-mono">
      
      {/* Dynamic Achievement Overlay Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50, x: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 15 }}
            className="fixed bottom-10 right-8 z-50 max-w-sm bg-[#0f1322] border border-cyan-500 text-slate-105 p-5 rounded-xl shadow-[0_0_25px_rgba(6,182,212,0.4)] flex items-start gap-4 backdrop-blur-md"
          >
            <div className="w-10 h-10 rounded-full bg-cyan-400 text-black flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.6)]">
              <Award className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-black text-white flex items-center gap-1.5 uppercase tracking-wider">
                <span>{toast.title}</span>
                <span className="text-[10px] font-mono text-cyan-400 font-extrabold uppercase bg-cyan-950/80 px-1.5 rounded inline-block">UNLOCKED</span>
              </h4>
              <p className="text-[10.5px] text-slate-350 leading-normal font-sans">{toast.desc}</p>
              <span className="text-[9.5px] font-mono font-black text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded inline-block mt-2 uppercase tracking-widest border border-pink-500/20">
                Reward: {toast.reward}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. COMPACT LEARNING SUMMARY GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1: Streak */}
        <motion.div 
          whileHover={{ scale: 1.02, translateY: -2 }}
          className="bg-[#0f1322]/80 border border-orange-500/25 rounded-xl p-5 shadow-lg flex items-center gap-4 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-transparent pointer-events-none" />
          <div className="w-11 h-11 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(249,115,22,0.1)]">
            <Flame className="w-5.5 h-5.5 fill-orange-500/10" />
          </div>
          <div>
            <span className="text-[9px] text-slate-500 font-bold uppercase block tracking-wider">STREAK_STABILITY</span>
            <span className="text-base font-black text-orange-400 uppercase tracking-tight block mt-0.5">{user.streakDays || 1} Days Active</span>
            <span className="text-[9.5px] text-orange-500/80 font-bold block mt-0.5">// MULTIPLIER_CONNECTED</span>
          </div>
        </motion.div>

        {/* Metric 2: Rank */}
        <motion.div 
          whileHover={{ scale: 1.02, translateY: -2 }}
          className="bg-[#0f1322]/80 border border-cyan-500/20 rounded-xl p-5 shadow-lg flex items-center gap-4 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent pointer-events-none" />
          <div className="w-11 h-11 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(6,182,212,0.1)]">
            <Trophy className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[9px] text-slate-500 font-bold uppercase block tracking-wider">CADET_RANKING</span>
            <span className="text-base font-black text-cyan-400 uppercase tracking-tight block mt-0.5">Rank #3</span>
            <span className="text-[9.5px] text-slate-400 font-medium block mt-0.5">// TOP_2%_OF_145</span>
          </div>
        </motion.div>

        {/* Metric 3: Total XP */}
        <motion.div 
          whileHover={{ scale: 1.02, translateY: -2 }}
          className="bg-[#0f1322]/80 border border-purple-500/25 rounded-xl p-5 shadow-lg flex items-center gap-4 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent pointer-events-none" />
          <div className="w-11 h-11 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(168,85,247,0.1)]">
            <Sparkles className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-[9px] text-slate-500 font-bold uppercase block tracking-wider">XP_CREDENTIALS</span>
            <span className="text-base font-black text-purple-400 uppercase tracking-tight block mt-0.5">{user.xpPoints} XP SECURED</span>
            <span className="text-[9.5px] text-purple-400/85 font-bold block mt-0.5">// LEVEL_{Math.floor(user.xpPoints / 250) + 1}_CERTIFICATE</span>
          </div>
        </motion.div>

        {/* Metric 4: Daily Objective */}
        <motion.button 
          whileHover={{ scale: 1.02, translateY: -2 }}
          onClick={() => {
            const list = getPersonalizedRecommendations();
            if (list[0]?.tabKey) onNavigateToTab(list[0].tabKey);
          }}
          className="text-left bg-[#0f1322]/80 border border-pink-500/25 rounded-xl p-5 shadow-lg flex items-center gap-4 cursor-pointer relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-transparent to-transparent pointer-events-none" />
          <div className="w-11 h-11 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform shadow-[0_0_10px_rgba(236,72,153,0.1)]">
            <Compass className="w-5.5 h-5.5" />
          </div>
          <div className="min-w-0 flex-grow">
            <span className="text-[9px] text-slate-500 font-bold uppercase block tracking-wider">TACTICAL_RECOMMEND</span>
            <span className="text-xs font-black text-pink-400 uppercase tracking-tight block mt-0.5 truncate group-hover:text-pink-300">
              {getPersonalizedRecommendations()[0]?.title || "Secure Cert"}
            </span>
            <span className="text-[9px] text-slate-400 flex items-center gap-1 mt-0.5 font-bold uppercase tracking-wider">
              TAP TO INJECT <ArrowRight className="w-3 h-3 text-pink-400 ml-0.5 animate-pulse" />
            </span>
          </div>
        </motion.button>

      </div>

      {/* 2. LIVE RECOMMENDATIONS ENGINE + WEEKLY CHALLENGES SYSTEM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recommended For You Panel */}
        <div className="lg:col-span-6 bg-[#0f1322]/90 border border-cyan-500/20 rounded-xl p-6 shadow-xl flex flex-col justify-between gap-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-24 h-0.5 bg-cyan-400" />
          
          <div className="border-b border-white/[0.08] pb-3 flex justify-between items-start">
            <div>
              <h3 className="text-xs font-black text-white flex items-center gap-1.5 uppercase tracking-widest">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                Pedagogical Vector recommendations
              </h3>
              <p className="text-[10px] text-slate-400 mt-1 uppercase">Diagnostics-driven active security pathways</p>
            </div>
            <span className="text-[8px] font-mono select-none px-2 py-0.5 border border-cyan-500/30 bg-cyan-950/40 rounded text-cyan-400">ACTIVE_CORE_V1</span>
          </div>

          <div className="space-y-3.5">
            {getPersonalizedRecommendations().map((rec) => {
              const RecIcon = rec.type === 'story' ? BookOpen : rec.type === 'quiz' ? HelpCircle : Gamepad2;
              return (
                <div 
                  key={rec.id}
                  onClick={() => onNavigateToTab(rec.tabKey)}
                  className="p-3.5 bg-slate-950/40 border border-white/10 rounded-xl flex items-start justify-between gap-4 hover:border-cyan-500/40 hover:bg-[#070a13] cursor-pointer transition select-none group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8.5 h-8.5 rounded bg-[#0f1322] border border-white/10 flex items-center justify-center text-slate-400 shrink-0 mt-0.5 group-hover:text-cyan-400 group-hover:border-cyan-500/30 transition shadow-inner">
                      <RecIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-white group-hover:text-cyan-400 transition tracking-wide uppercase">{rec.title}</h4>
                      <p className="text-[10.5px] text-slate-400 leading-normal font-sans mt-0.5">{rec.reason}</p>
                      
                      <div className="flex items-center gap-2 pt-1.5 text-[9px] font-mono uppercase tracking-wider font-bold">
                        <span className="text-pink-500">{rec.type}</span>
                        <span className="text-slate-700">•</span>
                        <span className="text-slate-500">{rec.duration}</span>
                      </div>
                    </div>
                  </div>

                  <span className={`text-[9px] font-mono font-black px-2 py-0.5 rounded leading-none shrink-0 border uppercase tracking-wider ${
                    rec.difficulty === 'Beginner' 
                      ? 'bg-emerald-950/30 text-emerald-400 border-emerald-500/30' 
                      : rec.difficulty === 'Intermediate' 
                        ? 'bg-blue-950/30 text-blue-400 border-blue-500/30' 
                        : 'bg-purple-950/30 text-purple-400 border-purple-500/30'
                  }`}>
                    {rec.difficulty}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="bg-[#070a13] border border-white/5 rounded-lg p-3 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-400 leading-relaxed font-sans uppercase tracking-wide">
              <strong>Personalized Advice:</strong> <span className="text-slate-300 font-semibold">{getPersonalizedAdvice()}</span>
            </p>
          </div>
        </div>

        {/* Weekly Challenges Panel */}
        <div className="lg:col-span-6 bg-[#0f1322]/90 border border-cyan-500/20 rounded-xl p-6 shadow-xl flex flex-col justify-between gap-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-0.5 bg-purple-500" />
          
          <div className="border-b border-white/[0.08] pb-3 flex justify-between items-start">
            <div>
              <h3 className="text-xs font-black text-white flex items-center gap-1.5 uppercase tracking-widest">
                <BookmarkCheck className="w-4 h-4 text-purple-400" />
                Active Weekly clearance cycle
              </h3>
              <p className="text-[10px] text-slate-400 mt-1 uppercase">Log active diagnostic habits weekly</p>
            </div>
            
            <span className="text-[9px] font-mono font-black text-pink-400 bg-pink-500/10 border border-pink-500/25 px-2.5 py-1 rounded uppercase tracking-wider">
              REWARD: +250 XP
            </span>
          </div>

          {/* Interactive tasks outline status */}
          <div className="space-y-3">
            {[
              {
                label: 'Complete 2 Stories or Scenario campaigns',
                current: currentStoriesCount,
                target: storyTarget,
                done: isStoriesDone
              },
              {
                label: 'Pass 3 Knowledge Quizzes',
                current: currentQuizzesCount,
                target: quizTarget,
                done: isQuizzesDone
              },
              {
                label: 'Finish 1 Interactive Sandbox Game Lab',
                current: currentGamesCount,
                target: gameTarget,
                done: isGamesDone
              }
            ].map((task, index) => (
              <div 
                key={index}
                className={`p-3 border rounded-xl flex items-center justify-between gap-3 transition ${
                  task.done ? 'bg-cyan-950/20 border-cyan-500/40' : 'bg-[#070a13] border-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    task.done ? 'bg-cyan-400 text-black shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'bg-slate-900 text-slate-600 border border-white/10'
                  }`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className={`text-xs truncate leading-none uppercase tracking-wide font-sans ${
                    task.done ? 'text-cyan-400 font-bold' : 'text-slate-400'
                  }`}>{task.label}</span>
                </div>
                
                <span className="text-[10.5px] font-mono font-black text-slate-400 tracking-wider">
                  {task.current} / {task.target}
                </span>
              </div>
            ))}
          </div>

          {/* Completion scale progress bar */}
          <div className="space-y-2 pb-1">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span>Overall Challenge Compliance:</span>
              <span className="font-extrabold text-cyan-400">{completedSegments} / 3 Tasks Approved</span>
            </div>

            <div className="w-full bg-[#070a13] h-2.5 rounded overflow-hidden p-[2px] border border-white/10">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${challengePercentage}%` }}
                transition={{ duration: 0.8 }}
                className={`h-full rounded-sm transition-all duration-500 ${allChallengeDone ? 'bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.5)]'}`}
              />
            </div>
          </div>

          {/* Claim or Status trigger */}
          <div>
            {isChallengeClaimed ? (
              <div className="w-full p-3 bg-cyan-950/25 border border-cyan-500/30 text-cyan-300 text-center text-xs font-black rounded-xl uppercase tracking-wider">
                ✓ WEEKLY CLEARANCE SECURED [+250 XP APPLIED]
              </div>
            ) : allChallengeDone ? (
              <motion.button
                onClick={handleClaimWeeklyReward}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-black font-black uppercase text-xs rounded-xl transition shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:brightness-110 text-center cursor-pointer tracking-widest"
              >
                CLAIM WEEK SECURITY BADGE [+250 XP MULTIPLIER]
              </motion.button>
            ) : (
              <div className="w-full p-2.5 bg-[#070a13] border border-white/10 text-slate-500 text-center text-[10px] font-bold uppercase tracking-widest rounded-xl">
                SECURE REMAINING CREDENTIALS TO RETRIEVE WEEK XP
              </div>
            )}
          </div>

        </div>

      </div>

      {/* 3. CHALLENGE HISTORY LOG */}
      <div className="bg-[#0f1322]/90 border border-cyan-500/20 rounded-xl p-6 shadow-2xl relative overflow-hidden text-left">
        <div className="absolute top-0 left-0 w-24 h-0.5 bg-pink-500" />
        
        <div className="border-b border-white/[0.08] pb-3 mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-black text-white flex items-center gap-1.5 uppercase tracking-widest">
              <History className="w-4 h-4 text-slate-400" />
              Academic Diagnostic logs
            </h3>
            <p className="text-[10px] text-slate-450 mt-1 uppercase">Archives of previously completed verification trials</p>
          </div>
          <span className="text-[9px] font-mono border border-cyan-500/25 bg-cyan-950/50 px-2.5 py-1 rounded text-cyan-400 font-black tracking-widest uppercase">NIST_800-53_COMPLIANT</span>
        </div>

        <div className="space-y-1">
          {historicalChallenges.map((hist, i) => (
            <div key={i} className="flex justify-between items-center py-3 hover:bg-slate-950/30 px-3 rounded transition border-b border-white/[0.05] last:border-none">
              <div>
                <span className="text-xs font-black text-white block uppercase tracking-wide">{hist.weekLabel}</span>
                <span className="text-[10px] text-slate-450 block font-bold leading-none uppercase mt-0.5">STATUS: {hist.status.toUpperCase()} ({hist.progress})</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono font-black text-cyan-400 bg-cyan-950/30 border border-cyan-500/20 px-2.5 py-1 rounded-md uppercase tracking-wider">
                  +{hist.xpAwarded} XP ATTESTED
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
