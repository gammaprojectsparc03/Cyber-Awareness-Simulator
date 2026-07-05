/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SimulatedUser } from '../types';
import { 
  Flame, 
  Calendar, 
  Trophy, 
  CheckCircle2, 
  Award, 
  Clock, 
  ArrowRight, 
  Lock, 
  Unlock, 
  BookOpen, 
  Smartphone,
  Sparkles,
  ChevronRight,
  RotateCcw,
  Compass,
  Zap,
  Cpu
} from 'lucide-react';

interface StreaksTabProps {
  user: SimulatedUser;
  onUpdateUser: (fields: Partial<SimulatedUser>) => void;
  completedStories: string[];
  completedQuizzes: string[];
  completedGames: string[];
  onNavigateToTab: (tabId: string) => void;
}

export default function StreaksTab({ 
  user, 
  onUpdateUser, 
  completedStories, 
  completedQuizzes, 
  completedGames,
  onNavigateToTab
}: StreaksTabProps) {
  // Local notification state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Streak verification with server & client countdown timer
  const [canUpdateUrl, setCanUpdateUrl] = useState<boolean>(true);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  useEffect(() => {
    const verifyStreak = async () => {
      if (!user.lastStreakTime) {
        setCanUpdateUrl(true);
        setRemainingSeconds(0);
        return;
      }
      
      try {
        const res = await fetch('/api/streak/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lastStreakTime: user.lastStreakTime })
        });
        if (res.ok) {
          const data = await res.json();
          setCanUpdateUrl(data.canUpdate);
          if (data.canUpdate) {
            setRemainingSeconds(0);
          } else {
            setRemainingSeconds(Math.ceil(data.remainingMs / 1000));
          }
        } else {
          // fallback to client-side
          const lastTime = new Date(user.lastStreakTime).getTime();
          const diff = Date.now() - lastTime;
          const remaining = 24 * 60 * 60 * 1000 - diff;
          if (remaining > 0) {
            setCanUpdateUrl(false);
            setRemainingSeconds(Math.ceil(remaining / 1000));
          } else {
            setCanUpdateUrl(true);
            setRemainingSeconds(0);
          }
        }
      } catch (e) {
        // fallback to client-side
        const lastTime = new Date(user.lastStreakTime).getTime();
        const diff = Date.now() - lastTime;
        const remaining = 24 * 60 * 60 * 1000 - diff;
        if (remaining > 0) {
          setCanUpdateUrl(false);
          setRemainingSeconds(Math.ceil(remaining / 1000));
        } else {
          setCanUpdateUrl(true);
          setRemainingSeconds(0);
        }
      }
    };

    verifyStreak();
  }, [user.lastStreakTime]);

  useEffect(() => {
    if (remainingSeconds <= 0) return;
    const ticker = setInterval(() => {
      setRemainingSeconds(prev => {
        if (prev <= 1) {
          setCanUpdateUrl(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(ticker);
  }, [remainingSeconds]);

  const formatCountdown = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return `${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;
  };

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Streaks statistics calculate
  const currentStreak = user.streakDays || 1;
  const longestStreak = Math.max(currentStreak, 12); 
  const totalActiveDays = currentStreak + 18; 
  
  // Milestones targets
  const milestoneTargets = [3, 7, 14, 30, 60];
  const nextMilestone = milestoneTargets.find(t => t > currentStreak) || 100;
  const daysToMilestone = nextMilestone - currentStreak;
  const prevMilestone = [...milestoneTargets].reverse().find(t => t <= currentStreak) || 0;
  const milestoneProgressPct = Math.min(
    100, 
    Math.max(0, ((currentStreak - prevMilestone) / (nextMilestone - prevMilestone)) * 100)
  );

  // Weekly Goals status
  const goals = [
    { 
      id: 'stories', 
      title: 'Analyze Interactive Case Study', 
      desc: 'Complete at least 1 cyber story scenario to map lateral threat vectors.', 
      current: completedStories.length, 
      target: 1, 
      completed: completedStories.length >= 1 
    },
    { 
      id: 'quizzes', 
      title: 'Pass Domain Diagnostic Quiz', 
      desc: 'Succeed in a knowledge domain check with optimal scores.', 
      current: completedQuizzes.length, 
      target: 1, 
      completed: completedQuizzes.length >= 1 
    },
    { 
      id: 'games', 
      title: 'Configure Firewall Simulator Lab', 
      desc: 'Successfully direct a packet block simulation on the sandbox.', 
      current: completedGames.length + (user.badges.includes("Firewall Specialist") ? 1 : 0), 
      target: 1, 
      completed: completedGames.length >= 1 || user.badges.includes("Firewall Specialist") 
    },
    { 
      id: 'session', 
      title: 'Conduct Daily Study Session', 
      desc: 'Lock in credentials by committing daily reviews to memory.', 
      current: currentStreak > 0 ? 1 : 0, 
      target: 1, 
      completed: currentStreak > 0 
    }
  ];

  const weeklyPercentage = Math.round((goals.filter(g => g.completed).length / goals.length) * 100);

  // Rewards roadmap
  const rewardsRoadmap = [
    { 
      day: 3, 
      reward: '+20 XP Bonus', 
      type: 'xp', 
      id: 'streak_3_xp',
      badgeId: null,
      desc: 'Strengthen initial learning neural routes.',
      unlocked: currentStreak >= 3,
      xpAmount: 20
    },
    { 
      day: 7, 
      reward: 'Consistency Specialist Badge', 
      type: 'badge', 
      id: 'streak_7_badge',
      badgeId: 'Consistency Specialist',
      desc: 'Unlock verified credential for continuous engagement.',
      unlocked: currentStreak >= 7,
      xpAmount: 50
    },
    { 
      day: 14, 
      reward: '+100 XP Mega Reward', 
      type: 'xp', 
      id: 'streak_14_xp',
      badgeId: null,
      desc: 'Sustain continuous learning metrics under high defense cycle standards.',
      unlocked: currentStreak >= 14,
      xpAmount: 100
    },
    { 
      day: 30, 
      reward: 'Academic Defensive Consistency Certificate', 
      type: 'certificate', 
      id: 'streak_30_cert',
      badgeId: 'Defensive Consistency Certificate',
      desc: 'Premium validation of defensive preparedness from institutional team.',
      unlocked: currentStreak >= 30,
      xpAmount: 200
    },
    { 
      day: 60, 
      reward: 'SPARC Expert One-on-One session', 
      type: 'mentor', 
      id: 'streak_60_slot',
      badgeId: 'SPARC Mentor Companion VIP',
      desc: 'Private direct session slot with leading security researcher from SPARC Organization.',
      unlocked: currentStreak >= 60,
      xpAmount: 500
    }
  ];

  const handleSimulateStudySession = async () => {
    if (isSimulating || !canUpdateUrl || remainingSeconds > 0) {
      showToast("Today's learning activity has already been recorded. Return tomorrow to continue your streak.", 'info');
      return;
    }

    setIsSimulating(true);

    try {
      const res = await fetch('/api/streak/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lastStreakTime: user.lastStreakTime })
      });
      if (res.ok) {
        const data = await res.json();
        if (!data.canUpdate) {
          setCanUpdateUrl(false);
          setRemainingSeconds(Math.ceil(data.remainingMs / 1000));
          showToast("Today's learning activity has already been recorded. Return tomorrow to continue your streak.", 'info');
          setIsSimulating(false);
          return;
        }
      }
    } catch (e) {
      console.warn("Backend validation connection error, proceeding with local safe check.");
    }

    const now = new Date();
    const nowISO = now.toISOString();

    const lastTime = user.lastStreakTime
      ? new Date(user.lastStreakTime)
      : null;

    // Has the user already claimed today's streak?
    if (lastTime && lastTime.toDateString() === now.toDateString()) {
      showToast("You've already completed today's study session.", "info");
      return;
    }

    let updatedStreak = 1;

    if (lastTime) {
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);

      if (lastTime.toDateString() === yesterday.toDateString()) {
        updatedStreak = currentStreak + 1;
      }
    }
    
    onUpdateUser({
      streakDays: updatedStreak,
      xpPoints: user.xpPoints + 15,
      lastStreakTime: nowISO
    });
    
    setCanUpdateUrl(false);
    setRemainingSeconds(24 * 60 * 60);
    setIsSimulating(false);

    showToast(`✓ Study session validated! Streak increased to ${updatedStreak} days. Multiplier bonus active (+15 XP awarded)`, 'success');
  };

  const handleClaimReward = (reward: typeof rewardsRoadmap[0]) => {
    if (reward.type === 'xp') {
      onUpdateUser({
        xpPoints: user.xpPoints + reward.xpAmount,
        badges: user.badges.includes(`Claimed: Day-${reward.day}-Streak`) ? user.badges : [...user.badges, `Claimed: Day-${reward.day}-Streak`]
      });
      showToast(`🏆 Reward Claimed! Added +${reward.xpAmount} Academic XP.`, 'success');
    } else {
      const bId = reward.badgeId || `Streak Master: Day ${reward.day}`;
      if (user.badges.includes(bId)) {
        showToast(`Information: You have already secured your Day ${reward.day} milestone certificate.`, 'info');
        return;
      }
      onUpdateUser({
        xpPoints: user.xpPoints + reward.xpAmount,
        badges: [...user.badges, bId, `Claimed: Day-${reward.day}-Streak`]
      });
      showToast(`🏆 Credential Secured: "${bId}" has been minted into your profile list!`, 'success');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.4 }} 
      className="space-y-8 text-slate-150 font-mono"
    >
      
      {/* Toast Overlay */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-20 right-8 z-50 max-w-sm bg-[#0f1322] text-[#00f3ff] px-5 py-3.5 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-cyan-500/40 text-xs font-bold flex items-center gap-2.5"
          >
            <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Banner */}
      <div className="bg-[#0f1322]/85 border border-cyan-500/20 rounded-xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 left-0 w-32 h-0.5 bg-cyan-400" />
        <div className="space-y-2">
          <span className="text-[10px] text-cyan-400 font-extrabold tracking-widest block uppercase">// HABIT_CALIBRATION_COGNITIVE</span>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide uppercase">Consistent Academic Learning Streaks</h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-2xl font-sans mt-1">
            Acquire specialized credentials and accelerate level progression. Daily practice secures critical defense concepts into memory, establishing verified records on the NIST dashboard dashboard.
          </p>
        </div>
        
        <div className="flex flex-col items-center sm:items-end gap-2.5 w-full md:w-auto shrink-0">
          <motion.button
            whileHover={(!canUpdateUrl || remainingSeconds > 0) ? {} : { scale: 1.05 }}
            whileTap={(!canUpdateUrl || remainingSeconds > 0) ? {} : { scale: 0.95 }}
            onClick={handleSimulateStudySession}
            disabled={!canUpdateUrl || remainingSeconds > 0}
            className={`w-full md:w-auto px-6 py-3.5 rounded-lg text-xs font-black transition flex items-center justify-center gap-2 uppercase tracking-widest ${
              (!canUpdateUrl || remainingSeconds > 0)
                ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:brightness-110 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]'
            }`}
          >
            {(!canUpdateUrl || remainingSeconds > 0) ? (
              <>
                <Lock className="w-4 h-4 text-slate-505" />
                STREAK_RECORDED
              </>
            ) : (
              <>
                <Flame className="w-4 h-4 text-black animate-pulse" />
                SIMULATE_DAILY_STUDY
              </>
            )}
          </motion.button>

          {(!canUpdateUrl || remainingSeconds > 0) && (
            <div className="space-y-1 text-center md:text-right">
              <p className="text-[10px] text-emerald-400 font-extrabold flex items-center justify-center md:justify-end gap-1.5 leading-none font-mono">
                <span className="inline-block w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                RECORDED FOR TODAY
              </p>
              <p className="text-[11px] text-slate-400 font-sans leading-relaxed max-w-xs">
                Today's learning activity has been recorded. Return tomorrow to continue your streak.
              </p>
              <div className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/40 border border-cyan-500/20 rounded px-2.5 py-1 inline-flex items-center gap-1.5 mt-1">
                <Clock className="w-3.5 h-3.5" />
                <span>NEXT SESSION: {formatCountdown(remainingSeconds)}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Primary Streak Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* State Panel */}
        <div className="md:col-span-5 bg-[#0f1322]/85 border border-cyan-500/20 rounded-xl p-6 shadow-2xl flex flex-col justify-between gap-6 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 left-0 w-24 h-0.5 bg-orange-500" />
          
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider">CURRENT_ACTIVE_STREAK</span>
              
              <div className="flex items-center gap-4 mt-1.5">
                <div className="relative flex items-center justify-center">
                  <div className="absolute inset-x-0 w-14 h-14 bg-orange-550 bg-orange-500/20 rounded-full scale-125 animate-ping opacity-30"></div>
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-red-500 text-black flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                    <Flame className="w-7 h-7 fill-black/10 text-black" />
                  </div>
                </div>
                <div>
                  <span className="text-4xl font-extrabold text-orange-400 tracking-tight font-mono">{currentStreak}</span>
                  <span className="text-[10px] font-black text-slate-400 block uppercase mt-0.5">Consecutive Days</span>
                </div>
              </div>
            </div>

            <div className="text-right space-y-1">
              <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider">LONGEST_RECORD</span>
              <span className="text-lg font-black text-slate-300 font-mono block">{longestStreak} Days</span>
            </div>
          </div>

          <div className="p-4 bg-[#070a13] border border-white/5 rounded-xl space-y-3">
            <div className="flex items-center justify-between text-xs uppercase font-bold text-slate-400">
              <span>Goal to Day {nextMilestone} milestone:</span>
              <span className="font-extrabold text-cyan-400 font-mono">{currentStreak} / {nextMilestone} DAYS</span>
            </div>
            
            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden p-[2px] border border-white/10">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${milestoneProgressPct}%` }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-r from-orange-400 to-red-500 h-full rounded-full shadow-[0_0_10px_rgba(249,115,22,0.4)]"
              />
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span>DAY {prevMilestone}</span>
              <span className="font-bold text-orange-400">{daysToMilestone} DAYS SHIELDING LEFT</span>
              <span>DAY {nextMilestone}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-3">
            <div>
              <span className="text-[9px] text-slate-500 block font-bold uppercase tracking-wider mb-0.5">TOTAL_REGISTERED_DAYS</span>
              <span className="text-base font-black text-slate-200 mt-0.5 font-mono">{totalActiveDays}</span>
            </div>
            <div>
              <span className="text-[9px] text-slate-500 block font-bold uppercase tracking-wider mb-0.5">ACADEMIC_COMPLIANCE</span>
              <span className="text-[10px] font-black text-cyan-400 bg-cyan-950/40 border border-cyan-500/25 px-2.5 py-1 rounded inline-block mt-0.5 tracking-wider">EXCELLENT</span>
            </div>
          </div>
        </div>

        {/* Weekly Goals Section */}
        <div className="md:col-span-7 bg-[#0f1322]/85 border border-cyan-500/20 rounded-xl p-6 shadow-2xl flex flex-col justify-between gap-5 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-24 h-0.5 bg-purple-500" />
          
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <div className="space-y-1">
              <h3 className="text-xs font-black text-white uppercase tracking-widest">// Weekly Engagement Objectives</h3>
              <p className="text-[10px] text-slate-450 uppercase">Complete all targets to preserve profile multiplicators</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider bg-cyan-950/40 border border-cyan-500/25 px-2.5 py-1 rounded">{weeklyPercentage}% Metric</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {goals.map((goal, idx) => (
              <div 
                key={idx} 
                className={`p-3.5 border rounded-xl flex items-start gap-3 transition-colors ${
                  goal.completed 
                    ? 'bg-cyan-950/20 border-cyan-500/40' 
                    : 'bg-[#070a13] border-white/10'
                }`}
              >
                <div className={`mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                  goal.completed ? 'bg-cyan-400 text-black shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'bg-slate-900 text-slate-650 border border-white/10'
                }`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h4 className={`text-xs font-black uppercase tracking-wide truncate ${goal.completed ? 'text-cyan-400' : 'text-slate-300'}`}>{goal.title}</h4>
                  <p className="text-[10px] text-slate-450 leading-normal line-clamp-2 font-sans">{goal.desc}</p>
                  
                  <div className="flex items-center gap-1.5 pt-1.5">
                    <div className="w-16 bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                      <div 
                        className={`h-full ${goal.completed ? 'bg-cyan-400 shadow-[0_0_5px_rgba(6,182,212,0.8)]' : 'bg-purple-600'}`}
                        style={{ width: `${Math.min(100, (goal.current / goal.target) * 100)}%` }}
                      />
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 font-bold">{goal.current}/{goal.target}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[10px] text-slate-450 flex items-center gap-1 text-slate-400 font-bold uppercase tracking-wider mt-1">
            <Compass className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Completing weekly objectives awards +150 XP multipliers.</span>
          </div>

        </div>

      </div>

      {/* Monthly Engagement Challenges */}
      <div className="bg-[#0f1322]/85 border border-cyan-500/20 rounded-xl p-6.5 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-32 h-0.5 bg-pink-500" />
        
        <div className="border-b border-white/[0.08] pb-3 mb-5 flex justify-between items-center">
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-widest">// Sustained Monthly Challenges</h3>
            <p className="text-[10px] text-slate-450 mt-1 uppercase">Deepen cybersecurity parameters over longitudinal iterations</p>
          </div>
          <span className="text-[9px] font-mono bg-cyan-950/40 border border-cyan-500/25 px-2.5 py-1 rounded text-cyan-400 font-bold uppercase tracking-widest">ACTIVE_CYCLES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#070a13] border border-white/10 rounded-xl p-4.5 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[9px] text-pink-500 font-black uppercase tracking-wider block">Security Topic Mastery</span>
              <h4 className="text-xs font-black text-white mt-1 uppercase tracking-wider">Deep Compliance Investigator</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed font-sans">
                Complete all cyber storytelling case scenarios and secure perfect metrics on primary quizzes this month.
              </p>
            </div>
            <div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mb-1.5 font-bold uppercase tracking-wider">
                <span>Domain Progression Target:</span>
                <span className="text-white font-extrabold">{completedStories.length + completedQuizzes.length}/11 Active Paths</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 h-full" style={{ width: `${((completedStories.length + completedQuizzes.length) / 11) * 100}%` }} />
              </div>
            </div>
          </div>

          <div className="bg-[#070a13] border border-white/10 rounded-xl p-4.5 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[9px] text-cyan-400 font-black uppercase tracking-wider block">Engagement Continuity</span>
              <h4 className="text-xs font-black text-white mt-1 uppercase tracking-wider">NIST Core Certification Path</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed font-sans">
                Establish an active learning streak record of at least 14 days and submit interactive session feedback.
              </p>
            </div>
            <div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mb-1.5 font-bold uppercase tracking-wider">
                <span>Streak Target:</span>
                <span className="text-white font-extrabold">{currentStreak}/14 Days</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full" style={{ width: `${Math.min(100, (currentStreak / 14) * 100)}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rewards Milestones Timeline Roadmap */}
      <div className="bg-[#0f1322]/85 border border-cyan-500/20 rounded-xl p-6.5 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 left-0 w-32 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500" />
        
        <div className="border-b border-white/[0.08] pb-3 mb-6">
          <h3 className="text-xs font-black text-white uppercase tracking-widest">// STREAK REWARDS TIMELINE</h3>
          <p className="text-[10px] text-slate-450 mt-1 uppercase leading-relaxed font-bold">
            Track consecutive study periods to unlock verified credentials, bonus XP values, and VIP session booking.
          </p>
        </div>

        <div className="relative pl-6.5 sm:pl-0 sm:flex sm:justify-between gap-6 overflow-x-auto pb-4 scrollbar-thin">
          
          <div className="absolute top-0 bottom-0 left-3 w-0.5 bg-white/[0.08] sm:hidden"></div>

          {rewardsRoadmap.map((reward, i) => {
            const hasClaimed = user.badges.includes(`Claimed: Day-${reward.day}-Streak`);
            
            return (
              <div key={i} className="relative flex-1 min-w-[210px] pb-6 sm:pb-0">
                <div className="hidden sm:block absolute top-[18px] left-0 right-0 h-0.5 bg-white/[0.08] z-0"></div>

                <div className="relative z-10 flex flex-col items-start gap-3">
                  {/* Visual Node */}
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-md ${
                    hasClaimed 
                      ? 'bg-cyan-400 border-cyan-400 text-black shadow-[0_0_10px_rgba(6,182,212,0.8)] font-black' 
                      : reward.unlocked 
                        ? 'bg-purple-950/40 border-purple-500 text-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.4)]' 
                        : 'bg-[#070a13] border-white/10 text-slate-650'
                  }`}>
                    {hasClaimed ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : reward.unlocked ? (
                      <Unlock className="w-4 h-4" />
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                  </div>

                  {/* Header metadata */}
                  <div className="space-y-1 text-left">
                    <span className="text-[9px] text-slate-500 block uppercase tracking-widest font-extrabold">
                      Day {reward.day} Milestone
                    </span>
                    <h4 className="text-xs font-black text-white leading-tight uppercase tracking-wide">
                      {reward.reward}
                    </h4>
                    <p className="text-[10.5px] text-slate-400 leading-normal pr-1 font-sans">
                      {reward.desc}
                    </p>
                  </div>

                  {/* CTA button */}
                  <div>
                    {hasClaimed ? (
                      <span className="text-[9px] font-mono text-cyan-400 font-black bg-cyan-950/40 border border-cyan-500/25 px-2 py-0.5 rounded uppercase tracking-wider">
                        SECURED ✓
                      </span>
                    ) : reward.unlocked ? (
                      <button
                        onClick={() => handleClaimReward(reward)}
                        className="px-3.5 py-1.5 bg-purple-500 hover:bg-purple-400 text-white rounded text-[10px] font-black tracking-widest uppercase shadow-[0_0_10px_rgba(168,85,247,0.4)] cursor-pointer"
                      >
                        Claim Reward
                      </button>
                    ) : (
                      <span className="text-[9px] font-mono text-slate-600 font-extrabold bg-[#070a13] border border-white/10 px-2 py-0.5 rounded uppercase tracking-wider">
                        Locked
                      </span>
                    )}
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </div>

    </motion.div>
  );
}
