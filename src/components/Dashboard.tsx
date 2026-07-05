/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from 'motion/react';
import { SimulatedUser, TargetRoute, EducationLevel, UserRole } from '../types';
import StorytellingEngine from './StorytellingEngine';
import QuizSystem from './QuizSystem';
import CyberGames from './CyberGames';
import AIMentorTab from './AIMentorTab';
import RewardsTab from './RewardsTab';
import LeaderboardTab from './LeaderboardTab';
import ProgressTrackerTab from './ProgressTrackerTab';
import AdminPanelTab from './AdminPanelTab';
import StreaksTab from './StreaksTab';
import MentorsTab from './MentorsTab';
import EnhancedInteractiveHub from './EnhancedInteractiveHub';
import { LEARNING_PREFERENCES } from '../constants';
import { 
  Shield, 
  Award, 
  Sparkles, 
  BookOpen, 
  Terminal, 
  ArrowRight, 
  Check, 
  CheckCircle, 
  AlertTriangle, 
  Play, 
  LogOut, 
  Lock, 
  ShieldCheck, 
  AlertCircle, 
  ThumbsUp, 
  Bot, 
  Send,
  HelpCircle,
  RefreshCw,
  Clock,
  Gamepad2,
  Trophy,
  Menu,
  X,
  ChevronRight,
  Bell,
  Search,
  Activity,
  UserCheck,
  Flame,
  Users,
  User,
  Settings
} from 'lucide-react';

interface DashboardProps {
  user: SimulatedUser;
  onNavigate: (route: TargetRoute) => void;
  onLogout: () => void;
  onUpdateUser: (fields: Partial<SimulatedUser>) => void;
}

// Sub-navigation enum for the dashboard
enum DashboardTab {
  OVERVIEW = 'overview',
  STORIES = 'stories',
  QUIZZES = 'quizzes',
  GAMES = 'games',
  STREAKS = 'streaks',
  MENTORS = 'mentors',
  LEADERBOARD = 'leaderboard',
  REWARDS = 'rewards',
  PROGRESS = 'progress',
  AI_MENTOR = 'ai_mentor',
  ADMIN = 'admin',
  PROFILE = 'profile'
}

const SEARCH_DATABASE = [
  // Stories & Campaigns
  { id: 'search-story1', title: 'Phishing Detection Drill', category: 'Story', description: 'Incident response drill on detecting social engineering indicators.', targetTab: DashboardTab.STORIES },
  { id: 'search-story2', title: 'Brute Force Attack Story', category: 'Story', description: 'Tactical simulation on discovering rate-limiting anomalies.', targetTab: DashboardTab.STORIES },
  { id: 'search-story3', title: 'Zero Day Exploit Review', category: 'Story', description: 'Investigating buffer overflows on unpatched educational servers.', targetTab: DashboardTab.STORIES },
  
  // Quizzes & Accesses
  { id: 'search-quiz1', title: 'Security Essentials Core Quiz', category: 'Quiz', description: 'Test principles of confidentiality, integrity, and dual verification.', targetTab: DashboardTab.QUIZZES },
  { id: 'search-quiz2', title: 'OWASP Security Controls Accesses', category: 'Quiz', description: 'Evaluate input sanitization filters and SQL injection mitigations.', targetTab: DashboardTab.QUIZZES },
  
  // Games
  { id: 'search-game1', title: 'Firewall Defender Sandbox Lab', category: 'Game', description: 'Interactive port configuration simulator preventing buffer exploits.', targetTab: DashboardTab.GAMES },
  { id: 'search-game2', title: 'Packet Handshake Explorer', category: 'Game', description: 'Investigate frame handshakes, source-destination headers, and ACK signals.', targetTab: DashboardTab.GAMES },
  
  // Mentors
  { id: 'search-mentor1', title: 'Adrian Vance (Cryptanalyst)', category: 'Mentor', description: 'Specialist in mathematically secure modular equations and RSA.', targetTab: DashboardTab.MENTORS },
  { id: 'search-mentor2', title: 'Sarah Jenkins (Threat Analyst)', category: 'Mentor', description: 'Expert in investigating social engineering attack workflows.', targetTab: DashboardTab.MENTORS },
  { id: 'search-mentor3', title: 'Tariq Al-Fayed (Compliance Executive)', category: 'Mentor', description: 'Supervisor in applying secure enterprise frameworks.', targetTab: DashboardTab.MENTORS },
  
  // Badges & Rewards
  { id: 'search-badge1', title: 'Onboarded Cadet Badge', category: 'Badge', description: 'Earned upon customizing profile and finishing initial onboarding walkthrough.', targetTab: DashboardTab.REWARDS },
  { id: 'search-badge2', title: 'Firewall Specialist Credential', category: 'Badge', description: 'Awarded for completing perfect security policies in Firewall Sim.', targetTab: DashboardTab.REWARDS },
  
  // Resources
  { id: 'search-res1', title: 'NIST Standards Cheat-Sheet', category: 'Resource', description: 'Quick-reference guide on implementing encryption regulations.', targetTab: DashboardTab.PROGRESS },
  { id: 'search-res2', title: 'Modular Arithmetic Key formulas', category: 'Resource', description: 'Fundamental equations matching asymmetric prime key formulas.', targetTab: DashboardTab.AI_MENTOR },
];

export default function Dashboard({ user, onNavigate, onLogout, onUpdateUser }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>(DashboardTab.OVERVIEW);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Monitor force admin tab or direct path intrusion attempts
  React.useEffect(() => {
    const forceAdmin = localStorage.getItem('cyber_simulator_force_admin_tab');
    if (forceAdmin === 'true') {
      localStorage.removeItem('cyber_simulator_force_admin_tab');
      const isUserAdmin = user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN;
      if (isUserAdmin) {
        setActiveTab(DashboardTab.ADMIN);
      }
    }
  }, [user.role]);

  // Access Intrusion Logger
  React.useEffect(() => {
    if (activeTab === DashboardTab.ADMIN) {
      const isUserAdmin = user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN;
      if (!isUserAdmin) {
        // Dispatch security incident log immediately to the backend secure service
        fetch('/api/admin/action', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            role: user.role || 'Student',
            operator: user.fullName || 'Anonymous Cadet',
            actionName: 'UNAUTHORIZED_TAB_INTRUSION_ATTEMPT',
            resourceName: 'Admin Control Panel Navigation Tab'
          })
        })
        .then(() => console.log('Security breach incident log transmitted to root terminal.'))
        .catch(err => console.error('Failed to post intrusion log:', err));
      }
    }
  }, [activeTab, user.role, user.fullName]);

  // --- NEW INTERACTIVE DEEP INTEGRATION STATES & PERSISTENCE ---
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    title: string;
    category: 'activity' | 'achievement' | 'mentor' | 'leaderboard' | 'challenge' | 'ai' | 'announcement';
    description: string;
    time: string;
    isRead: boolean;
    actionTab?: DashboardTab;
  }>>(() => {
    try {
      const stored = localStorage.getItem(`cma_notifications_${user.email}`);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed loading notifications:", e);
    }
    return [
      { id: '1', title: 'Onboarding Verified', category: 'activity', description: 'Completed onboarding successfully and registered academic profile.', time: 'Just now', isRead: false, actionTab: DashboardTab.PROFILE },
      { id: '2', title: 'New Badge Unlocked', category: 'achievement', description: 'Earned "Onboarded Cadet" badge +105 XP.', time: '5m ago', isRead: false, actionTab: DashboardTab.REWARDS },
      { id: '3', title: 'Mentor Session Reminded', category: 'mentor', description: 'Mentor check-in with Adrian Vance: Asymmetric Cryptography theory.', time: '1h ago', isRead: true, actionTab: DashboardTab.MENTORS },
      { id: '4', title: 'Leaderboard Updated', category: 'leaderboard', description: 'You have moved ahead to 4th place on the Student Leaderboard!', time: '2h ago', isRead: true, actionTab: DashboardTab.LEADERBOARD },
      { id: '5', title: 'Firewall Challenge Active', category: 'challenge', description: 'Block malicious SSH/HTTP packets in the Simulator Lab.', time: '4h ago', isRead: false, actionTab: DashboardTab.GAMES },
      { id: '6', title: 'AI Recommendation', category: 'ai', description: 'AI Coach: Practice Modular equations to prepare for encryption quizzes.', time: 'Yesterday', isRead: true, actionTab: DashboardTab.AI_MENTOR },
      { id: '7', title: 'Platform Live Update', category: 'announcement', description: 'CMA core standards and NIST security logs fully integrated.', time: 'June 22', isRead: true }
    ];
  });

  // Sync notifications back to localStorage dynamically
  React.useEffect(() => {
    localStorage.setItem(`cma_notifications_${user.email}`, JSON.stringify(notifications));
  }, [notifications, user.email]);

  const [showProfileDropdown, setShowProfileDropdown] = useState<boolean>(false);
  const [showSearchOverlay, setShowSearchOverlay] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showResetOnboardingModal, setShowResetOnboardingModal] = useState<boolean>(false);

  // --- PROFILE DEEP SECTIONS STATES ---
  const [profileSubTab, setProfileSubTab] = useState<'passport' | 'settings'>('passport');
  const [editEmail, setEditEmail] = useState<string>(() => user.email);
  const [editEducationLevel, setEditEducationLevel] = useState<EducationLevel>(() => {
    return user.educationLevel || EducationLevel.UNDERGRADUATE;
  });
  const [themePreference, setThemePreference] = useState<'dark' | 'light' | 'system'>(() => {
    try {
      const stored = localStorage.getItem(`cma_theme_${user.email}`);
      if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
    } catch (_) {}
    return 'dark'; // cyberpunk defaults
  });
  const [isVerifyingEmail, setIsVerifyingEmail] = useState<boolean>(false);
  const [emailOtpCode, setEmailOtpCode] = useState<string>('');
  const [emailOtpInput, setEmailOtpInput] = useState<string>('');
  const [emailOtpError, setEmailOtpError] = useState<string | null>(null);
  const [tempPendingProfileData, setTempPendingProfileData] = useState<any>(null);

  // Sync theme preference immediately
  React.useEffect(() => {
    localStorage.setItem(`cma_theme_${user.email}`, themePreference);
    
    let appliedTheme = themePreference;
    if (themePreference === 'system') {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      appliedTheme = systemPrefersDark ? 'dark' : 'light';
    }

    if (appliedTheme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [themePreference, user.email]);

  const [editUniversity, setEditUniversity] = useState<string>(() => {
    return (user as any).school || "SPARC Sandbox Academy";
  });
  const [editGoals, setEditGoals] = useState<string[]>(() => {
    return (user as any).goals || ["Defensive Engineering", "Compliance & Governance"];
  });
  const [studyIntensity, setStudyIntensity] = useState<string>(() => {
    return (user as any).studyIntensity || "Academic (1 hr/day)";
  });
  const [profileLoading, setProfileLoading] = useState<boolean>(false);
  const [currentPassword, setCurrentPassword] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [passwdMsg, setPasswdMsg] = useState<string | null>(null);
  const [passwdError, setPasswdError] = useState<string | null>(null);

  // Security Log History (Interactive records list)
  const [loginHistory, setLoginHistory] = useState([
    { id: 'lh1', checkpoint: 'Core Console IP', ip: '102.45.1.25', location: 'Localhost - Active Session', date: 'Just now', status: 'Secured' },
    { id: 'lh2', checkpoint: 'Sandbox Gateway', ip: '192.168.10.45', location: 'SPARC Academic Cloud Node', date: '3 hours ago', status: 'Approved (Dual GCM)' },
    { id: 'lh3', checkpoint: 'NIST Audit Channel', ip: '172.50.2.11', location: 'Compliance Hub', date: 'Yesterday', status: 'Success (Verified)' }
  ]);

  // Notifications Preferences checklist
  const [notifPreferences, setNotifPreferences] = useState({
    emailRecap: true,
    streakReminders: true,
    coachAlerts: true,
    platformLogAudits: false
  });

  // Highlight and Scroll Section Management State
  const [highlightedSection, setHighlightedSection] = useState<string | null>(null);

  // Profile-Deep Smooth Navigation Handler
  const scrollToAndHighlightSection = (sectionId: string) => {
    setProfileLoading(true);
    setActiveTab(DashboardTab.PROFILE);
    setShowProfileDropdown(false);
    
    // Simulate interactive loader
    setTimeout(() => {
      setProfileLoading(false);
    }, 450);

    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setHighlightedSection(sectionId);
        
        // Auto-add dynamic activity log trace
        setNotifications(prev => {
          const sectionLabel = sectionId.replace('profile-', '').replace('-section', '').toUpperCase();
          const alreadyExists = prev.find(n => n.id === `view-${sectionId}`);
          if (alreadyExists) return prev;
          return [
            {
              id: `view-${sectionId}`,
              title: `CONFIG HUB: ${sectionLabel}`,
              category: 'activity',
              description: `Direct focus initiated on the ${sectionLabel.replace('_', ' ')} preferences card.`,
              time: 'Just now',
              isRead: false,
              actionTab: DashboardTab.PROFILE
            },
            ...prev
          ];
        });
      }
    }, 500);

    // Glowing focus returning to normal safely after 3.8s
    setTimeout(() => {
      setHighlightedSection(null);
    }, 3800);
  };

  // --- 1. STORIES TAB STATE ---
  const [completedStories, setCompletedStories] = useState<string[]>(
    user.completedTutorials || []
  );
  useEffect(() => {
    setCompletedStories(user.completedTutorials || []);
  }, [user.completedTutorials]);

  // --- 2. QUIZZES TAB STATE ---
  const [completedQuizzes, setCompletedQuizzes] = useState<string[]>(
    user.completedQuizzes || []
  );
  useEffect(() => {
    setCompletedQuizzes(user.completedQuizzes || []);
  }, [user.completedQuizzes]);
  
  
  

  const [completedGames, setCompletedGames] = useState<string[]>([]);

  

  // --- 3. GAMES TAB STATE (Firewall Defender Live Simulator Lab) ---
  const [firewallXp, setFirewallXp] = useState<number>(0);
  const [gameMessage, setGameMessage] = useState<string | null>("Configure safety settings and launch your simulation test!");
  const [gameLogs, setGameLogs] = useState<string[]>([]);
  const [firewallToggles, setFirewallToggles] = useState({
    port80: true,   // Block unencrypted HTTP
    port443: false, // Allow HTTPS (false means allowed)
    port22: true,   // Block SSH externally
    port53: false,  // Allow DNS requests
  });

  const runFirewallSimulation = async () => {
    const logs: string[] = [];
    let blockedCount = 0;
    let allowedCount = 0;
    let damageTaken = 0;

    logs.push("Initializing simulated testing stream (10 packets in queue)...");

    // Mock packets
    const packets = [
      { id: 1, type: 'HTTP Web Traffic', port: 80, isMalicious: true, desc: 'Unencrypted web login attempt' },
      { id: 2, type: 'HTTPS Secure Transaction', port: 443, isMalicious: false, desc: 'Legitimate encrypted checkout request' },
      { id: 3, type: 'SSH Administrative Shell', port: 22, isMalicious: true, desc: 'Brute-force credential attempt on root SSH service' },
      { id: 4, type: 'DNS Resolver query', port: 53, isMalicious: false, desc: 'Domain IP mapping request' },
      { id: 5, type: 'HTTP Legacy payload payload', port: 80, isMalicious: true, desc: 'Exposed remote file inclusion text request' },
    ];

    packets.forEach(p => {
      // Evaluate rule decision
      let decisionBlocked = false;
      if (p.port === 80 && firewallToggles.port80) decisionBlocked = true;
      if (p.port === 22 && firewallToggles.port22) decisionBlocked = true;
      if (p.port === 443 && firewallToggles.port443) decisionBlocked = true; // blocked if user toggled true
      if (p.port === 53 && firewallToggles.port53) decisionBlocked = true;

      if (decisionBlocked) {
        blockedCount++;
        logs.push(`[BLOCKED] Port ${p.port} Packet [${p.type}] - ${p.desc}. Result: SAFELY COMPLIED.`);
      } else {
        allowedCount++;
        if (p.isMalicious) {
          damageTaken += 25;
          logs.push(`[BREACH!] Port ${p.port} Malicious Packet [${p.type}] - ${p.desc} ALLOWED through firewall settings!`);
        } else {
          logs.push(`[PASS] Port ${p.port} Safe Traffic [${p.type}] - Dynamic route handshake initialized.`);
        }
      }
    });

    setGameLogs(logs);

    if (damageTaken === 0) {
      const completed = user.completedTutorials || [];

      if (completed.includes("firewall_simulation")) {
        setGameMessage(
            "✅ You have already completed this simulation. No additional XP awarded."
        );
        return;
      }

      setGameMessage(
          "🌟 Perfect Score! Excellent configuration policies. Awarded +200 XP!"
      );
      console.log("Updating user with:", {
          xpPoints: user.xpPoints + 200,
          badges: [...user.badges, "Firewall Specialist"],
          completedTutorials: [
              ...(user.completedTutorials || []),
              "firewall_simulation"
          ]
      });
      await onUpdateUser({
          xpPoints: user.xpPoints + 200,
          badges: [...user.badges, "Firewall Specialist"],
          completedTutorials: [
              ...completed,
              "firewall_simulation"
          ]
      });
      // Prepend dynamic notification!
      setNotifications(prev => [
        {
          id: `fw-${Date.now()}`,
          title: 'Achievement Unlocked',
          category: 'achievement',
          description: 'Earned "Firewall Specialist" badge +200 XP for perfect laboratory compliance!',
          time: 'Just now',
          isRead: false,
          actionTab: DashboardTab.REWARDS
        },
        ...prev
      ]);
    } else if (damageTaken < 50) {
      setGameMessage("⚠️ System compromised slightly. Some malicious traffic was allowed. Revise port configurations and try again.");
    } else {
      setGameMessage("❌ Server crashed due to critical unauthorized malicious packets! Ensure unencrypted HTTP (Port 80) and unauthorized SSH (Port 22) remain blocked.");
    }
  };

  // --- 4. AI MENTOR TAB STATE ---
  const [aiHistoryTab, setAiHistoryTab] = useState<Array<{ sender: 'student' | 'ai'; text: string; timestamp: string }>>([
    { 
      sender: 'ai', 
      text: `Hello, ${user.fullName}. I am your dedicated educational AI Coach. I can analyze cryptographic equations, explain OWASP top 10 risks, or guide you through laboratory techniques. What shall we learn today?`,
      timestamp: 'Just now'
    }
  ]);
  const [aiInputTab, setAiInputTab] = useState<string>('');
  const [aiTabTyping, setAiTabTyping] = useState<boolean>(false);

  const handleAiAskTab = (text: string) => {
    if (!text.trim() || aiTabTyping) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'student' as const, text, timestamp: time };
    setAiHistoryTab(prev => [...prev, userMsg]);
    setAiInputTab('');
    setAiTabTyping(true);

    // Prepend dynamic notification!
    setNotifications(prev => [
      {
        id: `ai-${Date.now()}`,
        title: 'AI Recommendation Logged',
        category: 'ai',
        description: `Consulted Coach on topics around "${text.substring(0, Math.min(25, text.length))}${text.length > 25 ? '...' : ''}".`,
        time: 'Just now',
        isRead: false,
        actionTab: DashboardTab.AI_MENTOR
      },
      ...prev
    ]);

    setTimeout(() => {
      let response = "That is a stellar inquiry. Understanding these defensive fundamentals prepares you for real-world enterprise cyber compliance. Let\'s explore more standard techniques in the story and game simulation panels.";
      const lower = text.toLowerCase();

      if (lower.includes('phish') || lower.includes('social')) {
        response = "Pretexting and phishing exploit cognitive trust patterns. Implementing standard out-of-band verification is the single most functional mitigation.";
      } else if (lower.includes('rsa') || lower.includes('key') || lower.includes('crypt')) {
        response = "Asymmetric RSA relies on modular exponentials. Since finding prime factors of massive products is computationally complex, it secures dynamic payloads securely.";
      } else if (lower.includes('owasp') || lower.includes('sql') || lower.includes('injection')) {
        response = "OWASP Category 01 covers Injection. The key prevention is absolute parameter input sanitization, discarding un-sanitized user payloads before database compilation.";
      } else if (lower.includes('firewall') || lower.includes('port')) {
        response = "Firewalls act as ingress gateways. Best practices imply a Default Deny policy: block all incoming traffic except explicitly whitelisted utility ports such as 443 for HTTPS.";
      }

      setAiHistoryTab(prev => [...prev, { sender: 'ai' as const, text: response, timestamp: 'Now' }]);
      setAiTabTyping(false);

      // Award small helper interaction reward if not already badged
      if (!user.badges.includes('AI Explorer')) {
        onUpdateUser({
          xpPoints: user.xpPoints + 50,
          badges: [...user.badges, 'AI Explorer']
        });
      }
    }, 800);
  };

  // --- 5. EDIT PROFILE STATES ---
  const [editName, setEditName] = useState<string>(user.fullName);
  const [editPreferences, setEditPreferences] = useState<string[]>(user.preferences || []);
  const [profileMsg, setProfileMsg] = useState<string | null>(null);

  const showToast = (msg: string, type: string = 'success') => {
    setProfileMsg(msg);
    setTimeout(() => {
      setProfileMsg(null);
    }, 4000);
  };

  const handleSaveProfile = () => {
    onUpdateUser({
      fullName: editName,
      preferences: editPreferences
    });
    setProfileMsg("Profile preferences updated and synchronized successfully!");
    setTimeout(() => setProfileMsg(null), 3000);
  };

  const handleTogglePreference = (id: string) => {
    if (editPreferences.includes(id)) {
      setEditPreferences(prev => prev.filter(p => p !== id));
    } else {
      setEditPreferences(prev => [...prev, id]);
    }
  };

  // Mock global students for visual leaderboard comparison
  const MOCK_LEADERBOARD = [
    { rank: 1, name: 'Elena Rostova', school: 'Undergraduate Student', xp: 1450, badge: 'Asymmetric Specialist' },
    { rank: 2, name: 'Tariq Al-Fayed', school: 'Postgraduate Student', xp: 1200, badge: 'Kernel Defender' },
    { rank: 3, name: 'Sarah Jenkins', school: 'Intermediate Student', xp: 1050, badge: 'Phishing Sentinel' },
    { rank: 4, name: `${user.fullName} (You)`, school: user.educationLevel || 'Student', xp: user.xpPoints, badge: user.badges[0] || 'Cadet', isSelf: true },
    { rank: 5, name: 'Marcus Sterling', school: 'School Student', xp: 450, badge: 'Active Onboarder' }
  ].sort((a, b) => b.xp - a.xp);

  

  // Helper metric calculators
  const calculatedLevel = Math.max(1, Math.floor(user.xpPoints / 400) + 1);
  const nextLevelXp = calculatedLevel * 400;
  const currentLevelMinXp = (calculatedLevel - 1) * 400;
  const levelProgressPct = Math.min(100, Math.max(0, ((user.xpPoints - currentLevelMinXp) / 400) * 100));

  const getGreetingText = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) return 'Good Morning';
    if (currentHour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };



  const getPageTitle = () => {
    switch (activeTab) {
      case DashboardTab.OVERVIEW: return "Dashboard Overview";
      case DashboardTab.STORIES: return "Cyber Stories & Narratives";
      case DashboardTab.QUIZZES: return "Knowledge & Mastery Quizzes";
      case DashboardTab.GAMES: return "Stateful Firewall Labs";
      case DashboardTab.STREAKS: return "Habit & Learning Streaks";
      case DashboardTab.MENTORS: return "Professional Mentorship Portal";
      case DashboardTab.LEADERBOARD: return "Learning Leaderboard";
      case DashboardTab.REWARDS: return "Earned Academic Credentials";
      case DashboardTab.PROGRESS: return "Academic Progress Metrics";
      case DashboardTab.AI_MENTOR: return "Academic AI Companion";
      case DashboardTab.ADMIN: return "Academic Platform Control";
      case DashboardTab.PROFILE: return "Academic Profile Settings";
      default: return "CyberSimulator Academic Platform";
    }
  };

  const quickResetSession = () => {
    localStorage.removeItem('cyber_simulator_active_session');
    onLogout();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex antialiased w-full">
      
      {/* 1. DESKTOP FIXED SIDEBAR */}
      <aside id="sidebar_desktop" className="hidden lg:flex flex-col w-64 fixed inset-y-0 left-0 bg-white border-r border-slate-200 z-30 select-none">
        {/* Top brand logo & portal name */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-200">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-sm tracking-tight text-slate-900 block leading-tight">
              CyberSimulator
            </span>
            <span className="text-[9px] font-mono tracking-wider text-slate-400 uppercase font-semibold block mt-0.5">
              Academic Portal
            </span>
          </div>
        </div>

        {/* Navigation group */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5 scrollbar-thin">
          {[
            { id: DashboardTab.OVERVIEW, label: 'Dashboard Overview', icon: Shield },
            { id: DashboardTab.STORIES, label: 'Stories & Campaigns', icon: BookOpen },
            { id: DashboardTab.QUIZZES, label: 'Knowledge Quizzes', icon: HelpCircle },
            { id: DashboardTab.GAMES, label: 'Sandbox Game Labs', icon: Gamepad2 },
            { id: DashboardTab.STREAKS, label: 'Habit & Learning Streaks', icon: Flame },
            { id: DashboardTab.MENTORS, label: 'Professional Mentors', icon: Users },
            { id: DashboardTab.PROGRESS, label: 'Academic Progress Tracker', icon: Activity },
            { id: DashboardTab.LEADERBOARD, label: 'Student Leaderboard', icon: Trophy },
            { id: DashboardTab.REWARDS, label: 'Badges & Credentials', icon: Award },
            { id: DashboardTab.AI_MENTOR, label: 'AI Mentor Companion', icon: Bot },
            { id: DashboardTab.PROFILE, label: 'Academic Profile Settings', icon: Lock },
            ...((user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN)
              ? [{ id: DashboardTab.ADMIN, label: 'Admin Control Panel', icon: UserCheck }]
              : [])
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`sidebar_nav_btn_${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id);
                }}
                className={`w-full px-4 py-3 rounded-lg text-xs font-bold flex items-center gap-3 transition-colors duration-150 ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 font-bold' 
                    : 'text-slate-500 hover:bg-slate-5/40 hover:text-slate-800'
                } ${tab.id === DashboardTab.ADMIN ? 'border border-dashed border-red-200 hover:border-red-300 hover:bg-rose-50/20' : ''}`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Sidebar avatar details & logout button */}
        <div className="p-4 border-t border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3 mb-4">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black text-white shadow-inner"
              style={{ backgroundColor: user.avatarColor || '#2563EB' }}
            >
              {user.avatarSeed || user.fullName.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-850 truncate leading-tight mb-0.5">{user.fullName}</p>
              <span className="text-[10px] text-slate-400 font-medium">Level {calculatedLevel} Cadet</span>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full text-xs font-bold text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 rounded-lg py-2.5 transition flex items-center justify-center gap-2 shadow-2xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* 2. RESPONSIVE MOBILE SIDEBAR DRAWER OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex animate-fadeIn bg-slate-900/40 backdrop-blur-xs">
          <div className="relative flex flex-col w-72 max-w-xs bg-white h-full shadow-2xl border-r border-slate-200 z-55">
            <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                  <Shield className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="font-bold text-sm tracking-tight text-slate-900 block leading-tight">
                    CyberSimulator
                  </span>
                  <span className="text-[9px] font-mono tracking-wider text-slate-400 uppercase font-semibold block mt-0.5">
                    Academic Portal
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5">
              {[
                { id: DashboardTab.OVERVIEW, label: 'Dashboard Overview', icon: Shield },
                { id: DashboardTab.STORIES, label: 'Stories & Campaigns', icon: BookOpen },
                { id: DashboardTab.QUIZZES, label: 'Knowledge Quizzes', icon: HelpCircle },
                { id: DashboardTab.GAMES, label: 'Sandbox Game Labs', icon: Gamepad2 },
                { id: DashboardTab.STREAKS, label: 'Habit & Learning Streaks', icon: Flame },
                { id: DashboardTab.MENTORS, label: 'Professional Mentors', icon: Users },
                { id: DashboardTab.PROGRESS, label: 'Academic Progress Tracker', icon: Activity },
                { id: DashboardTab.LEADERBOARD, label: 'Student Leaderboard', icon: Trophy },
                { id: DashboardTab.REWARDS, label: 'Badges & Credentials', icon: Award },
                { id: DashboardTab.AI_MENTOR, label: 'AI Mentor Companion', icon: Bot },
                { id: DashboardTab.PROFILE, label: 'Academic Profile Settings', icon: Lock },
                ...((user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN)
                  ? [{ id: DashboardTab.ADMIN, label: 'Admin Control Panel', icon: UserCheck }]
                  : [])
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full px-4 py-3 rounded-lg text-xs font-bold flex items-center gap-3 transition-colors ${
                      isActive ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5 shrink-0" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="w-full text-xs font-bold text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 rounded-lg py-2.5 transition flex items-center justify-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. GENERAL MAIN WORKSPACE CONTAINER */}
      <div className="flex-grow flex flex-col min-w-0 lg:pl-64 w-full">
        
        {/* SIMPLIFIED CONTEXT-INFO HEADER */}
        <header id="dashboard_simplified_header" className="bg-white border-b border-slate-200 h-16 sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 select-none shadow-[0_1px_2px_rgb(0,0,0,0.02)]">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
              aria-label="Toggle navigation drawer"
            >
              <Menu className="w-5.5 h-5.5" />
            </button>
            <h1 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Functional Search Entry */}
            <button 
              onClick={() => setShowSearchOverlay(true)}
              className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 w-60 text-xs text-slate-400 hover:border-slate-300 transition duration-150 max-w-xs text-left cursor-pointer focus:outline-hidden"
            >
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="text-slate-400 font-medium font-sans">Search resources...</span>
            </button>

            {/* Level badge */}
            <div className="flex items-center gap-1 bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase">
              <span>Lvl {calculatedLevel}</span>
            </div>

            {/* Notifications Dropdown Container */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileDropdown(false); // Close profile dropdown when opening notifications
                }}
                className="p-2 text-slate-550 hover:text-slate-800 rounded-lg border border-slate-100 relative cursor-pointer hover:bg-slate-50 transition"
              >
                <Bell className="w-4 h-4" />
                {notifications.some(n => !n.isRead) && (
                  <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] font-black font-mono h-4.5 w-4.5 rounded-full flex items-center justify-center animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.7)] border-2 border-white">
                    {notifications.filter(n => !n.isRead).length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowNotifications(false)}
                    />
                    
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2.5 w-80 sm:w-85 bg-white border border-slate-200 rounded-xl shadow-xl z-55 overflow-hidden flex flex-col"
                    >
                      <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-450 font-black tracking-widest uppercase flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-500 inline-block animate-ping"></span>
                          SEC_NOTIFS ({notifications.filter(n => !n.isRead).length})
                        </span>
                        <button 
                          onClick={() => {
                            setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
                          }}
                          className="text-[10px] font-mono text-blue-600 hover:text-blue-700 font-bold hover:underline cursor-pointer uppercase"
                        >
                          [ Mark All Read ]
                        </button>
                      </div>

                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 select-none">
                        {notifications.length === 0 ? (
                          <div className="py-8 text-center text-slate-450 text-xs font-mono">
                            // ZERO LOG ENTRIES
                          </div>
                        ) : (
                          notifications.map((notif) => (
                            <div 
                              key={notif.id}
                              onClick={() => {
                                setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, isRead: true } : n));
                                if (notif.actionTab) {
                                  setActiveTab(notif.actionTab);
                                }
                                setShowNotifications(false);
                              }}
                              className={`p-3 text-left transition duration-150 cursor-pointer flex items-start gap-2.5 relative border-l-3 ${
                                !notif.isRead 
                                  ? 'bg-blue-50/20 hover:bg-blue-50/35 border-blue-500 shadow-[inset_4px_0_12px_rgba(59,130,246,0.03)]' 
                                  : 'opacity-65 hover:opacity-100 bg-white border-transparent'
                              }`}
                            >
                              <div className="mt-0.5 shrink-0 relative">
                                {notif.category === 'achievement' && <Award className="w-3.5 h-3.5 text-yellow-500" />}
                                {notif.category === 'activity' && <Activity className="w-3.5 h-3.5 text-blue-500" />}
                                {notif.category === 'mentor' && <Users className="w-3.5 h-3.5 text-purple-500" />}
                                {notif.category === 'leaderboard' && <Trophy className="w-3.5 h-3.5 text-orange-500" />}
                                {notif.category === 'challenge' && <Activity className="w-3.5 h-3.5 text-emerald-500" />}
                                {notif.category === 'ai' && <Bot className="w-3.5 h-3.5 text-pink-500" />}
                                {notif.category === 'announcement' && <Shield className="w-3.5 h-3.5 text-slate-400" />}
                                
                                {!notif.isRead && (
                                  <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
                                )}
                              </div>
                              <div className="min-w-0 flex-grow">
                                <div className="flex items-center justify-between gap-1.5">
                                  <h6 className={`text-[11px] truncate ${!notif.isRead ? 'font-black text-slate-900' : 'font-semibold text-slate-700'}`}>
                                    {notif.title}
                                  </h6>
                                  <div className="flex items-center gap-1.5">
                                    {!notif.isRead && (
                                      <span className="text-[8px] bg-blue-100 text-blue-700 font-mono font-bold px-1 rounded uppercase tracking-wider animate-pulse">
                                        NEW
                                      </span>
                                    )}
                                    <span className="text-[9px] font-mono text-slate-400 shrink-0 font-medium">{notif.time}</span>
                                  </div>
                                </div>
                                <p className={`text-[10px] mt-0.5 leading-snug ${!notif.isRead ? 'text-slate-600 font-medium' : 'text-slate-400'}`}>
                                  {notif.description}
                                </p>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative pl-3 border-l border-slate-200">
              <button 
                onClick={() => {
                  setShowProfileDropdown(!showProfileDropdown);
                  setShowNotifications(false); // Close notifications when opening profile dropdown
                }}
                className="flex items-center gap-2 text-left cursor-pointer hover:opacity-85 transition-opacity focus:outline-hidden"
              >
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black text-white shadow-inner"
                  style={{ backgroundColor: user.avatarColor || '#2563EB' }}
                >
                  {user.avatarSeed || user.fullName.charAt(0)}
                </div>
                <div className="hidden sm:block text-left leading-none">
                  <p className="text-xs font-bold text-slate-800 leading-none">{user.fullName}</p>
                  <span className="text-[9px] font-mono text-slate-400 font-semibold uppercase mt-1 block">{user.educationLevel || 'Cadet'}</span>
                </div>
              </button>

              <AnimatePresence>
                {showProfileDropdown && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowProfileDropdown(false)}
                    />
                    
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2.5 w-64 bg-white border border-slate-200 rounded-xl shadow-xl z-55 overflow-hidden divide-y divide-slate-100 font-sans"
                    >
                      <div className="p-3 bg-slate-50 text-slate-700 border-b border-slate-100">
                        <p className="text-xs font-bold text-slate-800 leading-none">{user.fullName}</p>
                        <p className="text-[10px] text-slate-400 truncate mt-1 font-mono">{user.email}</p>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => scrollToAndHighlightSection('profile-personal-section')}
                          className="w-full text-left px-3.5 py-2 text-xs text-slate-650 hover:bg-slate-50 font-bold transition flex items-center gap-2 cursor-pointer focus:outline-hidden"
                        >
                          <User className="w-3.5 h-3.5 text-blue-500" />
                          Profile Settings
                        </button>
                        <button
                          onClick={() => scrollToAndHighlightSection('profile-academic-section')}
                          className="w-full text-left px-3.5 py-2 text-xs text-slate-650 hover:bg-slate-50 font-bold transition flex items-center gap-2 cursor-pointer focus:outline-hidden"
                        >
                          <UserCheck className="w-3.5 h-3.5 text-indigo-500" />
                          Academic Profile Settings
                        </button>
                        <button
                          onClick={() => scrollToAndHighlightSection('profile-learning-section')}
                          className="w-full text-left px-3.5 py-2 text-xs text-slate-650 hover:bg-slate-50 font-bold transition flex items-center gap-2 cursor-pointer focus:outline-hidden"
                        >
                          <Bot className="w-3.5 h-3.5 text-pink-500" />
                          Learning Preferences
                        </button>
                        <button
                          onClick={() => scrollToAndHighlightSection('profile-goals-section')}
                          className="w-full text-left px-3.5 py-2 text-xs text-slate-650 hover:bg-slate-50 font-bold transition flex items-center gap-2 cursor-pointer focus:outline-hidden"
                        >
                          <Settings className="w-3.5 h-3.5 text-emerald-500" />
                          Goals &amp; Interests
                        </button>
                        <button
                          onClick={() => scrollToAndHighlightSection('profile-security-section')}
                          className="w-full text-left px-3.5 py-2 text-xs text-slate-650 hover:bg-slate-50 font-bold transition flex items-center gap-2 cursor-pointer focus:outline-hidden"
                        >
                          <Lock className="w-3.5 h-3.5 text-yellow-500" />
                          Security Settings
                        </button>
                        <button
                          onClick={() => scrollToAndHighlightSection('profile-progress-section')}
                          className="w-full text-left px-3.5 py-2 text-xs text-slate-650 hover:bg-slate-50 font-bold transition flex items-center gap-2 cursor-pointer focus:outline-hidden"
                        >
                          <Activity className="w-3.5 h-3.5 text-cyan-500" />
                          Progress Summary
                        </button>
                        <button
                          onClick={() => scrollToAndHighlightSection('profile-notifications-section')}
                          className="w-full text-left px-3.5 py-2 text-xs text-slate-650 hover:bg-slate-50 font-bold transition flex items-center gap-2 cursor-pointer focus:outline-hidden"
                        >
                          <Bell className="w-3.5 h-3.5 text-purple-500" />
                          Notification Preferences
                        </button>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => {
                            setShowProfileDropdown(false);
                            setShowResetOnboardingModal(true);
                          }}
                          className="w-full text-left px-3.5 py-2 text-xs text-slate-650 hover:bg-slate-50 font-bold transition flex items-center gap-2 cursor-pointer focus:outline-hidden"
                        >
                          <Flame className="w-3.5 h-3.5 text-orange-500" />
                          Reset Onboarding
                        </button>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => {
                            setShowProfileDropdown(false);
                            onLogout();
                          }}
                          className="w-full text-left px-3.5 py-2 text-xs text-rose-600 hover:bg-rose-50 font-bold transition flex items-center gap-2 cursor-pointer focus:outline-hidden"
                        >
                          <LogOut className="w-3.5 h-3.5 text-rose-500" />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Dummy placeholder matching the start of old nav elements */}
        <div className="hidden">
          <nav id="dashboard_top_nav" className="bg-white border-b border-slate-200 sticky top-0 z-40 select-none shadow-[0_1px_3px_rgb(0,0,0,0.05)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab(DashboardTab.OVERVIEW)}
              className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm hover:opacity-90 transition-opacity"
            >
              <Shield className="w-5.5 h-5.5" />
            </button>
            <div>
              <span className="font-bold text-base tracking-tight text-slate-900 block leading-tight">
                CyberSimulator
              </span>
              <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase font-semibold block mt-0.5">
                Awareness Portal
              </span>
            </div>
          </div>

          {/* Tablet & Desktop Navigation List */}
          <div className="hidden lg:flex items-center gap-1">
            {[
              { id: DashboardTab.OVERVIEW, label: 'Overview', icon: Shield },
              { id: DashboardTab.STORIES, label: 'Stories', icon: BookOpen },
              { id: DashboardTab.QUIZZES, label: 'Quizzes', icon: HelpCircle },
              { id: DashboardTab.GAMES, label: 'Interactive Game', icon: Gamepad2 },
              { id: DashboardTab.LEADERBOARD, label: 'Leaderboard', icon: Trophy },
              { id: DashboardTab.REWARDS, label: 'Rewards', icon: Award },
              { id: DashboardTab.AI_MENTOR, label: 'AI Mentor', icon: Bot },
              { id: DashboardTab.PROFILE, label: 'Profile Settings', icon: Lock }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab_nav_btn_${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                    isActive 
                      ? 'bg-blue-50 text-blue-600 shadow-xs' 
                      : 'text-slate-550 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* User Right Session Controls */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-650">
              <div 
                className="w-5.5 h-5.5 rounded-full flex items-center justify-center text-[9px] font-black text-white"
                style={{ backgroundColor: user.avatarColor || '#2563EB' }}
              >
                {user.avatarSeed || user.fullName.charAt(0)}
              </div>
              <span className="font-semibold text-slate-700">{user.fullName}</span>
              <span className="text-slate-300">|</span>
              <span className="text-[10px] font-mono font-bold text-blue-600 px-1 bg-white border border-slate-100 rounded uppercase">Lvl {calculatedLevel}</span>
            </div>

            {/* Mobile Hamburger toggle */}
            <button 
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg border border-slate-200"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={onLogout}
              className="hidden sm:flex text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-slate-100 hover:border-rose-150 rounded-lg px-3.5 py-2 transition items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>

        </div>
      </nav>

      {/* MOBILE EXPANSE MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1 z-35 sticky top-16 shadow-md transition-all">
          {[
            { id: DashboardTab.OVERVIEW, label: 'Overview', icon: Shield },
            { id: DashboardTab.STORIES, label: 'Stories', icon: BookOpen },
            { id: DashboardTab.QUIZZES, label: 'Quizzes', icon: HelpCircle },
            { id: DashboardTab.GAMES, label: 'Interactive Game', icon: Gamepad2 },
            { id: DashboardTab.LEADERBOARD, label: 'Leaderboard', icon: Trophy },
            { id: DashboardTab.REWARDS, label: 'Rewards', icon: Award },
            { id: DashboardTab.AI_MENTOR, label: 'AI Mentor', icon: Bot },
            { id: DashboardTab.PROFILE, label: 'Profile Settings', icon: Lock }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-3 ${
                  isActive ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
                {tab.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Logged in as {user.fullName}</span>
            <button
              onClick={onLogout}
              className="text-xs font-bold text-rose-605 text-rose-600 hover:underline"
            >
              Sign Out Session
            </button>
          </div>
        </div>
      )}

      </div>{/* Close .hidden container */}

      {/* MAIN MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
        
        {/* ==================== SCREEN 1: MAIN DASHBOARD OVERVIEW ==================== */}
        {activeTab === DashboardTab.OVERVIEW && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* A. PERSONALIZED WELCOME ROW */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-[0_2px_8px_rgb(0,0,0,0.02)]">
              <div className="flex items-center gap-4.5">
                <div 
                  className="w-16 h-16 rounded-xl text-white font-black text-2xl flex items-center justify-center shadow-inner transition-transform duration-350 hover:scale-105"
                  style={{ backgroundColor: user.avatarColor || '#2563EB' }}
                >
                  {user.avatarSeed || user.fullName.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                      {getGreetingText()}, {user.fullName}
                    </h1>
                    <span className="hidden sm:inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-emerald-100">
                      ● ONLINE SESSION ACTIVE
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                    Every simulation takes you closer to operational compliance. Keep making out-of-band checks and safeguarding endpoints.
                  </p>
                </div>
              </div>

              {/* Session utility quick buttons */}
              <div className="flex gap-2.5 shrink-0 w-full md:w-auto">
                <button
                  onClick={() => setActiveTab(DashboardTab.AI_MENTOR)}
                  className="flex-grow md:flex-grow-0 px-4 py-2.5 bg-slate-50 border border-slate-200 hover:border-slate-350 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-all"
                >
                  <Bot className="w-4 h-4 text-blue-600" />
                  Ask Companion
                </button>
                <button
                  onClick={quickResetSession}
                  className="px-3.5 py-2.5 text-xs font-semibold text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 hover:border-rose-100 rounded-lg transition-all"
                  title="Wipe current profile and re-onboard"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* ENHANCED INTERACTIVE ENGAGEMENT EXPERIENCE MODULE */}
            <EnhancedInteractiveHub 
              user={user}
              onUpdateUser={onUpdateUser}
              completedStories={completedStories}
              completedQuizzes={completedQuizzes}
              completedGames={completedGames}
              onNavigateToTab={(tabId) => {
                if (tabId === 'stories') setActiveTab(DashboardTab.STORIES);
                if (tabId === 'quizzes') setActiveTab(DashboardTab.QUIZZES);
                if (tabId === 'games') setActiveTab(DashboardTab.GAMES);
              }}
            />

            {/* B. LEARNING PROGRESS OVERVIEW */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Score & Next Level Slider Card (md:col-span-5) */}
              <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">Academic Milestone Indicator</span>
                    <h3 className="text-sm font-bold text-slate-900 mt-0.5">Primary Skill Level {calculatedLevel}</h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                    Total: <strong className="text-blue-600 font-mono">{user.xpPoints} XP</strong>
                  </span>
                </div>

                {/* Simulated Progress Slider */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Level {calculatedLevel} Target Status:</span>
                    <span className="font-bold text-slate-700 font-mono">{user.xpPoints} / {nextLevelXp} XP</span>
                  </div>
                  <div className="w-full bg-slate-150 h-2.5 rounded-full overflow-hidden border border-slate-200/50 p-0.5">
                    <div 
                      className="bg-blue-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${levelProgressPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                    <span>{currentLevelMinXp} XP</span>
                    <span>{nextLevelXp - user.xpPoints} XP to Lvl {calculatedLevel + 1}</span>
                    <span>{nextLevelXp} XP</span>
                  </div>
                </div>
              </div>

              {/* Stats badges count Overview card (md:col-span-3) */}
              <div className="md:col-span-3 bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between gap-3">
                <div>
                  <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">Earned Badges</span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-2xl font-extrabold text-slate-900 tracking-tight">{user.badges.length}</span>
                    <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-bold border border-emerald-100">Verified</span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-2">
                  <span className="text-[9px] font-mono text-slate-400 uppercase font-bold block mb-1">Latest Credentials:</span>
                  <div className="flex flex-wrap gap-1">
                    {user.badges.slice(-2).map((b, i) => (
                      <span key={i} className="inline-flex items-center gap-0.5 text-[9px] font-semibold text-blue-600 bg-blue-50/70 border border-blue-100 px-1.5 py-0.5 rounded tracking-tight">
                        <Award className="w-2.5 h-2.5 shrink-0" />
                        {b}
                      </span>
                    ))}
                    {user.badges.length > 2 && (
                      <span className="text-[9.5px] text-slate-400 self-center font-semibold ml-0.5">+{user.badges.length - 2}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* COMPACT STREAK INTEGRATION WIDGET (md:col-span-4) */}
              <div className="md:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between gap-3 relative overflow-hidden group">
                {/* Micro details */}
                <div className="flex justify-between items-start">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">Learning Streak</span>
                    <span className="text-[11px] text-slate-500 font-semibold block leading-tight">Defensive Continuity</span>
                  </div>

                  {/* Pulsing visual core flame indicator */}
                  <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 bg-orange-500/10 rounded-full scale-125 animate-pulse group-hover:scale-135 transition-transform duration-300"></div>
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-xs">
                      <Flame className="w-4 h-4 fill-white/10" />
                    </div>
                  </div>
                </div>

                {/* Counter & Mini Motivation Row */}
                <div className="flex gap-3.5 items-center">
                  <div className="leading-none">
                    <span className="text-3xl font-black text-slate-900 font-mono tracking-tight">{user.streakDays || 1}</span>
                    <span className="text-[10px] text-slate-400 font-semibold block leading-tight">active days</span>
                  </div>
                  <p className="text-[10.5px] text-slate-550 leading-snug font-normal">
                    Maintain habits to unlock +20XP bonuses and SPARC Organisation VIP sessions.
                  </p>
                </div>

                {/* Quick details link navigation button */}
                <div className="border-t border-slate-100 pt-2 flex justify-between items-center">
                  <span className="text-[9px] text-slate-400 font-mono font-bold uppercase transition">
                    Multiplier Active
                  </span>
                  
                  <button
                    onClick={() => setActiveTab(DashboardTab.STREAKS)}
                    className="text-[10.5px] text-blue-600 hover:text-blue-750 font-bold flex items-center gap-0.5 cursor-pointer font-mono uppercase"
                  >
                    Track streak <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

            {/* C. DYNAMIC QUICK ACTIONS PANEL (PROMPT CRITICAL REQUIREMENT) */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">CONTINUE CHOSEN LEARNING STREAM</span>
                <span className="h-px bg-slate-200 flex-grow mx-4" />
                <span className="text-xs text-blue-600 font-semibold">Active Curriculum</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                
                {/* 1. Unfinished Story */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-450 hover:shadow-sm transition-all duration-200 flex flex-col justify-between gap-4 group">
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
                      <BookOpen className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-750 transition-colors">Cyber Case Studies</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      Explore interactive scenario exercises to build real cyber awareness.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab(DashboardTab.STORIES);
                    }}
                    className="w-full py-2 bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-200 hover:border-blue-600 rounded-lg text-xs font-bold text-slate-700 flex items-center justify-center gap-1 transition-all"
                  >
                    <span>Open Case Studies</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 2. Start a Quiz */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-450 hover:shadow-sm transition-all duration-200 flex flex-col justify-between gap-4 group">
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
                      <HelpCircle className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-750 transition-colors">Complete Quiz</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      RSA Cryptography Principles - Test modular trapping.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab(DashboardTab.QUIZZES);
                    }}
                    className="w-full py-2 bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-200 hover:border-blue-600 rounded-lg text-xs font-bold text-slate-700 flex items-center justify-center gap-1 transition-all"
                  >
                    <span>Browse Quizzes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 3. Play Cybersecurity Game */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-450 hover:shadow-sm transition-all duration-200 flex flex-col justify-between gap-4 group">
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center">
                      <Gamepad2 className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-750 transition-colors">Simulate Firewall Game</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      Test real-time packet filtering constraints against mock streams.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab(DashboardTab.GAMES);
                    }}
                    className="w-full py-2 bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-200 hover:border-blue-600 rounded-lg text-xs font-bold text-slate-700 flex items-center justify-center gap-1 transition-all"
                  >
                    <span>Deploy Game Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 4. AI Assistant query */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-450 hover:shadow-sm transition-all duration-200 flex flex-col justify-between gap-4 group">
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-lg bg-pink-50 border border-pink-100 text-pink-600 flex items-center justify-center">
                      <Bot className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-750 transition-colors">Ask AI Mentor</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      Request dynamic help on threat mitigations, key pairs, or OWASP filters.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab(DashboardTab.AI_MENTOR);
                    }}
                    className="w-full py-2 bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-200 hover:border-blue-600 rounded-lg text-xs font-bold text-slate-700 flex items-center justify-center gap-1 transition-all"
                  >
                    <span>Open chat session</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

            {/* D. ACTIVITY HISTORY STATISTICS SUMMARY AREA & RECENT FEED */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              
              {/* Left Column: Learning history metrics cards */}
              <div className="lg:col-span-5 space-y-5">
                <span className="text-[11px] font-mono font-bold text-slate-405 uppercase tracking-wider block">Activity Summary metrics</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  
                  {/* Quizzes Completed Stats */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4.5 shadow-xs flex flex-col justify-between gap-2.5">
                    <span className="text-[10px] font-semibold text-slate-500 font-mono tracking-tight block uppercase leading-none">Quizzes Done</span>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-2xl font-black text-slate-900">{completedQuizzes.length}</span>
                      <span className="text-[10px] text-slate-400 font-bold font-mono">/ 8</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-emerald-500 h-full" style={{ width: `${(completedQuizzes.length / 8) * 100}%` }} />
                    </div>
                  </div>

                  {/* Stories Completed Stats */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4.5 shadow-xs flex flex-col justify-between gap-2.5">
                    <span className="text-[10px] font-semibold text-slate-500 font-mono tracking-tight block uppercase leading-none">Stories Read</span>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-2xl font-black text-slate-900">{completedStories.length}</span>
                      <span className="text-[10px] text-slate-400 font-bold font-mono">/ 3</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-blue-600 h-full" style={{ width: `${(completedStories.length / 3) * 100}%` }} />
                    </div>
                  </div>

                  {/* Games Played Stats */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4.5 shadow-xs flex flex-col justify-between gap-2.5">
                    <span className="text-[10px] font-semibold text-slate-500 font-mono tracking-tight block uppercase leading-none">Labs Played</span>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-2xl font-black text-slate-900">{gameLogs.length > 0 ? 1 : 0}</span>
                      <span className="text-[10px] text-slate-400 font-bold font-mono">Completed</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-indigo-500 h-full" style={{ width: gameLogs.length > 0 ? '100%' : '0%' }} />
                    </div>
                  </div>

                </div>

                {/* Micro educational indicator panel */}
                <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl">
                  <div className="flex gap-2 items-start">
                    <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-slate-900">Academic Score Validation</h5>
                      <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
                        All simulation challenge completions register under local NIST academic indexes. Awarded XP persists within your browser sessions securely.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Recent Activity Feed (PROMPT REQUIREMENT) */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h4 className="text-sm font-bold text-slate-900">Recent Activity Feed</h4>
                  <span className="text-[10px] font-mono font-bold text-slate-400">SESSION CHRONOLOGY</span>
                </div>

                <div className="space-y-4">
                  {[
                    { text: 'Earned "Onboarded Cadet" badge', icon: Award, desc: 'Academic profile setup successfully verified.', date: 'Today, 04:08 AM', badge: true },
                    { text: completedStories.includes('story_suspicious_email') ? 'Completed Phishing Awareness case' : 'Discovered lateral spoofing attack pathways', icon: BookOpen, desc: 'Analyzed log intrusion signals mapping fake credential portals.', date: 'Today, 04:07 AM' },
                    { text: gameLogs.length > 0 ? 'Conducted Firewall Defense diagnostic' : 'Unlocked Level 1 learning workspace', icon: Terminal, desc: 'Assigned initial course categories matching academic study selection.', date: 'Yesterday' },
                  ].map((act, index) => {
                    const ActIcon = act.icon;
                    return (
                      <div key={index} className="flex gap-3.5 items-start">
                        <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-150 text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                          <ActIcon className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-grow text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-800 leading-tight block">{act.text}</span>
                            <span className="text-[10px] text-slate-400 font-mono shrink-0">{act.date}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-normal mt-1">{act.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ==================== SCREEN 2: INTERACTIVE STORIES ==================== */}
        {activeTab === DashboardTab.STORIES && (
          <StorytellingEngine 
            user={user} 
            onUpdateUser={onUpdateUser} 
            completedStories={completedStories} 
            setCompletedStories={setCompletedStories} 
          />
        )}


        {/* ==================== SCREEN 3: INTERACTIVE QUIZZES ==================== */}
        {activeTab === DashboardTab.QUIZZES && (
          <QuizSystem 
            user={user} 
            onUpdateUser={onUpdateUser} 
            completedQuizzes={completedQuizzes} 
            setCompletedQuizzes={setCompletedQuizzes} 
          />
        )}


        {/* ==================== SCREEN 4: INTERACTIVE CYBER GAMES ==================== */}
        {activeTab === DashboardTab.GAMES && (
          <CyberGames 
            user={user}
            onUpdateUser={onUpdateUser}
            completedGames={completedGames}
            setCompletedGames={setCompletedGames}
          />
        )}

        {/* ==================== SCREEN 5: LEADERBOARD ==================== */}
        {activeTab === DashboardTab.LEADERBOARD && (
          <LeaderboardTab 
            user={user} 
            completedStories={completedStories} 
            completedQuizzes={completedQuizzes} 
            completedGames={completedGames} 
          />
        )}

        {/* ==================== SCREEN 6: REWARDS ==================== */}
        {activeTab === DashboardTab.REWARDS && (
          <RewardsTab 
            user={user} 
            completedStories={completedStories} 
            completedQuizzes={completedQuizzes} 
            completedGames={completedGames}
            onUpdateUser={onUpdateUser}
            onNavigateToTab={(tab) => {
              if (tab === 'stories') setActiveTab(DashboardTab.STORIES);
              if (tab === 'quizzes') setActiveTab(DashboardTab.QUIZZES);
              if (tab === 'games') setActiveTab(DashboardTab.GAMES);
            }}
          />
        )}

        {/* ==================== SCREEN 6.5: PROGRESS TRACKER ==================== */}
        {activeTab === DashboardTab.PROGRESS && (
          <ProgressTrackerTab 
            user={user} 
            completedStories={completedStories} 
            completedQuizzes={completedQuizzes} 
            completedGames={completedGames}
            onNavigateToTab={(tab) => {
              if (tab === 'stories') setActiveTab(DashboardTab.STORIES);
              if (tab === 'quizzes') setActiveTab(DashboardTab.QUIZZES);
              if (tab === 'games') setActiveTab(DashboardTab.GAMES);
            }}
          />
        )}

        {/* ==================== SCREEN 6.7: STREAKS TAB ==================== */}
        {activeTab === DashboardTab.STREAKS && (
          <StreaksTab 
            user={user}
            onUpdateUser={onUpdateUser}
            completedStories={completedStories}
            completedQuizzes={completedQuizzes}
            completedGames={completedGames}
            onNavigateToTab={(tabId) => {
              if (tabId === 'stories') setActiveTab(DashboardTab.STORIES);
              if (tabId === 'quizzes') setActiveTab(DashboardTab.QUIZZES);
              if (tabId === 'games') setActiveTab(DashboardTab.GAMES);
            }}
          />
        )}

        {/* ==================== SCREEN 6.8: MENTORS TAB ==================== */}
        {activeTab === DashboardTab.MENTORS && (
          <MentorsTab 
            user={user}
            completedQuizzes={completedQuizzes}
            completedStories={completedStories}
            completedGames={completedGames}
          />
        )}

        {/* ==================== SCREEN 6.6: ADMIN PANEL ==================== */}
        {activeTab === DashboardTab.ADMIN && (
          (user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN) ? (
            <AdminPanelTab user={user} />
          ) : (
            <div className="bg-[#0b0f19] p-8 border border-red-500/20 rounded-xl max-w-2xl mx-auto my-12 text-center space-y-6 shadow-[0_0_40px_rgba(239,68,68,0.15)] font-mono">
              <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mx-auto text-red-500 animate-pulse">
                <AlertCircle className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-black text-red-500 uppercase tracking-widest">// SECURITY_BREACH_DETECTION</h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">INCIDENT REPORT FILED // AUDIT LOG DISPATCHED</p>
              </div>
              
              <div className="p-4 bg-red-950/20 border border-red-500/10 rounded text-left text-xs space-y-2.5">
                <div className="flex justify-between border-b border-red-500/10 pb-1.5 text-slate-450 uppercase text-[10px] tracking-wider">
                  <span>METRIC</span>
                  <span>RECORDED_VALUE</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>TARGET NODE:</span>
                  <span className="text-red-400 font-bold">ADMIN_CONTROL_PANEL</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>OPERATOR ID:</span>
                  <span className="text-white font-bold">{user.fullName || 'Anonymous Cadet'}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>CLEARANCE LIMIT:</span>
                  <span className="text-cyan-400 font-bold uppercase">{user.role || 'Student (Level 1 Cadet)'}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>MITIGATION STATUS:</span>
                  <span className="text-emerald-400 font-bold uppercase">UPLINK_TERMINATED_AND_LOGGED</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                FIPS 140-2 security guidelines mandate that administrative terminal portals are isolated from student namespaces. This active penetration attempt has been logged into the FIPS-140/NIST access journal on the root server.
              </p>

              <button
                onClick={() => {
                  setActiveTab(DashboardTab.OVERVIEW);
                }}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-black text-[10px] uppercase tracking-wider rounded border border-red-450/40 hover:brightness-110 transition cursor-pointer"
              >
                Return to Secure Cadet Zone
              </button>
            </div>
          )
        )}

        {/* ==================== SCREEN 7: AI STUDY ASSISTANT IN DEPTH ==================== */}
        {activeTab === DashboardTab.AI_MENTOR && (
          <AIMentorTab 
            user={user}
            completedQuizzes={completedQuizzes}
            completedStories={completedStories}
            completedGames={completedGames}
          />
        )}

        {/* ==================== SCREEN 8: PROFILE & SETTINGS CONTEXT ==================== */}
        {activeTab === DashboardTab.PROFILE && (
          <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn relative">
            
            {/* Verification OTP dialog overlay */}
            {isVerifyingEmail && (
              <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#0b1120] border-2 border-cyan-500/80 rounded-2xl p-6 max-w-md w-full shadow-[0_0_40px_rgba(6,182,212,0.3)] space-y-4"
                >
                  <div className="flex items-center gap-3 text-cyan-400 border-b border-cyan-500/20 pb-2">
                    <CheckCircle className="w-5 h-5 animate-pulse" />
                    <span className="font-extrabold text-[11px] uppercase tracking-widest leading-none font-mono">// EMAIL_ROTATION_CREDENTIAL_VERIFICATION</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans mt-2">
                    A secure transmission code has been dispatched to authenticate authorization transfer to: <code className="bg-slate-950 px-1 py-0.5 rounded text-cyan-300 font-bold">{tempPendingProfileData?.email}</code>.
                  </p>
                  <div className="p-3 bg-cyan-950/20 border border-cyan-500/20 rounded-lg text-center font-mono space-y-1">
                    <span className="text-[10px] text-slate-500 block uppercase">[DISPATCHED_SECURE_TOKEN]</span>
                    <span className="text-sm font-black text-cyan-400 tracking-widest">{emailOtpCode}</span>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold font-mono text-slate-400 uppercase block">Input verification key</label>
                    <input 
                      type="text"
                      maxLength={8}
                      placeholder="Input CMA-XXXX verification key..."
                      value={emailOtpInput}
                      onChange={(e) => {
                        setEmailOtpInput(e.target.value);
                        setEmailOtpError(null);
                      }}
                      className="w-full px-3 py-2 text-xs bg-slate-950 border border-cyan-500/30 rounded-lg text-white font-mono uppercase text-center focus:border-cyan-400 focus:outline-none"
                    />
                    {emailOtpError && (
                      <span className="text-[10px] text-rose-500 font-bold block mt-1">{emailOtpError}</span>
                    )}
                  </div>
                  <div className="flex gap-2.5 pt-2">
                    <button
                      onClick={() => {
                        setIsVerifyingEmail(false);
                        setEmailOtpInput('');
                        setEmailOtpError(null);
                        setTempPendingProfileData(null);
                      }}
                      className="flex-1 py-2 bg-slate-900 border border-white/10 text-slate-400 rounded-lg text-[10px] font-bold font-mono uppercase hover:bg-slate-800 transition cursor-pointer"
                    >
                      Cancel rotation
                    </button>
                    <button
                      onClick={() => {
                        if (emailOtpInput.toUpperCase().trim() !== emailOtpCode) {
                          setEmailOtpError("MISMATCHED TOKEN SIGNATURE. AUTHORIZATION DECLINED.");
                          return;
                        }

                        // Code is correct! Commit change
                        onUpdateUser({
                          fullName: tempPendingProfileData.fullName,
                          email: tempPendingProfileData.email,
                          educationLevel: tempPendingProfileData.educationLevel,
                          preferences: tempPendingProfileData.preferences,
                          school: tempPendingProfileData.school,
                          goals: tempPendingProfileData.goals,
                          studyIntensity: tempPendingProfileData.studyIntensity
                        });

                        setIsVerifyingEmail(false);
                        setEmailOtpInput('');
                        setEmailOtpError(null);
                        setTempPendingProfileData(null);

                        setProfileMsg("Global Academic parameters updated, email address verified and synchronized successfully across terminal nodes!");
                        
                        // Emit success notification
                        setNotifications(prev => [
                          {
                            id: `pref-save-email-${Date.now()}`,
                            title: 'Academic Email Verified',
                            category: 'activity',
                            description: `Authorized standard account destination transfer, verifying secure OTP protocols. Recommendations recalibrated.`,
                            time: 'Just now',
                            isRead: false,
                            actionTab: DashboardTab.PROFILE
                          },
                          ...prev
                        ]);

                        setTimeout(() => setProfileMsg(null), 3500);
                      }}
                      className="flex-grow py-2 bg-cyan-400 text-slate-950 font-mono text-[10px] font-black rounded-lg uppercase hover:bg-cyan-300 transition cursor-pointer"
                    >
                      Authenticate profile
                    </button>
                  </div>
                </motion.div>
              </div>
            )}

            {/* Interactive Loading Filter Mask */}
            {profileLoading && (
              <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] z-50 flex items-center justify-center rounded-xl min-h-[400px]">
                <div className="flex flex-col items-center gap-3 bg-slate-900 text-white px-6 py-4 rounded-xl border border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                  <RefreshCw className="w-6 h-6 text-blue-400 animate-spin" />
                  <span className="text-xs font-mono tracking-widest text-blue-200 uppercase">SYNCHRONIZING ACCESS GATES...</span>
                </div>
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold font-sans text-slate-900 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-600" />
                  CMA Core Configuration Center
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed mt-1 font-sans">
                  Choose between viewing your high-fidelity academic credentials passport or customizing your platform parameters.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono font-bold px-2.5 py-1 rounded-md uppercase">
                  ✓ SECURE CONNECTION OK
                </span>
              </div>
            </div>

            {/* Subtab Toggles (Academic Passport vs Platform Settings) */}
            <div className="flex border-b border-cyan-500/20 gap-2">
              <button
                onClick={() => setProfileSubTab('passport')}
                className={`py-2 px-4 text-xs font-bold font-mono tracking-widest uppercase border-t-2 border-x transition-all cursor-pointer ${
                  profileSubTab === 'passport'
                    ? 'border-cyan-400 text-cyan-400 bg-cyan-950/15'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                [01] ACADEMIC PROFILE PASSPORT
              </button>
              <button
                onClick={() => setProfileSubTab('settings')}
                className={`py-2 px-4 text-xs font-bold font-mono tracking-widest uppercase border-t-2 border-x transition-all cursor-pointer ${
                  profileSubTab === 'settings'
                    ? 'border-cyan-400 text-cyan-400 bg-cyan-950/15'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                [02] PLATFORM TERMINAL SETTINGS
              </button>
            </div>

            {profileMsg && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-bold animate-fadeIn shadow-2xs flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                ✓ {profileMsg}
              </div>
            )}

            {/* ==================== SUBTAB 1: USER PROFILE PASSPORT ==================== */}
            {profileSubTab === 'passport' && (
              <div className="space-y-6 animate-fadeIn">
                
                {/* 1. Profile Picture / Avatar Editor */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white border border-slate-200 rounded-xl p-6 shadow-xs relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-0.5 bg-cyan-400" />
                  
                  {/* Avatar Display */}
                  <div className="md:col-span-4 flex flex-col items-center gap-3">
                    <div 
                      style={{ backgroundColor: user.avatarColor || '#00E5FF' }}
                      className="w-24 h-24 rounded-2xl border-2 border-white/20 flex items-center justify-center text-slate-950 text-2xl font-black shadow-[0_0_20px_rgba(255,255,255,0.1)] select-none uppercase"
                    >
                      {(user.avatarSeed || "SC").slice(0, 2)}
                    </div>
                    <span className="text-[10px] font-bold font-mono text-slate-400 tracking-widest uppercase text-center mt-1">
                      VERIFIED CADET DESIGNATION
                    </span>
                  </div>

                  {/* Avatar Editor Selection */}
                  <div className="md:col-span-8 space-y-3.5">
                    <div>
                      <h3 className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-widest">// CUSTOMIZE ACTIVE AVATAR</h3>
                      <p className="text-xs text-slate-450 mt-1 font-sans">
                        Toggle your physical cryptographic avatar presets. Updates propagate across live dashboards immediately.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { seed: "Security Cadet", color: "#00E5FF" },
                        { seed: "Threat Hunter", color: "#EC4899" },
                        { seed: "Cryptographer", color: "#A855F7" },
                        { seed: "Cyber Analyst", color: "#00FF9D" }
                      ].map((preset) => {
                        const isCurrent = user.avatarSeed === preset.seed;
                        return (
                          <button
                            key={preset.seed}
                            onClick={() => {
                              onUpdateUser({
                                avatarSeed: preset.seed,
                                avatarColor: preset.color
                              });
                            }}
                            className={`p-2 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2 ${
                              isCurrent
                                ? 'bg-cyan-950/20 border-cyan-400'
                                : 'bg-slate-900 border-white/5 hover:border-white/10'
                            }`}
                          >
                            <div 
                              style={{ backgroundColor: preset.color }}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-950 font-black text-xs uppercase"
                            >
                              {preset.seed.slice(0, 2)}
                            </div>
                            <span className="text-[9px] font-sans font-bold leading-none truncate w-full text-slate-300">
                              {preset.seed}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 2. Core Stats Details Card */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-[#0b1120] border border-cyan-500/20 rounded-xl p-4 flex flex-col justify-between">
                    <span className="text-[9px] font-bold font-mono text-slate-400 uppercase">// ACADEMIC_TRACK</span>
                    <span className="text-[13px] font-black text-white mt-1.5 uppercase font-sans truncate">{user.educationLevel || "Undergraduate Student"}</span>
                    <span className="text-[9px] font-mono text-slate-500 block mt-2 uppercase">Role: Student</span>
                  </div>
                  <div className="bg-[#0b1120] border border-purple-500/20 rounded-xl p-4 flex flex-col justify-between">
                    <span className="text-[9px] font-bold font-mono text-slate-400 uppercase">// METRIC_STREAK</span>
                    <span className="text-base font-black text-orange-400 mt-1.5 font-mono flex items-center gap-1.5">
                      <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
                      {user.streakDays || 5} DAYS DAILY
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 block mt-1 uppercase">24-hour verification lock active</span>
                  </div>
                  <div className="bg-[#0b1120] border border-pink-500/20 rounded-xl p-4 flex flex-col justify-between">
                    <span className="text-[9px] font-bold font-mono text-slate-400 uppercase">// ACCREDITATION_XP</span>
                    <span className="text-base font-black text-white mt-1.5 font-mono">{user.xpPoints || 0} XP POINTS</span>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden mt-1 bg-white/5">
                      <div 
                        style={{ width: `${Math.min(100, (user.xpPoints % 250) / 2.5)}%` }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Academic Passport Card */}
                <div className="bg-white border rounded-xl overflow-hidden shadow-xs">
                  <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-800 flex items-center justify-between font-mono">
                    <div className="flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider">
                      <Bot className="w-4 h-4 text-blue-400 animate-pulse" />
                      <span>01 // Academic identity passport</span>
                    </div>
                    <span className="text-[9px] text-[#00f3ff] font-extrabold uppercase">STATE: VALIDATED</span>
                  </div>
                  <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase block">Registered name</span>
                      <span className="text-sm font-extrabold text-slate-900 font-sans block">{user.fullName}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase block">Cadet username index</span>
                      <span className="text-sm font-semibold text-slate-900 block font-mono">@{user.fullName.toLowerCase().replace(/\s/g, '_')}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase block">Registered node destination (Email)</span>
                      <span className="text-sm font-semibold text-slate-900 block font-mono bg-slate-100/50 p-1.5 px-2.5 rounded border border-white/5 truncate">{user.email}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase block">Authorized creation timestamp</span>
                      <span className="text-sm font-semibold text-slate-900 block font-mono">June 20, 2026 // NIST 800-53 CLONE</span>
                    </div>
                  </div>
                </div>

                {/* 4. Credentials Wallet & Achievements Gate */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xl relative overflow-hidden backdrop-blur-md">
                  <div className="absolute top-0 right-0 w-20 h-0.5 bg-purple-500" />
                  
                  <div className="flex items-center gap-2 border-b border-slate-200 text-purple-400 font-mono pb-2">
                    <Award className="w-4 h-4" />
                    <span className="font-extrabold text-[11px] uppercase tracking-widest">// VERIFIABLE COGNITIVE CREDENTIALS</span>
                  </div>

                  <p className="text-xs text-slate-400 mt-2 font-sans mb-4">
                    List of earned certification badges with unique verify hash keys. Click "INSPECT TOOL" to view inside Rewards print workspace.
                  </p>

                  {user.badges.length === 0 ? (
                    <div className="text-center py-6 text-[10px] uppercase text-slate-500 italic font-mono">// NO_CREDENTIALS_YET_</div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {user.badges.map((badge, index) => (
                        <div key={index} className="p-3 border border-slate-200 rounded-lg bg-slate-950/20 flex flex-col justify-between gap-1.5 font-mono">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] uppercase bg-cyan-950/40 border border-cyan-500/25 text-cyan-400 px-2 py-0.5 rounded font-black tracking-wider">
                              NIST CERTIFIED
                            </span>
                            <span className="text-[8px] text-slate-500 tracking-wider">CMA-7281-0{index}</span>
                          </div>
                          <div>
                            <h4 className="font-black text-[11.px] text-slate-900 uppercase tracking-wider">{badge}</h4>
                            <p className="text-[10px] text-slate-400 font-sans mt-0.5 leading-snug">Authorized credential issued upon successful challenge module completion.</p>
                          </div>
                          <button
                            onClick={() => {
                              setProfileLoading(true);
                              setTimeout(() => {
                                setProfileLoading(false);
                                setActiveTab(DashboardTab.REWARDS);
                              }, 350);
                            }}
                            className="text-left text-[9px] text-cyan-600 hover:text-cyan-800 uppercase tracking-widest font-black flex items-center gap-1 cursor-pointer w-fit mt-1 border-t border-cyan-500/10 pt-1.5 pr-2"
                          >
                            [ INSPECT DEEPLY ] <ChevronRight className="w-3 h-3 text-cyan-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 5. Historic Activity logs list */}
                <div className="bg-white border rounded-xl overflow-hidden shadow-xs">
                  <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-800 flex items-center justify-between font-mono">
                    <div className="flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-wider">
                      <Terminal className="w-4 h-4 text-cyan-400" />
                      <span>02 // HISTORIC LEARNING MODULE EVENT LOGS</span>
                    </div>
                    <span className="text-[9px] text-slate-500 uppercase font-mono">REAL-TIME TELEMETRY</span>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[11px] font-mono text-slate-500 bg-slate-50 border border-slate-200 rounded-lg overflow-hidden divide-y divide-slate-200">
                        <thead>
                          <tr className="bg-slate-100/80 text-slate-500">
                            <th className="p-2 py-1.5 text-[9px] font-black uppercase font-mono">EVENT_SECURE_ID</th>
                            <th className="p-2 py-1.5 text-[9px] font-black uppercase font-mono">ACTIVITY_MODULE_ACTION</th>
                            <th className="p-2 py-1.5 text-[9px] font-black uppercase font-mono text-right">XP_ACQUIRED</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-150">
                          {completedQuizzes.map((quizId, q) => (
                            <tr key={q} className="hover:bg-slate-100/50 transition">
                              <td className="p-2 font-bold text-cyan-600">#QZ-{100 + q}</td>
                              <td className="p-2 text-slate-700 font-sans">COMPLETED VERIFIABLE EXAM CORE: {quizId.toUpperCase().replace('_', ' ')}</td>
                              <td className="p-2 text-right font-bold text-emerald-600">+100 XP</td>
                            </tr>
                          ))}
                          {completedGames.map((gameId, g) => (
                            <tr key={g} className="hover:bg-slate-100/50 transition">
                              <td className="p-2 font-bold text-cyan-600">#GM-{200 + g}</td>
                              <td className="p-2 text-slate-700 font-sans">EXECUTED HIGH-FIDELITY LABORATORY EXERCISE: {gameId.toUpperCase().replace('_', ' ')}</td>
                              <td className="p-2 text-right font-bold text-emerald-600">+200 XP</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* ==================== SUBTAB 2: PLATFORM TERMINAL SETTINGS ==================== */}
            {profileSubTab === 'settings' && (
              <div className="space-y-6 animate-fadeIn">
                
                {/* SECTION 1: PERSONAL ID SECTION */}
                <div 
                  id="profile-personal-section"
                  className={`bg-white border rounded-xl overflow-hidden shadow-xs transition-all duration-500 ${
                    highlightedSection === 'profile-personal-section'
                      ? 'ring-2 ring-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.35)] border-blue-500 scale-[1.01]'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono">
                      <User className="w-4 h-4 text-blue-400" />
                      <span className="font-bold text-xs uppercase tracking-wider">01 // Academic Identity Passport</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">READ &amp; WRITE</span>
                  </div>
                  <div className="p-6 space-y-4 font-mono text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Registered Profile Name</label>
                        <input 
                          type="text" 
                          value={editName} 
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-200 rounded-lg text-white font-sans"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Student Email Address (Editable)</label>
                        <input 
                          type="email" 
                          value={editEmail} 
                          onChange={(e) => setEditEmail(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-200 rounded-lg text-white font-mono"
                        />
                      </div>
                    </div>
                    <div className="pt-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Education Level Accreditation (Editable)</label>
                      <select
                        value={editEducationLevel}
                        onChange={(e) => setEditEducationLevel(e.target.value as EducationLevel)}
                        className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-200 rounded-lg text-white font-mono"
                      >
                        <option value={EducationLevel.SCHOOL}>{EducationLevel.SCHOOL}</option>
                        <option value={EducationLevel.INTERMEDIATE}>{EducationLevel.INTERMEDIATE}</option>
                        <option value={EducationLevel.UNDERGRADUATE}>{EducationLevel.UNDERGRADUATE}</option>
                        <option value={EducationLevel.POSTGRADUATE}>{EducationLevel.POSTGRADUATE}</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* SECTION 2: THEME PREFERENCES SETTINGS */}
                <div className="bg-white border rounded-xl overflow-hidden shadow-xs">
                  <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      <span className="font-bold text-xs uppercase tracking-wider">01.5 // Active Appearance Theme Preferences</span>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">SYNCS IMMEDIATELY</span>
                  </div>
                  <div className="p-6 space-y-4 font-mono text-xs">
                    <p className="text-xs text-slate-400 font-sans">
                      Select how you want the platform UI colors and backgrounds to represent. Immediate stylesheet transformations occur smoothly across all tabs.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'dark', label: 'Quantum Cyber (Dark)', desc: 'High-contrast glowing cyberpunk aesthetic.' },
                        { id: 'light', label: 'Electric Daylight (Light)', desc: 'Soft professional off-white layouts.' },
                        { id: 'system', label: 'Local Node Default (System)', desc: 'Matches device color state schemes.' }
                      ].map((themeOpt) => {
                        const isSelected = themePreference === themeOpt.id;
                        return (
                          <button
                            key={themeOpt.id}
                            onClick={() => {
                              setThemePreference(themeOpt.id as any);
                            }}
                            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                              isSelected
                                ? 'border-[#00e5ff] bg-cyan-950/20 text-[#00e5ff]'
                                : 'border-slate-200 hover:border-slate-350 text-slate-400 bg-slate-50'
                            }`}
                          >
                            <span className="text-xs font-extrabold uppercase tracking-wide leading-none">{themeOpt.label}</span>
                            <span className="text-[9.5px] font-sans leading-snug text-slate-500">{themeOpt.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* SECTION 3: ACADEMIC PROFILE SETTINGS */}
                <div 
                  id="profile-academic-section"
                  className={`bg-white border rounded-xl overflow-hidden shadow-xs transition-all duration-500 ${
                    highlightedSection === 'profile-academic-section'
                      ? 'ring-2 ring-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.35)] border-indigo-500 scale-[1.01]'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono">
                      <UserCheck className="w-4 h-4 text-indigo-400" />
                      <span className="font-bold text-xs uppercase tracking-wider">02 // Academic Institution Context</span>
                    </div>
                    <span className="text-[10px] font-mono text-indigo-400 uppercase">VERIFIED</span>
                  </div>
                  <div className="p-6 space-y-4 font-mono text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Affiliated School or Academy</label>
                        <input 
                          type="text" 
                          value={editUniversity} 
                          onChange={(e) => setEditUniversity(e.target.value)}
                          placeholder="e.g. SPARC Sandbox Academy"
                          className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-200 rounded-lg text-white font-sans"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 block">Daily Study Intensity Calibration</label>
                        <select
                          value={studyIntensity}
                          onChange={(e) => setStudyIntensity(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-200 rounded-lg text-white font-mono"
                        >
                          <option value="Casual Explorer (15m/day)">Casual Explorer (15m/day)</option>
                          <option value="Academic (1 hr/day)">Academic Routine (1 hr/day)</option>
                          <option value="Cyber Analyst (2.5 hrs/day)">Cyber Analyst (2.5 hrs/day)</option>
                          <option value="Hardcore Defense Engineer (5 hrs/day)">Hardcore Defense (5 hrs/day)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECTION 4: TOPIC PILLARS */}
                <div 
                  id="profile-learning-section"
                  className={`bg-white border rounded-xl overflow-hidden shadow-xs transition-all duration-500 ${
                    highlightedSection === 'profile-learning-section'
                      ? 'ring-2 ring-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.35)] border-pink-500 scale-[1.01]'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono">
                      <Bot className="w-4 h-4 text-pink-400" />
                      <span className="font-bold text-xs uppercase tracking-wider">03 // Learning Domain &amp; Topic Pillars</span>
                    </div>
                    <span className="text-[10px] font-mono text-pink-400 uppercase font-bold">PILLARS ({editPreferences.length})</span>
                  </div>
                  <div className="p-6 space-y-4">
                    <p className="text-xs text-slate-400 leading-normal font-sans">
                      Select which primary cybersecurity components you want the AI Mentor and Sandbox scenario grids to recommended first.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono">
                      {LEARNING_PREFERENCES.map((pref) => {
                        const isChecked = editPreferences.includes(pref.id);
                        return (
                          <button
                            key={pref.id}
                            onClick={() => handleTogglePreference(pref.id)}
                            className={`text-left p-3 rounded-xl border transition-all flex justify-between items-center cursor-pointer ${
                              isChecked ? 'bg-pink-55/20 border-pink-400 text-[#ec4899]' : 'bg-slate-50 border-slate-200 text-slate-705 hover:bg-slate-100'
                            }`}
                          >
                            <span className="text-xs font-bold font-sans">{pref.label}</span>
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                              isChecked ? 'bg-pink-600 border-pink-600 text-white' : 'border-slate-300'
                            }`}>
                              {isChecked && <Check className="w-3 h-3 stroke-[3px]" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* SECTION 5: GOALS & INTERESTS */}
                <div 
                  id="profile-goals-section"
                  className={`bg-white border rounded-xl overflow-hidden shadow-xs transition-all duration-500 ${
                    highlightedSection === 'profile-goals-section'
                      ? 'ring-2 ring-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.35)] border-emerald-500 scale-[1.01]'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono">
                      <Settings className="w-4 h-4 text-emerald-400" />
                      <span className="font-bold text-xs uppercase tracking-wider">04 // Career Objectives &amp; Interests</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase">ACTIVE</span>
                  </div>
                  <div className="p-6 space-y-4">
                    <p className="text-xs text-slate-400 leading-normal font-sans">
                      Configure special target outcomes. These values directly influence custom scenarios modeled on the habit tracker timeline.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Defensive Security Engineering",
                        "Red-Team Threat Simulation",
                        "OSINT & Digital Forensics",
                        "Compliance & NIST Frameworks",
                        "Applied Cryptography Theory",
                        "Enterprise Networks Hardening"
                      ].map(g => {
                        const isSet = editGoals.includes(g);
                        return (
                          <button
                            key={g}
                            onClick={() => {
                              if (isSet) {
                                setEditGoals(prev => prev.filter(item => item !== g));
                              } else {
                                setEditGoals(prev => [...prev, g]);
                              }
                            }}
                            className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition-all cursor-pointer font-sans ${
                              isSet 
                                ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' 
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-150'
                            }`}
                          >
                            {g} {isSet ? '★' : '+'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* SECTION 6: SECURITY SETTINGS & PASSWORD ROTATION */}
                <div 
                  id="profile-security-section"
                  className={`bg-white border rounded-xl overflow-hidden shadow-xs transition-all duration-500 ${
                    highlightedSection === 'profile-security-section'
                      ? 'ring-2 ring-yellow-500 shadow-[0_0_20px_rgba(245,158,11,0.35)] border-yellow-500 scale-[1.01]'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono">
                      <Lock className="w-4 h-4 text-yellow-400" />
                      <span className="font-bold text-xs uppercase tracking-wider">05 // Security Settings &amp; Key Rotation</span>
                    </div>
                    <span className="text-[10px] font-mono text-yellow-400 uppercase font-black">ROTATION GCM LEVEL 4</span>
                  </div>
                  <div className="p-6 space-y-5 font-mono text-xs">
                    
                    {passwdMsg && (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs font-semibold animate-fadeIn">
                        ✓ {passwdMsg}
                      </div>
                    )}
                    {passwdError && (
                      <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-800 text-xs font-semibold animate-fadeIn">
                        ⚠ {passwdError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Current Password</label>
                        <input 
                          type="password"
                          placeholder="••••••••"
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-200 rounded-lg text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">New Password</label>
                        <input 
                          type="password"
                          placeholder="••••••••"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-200 rounded-lg text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase block">Confirm New Details</label>
                        <input 
                          type="password"
                          placeholder="••••••••"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-200 rounded-lg text-white"
                        />
                      </div>
                    </div>

                    <div className="flex justify-start">
                      <button
                        onClick={() => {
                          setPasswdMsg(null);
                          setPasswdError(null);
                          if (!currentPassword) {
                            setPasswdError("Please input your current account security key.");
                            return;
                          }
                          if (newPassword.length < 6) {
                            setPasswdError("Target password must represent at least 6 alphanumeric characters.");
                            return;
                          }
                          if (newPassword !== confirmPassword) {
                            setPasswdError("Confirmation signature mismatch. Re-verify new target keys.");
                            return;
                          }
                          
                          setPasswdMsg("Simulated credentials successfully rotated under NIST 800-53 dual key criteria!");
                          setCurrentPassword('');
                          setNewPassword('');
                          setConfirmPassword('');
                          
                          // Push a notification
                          setNotifications(prev => [
                            {
                              id: `pw-rotate-${Date.now()}`,
                              title: 'Passphrase Rotated successfully',
                              category: 'activity',
                              description: 'Registered simulated password rotation on key standard NIST 800-53 GCM.',
                              time: 'Just now',
                              isRead: false,
                              actionTab: DashboardTab.PROFILE
                            },
                            ...prev
                          ]);
                        }}
                        className="px-4 py-2 bg-[#05070f] text-[#00e5ff] rounded-lg text-[10px] font-mono font-bold hover:bg-slate-950 transition cursor-pointer border border-[#00e5ff]/30 uppercase"
                      >
                        [ INTENT: PROCESS PASSWORD ROTATION ]
                      </button>
                    </div>

                    {/* Simulated Recent Access logs */}
                    <div className="pt-3.5 border-t border-slate-200">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-2">// ACTIVE GCM PLATFORM SESSION CHECKPOINTS</span>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-[11px] font-mono text-slate-400 bg-slate-950/25 border border-white/5 rounded-lg divide-y divide-white/5 overflow-hidden">
                          <thead>
                            <tr className="bg-slate-950 text-slate-500">
                              <th className="p-2 py-1.5 text-[9px] font-black uppercase font-mono">GATE CHECKPOINT</th>
                              <th className="p-2 py-1.5 text-[9px] font-black uppercase font-mono text-center">NODE HOST IP</th>
                              <th className="p-2 py-1.5 text-[9px] font-black uppercase font-mono text-right">ENVELOPE</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {loginHistory.map(lh => (
                              <tr key={lh.id} className="hover:bg-cyan-950/10 transition">
                                <td className="p-2 font-bold text-slate-200">{lh.checkpoint}</td>
                                <td className="p-2 text-center text-slate-400">{lh.ip}</td>
                                <td className="p-2 text-right font-bold text-[#00ff9d]">{lh.status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECTION 7: TRANSMISSION NOTIFICATION PREFERENCES */}
                <div 
                  id="profile-notifications-section"
                  className={`bg-white border rounded-xl overflow-hidden shadow-xs transition-all duration-500 ${
                    highlightedSection === 'profile-notifications-section'
                      ? 'ring-2 ring-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.35)] border-purple-500 scale-[1.01]'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono">
                      <Bell className="w-4 h-4 text-purple-400" />
                      <span className="font-bold text-xs uppercase tracking-wider">06 // System &amp; Transmission Channels</span>
                    </div>
                    <span className="text-[10px] font-mono text-purple-400 uppercase">SUBSCRIBED</span>
                  </div>
                  <div className="p-6 space-y-4 font-mono text-xs">
                    <p className="text-xs text-slate-400 leading-normal font-sans">
                      Configure target notification channels for daily emails summaries, cyber security audit records, and dynamic coach reports.
                    </p>
                    <div className="space-y-2.5">
                      {[
                        { key: 'emailRecap', title: 'Transmit Daily Academic Email Summaries', desc: 'Sync session metrics to your standard registered email destination.' },
                        { key: 'streakReminders', title: 'Interactive Streak Alarms', desc: 'Alert terminal prior to streak collapse counters.' },
                        { key: 'coachAlerts', title: 'AI Companion Direct Guidance Alerts', desc: 'Receive real-time notifications about sandbox labs recommendation packets.' },
                        { key: 'platformLogAudits', title: 'Transmit Full Interactive NIST Audit Logs', desc: 'Alert terminal whenever system-generated telemetry rotates GCM keys.' }
                      ].map(notifSet => {
                        const isChecked = (notifPreferences as any)[notifSet.key];
                        return (
                          <button
                            key={notifSet.key}
                            onClick={() => {
                              setNotifPreferences(prev => ({
                                ...prev,
                                [notifSet.key]: !isChecked
                              }));
                            }}
                            className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-cyan-500/20 transition-all flex items-start justify-between gap-3 bg-slate-50 hover:bg-slate-100 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <span className="text-xs font-bold text-slate-800 block">{notifSet.title}</span>
                              <span className="text-[10px] text-slate-400 block mt-0.5 leading-snug font-sans">{notifSet.desc}</span>
                            </div>
                            <div className={`mt-0.5 w-8 h-4 rounded-full p-0.5 transition-colors duration-200 shrink-0 ${
                              isChecked ? 'bg-purple-650' : 'bg-slate-200'
                            }`}>
                              <div className={`w-3 h-3 rounded-full bg-white transition-transform duration-200 ${
                                isChecked ? 'translate-x-4' : 'translate-x-0'
                              }`} />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* SAVE MASTER SETTINGS PANEL FOOTER */}
                <div className="bg-slate-900 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
                  <span className="text-xs text-slate-400 font-sans leading-normal">
                    Propagate all changes immediately! Email updates will generate a simulated OTP security check automatically.
                  </span>
                  <button
                    onClick={() => {
                      setProfileLoading(true);
                      
                      setTimeout(() => {
                        setProfileLoading(false);

                        // Validate name
                        if (!editName.trim()) {
                          setProfileMsg("Error: Cadet Name cannot be empty.");
                          showToast("Error: Cadet Name cannot be empty.", "error");
                          return;
                        }

                        // Validate email
                        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editEmail);
                        if (!emailValid) {
                          setProfileMsg("Error: Invalid email address. Ensure '@' and top-level domain exist.");
                          showToast("Error: Invalid email address.", "error");
                          return;
                        }

                        // Check if Email changed
                        const isEmailChanged = editEmail !== user.email;

                        const pendingData = {
                          fullName: editName,
                          email: editEmail,
                          educationLevel: editEducationLevel,
                          preferences: editPreferences,
                          school: editUniversity,
                          goals: editGoals,
                          studyIntensity: studyIntensity
                        };

                        if (isEmailChanged) {
                          // Send verification code
                          const randomCode = "CMA-" + Math.floor(1000 + Math.random() * 9000);
                          setEmailOtpCode(randomCode);
                          setTempPendingProfileData(pendingData);
                          setIsVerifyingEmail(true);
                          setEmailOtpInput('');
                          setEmailOtpError(null);
                        } else {
                          // Direct update
                          onUpdateUser(pendingData);
                          setProfileMsg("Academic settings successfully updated, synchronized and recommendations automatically recalculated!");
                          showToast("Profile settings synced successfully!");
                          
                          // Emit success notification
                          setNotifications(prev => [
                            {
                              id: `pref-save-direct-${Date.now()}`,
                              title: 'Dashboard parameters updated',
                              category: 'activity',
                              description: `Calibrated client parameters, academic tracking details, and appearance preferences. Recommendations refreshed.`,
                              time: 'Just now',
                              isRead: false,
                              actionTab: DashboardTab.PROFILE
                            },
                            ...prev
                          ]);

                          setTimeout(() => setProfileMsg(null), 3500);
                        }
                      }, 400);
                    }}
                    className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black transition shadow-[0_0_15px_rgba(37,99,235,0.4)] cursor-pointer"
                  >
                    Save All Preferences & Sync Active Nodes
                  </button>
                </div>

              </div>
            )}

            {/* Reset Onboarding Option inside Profile settings */}
            <div className="bg-white border border-slate-150 rounded-xl overflow-hidden shadow-xs border-dashed border-2 p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-left">
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 font-sans">
                  <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
                  Reset Portal Onboarding Preferences
                </h4>
                <p className="text-xs text-slate-500 leading-normal max-w-xl font-sans">
                  Re-explore the onboarding wizard to update education level, custom color aesthetics, and study paths. Your progress logs, accumulated XP points, unlocked badges, and awards remain entirely intact.
                </p>
              </div>
              <button 
                onClick={() => setShowResetOnboardingModal(true)}
                className="px-5 py-2.5 bg-slate-100 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300 border border-slate-200 text-slate-700 font-bold rounded-lg text-xs transition duration-150 shrink-0 cursor-pointer font-sans text-center"
              >
                Reset &amp; Re-Onboard
              </button>
            </div>

          </div>
        )}

      </main>

      {/* FOOTER COOPERATIVE */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-400 select-none">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>CyberSimulator Awareness & Sandbox Laboratory Platform © 2026.</span>
          <span className="font-mono text-[10px] uppercase font-bold text-slate-450 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
            NIST INFRASTRUCTURE SECURED
          </span>
        </div>
      </footer>

      {/* Platform-Wide Search Engine Overlay */}
      <AnimatePresence>
        {showSearchOverlay && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm select-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="bg-white w-full max-w-xl rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh] font-sans"
            >
              <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-3">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input 
                  type="text"
                  placeholder="Query mentors, campaigns, quizzes, rewards..."
                  className="w-full bg-transparent text-xs font-semibold text-slate-850 placeholder-slate-400 outline-hidden border-none text-slate-800"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus
                />
                <button 
                  onClick={() => {
                    setShowSearchOverlay(false);
                    setSearchTerm('');
                  }}
                  className="px-2 py-1 text-[10px] font-mono font-bold text-slate-400 hover:text-slate-600 border border-slate-200 rounded hover:bg-slate-100 transition whitespace-nowrap cursor-pointer"
                >
                  ESC / CLOSE
                </button>
              </div>

              {/* Search Results Output */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {searchTerm.trim().length === 0 ? (
                  <div className="py-6 text-center text-slate-400">
                    <p className="text-[10px] font-mono text-slate-450 uppercase font-bold tracking-wider">// ENTER KEYWORD TO SEARCH DATABASE</p>
                    <div className="flex flex-wrap justify-center gap-2 mt-3 max-w-sm mx-auto">
                      {['Firewall', 'Adrian', 'NIST', 'Badge'].map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setSearchTerm(tag)}
                          className="px-2 bg-slate-50 border border-slate-200 py-1 text-[10px] rounded hover:border-blue-400 font-mono font-bold text-slate-500 cursor-pointer"
                        >
                          [ {tag} ]
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (() => {
                  const query = searchTerm.toLowerCase().trim();
                  const results = SEARCH_DATABASE.filter(item => 
                    item.title.toLowerCase().includes(query) || 
                    item.category.toLowerCase().includes(query) || 
                    item.description.toLowerCase().includes(query)
                  );

                  if (results.length === 0) {
                    return (
                      <div className="py-8 text-center text-slate-400">
                        <AlertCircle className="w-8 h-8 text-slate-300 mx-auto mb-1.5" />
                        <p className="text-xs font-mono">// ERR: ZERO MATCHING LOGS FOUND</p>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-3">
                      <p className="text-[9px] font-mono text-slate-450 font-black tracking-widest uppercase">// INDEX HITS ({results.length})</p>
                      <div className="grid grid-cols-1 gap-1.5">
                        {results.map((item) => (
                          <motion.button
                            key={item.id}
                            whileHover={{ x: 2, backgroundColor: '#EFF6FF' }}
                            onClick={() => {
                              setActiveTab(item.targetTab);
                              setShowSearchOverlay(false);
                              setSearchTerm('');
                            }}
                            className="w-full text-left p-3 border border-slate-100 rounded-lg hover:border-blue-200 transition flex items-center justify-between gap-4 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                                  {item.category}
                                </span>
                                <h5 className="text-[11px] font-bold text-slate-800">{item.title}</h5>
                              </div>
                              <p className="text-[10px] text-slate-500 mt-1 font-sans line-clamp-1">{item.description}</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reset Onboarding Confirmation Modal */}
      <AnimatePresence>
        {showResetOnboardingModal && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm select-none">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-md rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col p-6 space-y-4 font-sans"
            >
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">Reset Onboarding Preferences?</h3>
                  <p className="text-[9px] text-orange-600 font-mono font-bold uppercase">PRESERVATION STATUS ACTIVE</p>
                </div>
              </div>

              <div className="space-y-2.5 text-left">
                <p className="text-xs text-slate-605 text-slate-600 leading-relaxed">
                  This action will load the CMA academic onboarding wizard to modify education level, avatar color accents, and topic focus settings.
                </p>
                <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-lg space-y-1.5">
                  <p className="text-[9px] font-mono font-bold text-blue-700 uppercase tracking-wide">// HISTORIC CADET RECORDS SECURED:</p>
                  <ul className="text-[10px] text-blue-600 font-sans space-y-1 list-disc list-inside font-semibold">
                    <li>Campaigns, stories, and quizzes completed</li>
                    <li>Total accumulated score ({user.xpPoints} XP)</li>
                    <li>Leaderboard stats and placement</li>
                    <li>All unlocked badges &amp; certificates ({user.badges.length})</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  onClick={() => setShowResetOnboardingModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-700 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer"
                >
                  CANCEL
                </button>
                <button
                  onClick={() => {
                    onUpdateUser({ isOnboarded: false });
                    setShowResetOnboardingModal(false);
                    onNavigate(TargetRoute.ONBOARDING_EDUCATION_LEVEL);
                  }}
                  className="px-4 py-2 text-xs font-bold text-white bg-orange-500 hover:bg-orange-650 hover:bg-orange-600 rounded-lg shadow-md hover:shadow-orange-500/20 cursor-pointer transition"
                >
                  CONFIRM &amp; RESET
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      </div>{/* Close content-column wrapper */}

    </div>
  );
}
