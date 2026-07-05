import React, { useState } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Lock, 
  Key, 
  Search, 
  FileText, 
  Terminal, 
  Inbox, 
  Layers, 
  Award, 
  ChevronRight, 
  Play, 
  RefreshCw, 
  Gamepad2, 
  ArrowRight,
  Info,
  HelpCircle,
  Clock,
  ThumbsUp,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { SimulatedUser } from '../types';
import { motion } from 'motion/react';

interface CyberGamesProps {
  user: SimulatedUser;
  onUpdateUser: (fields: Partial<SimulatedUser>) => void;
  completedGames: string[];
  setCompletedGames: React.Dispatch<React.SetStateAction<string[]>>;
}

// Structuring the games metadata matching a rigorous educational catalog
interface GameDef {
  id: string;
  title: string;
  category: string;
  objective: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xpReward: number;
  badgeAwarded: string;
}

const AVAILABLE_GAMES: GameDef[] = [
  {
    id: 'game_phishing',
    title: 'Spot the Phishing Attack',
    category: 'E-mail Security',
    objective: 'Inspect raw security vectors, sender domains, urgency, and misleading URLs in simulated messages to identify safe vs. fraudulent email payloads.',
    duration: '8 mins',
    difficulty: 'Beginner',
    xpReward: 150,
    badgeAwarded: 'Anti-Phish Analyst'
  },
  {
    id: 'game_password',
    title: 'Password Defender Labs',
    category: 'Identity Management',
    objective: 'Analyze and build high-entropy multiword credentials with live complexity indicators and validation scoring against modern GPU-accelerated brute-force attacks.',
    duration: '6 mins',
    difficulty: 'Beginner',
    xpReward: 100,
    badgeAwarded: 'Entropy Specialist'
  },
  {
    id: 'game_escape',
    title: 'Incident Cyber Escape Room',
    category: 'Critical Decision Making',
    objective: 'Safely isolate active ransomware threats, decipher secure access codes, and perform digital containment maneuvers inside a simulated critical network environment.',
    duration: '12 mins',
    difficulty: 'Intermediate',
    xpReward: 200,
    badgeAwarded: 'Containment Commander'
  },
  {
    id: 'game_hunter',
    title: 'Threat Hunter Forensic Workspace',
    category: 'Digital Forensic Inspection',
    objective: 'Surgically inspect logs, port configurations, and file headers to detect hidden security vulnerabilities and malicious system anomalies.',
    duration: '15 mins',
    difficulty: 'Advanced',
    xpReward: 250,
    badgeAwarded: 'Specialist Forensics Hunter'
  }
];

export default function CyberGames({ user, onUpdateUser, completedGames, setCompletedGames }: CyberGamesProps) {
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [showResultsScreen, setShowResultsScreen] = useState<boolean>(false);
  const [lastGameScore, setLastGameScore] = useState<number>(0);
  const [lastGameId, setLastGameId] = useState<string>('');

  // --- 1. GAME STATE: SPOT THE PHISHING ATTACK ---
  const [phishingStage, setPhishingStage] = useState<number>(0);
  const [selectedPhishingChoice, setSelectedPhishingChoice] = useState<'safe' | 'dangerous' | null>(null);
  const [showPhishingExplanation, setShowPhishingExplanation] = useState<boolean>(false);
  const [correctPhishingCount, setCorrectPhishingCount] = useState<number>(0);

  const PHISHING_EMAILS = [
    {
      sender: "support@microsoft-update-alert.security-validation.net",
      subject: "IMMEDIATE RESOLUTION REQUIRED: Critical Access Failure on Student Account",
      date: "Friday, 08:14 AM",
      body: `Dear Learner,
      
Our global verification portal has flagged unauthorized access attempts targeting your academic web portal. If this was not you, you are required to secure your session configurations within the next 4 (four) hours using our legacy credential compliance gateway:

https://portal-academic-validation.update-alert.net/auth-login

Failure to validate authorization parameters will result in immediate suspension of all computing modules according to institution policy.

Sincerely,
System Identity Access Administrator`,
      isDangerous: true,
      indicators: [
        "Sender sender subdomain matches a registered look-alike URL rather than core microsoft.com or edu domain.",
        "Artificial urgency tactic forcing student action within a strict 4-hour countdown window.",
        "Hyperlink target points to a non-official security domain (update-alert.net)."
      ],
      explanation: "This is a classical High-Urgency Credential Harvesting Phish. Real system administrators will never lock accounts via lookalike external networks with a rapid countdown timer."
    },
    {
      sender: "notify@academic-billing-portal.edu",
      subject: "Semester Statement of Fees & Academic Receipt",
      date: "Monday, 10:30 AM",
      body: `Hello,

Your student terminal statement of fees for the upcoming semester is available to view. You can inspect this information securely by logging into your official billing dashboard under:

https://campus-portal.edu/student-accounts/billing

No manual verification is required. If you have any questions or require installment plans, contact our finance bursar office directly in the Admin Building.

Thank you,
Office of Student Finance`,
      isDangerous: false,
      indicators: [
        "Authentic educational institution top-level domain (.edu).",
        "Instructs the student to go to standard campus systems without threat constraints or scary countdown tags.",
        "No suspicious attachments or foreign domain pointers."
      ],
      explanation: "This is a legitimate transactional academic notice. The sender domain and link path are authoritative, and it contains standard campus contact directions."
    },
    {
      sender: "shipments@fedex-couriers-notifications.com",
      subject: "Delivery Failure: Student Package Held at Distribution Point",
      date: "Today, 04:12 PM",
      body: `Attention Recipient,
      
We attempted to drop off package shipment ID 481-992A containing scientific educational texts. However, delivery failed because of incorrect zip configurations.

To clear shipping holds and reschedule drop-off, review the attached shipment summary directory:

📎 PDF_SUMMARY_SHIPPING_HOLD.exe (1.2 MB)

Always verify your parcel code credentials immediately.`,
      isDangerous: true,
      indicators: [
        "Executable attachment pretending to be a document file (.pdf.exe inside double extensions).",
        "Generic 'Recipient' title instead of named billing holder details.",
        "Unrelated shipment that the student is not expecting, requesting immediate click action to fix zip code errors."
      ],
      explanation: "This is an extremely dangerous Trojan Horse attack vector. The attachment carries a disguised executable (.exe) designed to execute remote administrative shells or spyware code once opened."
    }
  ];

  // --- 2. GAME STATE: PASSWORD DEFENDER ---
  const [passwordDraft, setPasswordDraft] = useState<string>('');
  
  // Calculate password strength variables
  const hasLength = passwordDraft.length >= 12;
  const hasNumber = /\d/.test(passwordDraft);
  const hasSpecial = /[^A-Za-z0-9]/.test(passwordDraft);
  const hasUpper = /[A-Z]/.test(passwordDraft);
  const hasLower = /[a-z]/.test(passwordDraft);
  const isMultiWord = passwordDraft.includes('-') || passwordDraft.split(' ').length >= 3;

  const calculatePasswordScore = () => {
    let score = 0;
    if (!passwordDraft) return 0;
    score += Math.min(passwordDraft.length * 4, 40); // up to 40 pts for length
    if (hasNumber) score += 15;
    if (hasSpecial) score += 15;
    if (hasUpper) score += 15;
    if (hasLower) score += 15;
    if (isMultiWord) score += 10; // bonus for multiword passphrases
    return Math.min(score, 100);
  };

  const passwordScore = calculatePasswordScore();

  const getPasswordStrengthLabel = () => {
    if (passwordScore === 0) return { label: 'Empty', color: 'text-slate-400 bg-slate-100' };
    if (passwordScore < 45) return { label: 'Extremely Vulnerable (Fast Crack)', color: 'text-rose-600 bg-rose-50 border-rose-100 border' };
    if (passwordScore < 75) return { label: 'Moderate Defense (Vulnerable to Advanced GPU Rig)', color: 'text-amber-600 bg-amber-50 border-amber-100 border' };
    if (passwordScore < 95) return { label: 'Strong Cryptographic Barrier', color: 'text-emerald-600 bg-emerald-50 border-emerald-100 border' };
    return { label: 'State-Level Hardened Entropy', color: 'text-blue-600 bg-blue-50 border-blue-100 border' };
  };

  const strength = getPasswordStrengthLabel();

  // --- 3. GAME STATE: CYBER ESCAPE ROOM ---
  const [escapeStage, setEscapeStage] = useState<number>(0);
  const [ransomwareIsolator, setRansomwareIsolator] = useState<{
    serverAIsIsolated: boolean;
    serverBIsIsolated: boolean;
    routerSwitched: boolean;
  }>({
    serverAIsIsolated: false,
    serverBIsIsolated: false,
    routerSwitched: false
  });
  const [codePuzzleInput, setCodePuzzleInput] = useState<string>('');
  const [codePuzzleMessage, setCodePuzzleMessage] = useState<string | null>(null);
  const [containmentChoice, setContainmentChoice] = useState<number | null>(null);

  // --- 4. GAME STATE: THREAT HUNTER FORENSIC WORKSPACE ---
  const [vulnerabilityIdentified, setVulnerabilityIdentified] = useState<string | null>(null);
  const [inspectedFiles, setInspectedFiles] = useState<string[]>([]);
  const [activeHunterTab, setActiveHunterTab] = useState<'ports' | 'logs' | 'files'>('ports');
  const [hunterAnswers, setHunterAnswers] = useState<{
    vulnPort: string;
    authLogCheck: string;
    maliciousFile: string;
  }>({
    vulnPort: '',
    authLogCheck: '',
    maliciousFile: ''
  });
  const [showHunterFeedback, setShowHunterFeedback] = useState<boolean>(false);

  // LOGS STUFF
  const simulatedPorts = [
    { port: "80/TCP", service: "Unencrypted Web Server (HTTP)", state: "LISTENING", status: "Critical Vulnerability", danger: true },
    { port: "443/TCP", service: "Secure Web Server (HTTPS)", state: "LISTENING", status: "Secure State", danger: false },
    { port: "22/TCP", service: "Administrative SSH Gate", state: "LISTENING (No-Limit SSH)", status: "High Risk Brute Vector", danger: true },
    { port: "53/UDP", service: "Local DNS resolver", state: "ACTIVE", status: "Operational Secure", danger: false }
  ];

  const simulatedLogs = [
    "05:12:02 [ADMIN AUTH] Success user 'root' from 10.0.4.15",
    "05:12:30 [ADMIN AUTH] FAILED SSH root login from 198.51.100.24 (User 'admin' does not exist)",
    "05:12:31 [ADMIN AUTH] FAILED SSH root login from 198.51.100.24 (Invalid password attempt 1)",
    "05:12:32 [ADMIN AUTH] FAILED SSH root login from 198.51.100.24 (Invalid password attempt 2)",
    "05:12:33 [ADMIN AUTH] FAILED SSH root login from 198.51.100.24 (Invalid password attempt 3)",
    "05:12:35 [ADMIN AUTH] FAILED SSH root login from 198.51.100.24 (Attempt 120 consecutive failures! Forced lockout)",
    "05:13:00 [DATABASE] Query executed successfully by user 'web_client_agent'"
  ];

  const simulatedFiles = [
    { name: "system32_driver_update.config", size: "12 KB", content: "XML structural layouts mapping. Authoritative key is verified.", flags: "SAFE" },
    { name: "system_kernel_helper.exe", size: "4,821 KB", content: "PE executable file header. Hidden macro signature active: TCP connection automatically maps back to remote server http://malicious-command-node.ru:8080/shell", flags: "SUSPICIOUS VECTOR DECTECTED" },
    { name: "hosts.txt", size: "1 KB", content: "Local loopback mapping 127.0.0.1 localhost. Unaltered state.", flags: "SAFE" }
  ];

  // --- ACTIONS & COMPLETIONS ---
  const launchGame = (gameId: string) => {
    setActiveGameId(gameId);
    setShowResultsScreen(false);
    // Reset specific game states
    if (gameId === 'game_phishing') {
      setPhishingStage(0);
      setSelectedPhishingChoice(null);
      setShowPhishingExplanation(false);
      setCorrectPhishingCount(0);
    } else if (gameId === 'game_password') {
      setPasswordDraft('');
    } else if (gameId === 'game_escape') {
      setEscapeStage(0);
      setRansomwareIsolator({ serverAIsIsolated: false, serverBIsIsolated: false, routerSwitched: false });
      setCodePuzzleInput('');
      setCodePuzzleMessage(null);
      setContainmentChoice(null);
    } else if (gameId === 'game_hunter') {
      setVulnerabilityIdentified(null);
      setInspectedFiles([]);
      setActiveHunterTab('ports');
      setHunterAnswers({ vulnPort: '', authLogCheck: '', maliciousFile: '' });
      setShowHunterFeedback(false);
    }
  };

  const handleGameCompletion = async (gameId: string, score: number) => {
    setLastGameId(gameId);
    setLastGameScore(score);
    
    // Unlocks badges and awards academic XP points based on score
    const game = AVAILABLE_GAMES.find(g => g.id === gameId)!;
    const isFirstTime = !user.badges.includes(game.badgeAwarded);
    const xpEarned = score >= 70 ? game.xpReward : Math.round(game.xpReward * 0.4);

    if (isFirstTime && score >= 70) {

      const updatedCompleted = [...completedGames, gameId];
      setCompletedGames(updatedCompleted);

      await onUpdateUser({
        xpPoints: user.xpPoints + xpEarned,
        badges: [...user.badges, game.badgeAwarded]
      });

    } else {

      setGameMessage?.("You have already completed this game. No additional XP awarded.");

    }

    setShowResultsScreen(true);
    setActiveGameId(null);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Banner */}
      {!activeGameId && !showResultsScreen && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-3xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-blue-600" />
              <span className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase leading-none">Interactive Sandbox Modules</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mt-2">NIST-Calibrated Cybersecurity Games</h2>
            <p className="text-xs text-slate-550 max-w-2xl leading-relaxed mt-1">
              Apply structural theoretical definitions inside targeted clinical decision environments. These simulations test situational intelligence, defense patterns, and forensic scanning.
            </p>
          </div>
          <div className="bg-blue-50/50 border border-blue-150 rounded-lg p-3.5 px-4 shrink-0 self-start md:self-center">
            <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Games Completed</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-extrabold text-slate-900">{completedGames.length}</span>
              <span className="text-xs text-slate-400">/ {AVAILABLE_GAMES.length} Verified</span>
            </div>
            <div className="w-24 bg-slate-100 h-1 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full transition-all duration-300" 
                style={{ width: `${(completedGames.length / AVAILABLE_GAMES.length) * 100}%` }} 
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. RESULTS SUMMARY DISPLAY */}
      {showResultsScreen && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs animate-fadeIn max-w-3xl mx-auto">
          <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500/15 rounded-lg flex items-center justify-center border border-emerald-500/20">
                <Award className="w-5.5 h-5.5 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm block leading-none">Exercise Audit Report Published</h3>
                <span className="text-[10px] font-mono uppercase tracking-wide text-slate-400 block mt-1">Simulation evaluation complete</span>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-slate-400">STATUS: VERIFIED</span>
          </div>

          <div className="p-8 space-y-6">
            
            {/* Main Score Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl">
                <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Diagnostic Score Achieved</span>
                <span className={`text-3xl font-black block mt-1 ${lastGameScore >= 70 ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {lastGameScore}%
                </span>
                <span className="text-[10px] block font-mono text-slate-400 mt-1">
                  {lastGameScore >= 70 ? "Pass & Compliant" : "Needs Retraining"}
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl">
                <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Academic Rewards Earned</span>
                <span className="text-3xl font-black text-blue-600 mt-1 block">
                  +{lastGameScore >= 70 ? AVAILABLE_GAMES.find(g => g.id === lastGameId)?.xpReward : Math.round((AVAILABLE_GAMES.find(g => g.id === lastGameId)?.xpReward || 100) * 0.4)} XP
                </span>
                <span className="text-[10px] block font-serif italic text-slate-400 mt-1">
                  Logged directly to terminal
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl">
                <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Credential Status</span>
                <span className="text-sm font-bold text-slate-750 block mt-2">
                  {lastGameScore >= 70 ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-mono text-xs uppercase font-extrabold bg-emerald-50 px-2.5 py-1 rounded">
                      <CheckCircle className="w-3.5 h-3.5" /> BADGE UNLOCKED!
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-500 font-mono text-xs uppercase font-extrabold bg-slate-100 px-2.5 py-1 rounded">
                      UNLOCKED AT 70%+
                    </span>
                  )}
                </span>
                <span className="text-[9px] block font-mono text-slate-400 mt-2">
                  {lastGameScore >= 70 ? `"${AVAILABLE_GAMES.find(g => g.id === lastGameId)?.badgeAwarded}"` : "Retake game to resolve"}
                </span>
              </div>
            </div>

            {/* Educational takeaway feedback */}
            <div className="bg-slate-50 border border-slate-150 p-5 rounded-xl space-y-3">
              <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">Interactive Retrospective Takeaway</h4>
              <p className="text-xs text-slate-650 leading-relaxed">
                {lastGameId === 'game_phishing' && (
                  "Phishing identifiers are not always spelling errors. You must check the underlying digital host names (such as validation-port.ru) to isolate malware entry points before authorization. Your audit ensures you recognize high-urgency language patterns."
                )}
                {lastGameId === 'game_password' && (
                  "Length and spacing (passphrases) generate substantially larger entropy values than short combinations. A multiword passphrase blocks automated algorithmic computing attacks by extending decryption time from minutes to centuries."
                )}
                {lastGameId === 'game_escape' && (
                  "The Isolation and containment phase is the most critical protocol during active malware breakouts. Decoupling storage vectors saves master directory assets. Always review logical diagrams before triggering system state resets."
                )}
                {lastGameId === 'game_hunter' && (
                  "Threat investigation requires correlating listening TCP ports with logs. Unauthenticated administrators executing raw executables are the primary indicator of active malicious endpoint hijackings."
                )}
              </p>
            </div>

            {/* Recommendations panel */}
            <div className="border border-blue-100 bg-blue-50/20 p-5 rounded-xl">
              <h4 className="text-xs font-mono font-bold text-blue-600 uppercase flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-blue-500" />
                Cyber Simulation Next-Path Recommendation
              </h4>
              <p className="text-xs text-slate-550 mt-1 leading-normal">
                Based on your simulated diagnostics, our Academic AI Mentor recommends reviewing the **Academic Cryptography Quizzes** or starting the next story module focusing on **Social Engineering Containment** to solidify your training baseline.
              </p>
            </div>

            {/* Bottom actions */}
            <div className="flex gap-3 justify-end pt-2 border-t border-slate-100">
              <button
                onClick={() => launchGame(lastGameId)}
                className="px-4 py-2 border border-slate-200 hover:border-slate-300 text-slate-700 bg-white rounded-lg text-xs font-bold transition flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-400" /> Back to Simulation
              </button>
              <button
                onClick={() => setShowResultsScreen(false)}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5"
              >
                Return to Games Hub <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 3. GAMES HUB BROWSER */}
      {!activeGameId && !showResultsScreen && (
        <div className="space-y-4">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Available Challenge Labs</span>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AVAILABLE_GAMES.map((game) => {
              const isCompleted = user.badges.includes(game.badgeAwarded);
              return (
                <div 
                  key={game.id}
                  id={`game_card_${game.id}`}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5.5 transition-all duration-200 flex flex-col justify-between shadow-3xs"
                >
                  <div className="space-y-3">
                    
                    {/* Header bar of the card */}
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[9px] font-mono bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-black uppercase font-mono tracking-tight">
                        {game.category}
                      </span>
                      {isCompleted ? (
                        <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded font-bold uppercase shrink-0">
                          COMPLETED
                        </span>
                      ) : (
                        <span className="text-[9px] font-mono text-slate-400 uppercase">
                          UNSOLVED
                        </span>
                      )}
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-base">{game.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">{game.objective}</p>

                    {/* Metadata specs */}
                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-100 text-slate-450 text-[10px] font-mono">
                      <div>
                        <span className="text-slate-400 block font-light">DURATION:</span>
                        <span className="font-bold text-slate-700">{game.duration}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-light">DIFFICULTY:</span>
                        <span className={`font-bold ${
                          game.difficulty === 'Beginner' ? 'text-emerald-600' : game.difficulty === 'Intermediate' ? 'text-amber-500' : 'text-rose-500'
                        }`}>{game.difficulty}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-light">REWARD:</span>
                        <span className="font-bold text-blue-600">+{game.xpReward} XP</span>
                      </div>
                    </div>

                  </div>

                  <div className="pt-4.5 flex items-center justify-between">
                    <span className="text-[10px] font-mono font-medium text-slate-400">
                      Credential: <span className="font-bold text-slate-600">"{game.badgeAwarded}"</span>
                    </span>

                    <button
                      onClick={() => launchGame(game.id)}
                      className={`px-4.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                        isCompleted 
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' 
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                      }`}
                    >
                      <span>{isCompleted ? "Replay Sim" : "Launch Simulator"}</span>
                      <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================================
          GAME WINDOW 1: SPOT THE PHISHING ATTACK
          ====================================================================== */}
      {activeGameId === 'game_phishing' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs animate-fadeIn">
          
          {/* Header Panel */}
          <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <Inbox className="w-5 h-5 text-blue-500" />
              <div>
                <h3 className="font-extrabold text-sm block leading-none">Security Simulation: Spot The Phishing Attack</h3>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">STATION CODES: EVAL-PHISH-01</p>
              </div>
            </div>
            <button
              onClick={() => setActiveGameId(null)}
              className="text-xs font-mono font-bold text-slate-400 hover:text-white transition"
            >
              QUIT LAB
            </button>
          </div>

          <div className="p-6.5 space-y-6">
            
            {/* Stage indicator progress */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-405">
                EXAMINATION CASE <span className="font-bold text-slate-900">{phishingStage + 1}</span> OF <span className="font-bold">{PHISHING_EMAILS.length}</span>
              </span>
              <span className="text-xs font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">
                SCORE: {correctPhishingCount} Correct
              </span>
            </div>

            {/* Active Simulated Email Client Layout */}
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
              
              {/* Mail Meta Header */}
              <div className="bg-white border-b border-slate-205 p-4 space-y-2">
                <div className="flex items-start justify-between text-xs">
                  <div className="space-y-1">
                    <div>
                      <span className="text-slate-400 font-medium">From:</span>{" "}
                      <span className="font-mono text-[11px] font-bold text-slate-805 bg-slate-100 px-1.5 py-0.5 rounded leading-none shrink-0 break-all">
                        {PHISHING_EMAILS[phishingStage].sender}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium font-sans">Date:</span>{" "}
                      <span className="text-slate-650 font-normal">{PHISHING_EMAILS[phishingStage].date}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-50 border border-slate-150 px-2 py-0.5 rounded">
                    PORT-INSPECTED SECURELY
                  </span>
                </div>
                <div className="pt-1">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    Subject: {PHISHING_EMAILS[phishingStage].subject}
                  </h4>
                </div>
              </div>

              {/* Mail Content body */}
              <div className="p-6 bg-white min-h-[180px] text-xs text-slate-700 whitespace-pre-line leading-relaxed font-sans border-b border-slate-150">
                {PHISHING_EMAILS[phishingStage].body}
              </div>

              {/* Inspect Tools Indicator panel */}
              <div className="p-3 bg-slate-50 text-[10px] text-slate-400 flex items-center justify-between font-mono gap-2">
                <span>INDICATORS AVAILABLE FOR AUDITOR SCRUTINY</span>
                <span>SYSTEM CONTEXT: OUTBOUND VERIFIER RUNNING</span>
              </div>

            </div>

            {/* ACTION PANELS */}
            {selectedPhishingChoice === null ? (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase text-center font-mono tracking-wider">
                  Diagnostic Determination: Classify this incoming message payload
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  <button
                    onClick={() => {
                      const isCorrect = !PHISHING_EMAILS[phishingStage].isDangerous;
                      setSelectedPhishingChoice('safe');
                      if (isCorrect) setCorrectPhishingCount(prev => prev + 1);
                      setShowPhishingExplanation(true);
                    }}
                    className="p-5 border border-emerald-200 hover:border-emerald-400 bg-emerald-50/15 hover:bg-emerald-50/40 rounded-xl text-center transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle className="w-5.5 h-5.5 text-emerald-600" />
                    <span className="font-bold text-emerald-990 font-mono text-xs uppercase tracking-wider">Safe & Genuine</span>
                    <span className="text-[10px] text-slate-400">Standard educational notification message</span>
                  </button>

                  <button
                    onClick={() => {
                      const isCorrect = PHISHING_EMAILS[phishingStage].isDangerous;
                      setSelectedPhishingChoice('dangerous');
                      if (isCorrect) setCorrectPhishingCount(prev => prev + 1);
                      setShowPhishingExplanation(true);
                    }}
                    className="p-5 border border-rose-200 hover:border-rose-400 bg-rose-50/15 hover:bg-rose-50/40 rounded-xl text-center transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <AlertTriangle className="w-5.5 h-5.5 text-rose-600" />
                    <span className="font-bold text-rose-990 font-mono text-xs uppercase tracking-wider">Dangerous (Phishing Attack)</span>
                    <span className="text-[10px] text-slate-400">Suspicious domains, urgencies, or payloads</span>
                  </button>

                </div>
              </div>
            ) : (
              <div className="p-5.5 rounded-xl border border-blue-150 bg-blue-50/15 space-y-4 animate-fadeIn">
                <div className="flex items-center gap-2">
                  {selectedPhishingChoice === (PHISHING_EMAILS[phishingStage].isDangerous ? 'dangerous' : 'safe') ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded">
                      ✓ AUDIT CORRECT
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded">
                      ✗ CLASSIFICATION AUDIT INCORRECT
                    </span>
                  )}
                  <h4 className="font-bold text-slate-800 text-xs">Phishing Indicator Parameters Explanator</h4>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">CRITICAL THREAT INDICATORS TO INPSECT:</span>
                  <ul className="text-xs text-slate-600 space-y-1.5 pl-4 list-disc">
                    {PHISHING_EMAILS[phishingStage].indicators.map((ind, i) => (
                      <li key={i} className="leading-relaxed">{ind}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-blue-100">
                  <p className="text-xs text-slate-550 leading-relaxed">
                    <span className="font-bold text-slate-800 uppercase [font-size:10px] font-mono block">SUMMARY ANALYSIS:</span>
                    {PHISHING_EMAILS[phishingStage].explanation}
                  </p>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => {
                      if (phishingStage < PHISHING_EMAILS.length - 1) {
                        setPhishingStage(prev => prev + 1);
                        setSelectedPhishingChoice(null);
                        setShowPhishingExplanation(false);
                      } else {
                        // calculated percentage
                        const finalPct = Math.round((correctPhishingCount / PHISHING_EMAILS.length) * 100);
                        handleGameCompletion('game_phishing', finalPct);
                      }
                    }}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    <span>{phishingStage < PHISHING_EMAILS.length - 1 ? "Next Case Study" : "Finalize Evaluation Analysis"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* ======================================================================
          GAME WINDOW 2: PASSWORD DEFENDER LABS
          ====================================================================== */}
      {activeGameId === 'game_password' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs animate-fadeIn">
          
          <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <Key className="w-5 h-5 text-blue-550" />
              <div>
                <h3 className="font-extrabold text-sm block leading-none">Identity Compliance Simulation: Password Defender</h3>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">STATION CODES: SHIELD-ENTROPY-PWD</p>
              </div>
            </div>
            <button
              onClick={() => setActiveGameId(null)}
              className="text-xs font-mono font-bold text-slate-400 hover:text-white transition"
            >
              QUIT LAB
            </button>
          </div>

          <div className="p-6.5 space-y-6 md:p-8">
            <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-xl text-xs space-y-1">
              <span className="font-bold text-slate-800">Learning Objective:</span>
              <p className="text-slate-550 leading-relaxed">
                Modern cybersecurity frameworks reject short uppercase-symbol rules in favor of high-entropy length passphrases. Type a proposed credential below to evaluate real-time brute force defense calculations.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Draft input and sliders */}
              <div className="lg:col-span-7 space-y-5">
                
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-bold text-slate-405 uppercase tracking-wider block">Proposed Passphrase / Password Draft</label>
                  <input
                    type="text"
                    value={passwordDraft}
                    onChange={(e) => setPasswordDraft(e.target.value)}
                    placeholder="Type e.g. Blue-Kettle-Paper-Spoon"
                    className="w-full p-4 border border-slate-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-900 bg-white"
                  />
                  <span className="text-[9px] font-mono text-slate-400 block text-right">Length: {passwordDraft.length} Characters</span>
                </div>

                {/* Requirements checkbox Checklist */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Cryptographic Criteria Analysis</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    
                    <div className="flex items-center gap-2 p-2.5 border rounded-lg bg-white border-slate-150">
                      {hasLength ? <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" /> : <XCircle className="w-4.5 h-4.5 text-slate-300 shrink-0" />}
                      <span className="text-xs font-medium text-slate-650">At Least 12 Characters</span>
                    </div>

                    <div className="flex items-center gap-2 p-2.5 border rounded-lg bg-white border-slate-150">
                      {hasNumber ? <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" /> : <XCircle className="w-4.5 h-4.5 text-slate-300 shrink-0" />}
                      <span className="text-xs font-medium text-slate-650">Contains Numbers (0-9)</span>
                    </div>

                    <div className="flex items-center gap-2 p-2.5 border rounded-lg bg-white border-slate-150">
                      {hasSpecial ? <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" /> : <XCircle className="w-4.5 h-4.5 text-slate-300 shrink-0" />}
                      <span className="text-xs font-medium text-slate-650">Contains Symbols (!,@,#)</span>
                    </div>

                    <div className="flex items-center gap-2 p-2.5 border rounded-lg bg-white border-slate-150">
                      {isMultiWord ? <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" /> : <XCircle className="w-4.5 h-4.5 text-slate-300 shrink-0" />}
                      <span className="text-xs font-medium text-slate-650">Multi-Word structure (Dashes)</span>
                    </div>

                  </div>
                </div>

              </div>

              {/* Security Meter display */}
              <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6.5 space-y-4">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Simulation Analysis Hub</span>
                
                {/* Visual Circle Gauge or Bar */}
                <div className="text-center py-2 space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">Cyber Entropy Rating</span>
                  <div className="text-4xl font-black text-slate-900 font-mono tracking-tighter">
                    {passwordScore} <span className="text-xs text-slate-400">/ 100</span>
                  </div>
                  
                  {/* Strength Bar */}
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mt-3 shadow-inner">
                    <div 
                      className={`h-full transition-all duration-300 ${
                        passwordScore < 45 ? 'bg-rose-500' : passwordScore < 75 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${passwordScore}%` }}
                    />
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <span className={`text-[10.5px] font-mono font-extrabold uppercase px-3 py-1 rounded block leading-normal ${strength.color}`}>
                    {strength.label}
                  </span>
                </div>

                {/* Specific learning instructions based on score */}
                <div className="text-xs text-slate-500 border-t border-slate-200 pt-3 space-y-2 leading-relaxed">
                  <span className="font-bold text-slate-700 block uppercase text-[9.5px] font-mono">EDUCATIONAL REASONING:</span>
                  <p>
                    {passwordScore < 45 ? (
                      "Short password lengths are immediately decoded via GPU cracking architectures. Brute force systems compile billions of hashes per second to inspect short lengths."
                    ) : passwordScore < 75 ? (
                      "Adding symbols introduces security complexity. However, if length is constrained under 10 keys, dictionary attacks can still easily bypass these defenses."
                    ) : (
                      "Excellent structure. Passphrase structures introduce massive mathematical entropy combinations. A bot attempting to crack this word map would spend decades with brute force tools."
                    )}
                  </p>
                </div>

              </div>

            </div>

            {/* Bottom complete action */}
            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                disabled={passwordScore < 70}
                onClick={() => handleGameCompletion('game_password', passwordScore)}
                className={`px-5 py-3 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                  passwordScore >= 70 
                    ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer shadow-sm' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed border'
                }`}
              >
                <span>{passwordScore >= 70 ? "Complete & Register Credential" : "Achieve 70+ Score to Submit"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      )}

      {/* ======================================================================
          GAME WINDOW 3: INCIDENT CYBER ESCAPE ROOM
          ====================================================================== */}
      {activeGameId === 'game_escape' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs animate-fadeIn">
          
          <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-amber-500" />
              <div>
                <h3 className="font-extrabold text-sm block leading-none">Incident Response Escape Room</h3>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">STATION CODES: ACTIVE-CONTAINMENT-ESC</p>
              </div>
            </div>
            <button
              onClick={() => setActiveGameId(null)}
              className="text-xs font-mono font-bold text-slate-400 hover:text-white transition"
            >
              QUIT LAB
            </button>
          </div>

          <div className="p-6.5 space-y-6">
            
            {/* Stage tracking headers */}
            <div className="flex justify-between items-center bg-slate-50 border p-3 rounded-xl">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block uppercase">ESCAPE ENVIRONMENT STATUS</span>
                <span className="text-xs font-bold text-slate-705 leading-none">
                  {escapeStage === 0 && "STAGE 1: Active Ransomware Vector Isolation"}
                  {escapeStage === 1 && "STAGE 2: Decode cryptographic handshake parameters"}
                  {escapeStage === 2 && "STAGE 3: Critical incident disaster reporting choice"}
                </span>
              </div>
              <span className="text-xs font-mono text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded font-black uppercase">
                Securing Access Gates
              </span>
            </div>

            {/* ESCAPE ROOM STAGE 0: ISOLATION */}
            {escapeStage === 0 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="text-xs text-slate-650 space-y-3">
                  <p className="leading-relaxed">
                    🚨 **ALERT!** Server B has been reported with an active malicious binary connection spawning abnormal outward TCP requests. If isolated incorrectly, the ransomware payload will spread to the primary student directory server A.
                  </p>
                  <p className="text-slate-500 font-mono text-[11px] bg-slate-50 p-2.5 border rounded">
                    CRITICAL REQUIREMENT: Isolate Server B completely from the central network traffic but make sure to direct administrative routing parameters via standard protocols.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-3">
                  
                  <button
                    onClick={() => setRansomwareIsolator(prev => ({ ...prev, serverAIsIsolated: !prev.serverAIsIsolated }))}
                    className={`p-4 border rounded-xl text-left transition-all ${
                      ransomwareIsolator.serverAIsIsolated 
                        ? 'border-rose-400 bg-rose-50/15' 
                        : 'border-slate-200 hover:border-slate-350 bg-white'
                    }`}
                  >
                    <span className="font-mono text-[9px] text-slate-400 block">ENDPOINT A (DIRECTORY)</span>
                    <span className="font-bold text-xs text-slate-800 block mt-1">Host Server A Status</span>
                    <span className="text-[10px] block mt-2 font-mono text-slate-500">
                      {ransomwareIsolator.serverAIsIsolated ? "🔴 Isolated (Offline)" : "🟢 Normal (Online)"}
                    </span>
                  </button>

                  <button
                    onClick={() => setRansomwareIsolator(prev => ({ ...prev, serverBIsIsolated: !prev.serverBIsIsolated }))}
                    className={`p-4 border rounded-xl text-left transition-all ${
                      ransomwareIsolator.serverBIsIsolated 
                        ? 'border-emerald-500 bg-emerald-50/20' 
                        : 'border-slate-200 hover:border-slate-350 bg-white'
                    }`}
                  >
                    <span className="font-mono text-[9px] text-slate-400 block">ENDPOINT B (INFECTED)</span>
                    <span className="font-bold text-xs text-slate-800 block mt-1">Host Server B Isolation</span>
                    <span className="text-[10px] block mt-2 font-mono text-slate-550">
                      {ransomwareIsolator.serverBIsIsolated ? "🔒 Isolated (Secured)" : "🔓 Unsecured (Live Phishing)"}
                    </span>
                  </button>

                  <button
                    onClick={() => setRansomwareIsolator(prev => ({ ...prev, routerSwitched: !prev.routerSwitched }))}
                    className={`p-4 border rounded-xl text-left transition-all ${
                      ransomwareIsolator.routerSwitched 
                        ? 'border-emerald-500 bg-emerald-50/20' 
                        : 'border-slate-200 hover:border-slate-350 bg-white'
                    }`}
                  >
                    <span className="font-mono text-[9px] text-slate-400 block">ADMIN ROUTER APPLIANCE</span>
                    <span className="font-bold text-xs text-slate-800 block mt-1">Direct Router Ports</span>
                    <span className="text-[10px] block mt-2 font-mono text-slate-550">
                      {ransomwareIsolator.routerSwitched ? "🔒 Diverted secure admin" : "🔓 Routed to main directory"}
                    </span>
                  </button>

                </div>

                <div className="flex justify-end pt-3">
                  <button
                    onClick={() => {
                      // Correct solution: Isolate serverB ONLY and divert administrative router ports safely (Server A must remain Online to avoid standard system outages).
                      if (ransomwareIsolator.serverBIsIsolated && ransomwareIsolator.routerSwitched && !ransomwareIsolator.serverAIsIsolated) {
                        setEscapeStage(1);
                      } else {
                        alert("Warning: Critical network outage! Inactive configuration parameters. Server A is isolated or Server B remains fully unisolated. Adjust parameters to proceed.");
                      }
                    }}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    Verify Isolated Containment <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* ESCAPE ROOM STAGE 1: PUZZLE */}
            {escapeStage === 1 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="text-xs text-slate-650 space-y-3">
                  <p className="leading-relaxed">
                    🔑 **STAGE 2 ACHIEVED.** To unlock the administrative emergency safety terminal door, you must decrypt the security handshake hash seed using asymmetric public key structures.
                  </p>
                  <div className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-xs space-y-2 leading-relaxed border my-3">
                    <p className="text-blue-400">// HANDSHAKE INSTRUCTION PACKET</p>
                    <p>"If a public encryption modulus relies on prime factors **p = 3** and **q = 11**, the calculated product modulus system N is equivalent to: (N = p * q). What is the value of system N parameters?"</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Decoded modulus integer value (N)</label>
                  <input
                    type="text"
                    value={codePuzzleInput}
                    onChange={(e) => setCodePuzzleInput(e.target.value)}
                    placeholder="Enter mathematical integer result..."
                    className="p-3 border border-slate-200 rounded text-xs font-mono w-48 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  {codePuzzleMessage && (
                    <span className="block text-rose-600 text-xs font-mono font-bold">{codePuzzleMessage}</span>
                  )}
                </div>

                <div className="flex justify-end pt-3">
                  <button
                    onClick={() => {
                      if (codePuzzleInput.trim() === '33') {
                        setEscapeStage(2);
                        setCodePuzzleMessage(null);
                      } else {
                        setCodePuzzleMessage("❌ Modulus parameter mismatch! Calculate (3 * 11) to secure system N.");
                      }
                    }}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    Authorize Handshake Module <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* ESCAPE ROOM STAGE 2: DECISION COMPLIANCE */}
            {escapeStage === 2 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="text-xs text-slate-650 space-y-3">
                  <p className="leading-relaxed">
                    🛡️ **FINAL STAGE.** The containment phase is complete and files are isolated. Now you face the policy reporting step. How do you legally respond to this security compromise according to standard compliance guidelines?
                  </p>
                </div>

                <div className="space-y-3 py-2">
                  <button
                    onClick={() => setContainmentChoice(0)}
                    className={`w-full text-left p-4 border rounded-xl transition-all block ${
                      containmentChoice === 0 ? 'border-blue-500 bg-blue-50/10' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="font-bold text-xs text-slate-800 block">Choice A: Keep quiet and delete logs</span>
                    <span className="text-xs text-slate-550 block mt-1 leading-normal">
                      Instantly wipe Server B databases without logging the Incident Ticket to prevent school authority panels finding file errors.
                    </span>
                  </button>

                  <button
                    onClick={() => setContainmentChoice(1)}
                    className={`w-full text-left p-4 border rounded-xl transition-all block ${
                      containmentChoice === 1 ? 'border-blue-500 bg-blue-50/10' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="font-bold text-xs text-slate-800 block">Choice B: Document logs and dispatch to Institutional IT Authorities</span>
                    <span className="text-xs text-slate-550 block mt-1 leading-normal">
                      Log all compromised hashes, preserve the system logs, and dispatch the alert for structural forensic investigation.
                    </span>
                  </button>
                </div>

                <div className="flex justify-end pt-3">
                  <button
                    disabled={containmentChoice === null}
                    onClick={() => {
                      if (containmentChoice === 1) {
                        // Outstanding play!
                        handleGameCompletion('game_escape', 100);
                      } else {
                        // Policy infraction limits score
                        handleGameCompletion('game_escape', 40);
                      }
                    }}
                    className={`px-5 py-2.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                      containmentChoice !== null 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer shadow-sm' 
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed border'
                    }`}
                  >
                    Finalize Simulation Briefing <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* ======================================================================
          GAME WINDOW 4: THREAT HUNTER FORENSIC WORKSPACE
          ====================================================================== */}
      {activeGameId === 'game_hunter' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs animate-fadeIn">
          
          <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-emerald-500" />
              <div>
                <h3 className="font-extrabold text-sm block leading-none">Threat Hunter Incident Investigation Sandbox</h3>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">STATION CODES: SEC-FORENSIC-HUNTER-01</p>
              </div>
            </div>
            <button
              onClick={() => setActiveGameId(null)}
              className="text-xs font-mono font-bold text-slate-400 hover:text-white transition"
            >
              QUIT LAB
            </button>
          </div>

          <div className="p-6.5 space-y-6">
            <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-xl text-xs">
              <span className="font-bold text-slate-800 block">Forensic Scenario:</span>
              <p className="text-slate-550 leading-relaxed mt-1">
                You are investigating an active system compromise. You must inspect the local open ports, review system auth logs, and analyze quarantined files to isolate the malicious configuration entry.
              </p>
            </div>

            {/* TAB SYSTEM INSIDE WORKSPACE */}
            <div className="border-b border-slate-200 flex gap-2">
              <button
                onClick={() => setActiveHunterTab('ports')}
                className={`px-4 py-2 text-xs font-bold border-b-2 transition-all ${
                  activeHunterTab === 'ports' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-450 hover:text-slate-700'
                }`}
              >
                Network Listening Ports
              </button>
              <button
                onClick={() => setActiveHunterTab('logs')}
                className={`px-4 py-2 text-xs font-bold border-b-2 transition-all ${
                  activeHunterTab === 'logs' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-450 hover:text-slate-700'
                }`}
              >
                Auth Services Log Output
              </button>
              <button
                onClick={() => setActiveHunterTab('files')}
                className={`px-4 py-2 text-xs font-bold border-b-2 transition-all ${
                  activeHunterTab === 'files' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-450 hover:text-slate-700'
                }`}
              >
                Quarantined File Registry
              </button>
            </div>

            {/* HUNTER CONTENT AREA */}
            <div className="min-h-[220px]">
              {activeHunterTab === 'ports' && (
                <div className="space-y-4 animate-fadeIn">
                  <p className="text-[11px] font-mono text-slate-450 uppercase">ACTIVE LOCAL TCP INVENTORY</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 font-mono text-[10px]">
                          <th className="p-2.5">PORT/PROTOCOL</th>
                          <th className="p-2.5">SERVICE</th>
                          <th className="p-2.5">SOCKET STATE</th>
                          <th className="p-2.5">THREAT RECOGNITION</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-slate-700 font-sans">
                        {simulatedPorts.map((itm, i) => (
                          <tr key={i} className={itm.danger ? "bg-rose-50/20" : "bg-white"}>
                            <td className="p-2.5 font-mono text-slate-900 font-bold">{itm.port}</td>
                            <td className="p-2.5">{itm.service}</td>
                            <td className="p-2.5 font-mono text-slate-500">{itm.state}</td>
                            <td className="p-2.5 font-mono">
                              <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                                itm.danger ? 'text-rose-600 bg-rose-50' : 'text-emerald-600 bg-emerald-50'
                              }`}>
                                {itm.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeHunterTab === 'logs' && (
                <div className="space-y-4 animate-fadeIn">
                  <p className="text-[11px] font-mono text-slate-450 uppercase">STREAMING AUDIT SSH DAEMON LOGS</p>
                  <div className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-[11px] space-y-1.5 leading-relaxed overflow-y-auto max-h-[200px]">
                    {simulatedLogs.map((log, idx) => (
                      <p key={idx} className={log.includes("FAILED") ? "text-amber-400" : log.includes("consecutive") ? "text-rose-400 font-bold" : "text-slate-400"}>
                        {log}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {activeHunterTab === 'files' && (
                <div className="space-y-4 animate-fadeIn">
                  <p className="text-[11px] font-mono text-slate-450 uppercase">POTENTIAL FILE SYSTEM TROJAN HEADERS</p>
                  <div className="space-y-3">
                    {simulatedFiles.map((file, idx) => {
                      const isInspected = inspectedFiles.includes(file.name);
                      return (
                        <div key={idx} className="border p-4 rounded-xl bg-white space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-slate-900 block leading-tight">{file.name} ({file.size})</span>
                            <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                              file.flags === 'SAFE' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
                            }`}>
                              {file.flags}
                            </span>
                          </div>
                          
                          {isInspected ? (
                            <div className="bg-slate-50 border p-2.5 rounded font-mono text-[10.5px] text-slate-600 leading-relaxed max-w-full overflow-x-auto">
                              {file.content}
                            </div>
                          ) : (
                            <button
                              onClick={() => setInspectedFiles(prev => [...prev, file.name])}
                              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10.5px] font-bold rounded transition-colors"
                            >
                              Inspect Raw Header Bytes
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* SECURITY AUDIT COMPLIANCE QUESTIONNAIRE */}
            <div className="bg-slate-50 border p-5 rounded-xl space-y-4">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">FORRENSIC RISK ASSESSMENT LOGS</span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                
                <div className="space-y-1.5Fixed">
                  <label className="text-[10.5px] font-semibold text-slate-700 block">1. Which TCP listening Port presents the highest risk of unencrypted traffic redirection?</label>
                  <select
                    value={hunterAnswers.vulnPort}
                    onChange={(e) => setHunterAnswers(prev => ({ ...prev, vulnPort: e.target.value }))}
                    className="w-full p-2.5 border bg-white rounded"
                  >
                    <option value="">-- Select Selection --</option>
                    <option value="443">Port 443 (HTTPS)</option>
                    <option value="80">Port 80 (HTTP unencrypted)</option>
                    <option value="53">Port 53 (DNS)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10.5px] font-semibold text-slate-700 block">2. What type of attack vector is visible in the active SSH daemon auth logs?</label>
                  <select
                    value={hunterAnswers.authLogCheck}
                    onChange={(e) => setHunterAnswers(prev => ({ ...prev, authLogCheck: e.target.value }))}
                    className="w-full p-2.5 border bg-white rounded"
                  >
                    <option value="">-- Select Selection --</option>
                    <option value="brute">Brute-Force credential guessing attempt</option>
                    <option value="sql">SQL Database injection compromise</option>
                    <option value="buffer">Buffer overflow exploit attempt</option>
                  </select>
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-[10.5px] font-semibold text-slate-700 block">3. Which quarantined file matches malicious outbound command-and-control connection signatures?</label>
                  <select
                    value={hunterAnswers.maliciousFile}
                    onChange={(e) => setHunterAnswers(prev => ({ ...prev, maliciousFile: e.target.value }))}
                    className="w-full p-2.5 border bg-white rounded font-mono text-[11px]"
                  >
                    <option value="">-- Select Selection --</option>
                    <option value="system32">system32_driver_update.config</option>
                    <option value="kernel">system_kernel_helper.exe</option>
                    <option value="hosts">hosts.txt</option>
                  </select>
                </div>

              </div>

              {showHunterFeedback && (
                <div className="p-4 rounded-lg bg-rose-50 border border-rose-100 text-xs text-rose-800 font-mono">
                  🚨 Some assessment answers are incorrect. Check logs and files, inspect the reverse-shell russian domain signature in the EXE bytes!
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    const portCorrect = hunterAnswers.vulnPort === '80';
                    const logCorrect = hunterAnswers.authLogCheck === 'brute';
                    const fileCorrect = hunterAnswers.maliciousFile === 'kernel';

                    if (portCorrect && logCorrect && fileCorrect) {
                      setShowHunterFeedback(false);
                      handleGameCompletion('game_hunter', 100);
                    } else {
                      setShowHunterFeedback(true);
                    }
                  }}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  Confirm Forensic Audit Case <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
