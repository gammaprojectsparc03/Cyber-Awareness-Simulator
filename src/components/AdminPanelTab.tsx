import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import React, { useState, useMemo, useEffect } from 'react';
import { SimulatedUser, EducationLevel } from '../types';
import { 
  Briefcase, 
  Settings, 
  Users, 
  BookOpen, 
  HelpCircle, 
  Gamepad2, 
  Award, 
  BarChart4, 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  Filter, 
  Save, 
  Check, 
  RefreshCw, 
  ShieldAlert, 
  BookOpenCheck,
  TrendingUp,
  LineChart
} from 'lucide-react';

interface AdminPanelTabProps {
  user: SimulatedUser;
}

// Typings for our state-based CMS models.
interface CMSStory {
  id: string;
  title: string;
  category: string;
  videoUrl: string;
  xpReward: number;
  objectives: string[];
  status: 'published' | 'draft' | 'archived';
}

interface CMSQuiz {
  id: string;
  categoryName: string;
  questionText: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  correctAnswer: string;
  xpValue: number;
}

interface CMSGame {
  id: string;
  title: string;
  objectives: string;
  xpReward: number;
  status: 'Active' | 'Under Maintenance';
}

interface CMSBadge {
  id: string;
  label: string;
  criteria: string;
  xpRequired: number;
}

export default function AdminPanelTab({ user }: AdminPanelTabProps) {
  const [adminTab, setAdminTab] = useState<'metrics' | 'stories' | 'quizzes' | 'games' | 'rewards' | 'students'>('metrics');
  
  // Simulated initial stateful data so the administrator can interactively create/edit/delete models instantly!
  const [stories, setStories] = useState<CMSStory[]>([
    { id: 'story_suspicious_email', title: 'Suspicious Email Intrusion Analysis', category: 'Social Engineering', videoUrl: 'https://vimeo.com/cybersecurity/phishing-audit', xpReward: 10, objectives: ['Analyze SMTP header fields', 'Trace domain registries'], status: 'published' },
    { id: 'story_privacy_choices', title: 'Interactive Privacy Data Audit', category: 'Information Security', videoUrl: 'https://vimeo.com/cybersecurity/privacy-standard', xpReward: 10, objectives: ['Inspect tracking script nodes', 'Isolate personal identifier cookie parameters'], status: 'published' },
    { id: 'story_mfa_override', title: 'Multi-Factor Validation Hijacking', category: 'Identity Safety', videoUrl: 'https://vimeo.com/cybersecurity/mfa-hijack', xpReward: 10, objectives: ['Identify bypass routes', 'Determine session token lifetime boundaries'], status: 'draft' }
  ]);

  const [quizzes, setQuizzes] = useState<CMSQuiz[]>([
    { id: 'q_01', categoryName: 'Cryptography', questionText: 'What is primary parameter complexity backing RSA algorithm standards?', difficulty: 'Intermediate', correctAnswer: 'Modular factorization complexity of high-prime products', xpValue: 20 },
    { id: 'q_02', categoryName: 'Social Engineering', questionText: 'Which tactic uses pretexting phone triggers to bypass dynamic corporate verification?', difficulty: 'Beginner', correctAnswer: 'Vishing (Voice solicitation fraud)', xpValue: 20 },
    { id: 'q_03', categoryName: 'Web Injection', questionText: 'What parameter mitigation defends SQL tables from raw remote insertion attempts?', difficulty: 'Advanced', correctAnswer: 'Parameter inputs sanitization and bound variables compilation', xpValue: 20 }
  ]);

  const [games, setGames] = useState<CMSGame[]>([
    { id: 'game_firewall', title: 'Firewall Router Rules Configuration Lab', objectives: 'Understand port filtering, default-deny policies, and ingress whitelist configurations.', xpReward: 15, status: 'Active' },
    { id: 'game_phishing_spotting', title: 'Spot the Phishing Attack Lab', objectives: 'Detect sub-domain routing traps and email header spoofing triggers.', xpReward: 15, status: 'Active' }
  ]);

  const [badges, setBadges] = useState<CMSBadge[]>([
    { id: 'badge01', label: 'Phishing Detective', criteria: 'Complete Phishing Awareness stories and challenges', xpRequired: 10 },
    { id: 'badge02', label: 'Password Protector', criteria: 'Score 100% on Password Security quizzes', xpRequired: 30 },
    { id: 'badge03', label: 'Privacy Champion', criteria: 'Complete privacy policy modules', xpRequired: 10 }
  ]);

  const [students, setStudents] = useState<SimulatedUser[]>([
    { fullName: 'Jane Doe', email: 'student@cyberacademy.edu', educationLevel: EducationLevel.UNDERGRADUATE, isOnboarded: true, xpPoints: 940, streakDays: 5, badges: ['Onboarded Cadet', 'Firewall Specialist', 'Storyteller Elite'] },
    { fullName: 'Alex Carter', email: 'alex@schools.org', educationLevel: EducationLevel.SCHOOL, isOnboarded: true, xpPoints: 180, streakDays: 2, badges: ['Onboarded Cadet'] },
    { fullName: 'Tariq Al-Fayed', email: 'tariq@universities.net', educationLevel: EducationLevel.POSTGRADUATE, isOnboarded: true, xpPoints: 1120, streakDays: 7, badges: ['Firewall Specialist', 'Quiz Whiz', 'AI Explorer'] },
    { fullName: 'Sarah Jenkins', email: 'sarah@academy.com', educationLevel: EducationLevel.INTERMEDIATE, isOnboarded: true, xpPoints: 750, streakDays: 3, badges: ['Storyteller Elite', 'Quiz Whiz'] }
  ]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "users"),
      (snapshot) => {
        const users = snapshot.docs.map(
          (doc) => doc.data() as SimulatedUser
          );

        setStudents(users);
      },
      (err) => {
        console.error("Failed to load students:", err);
      }
    );

    return () => unsubscribe();
  }, []);


  const totalXp = students.reduce(
  (sum, student) => sum + (student.xpPoints || 0),
  0
);

const averageXp =
  students.length > 0
    ? Math.round(totalXp / students.length)
    : 0;
  
  const totalCompletedStories = students.reduce(
    (sum, student) => sum + (student.completedTutorials?.length || 0),
    0
  );

  const averageStoriesCompleted =
    students.length > 0
      ? (totalCompletedStories / students.length).toFixed(1)
      : "0.0";

  const totalCompletedQuizzes = students.reduce(
    (sum, student) => sum + (student.completedQuizzes?.length || 0),
    0
  );

  const averageQuizzesCompleted =
    students.length > 0
      ? (totalCompletedQuizzes / students.length).toFixed(1)
      : "0.0";

  const topStudent =
  students.length > 0
    ? students.reduce((top, current) =>
        (current.xpPoints || 0) > (top.xpPoints || 0) ? current : top
      )
    : null;
  
  const highestStreak =
    students.length > 0
      ? Math.max(...students.map(student => student.streakDays || 0))
      : 0;

  // Search/Filters states
  const [studentSearch, setStudentSearch] = useState<string>('');
  const [studentTrackFilter, setStudentTrackFilter] = useState<string>('All');

  // Input states for Creating new assets
  const [newStoryTitle, setNewStoryTitle] = useState<string>('');
  const [newStoryCategory, setNewStoryCategory] = useState<string>('Social Engineering');
  const [newQuizCategory, setNewQuizCategory] = useState<string>('General Security');
  const [newQuizQuestion, setNewQuizQuestion] = useState<string>('');
  const [newQuizDifficulty, setNewQuizDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [newQuizAnswer, setNewQuizAnswer] = useState<string>('');
  const [newGameTitle, setNewGameTitle] = useState<string>('');
  const [newGameObjectives, setNewGameObjectives] = useState<string>('');

  const [notifications, setNotifications] = useState<string | null>(null);

  const displayNotice = (msg: string) => {
    setNotifications(msg);
    setTimeout(() => setNotifications(null), 3000);
  };

  // State for tracking security audit logs
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loadingLogs, setLoadingLogs] = useState<boolean>(false);

  // Fetch audit logs of admin activities from backend (observes RBAC query verification check)
  const fetchAuditLogs = async () => {
    setLoadingLogs(true);
    try {
      const res = await fetch(`/api/admin/logs?role=${user.role || 'Student'}&operator=${encodeURIComponent(user.fullName)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setAuditLogs(data.logs);
        }
      }
    } catch (err) {
      console.error("Failed to fetch admin security audit logs from backend:", err);
    } finally {
      setLoadingLogs(false);
    }
  };

  useEffect(() => {
    fetchAuditLogs();
  }, [user.role, user.fullName]);

  // Push logged admin action to secure backend
  const registerAction = async (actionName: string, resourceName: string) => {
    try {
      await fetch('/api/admin/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: user.role || 'Student',
          operator: user.fullName || 'Anonymous Cadet',
          actionName,
          resourceName
        })
      });
      fetchAuditLogs(); // dynamically refresh view
    } catch (err) {
      console.error("Failed to register admin action over backend API:", err);
    }
  };

  // CMS Stories Modifiers
  const addStory = () => {
    if (!newStoryTitle.trim()) return;
    const item: CMSStory = {
      id: 'story_' + Math.random().toString(36).substring(2, 9),
      title: newStoryTitle,
      category: newStoryCategory,
      videoUrl: 'https://vimeo.com/cybersecurity/custom-added-track',
      xpReward: 10,
      objectives: ['Analyze custom NIST vulnerabilities', 'Complete interactive decision choices'],
      status: 'published'
    };
    setStories(prev => [...prev, item]);
    setNewStoryTitle('');
    displayNotice(`✓ Custom Story "${item.title}" successfully compiled and published live.`);
    registerAction('PUBLISH_STORY', item.title);
  };

  const deleteStory = (id: string) => {
    const target = stories.find(s => s.id === id);
    setStories(prev => prev.filter(s => s.id !== id));
    displayNotice('✕ Security storytelling node removed.');
    if (target) {
      registerAction('DELETE_STORY', target.title);
    }
  };

  // CMS Quizzes Modifiers
  const addQuiz = () => {
    if (!newQuizQuestion.trim() || !newQuizAnswer.trim()) return;
    const item: CMSQuiz = {
      id: 'q_' + Math.random().toString(36).substring(2, 9),
      categoryName: newQuizCategory,
      questionText: newQuizQuestion,
      difficulty: newQuizDifficulty,
      correctAnswer: newQuizAnswer,
      xpValue: 20
    };
    setQuizzes(prev => [...prev, item]);
    setNewQuizQuestion('');
    setNewQuizAnswer('');
    displayNotice('✓ Academic Quiz Question integrated into security taxonomy.');
    registerAction('ADD_QUIZ_QUESTION', item.questionText);
  };

  const deleteQuiz = (id: string) => {
    const target = quizzes.find(q => q.id === id);
    setQuizzes(prev => prev.filter(q => q.id !== id));
    displayNotice('✕ Quiz question erased.');
    if (target) {
      registerAction('DELETE_QUIZ_QUESTION', target.questionText);
    }
  };

  // CMS Games Modifiers
  const addGame = () => {
    if (!newGameTitle.trim()) return;
    const item: CMSGame = {
      id: 'game_' + Math.random().toString(36).substring(2, 9),
      title: newGameTitle,
      objectives: newGameObjectives || 'Demonstrate secure incident configurations',
      xpReward: 15,
      status: 'Active'
    };
    setGames(prev => [...prev, item]);
    setNewGameTitle('');
    setNewGameObjectives('');
    displayNotice(`✓ Game Lab "${item.title}" registered.`);
    registerAction('CREATE_GAME_LAB', item.title);
  };

  const deleteGame = (id: string) => {
    const target = games.find(g => g.id === id);
    setGames(prev => prev.filter(g => g.id !== id));
    displayNotice('✕ Game lab disabled.');
    if (target) {
      registerAction('DISABLE_GAME_LAB', target.title);
    }
  };

  // Filter students based on current search metrics
  const filteredStudents = useMemo(() => {
    return students.filter(st => {
      const matchesSearch = st.fullName.toLowerCase().includes(studentSearch.toLowerCase()) || st.email.toLowerCase().includes(studentSearch.toLowerCase());
      const matchesFilter = studentTrackFilter === 'All' || st.educationLevel === studentTrackFilter;
      return matchesSearch && matchesFilter;
    });
  }, [students, studentSearch, studentTrackFilter]);

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Page Title Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-6.5 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Academic CMS & Platform Control</h2>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Centralized institutional dashboard for managing learning content taxonomy, monitoring student enrollment statistics, and tracking diagnostic metrics under standard academic workflows.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-mono shrink-0">
          <Settings className="w-4 h-4 text-slate-500 animate-spin" />
          <span className="font-bold text-slate-700">ROLE: ACADEMIC ADMINISTRATOR (SECURED)</span>
        </div>
      </div>

      {notifications && (
        <div className="p-3 bg-emerald-50 border border-emerald-250 rounded-lg text-emerald-850 text-xs font-semibold animate-fadeIn flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{notifications}</span>
        </div>
      )}

      {/* Nav Tab Buttons groups */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-px">
        {[
          { id: 'metrics', label: 'Platform Metrics & Analytics', icon: BarChart4 },
          { id: 'stories', label: 'Story Management CMS', icon: BookOpen },
          { id: 'quizzes', label: 'Quiz Management CMS', icon: HelpCircle },
          { id: 'games', label: 'Game Parameters CMS', icon: Gamepad2 },
          { id: 'rewards', label: 'Rewards Threshold CMS', icon: Award },
          { id: 'students', label: 'Student Management Directory', icon: Users }
        ].map((t) => {
          const Icon = t.icon;
          const isActive = adminTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setAdminTab(t.id as any)}
              className={`px-4 py-2.5 rounded-t-lg text-xs font-bold transition flex items-center gap-2 border-b-2 leading-none cursor-pointer ${
                isActive 
                  ? 'bg-blue-50/20 text-blue-600 border-blue-600 font-black' 
                  : 'text-slate-500 hover:text-slate-850 hover:bg-slate-50 border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ==================== SUB-SCREEN 1: METRICS & ANALYTICS ==================== */}
      {adminTab === 'metrics' && (
        <div id="admin_metrics_tab" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
              <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">Total Students</span>
              <span className="text-3xl font-black text-slate-900 block mt-1 font-mono">
                {students.length}
              </span>
              <p className="text-[10px] text-emerald-600 mt-1 font-mono font-bold leading-none">✓ +12% this month</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
              <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">Average Stories Completed</span>
              <span className="text-3xl font-black text-slate-900 block mt-1 font-mono">{averageStoriesCompleted}</span>
              <p className="text-[10px] text-slate-400 mt-1 font-mono">Average stories completed per student</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
              <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">Average Quizzes Completed</span>
              <span className="text-3xl font-black text-slate-900 block mt-1 font-mono">{averageQuizzesCompleted}</span>
              <p className="text-[10px] text-emerald-600 mt-1 font-mono font-bold leading-none">Average quizzes completed per student</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
              <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">XP Distribution Mean</span>
              <span className="text-3xl font-black text-slate-900 block mt-1 font-mono">
                {averageXp} XP
              </span>
              <p className="text-[10px] text-slate-400 mt-1 font-mono">Per-cadet enrollment baseline</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
              <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">
                Highest Streak
              </span>

              <span className="text-3xl font-black text-slate-900 block mt-1 font-mono">
                {highestStreak} Days
              </span>

              <p className="text-[10px] text-slate-400 mt-2 font-mono">
                Longest active learning streak
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Platform metrics charts summaries */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h4 className="text-sm font-bold text-slate-900">Weekly Student Engagement Scale</h4>
              </div>
              <div className="h-64 w-full bg-slate-50 border border-slate-150 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="flex-grow flex items-end justify-between gap-4 px-2">
                  {[45, 62, 58, 80, 95, 74, 88].map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full bg-blue-600 rounded-t-sm" style={{ height: `${val * 1.8}px` }} />
                      <span className="text-[9px] font-mono font-bold text-slate-400">Day {idx + 1}</span>
                    </div>
                  ))}
                </div>
                <div className="absolute top-1 right-2 text-[8px] font-mono text-slate-400">PARTICIPATING STUDENT PORTS DAILY</div>
              </div>
            </div>

            {/* Most attempted items */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
              <div className="border-b border-slate-100 pb-3 mb-4">
                <h4 className="text-sm font-bold text-slate-900">Most Attempted Syllabus Items</h4>
              </div>

              <div className="space-y-4">
                {[
                  { title: 'Spot the Phishing Attack Lab', val: '88% attempts', type: 'Game' },
                  { title: 'Suspicious Email Header Analysis', val: '74% attempts', type: 'Story' },
                  { title: 'RSA Encryption Keys Challenge', val: '65% attempts', type: 'Quiz' }
                ].map((item, idx) => (
                  <div key={idx} className="text-xs p-3 bg-slate-50 border border-slate-150 rounded-lg flex justify-between items-center">
                    <div>
                      <span className="font-bold text-slate-850 block">{item.title}</span>
                      <span className="text-[9px] font-mono text-slate-400 uppercase font-black">{item.type}</span>
                    </div>
                    <span className="text-[10px] font-mono font-black text-blue-600 bg-blue-50 border border-blue-100 px-2 rounded-md shrink-0 py-0.5">
                      {item.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Security & Access Audit Trail Stream */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <div className="border-b border-slate-150 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-pink-650" />
                  NIST SP 800-53 Compliant Security & Access Audit Trail
                </h4>
                <p className="text-[10px] text-slate-400">Real-time administrator action journaling and state authorization logs (Secure REST API verified)</p>
              </div>
              <button 
                onClick={fetchAuditLogs}
                disabled={loadingLogs}
                className="text-[10px] text-blue-600 hover:text-blue-700 font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-slate-200 hover:bg-slate-50 px-2.5 py-1.5 rounded-lg shrink-0 bg-white"
              >
                <RefreshCw className={`w-3 h-3 ${loadingLogs ? 'animate-spin' : ''}`} />
                Sync Audit Logs
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-[11px] font-mono border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-slate-400 text-left">
                    <th className="p-2 font-bold tracking-wider">TIMESTAMP</th>
                    <th className="p-2 font-bold tracking-wider">OPERATOR</th>
                    <th className="p-2 font-bold tracking-wider">CLEARANCE (ROLE)</th>
                    <th className="p-2 font-bold tracking-wider">ACTION LOGGED</th>
                    <th className="p-2 font-bold tracking-wider">TARGET RESOURCE</th>
                    <th className="p-2 font-bold tracking-wider text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {auditLogs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-4 text-center text-slate-400 italic">No security audit logs recorded in active terminal buffer.</td>
                    </tr>
                  ) : (
                    auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/50">
                        <td className="p-2.5 text-slate-500 whitespace-nowrap">{new Date(log.timestamp).toLocaleString()}</td>
                        <td className="p-2.5 font-bold text-slate-700 whitespace-nowrap">{log.operator}</td>
                        <td className="p-2.5 whitespace-nowrap">
                          <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide border ${
                            log.role === 'Super Admin' 
                              ? 'bg-cyan-50 text-cyan-700 border-cyan-100' 
                              : log.role === 'Admin'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                              : 'bg-slate-50 text-slate-600 border-slate-100'
                          }`}>
                            {log.role}
                          </span>
                        </td>
                        <td className="p-2.5 text-blue-600 font-bold whitespace-nowrap">{log.action}</td>
                        <td className="p-2.5 text-slate-600 max-w-xs truncate">{log.resource}</td>
                        <td className="p-2.5 text-right whitespace-nowrap">
                          <span className="text-[9.5px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-sm">
                            ● {log.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SUB-SCREEN 2: STORY MANAGEMENT CMS ==================== */}
      {adminTab === 'stories' && (
        <div id="admin_stories_tab" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Create new Story tool */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 self-start">
            <div className="border-b border-slate-100 pb-2">
              <h4 className="text-sm font-bold text-slate-900">Integrate New Storytelling Node</h4>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-600 font-mono uppercase">Story Title</label>
                <input 
                  type="text"
                  value={newStoryTitle}
                  onChange={(e) => setNewStoryTitle(e.target.value)}
                  placeholder="e.g. Wi-Fi Overload Spoofing Attack"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600 font-mono uppercase block">Focus Category Pillar</label>
                <select
                  value={newStoryCategory}
                  onChange={(e) => setNewStoryCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs cursor-pointer focus:outline-none focus:border-blue-500 font-medium"
                >
                  <option value="Social Engineering">Social Engineering</option>
                  <option value="Information Security">Information Security</option>
                  <option value="Identity Safety">Identity Safety</option>
                  <option value="Network Infrastructure">Network Infrastructure</option>
                </select>
              </div>

              <button
                onClick={addStory}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Publish Story Node Live
              </button>
            </div>
          </div>

          {/* Table list of modern stories */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 bg-slate-50 border-b border-slate-200">
              <h4 className="text-sm font-bold text-slate-900">Active Storytelling Catalog Database</h4>
            </div>

            <div className="divide-y divide-slate-150">
              {stories.map((story) => (
                <div key={story.id} className="p-4 flex items-center justify-between text-xs hover:bg-slate-50/50">
                  <div className="min-w-0 pr-4">
                    <span className="font-bold text-slate-850 block truncate">{story.title}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">{story.category}</span>
                      <span className="text-[9px] font-mono bg-blue-50 text-blue-600 px-1.5 rounded uppercase font-black">
                        +{story.xpReward} XP Reward
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteStory(story.id)}
                    className="p-1 px-2.5 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-505 hover:text-rose-600 font-bold font-mono text-[10px] rounded transition flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ==================== SUB-SCREEN 3: QUIZ MANAGEMENT CMS ==================== */}
      {adminTab === 'quizzes' && (
        <div id="admin_quizzes_tab" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Create Quiz CMS form */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 self-start">
            <div className="border-b border-slate-100 pb-2">
              <h4 className="text-sm font-bold text-slate-900">Compile New Quiz Equation</h4>
            </div>

            <div className="space-y-3 text-xs">
              
              <div className="space-y-1">
                <label className="font-bold text-slate-600 font-mono uppercase block">Syllabus Topic Category</label>
                <select
                  value={newQuizCategory}
                  onChange={(e) => setNewQuizCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs cursor-pointer focus:outline-none focus:border-blue-500 font-medium"
                >
                  <option value="Cryptography">Practical Cryptography</option>
                  <option value="Social Engineering">Social Engineering</option>
                  <option value="Web Injection">Web Injection</option>
                  <option value="Identity Rules">Identity safety</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600 font-mono uppercase block">Difficulty Scale</label>
                <div className="flex gap-2 text-[10px] font-bold font-mono">
                  {(['Beginner', 'Intermediate', 'Advanced'] as const).map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setNewQuizDifficulty(diff)}
                      className={`flex-1 py-1.5 rounded-lg border transition uppercase cursor-pointer ${
                        newQuizDifficulty === diff 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600 font-mono uppercase">Question Scenario Plaintext</label>
                <input 
                  type="text"
                  value={newQuizQuestion}
                  onChange={(e) => setNewQuizQuestion(e.target.value)}
                  placeholder="e.g. What is the standard entropy multiplier of..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600 font-mono uppercase">Validated Correct Option Answer</label>
                <input 
                  type="text"
                  value={newQuizAnswer}
                  onChange={(e) => setNewQuizAnswer(e.target.value)}
                  placeholder="Enter direct correct answer"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:bg-white focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <button
                onClick={addQuiz}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Question Live
              </button>

            </div>
          </div>

          {/* List of quizzes */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 bg-slate-50 border-b border-slate-200">
              <h4 className="text-sm font-bold text-slate-900">Current Validated Access Pool ({quizzes.length})</h4>
            </div>

            <div className="divide-y divide-slate-150">
              {quizzes.map((quiz) => (
                <div key={quiz.id} className="p-4 hover:bg-slate-50/40 text-xs flex flex-col justify-between gap-3">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[9px] font-mono bg-slate-100 text-slate-500 px-2.5 rounded leading-none border border-slate-200 uppercase font-bold">
                        {quiz.categoryName} • {quiz.difficulty}
                      </span>
                      <p className="font-bold text-slate-900 mt-2 leading-relaxed">{quiz.questionText}</p>
                    </div>
                    <button
                      onClick={() => deleteQuiz(quiz.id)}
                      className="p-1 px-2.5 text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 text-[10px] font-mono font-bold rounded transition cursor-pointer shrink-0"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="p-2 py-1.5 bg-slate-50 border border-slate-150 rounded text-[11px] text-slate-650 flex justify-between items-center font-mono text-slate-450 leading-relaxed whitespace-normal pr-3">
                    <span>Correct Answer: {quiz.correctAnswer}</span>
                    <span className="font-bold text-blue-600 font-mono text-[9px] shrink-0">+{quiz.xpValue} XP</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ==================== SUB-SCREEN 4: GAME PARAMETERS CMS ==================== */}
      {adminTab === 'games' && (
        <div id="admin_games_tab" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 self-start">
            <div className="border-b border-slate-100 pb-2">
              <h4 className="text-sm font-bold text-slate-900">Deploy New Sandbox Game Module</h4>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-600 font-mono uppercase">Lab Title</label>
                <input 
                  type="text"
                  value={newGameTitle}
                  onChange={(e) => setNewGameTitle(e.target.value)}
                  placeholder="e.g. Symmetric Keys Cryptographic Decryptor"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:bg-white focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600 font-mono uppercase">Target Educational Objectives</label>
                <textarea 
                  value={newGameObjectives}
                  onChange={(e) => setNewGameObjectives(e.target.value)}
                  placeholder="Describe learning vectors, port constraints, or social engineering targets..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 h-20 focus:bg-white focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <button
                onClick={addGame}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Register Game Parameter Node
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 bg-slate-50 border-b border-slate-200">
              <h4 className="text-sm font-bold text-slate-900">Configured Cybersecurity Lab Systems</h4>
            </div>

            <div className="divide-y divide-slate-150">
              {games.map((g) => (
                <div key={g.id} className="p-4 hover:bg-slate-50/40 text-xs flex flex-col justify-between gap-1.5">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h5 className="font-bold text-slate-900 block">{g.title}</h5>
                      <p className="text-[11px] text-slate-500 mt-1 leading-normal">{g.objectives}</p>
                    </div>
                    <button
                      onClick={() => deleteGame(g.id)}
                      className="p-1 px-2.5 border border-slate-200 hover:bg-rose-50 text-[10px] text-slate-505 font-bold font-mono rounded transition shrink-0 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-2 leading-none border-t border-slate-100 pt-2.5">
                    <span>STATUS: <strong className="text-emerald-600 uppercase font-black">{g.status}</strong></span>
                    <span>COMPLETION: <strong className="text-blue-600 block font-sans text-[11px] font-extrabold">{g.xpReward} XP</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ==================== SUB-SCREEN 5: REWARDS THRESHOLD CMS ==================== */}
      {adminTab === 'rewards' && (
        <div id="admin_rewards_tab" className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-6">
          <div className="border-b border-slate-150 pb-3">
            <h3 className="text-base font-bold text-slate-900">Custom Milestone Threshold Rules Configuration</h3>
            <p className="text-xs text-slate-450 mt-0.5">Define active academic level XP boundaries and certificate template configurations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Progression threshold sliders */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold font-mono text-slate-405 block uppercase tracking-wider">Level Threshold Boundaries</h4>
              
              <div className="space-y-4">
                {[
                  { name: 'Level 2 (Cyber Explorer)', val: 200 },
                  { name: 'Level 3 (Cyber Defender)', val: 500 },
                  { name: 'Level 4 (Cyber Guardian)', val: 1000 },
                  { name: 'Level 5 (Cyber Master)', val: 2000 }
                ].map((th) => (
                  <div key={th.name} className="p-3 bg-slate-50 border border-slate-155 rounded-xl text-xs space-y-2">
                    <div className="flex justify-between font-bold text-slate-800 font-sans leading-none">
                      <span>{th.name}</span>
                      <span className="font-mono text-blue-600 font-extrabold text-[11px]">{th.val} XP Baseline</span>
                    </div>
                    {/* Range indicator slider */}
                    <input 
                      type="range" 
                      min="100" 
                      max="3000" 
                      defaultValue={th.val} 
                      disabled
                      className="w-full accent-blue-600 opacity-70 cursor-not-allowed"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Badges definitions CMS */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold font-mono text-slate-405 block uppercase tracking-wider">Academics Badges Criteria Matrix</h4>
              <div className="divide-y divide-slate-150 bg-slate-50/50 border border-slate-200 rounded-xl max-h-[360px] overflow-y-auto">
                {badges.map((b) => (
                  <div key={b.id} className="p-4 text-xs font-medium text-slate-650 space-y-1 hover:bg-slate-50/50">
                    <div className="flex justify-between items-baseline font-bold leading-none">
                      <span className="text-slate-900">{b.label}</span>
                      <span className="text-[10px] font-mono text-slate-400 font-bold">Requirement: {b.criteria}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ==================== SUB-SCREEN 6: STUDENT DIRECTORY ==================== */}
      {adminTab === 'students' && (
        <div id="admin_students_tab" className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          
          {/* Query search header */}
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3">
            
            {/* Left direct count */}
            <div className="text-xs">
              <span className="font-bold text-slate-750 block">Student Portfolios ({filteredStudents.length})</span>
              <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">ENROLLED STUDENT LISTING</span>
            </div>

            {/* Search/filtering items */}
            <div className="flex gap-2.5 w-full sm:w-auto shrink-0 justify-end">
              <div className="relative max-w-xs w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Search students..."
                  className="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:border-blue-500 font-medium"
                />
              </div>

              <select
                value={studentTrackFilter}
                onChange={(e) => setStudentTrackFilter(e.target.value)}
                className="bg-white border border-slate-200 text-xs font-bold rounded-lg px-2 py-1.5 cursor-pointer focus:outline-none focus:border-blue-500 font-medium"
              >
                <option value="All">All Tracks</option>
                <option value={EducationLevel.SCHOOL}>{EducationLevel.SCHOOL}</option>
                <option value={EducationLevel.INTERMEDIATE}>{EducationLevel.INTERMEDIATE}</option>
                <option value={EducationLevel.UNDERGRADUATE}>{EducationLevel.UNDERGRADUATE}</option>
                <option value={EducationLevel.POSTGRADUATE}>{EducationLevel.POSTGRADUATE}</option>
              </select>
            </div>

          </div>

          {/* Directory student listing table structure */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-600 divide-y divide-slate-150">
              <thead className="bg-[#FAFAFA] text-slate-400 font-mono text-[9px] uppercase tracking-wider font-extrabold border-b border-slate-200/50">
                <tr>
                  <th className="px-5 py-3">Student Name / Email</th>
                  <th className="px-5 py-3">Educational Track</th>
                  <th className="px-5 py-3 text-right">Accumulated XP</th>
                  <th className="px-5 py-3 text-right">Academic Streak</th>
                  <th className="px-5 py-3">Badges Credential List</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 font-medium">
                {filteredStudents.map((st) => (
                  <tr key={st.email} className="hover:bg-slate-50/40">
                    <td className="px-5 py-3.5">
                      <span className="font-bold text-slate-850 block">{st.fullName}</span>
                      <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{st.email}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-slate-500 font-semibold">{st.educationLevel}</span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-bold text-slate-800">
                      {st.xpPoints} XP
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-semibold text-slate-550">
                      {st.streakDays} days
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {st.badges.map((b, bIdx) => (
                          <span 
                            key={bIdx} 
                            className="bg-slate-50 border border-slate-200 text-slate-500 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

    </div>
  );
}
