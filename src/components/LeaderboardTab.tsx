import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import React, { useMemo, useState, useEffect } from "react";
import { SimulatedUser, EducationLevel } from '../types';
import { 
  Trophy, 
  Search, 
  Filter, 
  ArrowUp, 
  Sparkles, 
  HelpCircle, 
  UserPlus, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Info 
} from 'lucide-react';

interface LeaderboardTabProps {
  user: SimulatedUser;
  completedStories: string[];
  completedQuizzes: string[];
  completedGames: string[];
}

interface RankedStudent {
  rank: number;
  name: string;
  avatarSeed: string;
  avatarColor: string;
  levelName: string;
  educationLevel: string;
  xp: number;
  badgesCount: number;
  completedCount: number; // completed items count
  isSelf?: boolean;
}

// Sub-timespan selections
type LeaderboardTimeframe = 'weekly' | 'monthly' | 'overall';

export default function LeaderboardTab({ 
  user, 
  completedStories, 
  completedQuizzes, 
  completedGames 
}: LeaderboardTabProps) {
  const [timeframe, setTimeframe] = useState<LeaderboardTimeframe>('overall');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [educationFilter, setEducationFilter] = useState<string>('All');

  const [leaderboardUsers, setLeaderboardUsers] = useState<SimulatedUser[]>([]);
  
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "users"),
      (snapshot) => {
        const users = snapshot.docs.map(
          (doc) => doc.data() as SimulatedUser
        );

        setLeaderboardUsers(users);
      },
      (err) => {
        console.error("Failed to load leaderboard:", err);
      }
    );

    return () => unsubscribe();
  }, []);


  // Multiplier for weekly/monthly variations to simulate timeframe switching
  const timeframeMultiplier = {
    weekly: 0.15,
    monthly: 0.45,
    overall: 1.00
  };

  // Helper to resolve level name from XP points
  const getLevelName = (xp: number) => {
    if (xp >= 2000) return 'Cyber Master';
    if (xp >= 1000) return 'Cyber Guardian';
    if (xp >= 500) return 'Cyber Defender';
    if (xp >= 200) return 'Cyber Explorer';
    return 'Cyber Newbie';
  };

  // Build simulated classmate roster, incorporating the user dynamically
  // so that when user's XP increments, their ranking shifts in real time!
  const rawClassmates = useMemo(() => {
    const totalUserCompletions = completedStories.length + completedQuizzes.length + completedGames.length;
    
    return [...leaderboardUsers]
      .sort((a, b) => (b.xpPoints || 0) - (a.xpPoints || 0))
      .map((u) => {
      const totalCompleted =
        (u.completedTutorials?.length || 0) +
        (u.completedQuizzes?.length || 0);

      return {
        name: u.email === user.email ? `${u.fullName} (You)` : u.fullName,
        avatarSeed:
          u.avatarSeed ||
          u.fullName
            .split(" ")
            .map((n) => n[0])
            .join(""),
        avatarColor: u.avatarColor || "#4F46E5",
        educationLevel: u.educationLevel,
        xp: u.xpPoints || 0,
        badgesCount: u.badges?.length || 0,
        completedCount: totalCompleted,
        isSelf: u.email === user.email
      };
    });
  }, [leaderboardUsers, user.email]);

  // Transform and scale roster in real-time according to selected timeframe
  const rankedRoster = useMemo(() => {
    const list = rawClassmates.map(st => {
      // Scale XP for timeframe to simulate weekly progress
      const mult = timeframeMultiplier[timeframe];
      let scaledXp = Math.floor(st.xp * mult);
      if (st.isSelf) {
        // Keep the user's XP somewhat proportional, or exact if 'overall'
        scaledXp = Math.floor(user.xpPoints * mult);
      }
      return {
        ...st,
        xp: scaledXp,
        levelName: getLevelName(scaledXp / mult) // determine level based on overall baseline
      };
    });

    // Sort descending by scaled XP
    const sorted = [...list].sort((a, b) => b.xp - a.xp);

    // Assign rank index
    return sorted.map((student, idx) => ({
      ...student,
      rank: idx + 1
    }));
  }, [rawClassmates, timeframe, user.xpPoints]);

  // Apply search query and filter criteria
  const filteredRoster = useMemo(() => {
    return rankedRoster.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = educationFilter === 'All' || student.educationLevel === educationFilter;
      return matchesSearch && matchesFilter;
    });
  }, [rankedRoster, searchQuery, educationFilter]);

  // Find user's personal stats & position
  const personalRankResult = useMemo(() => {
    const idx = rankedRoster.findIndex(st => st.isSelf);
    const selfStudent = rankedRoster[idx];
    const aheadStudent = idx > 0 ? rankedRoster[idx - 1] : null;
    return {
      student: selfStudent,
      rank: idx + 1,
      totalStudents: rankedRoster.length,
      nextPeer: aheadStudent,
      pointsBehind: aheadStudent ? aheadStudent.xp - selfStudent.xp : 0
    };
  }, [rankedRoster]);

  // Get customized suggestions to motivate the student
  const contextualRecommendation = useMemo(() => {
    const { nextPeer, pointsBehind } = personalRankResult;
    if (!nextPeer) {
      return "🏆 Academic Excellence! You are currently ranked first on this timeframe. Maintain your standing by exploring advanced AI mentor concepts!";
    }
    
    if (pointsBehind < 30) {
      return `💡 Close call! You are only ${pointsBehind} XP behind ${nextPeer.name}. Complete a Cyber Quiz (+20 XP) or achieve a perfect score (+30 XP) to leapfrog their ranking immediately!`;
    } else if (pointsBehind < 100) {
      return `📊 Solid momentum. You need ${pointsBehind} XP to catch up with ${nextPeer.name}. Complete an interactive Firewall Sandbox Game (+15 XP) or multiple security story campaigns to close the gap!`;
    } else {
      return `🚀 Clear roadmap available. You are within reach of the upper tiers. Dive into the quizzes to secure easy points and level-up your Cyber Defense status!`;
    }
  }, [personalRankResult]);

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Page Title & Intro */}
      <div className="bg-white border border-slate-200 rounded-xl p-6.5 shadow-xs">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Student Academic Board</h2>
        <p className="text-xs text-slate-550 leading-relaxed mt-1">
          Encouraging healthy cybersecurity competency comparison without esports-style game pressure. Rankings reflect combined educational completions of stories, quizzes, games, and verified badges.
        </p>
      </div>

      {/* Real-time Recalculation Indicator */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch lg:items-center justify-between">
        {/* Timeframe selector (Tabs) */}
        <div className="bg-slate-100 p-0.5 rounded-lg border border-slate-200 self-start flex gap-1">
          {(['weekly', 'monthly', 'overall'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => {
                setTimeframe(tf);
              }}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition uppercase ${
                timeframe === tf
                  ? 'bg-white text-blue-600 shadow-3xs border border-slate-200/50'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        {/* Live recalculation visual indicator */}
        <div className="flex items-center gap-2 text-slate-500 text-[10px] sm:text-xs font-mono bg-white p-2 px-3 border border-slate-200 rounded-lg shadow-3xs select-none">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse shrink-0" />
          <span>REAL-TIME ASSESSMENT INTERPOLATION ACTIVE</span>
        </div>
      </div>

      {/* Personal Rank Highlight Board & Recommendations */}
      <div className="bg-white border border-slate-250 border-l-4 border-l-blue-600 rounded-xl p-5 shadow-xs">
        <div className="flex flex-col md:flex-row items-baseline md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">your standing</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-black text-slate-900 font-mono">Rank #{personalRankResult.rank}</span>
              <span className="text-xs text-slate-500 font-semibold font-mono">of {personalRankResult.totalStudents} enrolled peers</span>
            </div>
          </div>
          <div className="text-xs bg-slate-50 border border-slate-200 p-2.5 rounded-lg max-w-xl flex-grow h-auto">
            <p className="text-slate-650 font-medium leading-relaxed font-sans">{contextualRecommendation}</p>
          </div>
        </div>
      </div>

      {/* Top 3 Podium Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {rankedRoster.slice(0, 3).map((student, index) => {
          // Check placement
          const isGold = index === 0;
          const isSilver = index === 1;
          const isBronze = index === 2;

          return (
            <div 
              key={index} 
              className={`bg-white border rounded-xl p-5 shadow-xs flex flex-col justify-between relative overflow-hidden transition-all duration-150 ${
                student.isSelf ? 'border-blue-500 ring-1 ring-blue-500/10' : 'border-slate-200'
              }`}
            >
              {/* Podium placement marker badge */}
              <div className={`absolute top-0 right-0 w-16 h-16 flex items-center justify-center rotate-45 translate-x-6 -translate-y-6 ${
                isGold ? 'bg-amber-100 text-amber-700' :
                isSilver ? 'bg-slate-100 text-slate-600' :
                'bg-orange-100 text-orange-700'
              }`}>
                <Trophy className="w-4 h-4 translate-y-3 -rotate-45" />
              </div>

              <div className="space-y-4">
                <span className="text-[9px] font-mono font-bold tracking-widest text-slate-400 block uppercase">
                  {isGold ? '🥇 TOP SCHOLAR' : isSilver ? '🥈 ELITE DEFENDER' : '🥉 COMMENDED PEER'}
                </span>

                <div className="flex items-center gap-3.5">
                  <div 
                    className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0 border border-black/10 shadow-xs"
                    style={{ backgroundColor: student.avatarColor }}
                  >
                    {student.avatarSeed}
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-sm text-slate-900 block truncate">{student.name}</span>
                    <span className="text-[10px] font-mono text-slate-450 block uppercase tracking-tight">{student.educationLevel}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-[11px]">
                  <div>
                    <span className="text-slate-400 block font-mono">Academic level:</span>
                    <span className="font-bold text-slate-705 block">{student.levelName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-mono">Completions:</span>
                    <span className="font-bold text-slate-705 block">{student.completedCount} modules</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono font-extrabold text-blue-600">Rank #{(index + 1)}</span>
                <span className="text-sm font-black text-slate-900 font-mono">{student.xp} XP</span>
              </div>

            </div>
          );
        })}
      </div>

      {/* Directory Search & Structured List table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        
        {/* Search header controls */}
        <div className="p-4.5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row gap-3 justify-between items-center">
          
          {/* Query search input */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search classmates by name..."
              className="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-blue-500 transition-all font-medium"
            />
          </div>

          {/* Education track filtering */}
          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
            <Filter className="w-3.5 h-3.5 text-slate-455" />
            <select
              value={educationFilter}
              onChange={(e) => setEducationFilter(e.target.value)}
              className="bg-white border border-slate-200 text-xs font-bold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
            >
              <option value="All">All Tracks</option>
              <option value={EducationLevel.SCHOOL}>{EducationLevel.SCHOOL}</option>
              <option value={EducationLevel.INTERMEDIATE}>{EducationLevel.INTERMEDIATE}</option>
              <option value={EducationLevel.UNDERGRADUATE}>{EducationLevel.UNDERGRADUATE}</option>
              <option value={EducationLevel.POSTGRADUATE}>{EducationLevel.POSTGRADUATE}</option>
            </select>
          </div>

        </div>

        {/* Leaderboard Table List */}
        <div className="divide-y divide-slate-150">
          {filteredRoster.length > 0 ? (
            filteredRoster.map((student) => (
              <div 
                key={student.name}
                className={`flex items-center justify-between p-4 px-5 text-xs transition duration-150 ${
                  student.isSelf 
                    ? 'bg-blue-50/30 font-semibold' 
                    : 'hover:bg-slate-50/40'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  
                  {/* Position number indicator */}
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center font-mono font-bold border shrink-0 text-xs ${
                    student.rank === 1 ? 'bg-amber-50 text-amber-700 border-amber-250 animate-pulse' :
                    student.rank === 2 ? 'bg-slate-50 text-slate-600 border-slate-250' :
                    student.rank === 3 ? 'bg-orange-50 text-orange-700 border-orange-255' :
                    'bg-white text-slate-400 border-slate-150'
                  }`}>
                    {student.rank}
                  </span>

                  {/* Avatar Seed */}
                  <div 
                    className="w-8.5 h-8.5 rounded-md flex items-center justify-center text-white shrink-0 font-bold border border-black/5"
                    style={{ backgroundColor: student.avatarColor }}
                  >
                    {student.avatarSeed}
                  </div>

                  {/* Identity text labels */}
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-slate-900 truncate leading-snug">{student.name}</span>
                      {student.isSelf && (
                        <span className="text-[8px] font-mono font-bold tracking-wider leading-none uppercase bg-blue-600 text-white p-1 rounded-sm">
                          YOU
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 block mt-0.5 truncate uppercase">
                      {student.educationLevel}
                    </span>
                  </div>

                </div>

                {/* Performance stats right column */}
                <div className="flex items-center gap-4.5 shrink-0 select-none">
                  <div className="text-right hidden sm:block">
                    <span className="text-[10px] font-mono text-slate-405 block uppercase leading-none">Category tier</span>
                    <span className="text-xs font-bold text-slate-705 block mt-1">{student.levelName}</span>
                  </div>
                  
                  <div className="w-px h-6 bg-slate-200 hidden sm:block" />

                  <div className="text-right min-w-[70px]">
                    <span className="text-[10px] font-mono text-slate-405 block uppercase leading-none">Score</span>
                    <span className="text-sm font-extrabold text-slate-805 block mt-1 font-mono">{student.xp} XP</span>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="text-center text-slate-400 py-12 text-xs font-mono">
              // No matching enrolled student portfolios found.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
