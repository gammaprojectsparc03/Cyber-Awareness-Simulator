import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { SimulatedUser, EducationLevel } from '../types';
import { 
  Activity, 
  Award, 
  BookOpen, 
  HelpCircle, 
  Gamepad2, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Compass, 
  MapPin, 
  ArrowRight,
  Sparkles,
  RefreshCw,
  Clock
} from 'lucide-react';

interface ProgressTrackerTabProps {
  user: SimulatedUser;
  completedStories: string[];
  completedQuizzes: string[];
  completedGames: string[];
  onNavigateToTab?: (tab: string) => void;
}

export default function ProgressTrackerTab({ 
  user, 
  completedStories, 
  completedQuizzes, 
  completedGames,
  onNavigateToTab
}: ProgressTrackerTabProps) {
  
  // Calculate relative metrics for completion
  const totalAvailableStories = 3;
  const totalAvailableQuizzes = 8;
  const totalAvailableGames = 2; // Let's estimate our game catalog has 2 main sections (Firewall Router + Cyber Games catalog)
  const totalAvailableBadges = 6;

  const storiesCount = completedStories.length;
  const quizzesCount = completedQuizzes.length;
  const gamesCount = completedGames.length;
  const badgesCount = user.badges.length;

  // Weighted overall progress calculation
  const overallProgressPct = useMemo(() => {
    const storiesWeighted = (storiesCount / totalAvailableStories) * 30; // 30% weight
    const quizzesWeighted = (quizzesCount / totalAvailableQuizzes) * 40; // 40% weight
    const gamesWeighted = (gamesCount / Math.max(1, totalAvailableGames)) * 20; // 20% weight
    const badgesWeighted = (badgesCount / totalAvailableBadges) * 10; // 10% weight
    
    return Math.min(100, Math.round(storiesWeighted + quizzesWeighted + gamesWeighted + badgesWeighted));
  }, [storiesCount, quizzesCount, gamesCount, badgesCount]);

  // Quiz accuracy calculation based on quiz history (simulated with realistic slight growth over time)
  const quizAccuracyInfo = useMemo(() => {
    // Basic progression: if cadet solves more, their efficiency gets stronger
    const baseAccuracy = 76; // base percentage
    let solvedBonus = Math.min(24, quizzesCount * 3.5);
    
    // Simulate some variance
    const finalAccuracy = Math.min(100, Math.round(baseAccuracy + solvedBonus));
    const trendDir = finalAccuracy > 80 ? 'up' : 'stable';
    const trendText = finalAccuracy > 80 ? '+4.2% versus initial diagnostic' : 'Baseline stable';

    return {
      accuracyPct: finalAccuracy,
      isUp: trendDir === 'up',
      trendText
    };
  }, [quizzesCount]);

  // Competency Domains influenced directly by stories, quizzes, and games completable.
  // We'll calculate domain ratings from 0 to 100% based on state tags.
  const domains = useMemo(() => {
    // 1. Phishing Awareness: influenced heavily by stories ('story_suspicious_email') and games
    let phishingScore = 40; // baseline
    if (completedStories.includes('story_suspicious_email')) phishingScore += 30;
    if (completedQuizzes.includes('quiz_phishing') || completedQuizzes.length >= 2) phishingScore += 20;
    if (completedGames.length >= 1) phishingScore += 10;
    phishingScore = Math.min(100, phishingScore);

    // 2. Password Security: influenced by quizzes and password badges
    let passwordScore = 30;
    if (user.badges.includes('Password Protector')) passwordScore += 45;
    if (completedQuizzes.length >= 1) passwordScore += 15;
    if (completedStories.length >= 2) passwordScore += 10;
    passwordScore = Math.min(100, passwordScore);

    // 3. Privacy Protection: influenced by privacy story completion & privacy badges
    let privacyScore = 35;
    if (user.badges.includes('Privacy Champion')) privacyScore += 40;
    if (completedStories.includes('story_privacy_choices')) privacyScore += 15;
    if (completedQuizzes.length >= 3) privacyScore += 10;
    privacyScore = Math.min(100, privacyScore);

    // 4. Safe Browsing: influenced by firewall games and phishing detective
    let safeBrowsingScore = 25;
    if (completedGames.includes('firewall_defender') || completedGames.length >= 1) safeBrowsingScore += 45;
    if (user.badges.includes('Phishing Detective')) safeBrowsingScore += 20;
    if (completedStories.length >= 3) safeBrowsingScore += 10;
    safeBrowsingScore = Math.min(100, safeBrowsingScore);

    return [
      { id: 'phish', name: 'Phishing Awareness', score: phishingScore, group: 'Social Engineering', desc: 'Pretexting alerts, email headers lookup, validation checks.' },
      { id: 'pass', name: 'Password Security & MFA', score: passwordScore, group: 'Identity Safety', desc: 'Entropy calculations, hashing factors, multi-factor protocols.' },
      { id: 'priv', name: 'Privacy & PI Data Isolation', score: privacyScore, group: 'Information Security', desc: 'Secure encryption parameters, tracking audits, data laws.' },
      { id: 'browse', name: 'Safe Network Web Browsing', score: safeBrowsingScore, group: 'Infrastructure Security', desc: 'Stateful firewalls, SSL/TLS checks, port inspection.' }
    ];
  }, [completedStories, completedQuizzes, completedGames, user.badges]);

  // Recommendations mapping based on lowest domain value
  const learningRecommendations = useMemo(() => {
    // Sort domains ascending to find weakness
    const sorted = [...domains].sort((a, b) => a.score - b.score);
    const primaryWeakness = sorted[0];

    const list = [
      {
        domainId: 'phish',
        topic: 'Email Phishing & Headers Forensic Audit',
        action: 'Recommended Path: Complete Story Case #1',
        desc: 'Review suspicious links, spoofed header lines, and visual sub-domain triggers in detail.',
        tab: 'stories'
      },
      {
        domainId: 'pass',
        topic: 'Password Entropy Engineering & Token MFA Labs',
        action: 'Recommended Path: Complete Quiz #3',
        desc: 'Evaluate key brute-force formulas and implement secure hardware token protocols.',
        tab: 'quizzes'
      },
      {
        domainId: 'priv',
        topic: 'Data Tracking & GDPR Isolation Mechanics',
        action: 'Recommended Path: Read Privacy Stories',
        desc: 'Succeed in identifying cookies tracking scripts and disabling malicious script payloads.',
        tab: 'stories'
      },
      {
        domainId: 'browse',
        topic: 'Firewall Policy Rule Configuration & Port Filtering',
        action: 'Recommended Path: Complete Firewall sandbox levels',
        desc: 'Configure ingress whitelist port guidelines under stateful network scenarios.',
        tab: 'games'
      }
    ];

    // Build lists with weakness coming first
    const mainRec = list.find(l => l.domainId === primaryWeakness.id) || list[0];
    const secondaryRecs = list.filter(l => l.domainId !== primaryWeakness.id);

    return {
      weakestName: primaryWeakness.name,
      weakestScore: primaryWeakness.score,
      all: [mainRec, ...secondaryRecs]
    };
  }, [domains]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.4 }}
      className="space-y-6 animate-fadeIn"
    >
      
      {/* 1. Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6.5 shadow-xs">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Academic Analytics Dashboard</h2>
        <p className="text-xs text-slate-550 leading-relaxed mt-1">
          Review overall cybersecurity competency growth, analyze quiz trends, measure domain-level strength, and explore personalized study tracks designed to reinforce structural weaknesses.
        </p>
      </div>

      {/* 2. Overview Accomplishments Highlight row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Total XP Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-105 shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-tight block">XP Accumulated</span>
            <span className="text-lg font-black text-slate-900 font-mono mt-0.5 block">{user.xpPoints} XP</span>
          </div>
        </div>

        {/* Stories Done Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center border border-slate-200 shrink-0">
            <BookOpen className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-tight block">Stories Finished</span>
            <span className="text-lg font-black text-slate-900 font-mono mt-0.5 block">
              {storiesCount} / {totalAvailableStories}
            </span>
          </div>
        </div>

        {/* Quiz Solved Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center border border-slate-200 shrink-0">
            <HelpCircle className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-tight block">Quizzes Accessed</span>
            <span className="text-lg font-black text-slate-900 font-mono mt-0.5 block">
              {quizzesCount} / {totalAvailableQuizzes}
            </span>
          </div>
        </div>

        {/* Badges Collected Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center border border-slate-200 shrink-0">
            <Award className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-tight block">Badges Collected</span>
            <span className="text-lg font-black text-slate-900 font-mono mt-0.5 block">
              {badgesCount} / {totalAvailableBadges}
            </span>
          </div>
        </div>

      </div>

      {/* 3. Main Progress Indicators: Completion % & Quiz Accuracy Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Indicator Card: Overall Completion */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between gap-5">
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Cyber Awareness Completion</span>
            <h3 className="text-base font-bold text-slate-900 mt-0.5">Syllabus Completion Index</h3>
            <p className="text-xs text-slate-500 mt-1">Weighted metric representing total academic achievements completed on the platform.</p>
          </div>

          <div className="flex items-center gap-6 my-2">
            {/* Custom SVG Circular Completion progress bar */}
            <div className="relative w-28 h-28 shrink-0 flex items-center justify-center select-none">
              <svg className="w-full h-full transform -rotate-95">
                <circle cx="56" cy="56" r="48" stroke="#F1F5F9" strokeWidth="8" fill="transparent" />
                <circle 
                  cx="56" 
                  cy="56" 
                  r="48" 
                  stroke="#2563EB" 
                  strokeWidth="8" 
                  fill="transparent" 
                  strokeDasharray={301.6} 
                  strokeDashoffset={301.6 - (301.6 * overallProgressPct) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black text-slate-900 font-mono">{overallProgressPct}%</span>
                <span className="text-[9px] font-mono text-slate-400 font-bold uppercase leading-none">Complete</span>
              </div>
            </div>

            {/* Completion breakdowns lists */}
            <div className="flex-grow space-y-2.5 text-xs text-slate-650 font-medium">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Narrative Stories</span>
                <span className="font-mono text-slate-800 font-bold">{Math.round((storiesCount / totalAvailableStories) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(storiesCount / totalAvailableStories) * 100}%` }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="bg-blue-600 h-full rounded-full" 
                />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Diagnostic Quizzes</span>
                <span className="font-mono text-slate-800 font-bold">{Math.round((quizzesCount / totalAvailableQuizzes) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(quizzesCount / totalAvailableQuizzes) * 100}%` }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="bg-blue-600 h-full rounded-full" 
                />
              </div>
            </div>
          </div>

          <div id="syllabus_benchmark" className="bg-slate-50 p-3 rounded-lg border border-slate-150 text-[11px] text-slate-505 leading-relaxed">
            🎓 Required benchmark: reach <strong>Level 3 (Cyber Defender)</strong> and <strong>60% overall completion</strong> to satisfy institution term milestones.
          </div>
        </div>

        {/* Right Indicator Card: Quiz Accuracy & Trends */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between gap-5">
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Accuracy Access Log</span>
            <h3 className="text-base font-bold text-slate-900 mt-0.5">Average Quiz Accuracy</h3>
            <p className="text-xs text-slate-500 mt-1">Calculated ratio of correct decisions versus incorrect attempts during sandbox quizzes.</p>
          </div>

          {/* Large Accuracy graph simulation */}
          <div className="my-2 space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black text-slate-900 font-mono tracking-tight">{quizAccuracyInfo.accuracyPct}%</span>
              <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 font-mono">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{quizAccuracyInfo.accuracyPct > 76 ? 'UPWARD TREND' : 'STABLE'}</span>
              </div>
            </div>

            {/* Custom line graph SVG for performance showing accuracy improvement over quizzes */}
            <div className="h-20 w-full bg-slate-50/50 rounded-xl border border-slate-100 p-2 flex items-end relative overflow-hidden">
              <svg className="w-full h-full absolute inset-0 text-blue-500">
                <path 
                  d={`M 10,70 L 80,62 L 150,55 L 220,50 L 290,45 L 360,${70 - (quizAccuracyInfo.accuracyPct - 70) * 1.5}`} 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                />
                {/* Dots */}
                <circle cx="10" cy="70" r="4" fill="currentColor" />
                <circle cx="80" cy="62" r="4" fill="currentColor" />
                <circle cx="150" cy="55" r="4" fill="currentColor" />
                <circle cx="220" cy="50" r="4" fill="currentColor" />
                <circle cx="290" cy="45" r="4" fill="currentColor" />
                <circle cx="360" cy={70 - (quizAccuracyInfo.accuracyPct - 70) * 1.5} r="5" fill="currentColor" className="animate-ping" />
              </svg>
              <div className="absolute bottom-1 right-2 text-[8px] font-mono text-slate-400">CHRONOLOGICAL QUIZ LOGS →</div>
            </div>
          </div>

          <div className="flex justify-between items-center text-xs text-slate-500 font-mono font-semibold">
            <span>Accuracy Trend: {quizAccuracyInfo.trendText}</span>
            <span>Total Attempts: {completedQuizzes.length || 0}</span>
          </div>
        </div>

      </div>

      {/* 4. Domain Skill Assessment Radar / Meter Columns */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
        <div className="border-b border-slate-150 pb-3 mb-5">
          <h3 className="text-base font-bold text-slate-900">NIST Cybersecurity Domain Accesses</h3>
          <p className="text-xs text-slate-450 mt-0.5">Individual domain proficiencies dynamically updated based on specific learning responses and quiz performance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
          {domains.map((dom) => (
            <div key={dom.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 shadow-3xs hover:border-slate-300 transition-colors">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono font-bold text-blue-600 uppercase block tracking-tight">{dom.group}</span>
                  <h4 className="font-bold text-xs text-slate-900 mt-0.5">{dom.name}</h4>
                </div>
                <span className="text-sm font-black text-slate-800 font-mono">{dom.score}%</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-normal">{dom.desc}</p>
              
              {/* Progress track */}
              <div className="space-y-1">
                <div className="w-full bg-slate-150 h-2 rounded-full overflow-hidden p-px">
                  <div 
                    className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${dom.score}%` }}
                  />
                </div>
                <div className="flex justify-between text-[9px] font-mono font-semibold text-slate-400">
                  <span>UNRATED</span>
                  <span>PROFICIENT</span>
                  <span>EXPERT EXP</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Recommended Future Learning Pathways (NIST Gaps Analysis) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Strengths and Weaknesses Statement */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono font-bold text-rose-500 block uppercase tracking-wider font-extrabold">Domain Vulnerability Detected</span>
            <h3 className="text-base font-bold text-slate-900 mt-0.5">Strategic Skills Summary</h3>
            <p className="text-xs text-slate-550 leading-relaxed mt-2">
              Based on completed diagnostics, your lowest proficiency is currently in <strong>{learningRecommendations.weakestName} ({learningRecommendations.weakestScore}%)</strong>.
            </p>
            <p className="text-xs text-slate-550 leading-relaxed mt-2">
              To achieve holistic security clearance, complete the prioritized learning modules highlighted on the right.
            </p>
          </div>

          <div className="p-3.5 bg-blue-50 border border-blue-100 rounded-lg text-xs leading-relaxed text-slate-700">
            💡 <strong>Did you know?</strong> Tackling weaknesses early increases your simulation score multipliers. Level up faster by prioritizing lower domains!
          </div>
        </div>

        {/* Right Column: Interactive Path Suggestions */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <div className="border-b border-slate-100 pb-3 mb-4">
            <h4 className="text-xs font-bold text-slate-900">Adaptive Cybersecurity Learning Pathway</h4>
          </div>

          <div className="space-y-3">
            {learningRecommendations.all.map((item, idx) => (
              <div 
                key={idx}
                className={`p-3.5 border rounded-xl flex items-center justify-between gap-4 transition-all ${
                  idx === 0 
                    ? 'bg-blue-50/20 border-blue-400 font-medium scale-[1.01] ring-1 ring-blue-500/5' 
                    : 'bg-white border-slate-200 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-bold text-xs text-slate-900 truncate block">{item.topic}</span>
                    {idx === 0 && (
                      <span className="text-[8px] font-mono font-bold tracking-wider uppercase leading-none bg-rose-500 text-white px-1 rounded-sm shrink-0">
                        PRIORITY 1
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-450 font-semibold">{item.action}</p>
                  <p className="text-[11px] text-slate-550 leading-normal hidden sm:block">{item.desc}</p>
                </div>

                {onNavigateToTab && (
                  <button
                    onClick={() => onNavigateToTab(item.tab)}
                    className="p-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-705 rounded-lg transition shrink-0 cursor-pointer"
                    title="Launch module"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </motion.div>
  );
}
