import React, { useState, useMemo } from 'react';
import { SimulatedUser } from '../types';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { 
  Award, 
  BookOpen, 
  Download, 
  Eye, 
  HelpCircle, 
  Gamepad2, 
  Sparkles, 
  CheckCircle, 
  Clock, 
  UserCheck, 
  ShieldAlert, 
  KeyRound, 
  MailWarning, 
  Bug, 
  Lock, 
  Bot,
  Search,
  Printer,
  ChevronRight,
  ArrowUpDown,
  Shield,
  FileCheck
} from 'lucide-react';

interface RewardsTabProps {
  user: SimulatedUser;
  completedStories: string[];
  completedQuizzes: string[];
  completedGames: string[];
  onUpdateUser: (fields: Partial<SimulatedUser>) => void;
  onNavigateToTab?: (tab: string) => void;
}

// 5-level pathway interface
interface LevelMilestone {
  level: number;
  name: string;
  minXp: number;
  maxXp: number;
  description: string;
}

const LEVELS: LevelMilestone[] = [
  { level: 1, name: 'Cyber Newbie', minXp: 0, maxXp: 199, description: 'Starting the cyber-awareness journey, learning basic digital hygiene.' },
  { level: 2, name: 'Cyber Explorer', minXp: 200, maxXp: 499, description: 'Expanding knowledge to firewall rules, basic cryptography, and web threat mitigation.' },
  { level: 3, name: 'Cyber Defender', minXp: 500, maxXp: 999, description: 'Actively defending virtual systems, inspecting packet flows, and mastering network configurations.' },
  { level: 4, name: 'Cyber Guardian', minXp: 1000, maxXp: 1999, description: 'Analyzing log anomalies, solving complex web injection challenges, and auditing database security.' },
  { level: 5, name: 'Cyber Master', minXp: 2000, maxXp: 99999, description: 'Full professional security competency, leading peer learning boards, and holding highest-tier technical credentials.' }
];

// Credential interface for the complete Credentials Library
interface CredentialItem {
  id: string;
  title: string;
  type: 'Certificate' | 'Badge' | 'Milestone';
  description: string;
  issueDate: string;
  credentialId: string;
  verificationId: string;
  branding: {
    logo: React.ElementType;
    organization: string;
    signatures: string[];
    watermark: string;
  };
  details: string;
  isUnlocked: boolean;
  minXpReq?: number;
  badgeId?: string;
}

export default function RewardsTab({ 
  user, 
  completedStories, 
  completedQuizzes, 
  completedGames, 
  onUpdateUser,
  onNavigateToTab 
}: RewardsTabProps) {
  const [selectedCred, setSelectedCred] = useState<CredentialItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // Search, Filter, Sort state for Credentials Library
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Certificate' | 'Badge' | 'Milestone'>('All');
  const [sortBy, setSortBy] = useState<'dateDesc' | 'dateAsc' | 'titleAz'>('dateDesc');

  // Experience timeline / transcript logs list
  const [timeline, setTimeline] = useState<Array<{
    id: string;
    activity: string;
    xpEarned: number;
    timestamp: string;
    category: 'story' | 'quiz' | 'game' | 'login' | 'ai' | 'milestone';
  }>>([
    { id: 'init-onboard', activity: 'Secured account and onboarded learning preferences', xpEarned: 50, timestamp: '2026-06-18 09:12 AM', category: 'milestone' },
    { id: 'init-login', activity: 'Daily learning streak continued online', xpEarned: 5, timestamp: '2026-06-18 10:15 AM', category: 'login' },
    { id: 'init-ai', activity: 'Consulted virtual AI mentor on cryptographic keys exchange', xpEarned: 5, timestamp: '2026-06-18 10:30 AM', category: 'ai' }
  ]);

  // Current level lookup
  const currentLevelInfo = LEVELS.find(l => user.xpPoints >= l.minXp && user.xpPoints <= l.maxXp) || LEVELS[0];
  const nextLevelInfo = LEVELS.find(l => l.level === currentLevelInfo.level + 1) || null;

  // Calculate XP ratio
  const xpNeededForCurrent = currentLevelInfo.minXp;
  const xpNeededForNext = nextLevelInfo ? nextLevelInfo.minXp : currentLevelInfo.maxXp;
  const levelRelativeXp = user.xpPoints - xpNeededForCurrent;
  const levelMaxRelativeXp = xpNeededForNext - xpNeededForCurrent;
  const levelProgressPercent = nextLevelInfo 
    ? Math.min(100, Math.max(0, (levelRelativeXp / levelMaxRelativeXp) * 100))
    : 100;

  // Compute dynamic credential list in sync with actual user achievements and XP points
  const credentialsList = useMemo<CredentialItem[]>(() => {
    return [
      {
        id: 'CERT-FND-101',
        title: 'Foundational Cyber Awareness',
        type: 'Certificate',
        description: 'NIST Standards & Digital Hygiene Track',
        issueDate: '2026-06-18',
        credentialId: 'CS-FND-9201A',
        verificationId: 'VER-9201A-8F',
        branding: {
          logo: Shield,
          organization: 'CyberSimulator Academy',
          signatures: ['Dr. Arthur Vance (Academic Chair)', 'Aline Reynolds (Director of Security)'],
          watermark: 'NIST Framework Compliance'
        },
        details: 'Demonstrated proficiency in configuring student cyber hygiene standards, diagnosing baseline lateral threat risks, and auditing secure digital configurations.',
        isUnlocked: user.xpPoints >= 50,
        minXpReq: 50
      },
      {
        id: 'CERT-SEC-202',
        title: 'Network Defense & Security Practitioner',
        type: 'Certificate',
        description: 'Stateful Firewall Inspection & Port Mapping',
        issueDate: '2026-06-20',
        credentialId: 'CS-NET-4029D',
        verificationId: 'VER-4029D-3C',
        branding: {
          logo: ShieldCheck,
          organization: 'SPARC Defense Center',
          signatures: ['Sarah Jenkins (Security Auditor)', 'Marcus Finch (Network Principal)'],
          watermark: 'OWASP / NIST Core mapping'
        },
        details: 'Evaluated packet inspection list, successfully built stateful firewall regulations, and restricted unauthorized ports under intensive simulated network stress.',
        isUnlocked: user.xpPoints >= 200,
        minXpReq: 200
      },
      {
        id: 'CERT-CRY-303',
        title: 'Cryptographic & OWASP Threat Assessor',
        type: 'Certificate',
        description: 'Asymmetric Handshakes & Web Injection Assessment',
        issueDate: '2026-06-22',
        credentialId: 'CS-CRY-38B9F',
        verificationId: 'VER-38B9F-7D',
        branding: {
          logo: Lock,
          organization: 'Global Security Guild',
          signatures: ['Tariq Al-Fayed (Cryptographer)', 'Elena Rostova (Incident Director)'],
          watermark: 'Advanced Cryptographic Key Standards'
        },
        details: 'Demonstrated complete conceptual mastery of RSA/ECC public-private key exchanges, secure session hashing, database protection parameters, and OWASP web injection safety.',
        isUnlocked: user.xpPoints >= 500,
        minXpReq: 500
      },
      {
        id: 'Phishing Detective',
        title: 'Phishing Detective Credential',
        type: 'Badge',
        description: 'Rogue Verification Domain Inspection Specialist',
        issueDate: '2026-06-19',
        credentialId: 'CS-BDG-PHISH',
        verificationId: 'VER-PHISH-01',
        branding: {
          logo: MailWarning,
          organization: 'CyberSimulator Academy',
          signatures: ['Aline Reynolds (Director of Security)'],
          watermark: 'Anti-Social Engineering'
        },
        details: 'Secured deep skill indicators for analyzing deceptive email headers, verifying rogue verification portals, and identifying state-sponsored spear-phishing pretexting campaigns.',
        isUnlocked: user.badges.includes('Phishing Detective'),
        badgeId: 'Phishing Detective'
      },
      {
        id: 'Password Protector',
        title: 'Password Protector Credential',
        type: 'Badge',
        description: 'Entropy & MFA Security Specialist',
        issueDate: '2026-06-19',
        credentialId: 'CS-BDG-PASS',
        verificationId: 'VER-PASS-02',
        branding: {
          logo: Lock,
          organization: 'CyberSimulator Academy',
          signatures: ['Aline Reynolds (Director of Security)'],
          watermark: 'Entropy Calibration'
        },
        details: 'Unlocked for configuring strong multi-word passphrases matching 16+ character high-entropy requirements and implementing multi-factor verification keys.',
        isUnlocked: user.badges.includes('Password Protector'),
        badgeId: 'Password Protector'
      },
      {
        id: 'Privacy Champion',
        title: 'Privacy Champion Credential',
        type: 'Badge',
        description: 'PII Data Sealing & Leakage Auditor',
        issueDate: '2026-06-21',
        credentialId: 'CS-BDG-PRIV',
        verificationId: 'VER-PRIV-03',
        branding: {
          logo: Bug,
          organization: 'CyberSimulator Academy',
          signatures: ['Dr. Arthur Vance (Academic Chair)'],
          watermark: 'PII Protection'
        },
        details: 'Recognized for successfully auditing dynamic data leakage paths, managing personally identifiable details, and configuring strict server privacy settings.',
        isUnlocked: user.badges.includes('Privacy Champion'),
        badgeId: 'Privacy Champion'
      },
      {
        id: 'Cyber Explorer',
        title: 'Cyber Explorer Credential',
        type: 'Badge',
        description: 'Foundational Syllabus Mapping Accomplishment',
        issueDate: '2026-06-18',
        credentialId: 'CS-BDG-EXPL',
        verificationId: 'VER-EXPL-04',
        branding: {
          logo: KeyRound,
          organization: 'CyberSimulator Academy',
          signatures: ['Dr. Arthur Vance (Academic Chair)'],
          watermark: 'Syllabus Onboard'
        },
        details: 'Demonstrated proactive education mapping by completing user profile setup, preference onboarding, and initial interactive training modules.',
        isUnlocked: user.badges.includes('Cyber Explorer'),
        badgeId: 'Cyber Explorer'
      },
      {
        id: 'Quiz Master',
        title: 'Quiz Master Credential',
        type: 'Badge',
        description: 'Perfect Domain Evaluation Distinction',
        issueDate: '2026-06-20',
        credentialId: 'CS-BDG-QUIZ',
        verificationId: 'VER-QUIZ-05',
        branding: {
          logo: HelpCircle,
          organization: 'CyberSimulator Academy',
          signatures: ['Dr. Arthur Vance (Academic Chair)'],
          watermark: 'Perfect Academic Matrix'
        },
        details: 'Awarded for securing 100% scores in official cybersecurity diagnostics, showing immediate cognitive understanding of technical defense protocols.',
        isUnlocked: user.badges.includes('Quiz Master'),
        badgeId: 'Quiz Master'
      },
      {
        id: 'Threat Hunter',
        title: 'Threat Hunter Credential',
        type: 'Badge',
        description: 'Active Firewall Configuration & Deflector',
        issueDate: '2026-06-21',
        credentialId: 'CS-BDG-HUNT',
        verificationId: 'VER-HUNT-07',
        branding: {
          logo: ShieldAlert,
          organization: 'SPARC Defense Center',
          signatures: ['Marcus Finch (Network Principal)'],
          watermark: 'Intrusion Deflection'
        },
        details: 'Successfully scanned live packet streams, intercepted malicious connection handshakes, and correctly constructed stateful IP filter policies.',
        isUnlocked: user.badges.includes('Threat Hunter'),
        badgeId: 'Threat Hunter'
      },
      {
        id: 'Onboarded Cadet',
        title: 'Onboarded Cadet Distinction',
        type: 'Milestone',
        description: 'Initial Cyber Academy Orientation',
        issueDate: '2026-06-18',
        credentialId: 'CS-MIL-ONBD',
        verificationId: 'VER-ONBD-01',
        branding: {
          logo: Sparkles,
          organization: 'CyberSimulator Academy',
          signatures: ['Aline Reynolds (Director of Security)'],
          watermark: 'Academic Matriculation'
        },
        details: 'Completed complete student orientation, established the secure account profile and cryptographic user catalog credentials.',
        isUnlocked: user.badges.includes('Onboarded Cadet'),
        badgeId: 'Onboarded Cadet'
      },
      {
        id: 'Consistency Specialist',
        title: 'Consistency Specialist Milestone',
        type: 'Milestone',
        description: 'Continuous 7-Day learning achievement',
        issueDate: '2026-06-22',
        credentialId: 'CS-MIL-STK7',
        verificationId: 'VER-STK7-02',
        branding: {
          logo: Award,
          organization: 'CyberSimulator Academy',
          signatures: ['Dr. Arthur Vance (Academic Chair)'],
          watermark: 'Streak multiplier active'
        },
        details: 'Consistently logged into active learning streams for 7 consecutive days, securing information retrieval and memory pathways.',
        isUnlocked: user.badges.some(b => ['Consistency Specialist', 'Streak Master: Day 7', 'Claimed: Day-7-Streak'].includes(b)),
        badgeId: 'Consistency Specialist'
      },
      {
        id: 'Defensive Consistency Certificate',
        title: 'Defensive Consistency Certificate',
        type: 'Milestone',
        description: 'Continuous 30-Day milestone achievement',
        issueDate: '2026-06-22',
        credentialId: 'CS-MIL-STK30',
        verificationId: 'VER-STK30-03',
        branding: {
          logo: Award,
          organization: 'SPARC Defense Center',
          signatures: ['Dr. Arthur Vance (Academic Chair)', 'Aline Reynolds (Director of Security)'],
          watermark: '30 consecutive sessions verified'
        },
        details: 'Demonstrated outstanding academic endurance by sustaining continuous daily studies for 30 consecutive days, setting highest student standards.',
        isUnlocked: user.badges.some(b => ['Defensive Consistency Certificate', 'Streak Master: Day 30', 'Claimed: Day-30-Streak'].includes(b)),
        badgeId: 'Defensive Consistency Certificate'
      },
      {
        id: 'SPARC Mentor Companion VIP',
        title: 'SPARC Mentor Companion VIP',
        type: 'Milestone',
        description: 'Continuous 60-Day excellence award',
        issueDate: '2026-06-23',
        credentialId: 'CS-MIL-STK60',
        verificationId: 'VER-STK60-04',
        branding: {
          logo: Bot,
          organization: 'SPARC Defense Center',
          signatures: ['Sarah Jenkins (Security Auditor)', 'Marcus Finch (Network Principal)'],
          watermark: '60 consecutive sessions verified'
        },
        details: 'Secured peak honors with a 60-day continuous study cycle, granting exclusive full direct access privileges to senior research faculty and advanced companion resources.',
        isUnlocked: user.badges.some(b => ['SPARC Mentor Companion VIP', 'Streak Master: Day 60', 'Claimed: Day-60-Streak'].includes(b)),
        badgeId: 'SPARC Mentor Companion VIP'
      }
    ];
  }, [user.xpPoints, user.badges]);

  // Handle XP simulate inputs and sync credential tables
  const triggerXpEarning = (
    activity: string, 
    xp: number, 
    category: 'story' | 'quiz' | 'game' | 'login' | 'ai' | 'milestone',
    forcedBadge?: string
  ) => {
    const timeString = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setTimeline(prev => [
      {
        id: Math.random().toString(),
        activity,
        xpEarned: xp,
        timestamp: timeString,
        category
      },
      ...prev
    ]);

    let newBadges = [...user.badges];
    if (forcedBadge && !newBadges.includes(forcedBadge)) {
      newBadges.push(forcedBadge);
      setActionMessage(`🎉 Congratulations! You earned +${xp} XP and unlocked the "${forcedBadge}" credential!`);
    } else {
      setActionMessage(`✓ Logged activity: ${activity}. Earned +${xp} XP.`);
    }

    onUpdateUser({
      xpPoints: user.xpPoints + xp,
      badges: newBadges
    });

    setTimeout(() => {
      setActionMessage(null);
    }, 5000);
  };

  // Professional pdf generation using html2canvas and jsPDF offscreen
  const downloadCredentialPDF = async (item: CredentialItem) => {
    setActionMessage(`Transmitting secure verified PDF document for "${item.title}"...`);
    
    const renderNode = document.createElement('div');
    renderNode.style.position = 'absolute';
    renderNode.style.left = '-9999px';
    renderNode.style.top = '-9999px';
    renderNode.style.width = '1050px';
    renderNode.style.height = '740px';
    renderNode.style.boxSizing = 'border-box';
    renderNode.style.padding = '35px';
    renderNode.style.background = '#050816';
    renderNode.style.color = '#ffffff';
    
    renderNode.innerHTML = `
      <div style="border: 15px double #00E5FF; padding: 40px; text-align: center; font-family: 'Space Grotesk', 'Inter', system-ui, sans-serif; background: #0B1120; color: #ffffff; width: 100%; height: 100%; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; position: relative; border-radius: 12px; opacity: 1; filter: none; backdrop-filter: none;">
        <!-- Watermark text in background -->
        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-25deg); font-size: 55px; font-weight: 900; color: rgba(0, 229, 255, 0.02); text-transform: uppercase; white-space: nowrap; pointer-events: none; width: 100%; text-align: center; font-family: monospace;">
          ${item.branding?.watermark || 'SPARC ACCREDITED'}
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid rgba(0, 229, 255, 0.15); padding-bottom: 15px;">
          <div style="text-align: left;">
            <p style="font-size: 11px; font-weight: 800; color: #22D3EE; font-family: monospace; letter-spacing: 2px; margin: 0; text-transform: uppercase;">
              ${item.branding?.organization || 'CYBERSIMULATOR ACADEMY'}
            </p>
            <p style="font-size: 13px; font-weight: 700; color: #ffffff; margin: 2px 0 0 0;">OFFICIAL MERIT COMPLIANCE CREDENTIAL</p>
          </div>
          <div style="background: rgba(0, 229, 255, 0.1); color: #00E5FF; padding: 7px 14px; font-size: 10px; font-weight: 800; font-family: monospace; border-radius: 4px; border: 1px solid rgba(0, 229, 255, 0.3);">
            ID: ${item.credentialId || 'N/A'}
          </div>
        </div>

        <div style="margin: 25px 0;">
          <div style="color: #22D3EE; font-size: 11px; font-weight: 800; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 5px;">STUDENT RECOGNITION PORTFOLIO</div>
          <h1 style="font-size: 28px; font-weight: 800; color: #ffffff; margin: 0; font-family: 'Space Grotesk', sans-serif; letter-spacing: -0.5px; text-transform: uppercase;">
            ${item.title || 'Academic Credential'}
          </h1>
          <p style="font-size: 12px; color: #94A3B8; font-style: italic; margin: 6px 0 20px 0;">
            ${item.description || 'Verified academic development milestone.'}
          </p>

          <p style="font-size: 12px; color: #94A3B8; margin: 0;">This official academic board hereby verifies and awards to</p>
          <p style="font-size: 24px; font-weight: 800; color: #ffffff; border-bottom: 2.5px solid #00E5FF; display: inline-block; padding: 4px 45px; margin: 10px 0; font-family: system-ui;">
            ${user.fullName || 'Verified Cadet'}
          </p>

          <div style="margin-top: 5px;">
            <span style="font-size: 11.5px; color: #22D3EE; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; font-family: monospace;">
              ${item.type || 'QUALIFICATION'} &mdash; LEVEL SECURED
            </span>
          </div>

          <p style="font-size: 12px; color: #ffffff; max-width: 650px; margin: 15px auto; line-height: 1.6; font-style: normal; padding: 12px; background: rgba(0, 229, 255, 0.05); border: 1px solid rgba(0, 229, 255, 0.15); border-radius: 6px; font-family: sans-serif;">
            ${item.details || 'Successfully satisfied all academic training criteria.'}
          </p>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 20px; font-family: monospace; font-size: 10px; color: #94A3B8;">
          <div style="text-align: left;">
            <p style="margin: 0; font-size: 7.5px; font-weight: bold; color: #94a3b8; text-transform: uppercase;">ACCREDITATION BODY</p>
            <p style="margin: 3px 0 0 0; font-weight: bold; color: #ffffff; font-size: 10.5px;">${item.branding?.organization || 'SPARC ACCREDITED'}</p>
          </div>
          <div style="text-align: center;">
            <p style="margin: 0 0 4px 0; font-style: italic; font-size: 12px; font-family: serif; color: #38BDF8;">
              ${item.branding?.signatures?.[0] || 'Academic Registrar'}
            </p>
            <div style="border-top: 1px dashed rgba(255, 255, 255, 0.15); padding-top: 4px; font-size: 8px; font-weight: bold; width: 150px; margin: 0 auto; text-transform: uppercase; color: #94a3b8;">
              Authorized Registrar Signature
            </div>
          </div>
          <div style="text-align: right;">
            <p style="margin: 0; font-size: 7.5px; font-weight: bold; color: #94a3b8; text-transform: uppercase;">VERIFICATION KEYHASH</p>
            <p style="margin: 3px 0 0 0; font-weight: bold; color: #22D3EE; font-size: 10.5px;">#${item.verificationId || 'NONE'}</p>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(renderNode);
    
    try {
      const canvas = await html2canvas(renderNode, {
        scale: 2.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#050816'
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4');
      pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
      pdf.save(`${item.title.replace(/\s+/g, '_')}_Verified.pdf`);
      setActionMessage(`✓ PDF Generated! Academic transmittal downloaded as ${item.title.replace(/\s+/g, '_')}_Verified.pdf.`);
    } catch (err) {
      console.error(err);
      setActionMessage(`✕ Error rendering PDF canvas metadata.`);
    } finally {
      document.body.removeChild(renderNode);
      setTimeout(() => setActionMessage(null), 4000);
    }
  };

  // Handle direct printing optimized layout
  const printCredential = (item: CredentialItem) => {
    setSelectedCred(item);
    setTimeout(() => {
      window.print();
    }, 200);
  };

  const copyCredId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter and sort the complete credentials library dynamically
  const filteredCredentials = useMemo(() => {
    return credentialsList
      .filter(item => {
        // Search query filter
        const matchSearch = 
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.credentialId.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Tab type filter
        if (activeFilter === 'All') return matchSearch;
        return item.type === activeFilter && matchSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'dateDesc') {
          return new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime();
        }
        if (sortBy === 'dateAsc') {
          return new Date(a.issueDate).getTime() - new Date(b.issueDate).getTime();
        }
        if (sortBy === 'titleAz') {
          return a.title.localeCompare(b.title);
        }
        return 0;
      });
  }, [credentialsList, searchQuery, activeFilter, sortBy]);

  return (
    <div className="space-y-8 animate-fadeIn text-slate-100 pb-12">
      {/* 1. Page Intro Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6.5 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4 no-print">
        <div>
          <span className="text-[10px] text-cyan-400 font-extrabold tracking-widest block uppercase">// CREDENTIALS_OFFICIAL_TRANSMITTAL</span>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Academic Credential & Milestone Gallery</h2>
          <p className="text-xs text-slate-400 leading-relaxed mt-1 max-w-2xl font-sans">
            Monitor experience points (XP) accumulated, earn NIST-complying level achievements, inspect certifiable digital credentials, and export verified transmittals in A4 formats.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-slate-100 border border-slate-200 rounded-xl p-3 px-4 shrink-0">
          <Award className="w-5.5 h-5.5 text-cyan-400" />
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase">Student Level</span>
            <span className="text-sm font-extrabold text-slate-100 font-sans block">{currentLevelInfo.name}</span>
          </div>
        </div>
      </div>

      {actionMessage && (
        <div id="rewards_notification" className="p-3.5 bg-cyan-950/40 border border-cyan-555 border-cyan-500/35 rounded-lg text-cyan-400 text-xs font-semibold animate-fadeIn shadow-xs flex items-center gap-2.5 no-print">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* 2. XP & Pathway Level Progress Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 no-print">
        
        {/* Left Card: Quick XP Status Gauge */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">XP Accumulation Progress</span>
                <h3 className="text-xl font-bold text-slate-100 mt-0.5 uppercase tracking-wide">Academic Track Milestones</h3>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-cyan-400 font-mono">{user.xpPoints}</span>
                <span className="text-xs text-slate-400 font-bold font-mono"> total XP</span>
              </div>
            </div>

            {/* Custom styled education progress bar */}
            <div className="mt-5 space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span className="font-semibold">{currentLevelInfo.name} (Lvl {currentLevelInfo.level})</span>
                {nextLevelInfo ? (
                  <span className="font-mono text-slate-500 font-medium">
                    {user.xpPoints} / {nextLevelInfo.minXp} XP to {nextLevelInfo.name}
                  </span>
                ) : (
                  <span className="font-bold text-emerald-400 uppercase font-mono">Maximum Level Achieved</span>
                )}
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-white/10 p-0.5">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-500 shadow-xs" 
                  style={{ width: `${levelProgressPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400 italic mt-1 font-sans">{currentLevelInfo.description}</p>
            </div>
          </div>

          {/* Earning Guidelines / Simulation Lab (XP Action Simulator) */}
          <div className="border-t border-white/10 pt-4.5">
            <span className="text-[9px] font-mono font-bold text-cyan-400 block uppercase mb-3">// XP Action Simulator (Credential Unlock Lab)</span>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              <button 
                onClick={() => triggerXpEarning('Completed suspicious email detection scenario', 10, 'story', 'Phishing Detective')}
                className="p-2.5 bg-[#070a13] hover:bg-cyan-950/15 border border-white/10 hover:border-cyan-500/25 rounded-lg text-left transition text-[11px] group cursor-pointer"
              >
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="font-bold text-slate-300">Complete Story</span>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold shrink-0">+10 XP</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate font-sans">Social engineering study</p>
              </button>
              <button 
                onClick={() => triggerXpEarning('Finished cryptography domain diagnostic', 20, 'quiz', 'Cyber Explorer')}
                className="p-2.5 bg-[#070a13] hover:bg-cyan-950/15 border border-white/10 hover:border-cyan-500/25 rounded-lg text-left transition text-[11px] group cursor-pointer"
              >
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="font-bold text-slate-300">Finish Quiz</span>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold shrink-0">+20 XP</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate font-sans">Academic quiz modules</p>
              </button>
              <button 
                onClick={() => triggerXpEarning('Achieved perfect 100% on password security assessment', 30, 'quiz', 'Password Protector')}
                className="p-2.5 bg-[#070a13] hover:bg-cyan-950/15 border border-white/10 hover:border-cyan-500/25 rounded-lg text-left transition text-[11px] group cursor-pointer"
              >
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="font-bold text-slate-300">Perfect Quiz Score</span>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold shrink-0">+30 XP</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate font-sans">Score 100% test</p>
              </button>
              <button 
                onClick={() => triggerXpEarning('Completed interactive firewall game levels', 15, 'game', 'Threat Hunter')}
                className="p-2.5 bg-[#070a13] hover:bg-cyan-950/15 border border-white/10 hover:border-cyan-500/25 rounded-lg text-left transition text-[11px] group cursor-pointer"
              >
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="font-bold text-slate-300">Complete Game Lab</span>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold shrink-0">+15 XP</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate font-sans">Simulation firewall</p>
              </button>
              <button 
                onClick={() => triggerXpEarning('Daily login attendance verified', 5, 'login')}
                className="p-2.5 bg-[#070a13] hover:bg-cyan-950/15 border border-white/10 hover:border-cyan-500/25 rounded-lg text-left transition text-[11px] group cursor-pointer"
              >
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="font-bold text-slate-300">Daily Attendance</span>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold shrink-0">+5 XP</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate font-sans">Claim daily reward</p>
              </button>
              <button 
                onClick={() => triggerXpEarning('Consulted AI Companion on web injections', 5, 'ai')}
                className="p-2.5 bg-[#070a13] hover:bg-cyan-950/15 border border-white/10 hover:border-cyan-500/25 rounded-lg text-left transition text-[11px] group cursor-pointer"
              >
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="font-bold text-slate-300">AI Mentor session</span>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold shrink-0">+5 XP</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate font-sans">Consult digital helper</p>
              </button>
            </div>
          </div>

        </div>

        {/* Right Card: Full 5-Level Pathway Overview */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="border-b border-white/10 pb-3 mb-4 flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider">// Academy Pathways</h4>
            <span className="text-[9px] font-mono text-cyan-400 uppercase font-bold">NIST schema</span>
          </div>

          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {LEVELS.map((lvl) => {
              const minActive = user.xpPoints >= lvl.minXp;
              const maxActive = user.xpPoints > lvl.maxXp;
              const isCurrent = minActive && !maxActive;
              
              return (
                <div 
                  key={lvl.level}
                  className={`p-3 rounded-lg border text-xs transition duration-150 relative ${
                    isCurrent 
                      ? 'bg-cyan-950/20 border-cyan-400 shadow-3xs'
                      : minActive
                        ? 'bg-[#070a13] border-white/10 opacity-75'
                        : 'bg-transparent border-white/5 opacity-40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-[10px] text-slate-500">LEVEL {lvl.level}</span>
                    {isCurrent && (
                      <span className="text-[9px] font-mono uppercase bg-cyan-400 text-black font-extrabold px-1.5 py-0.5 rounded leading-none shrink-0 tracking-wider">
                        Active Step
                      </span>
                    )}
                    {minActive && !isCurrent && (
                      <span className="text-[9px] font-mono uppercase bg-emerald-950/40 text-emerald-400 border border-emerald-500/30 font-bold px-1.5 py-0.5 rounded leading-none shrink-0">
                        Achieved
                      </span>
                    )}
                  </div>
                  <h5 className="font-bold text-slate-200 mt-1 uppercase tracking-wide">{lvl.name}</h5>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-normal line-clamp-1 font-sans">{lvl.description}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* 3. DEDICATED SPECIALIZED CREDENTIALS LIBRARY */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6.5 shadow-xs relative overflow-hidden no-print">
        <div className="absolute top-0 right-0 w-32 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400" />
        
        {/* Library Info Block */}
        <div className="border-b border-white/10 pb-4.5 mb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-white uppercase tracking-wide">// CERTIFICATE & CREDENTIAL CATALOG</h3>
            <p className="text-xs text-slate-400 mt-0.5 font-sans">
              Search, filter, preview, and output your earned badges, academic certificates, and milestones. All actions are fully connected to your academy transmittal profile.
            </p>
          </div>
          <div className="flex items-center gap-2 border border-white/10 bg-[#070a13] rounded-lg px-3.5 py-1.5 text-xs font-mono">
            <FileCheck className="w-4 h-4 text-cyan-400" />
            <span className="font-bold">EARNED: {credentialsList.filter(c => c.isUnlocked).length} / {credentialsList.length}</span>
          </div>
        </div>

        {/* Search, Filters, and Sort Console */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
          {/* Search bar */}
          <div className="relative md:col-span-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Search by ID, name, details..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg text-xs"
            />
          </div>

          {/* Type Filter selector */}
          <div className="flex flex-wrap gap-1.5 md:col-span-4 justify-start">
            {(['All', 'Certificate', 'Badge', 'Milestone'] as const).map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition uppercase tracking-wider cursor-pointer ${
                  activeFilter === filter 
                    ? 'bg-cyan-400 text-black shadow-[0_0_8px_rgba(6,182,212,0.6)]' 
                    : 'bg-[#070a13] text-slate-400 border border-white/10 hover:border-cyan-500/20'
                }`}
              >
                {filter}s
              </button>
            ))}
          </div>

          {/* Sort bar toggle */}
          <div className="relative md:col-span-3 flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-455 text-slate-500 shrink-0" />
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="w-full py-2 px-3 text-xs rounded-lg cursor-pointer bg-[#070a13] border border-white/10 font-bold"
            >
              <option value="dateDesc">Date: Newest First</option>
              <option value="dateAsc">Date: Oldest First</option>
              <option value="titleAz">Alphabetical A-Z</option>
            </select>
          </div>
        </div>

        {/* Dynamic Credentials Directory Grid */}
        {filteredCredentials.length === 0 ? (
          <div className="text-center py-12 bg-[#070a13] border border-white/5 rounded-xl">
            <HelpCircle className="w-10 h-10 text-slate-600 mx-auto mb-2 animate-bounce" />
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">No credentials matching filter matches found</p>
            <p className="text-[11px] text-slate-500 font-sans mt-1">Acquire additional XP or unlock curriculum badges to populate your directory.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCredentials.map(cred => {
              const Icon = cred.branding.logo;
              return (
                <div
                  key={cred.credentialId}
                  className={`border rounded-xl p-5 flex flex-col justify-between min-h-[225px] transition-all relative overflow-hidden bg-slate-900 ${
                    cred.isUnlocked 
                      ? 'border-white/15 hover:border-cyan-400/40' 
                      : 'border-white/5 opacity-55 hover:opacity-70 bg-gradient-to-b from-[#0a0f1d] to-[#070a13]'
                  }`}
                >
                  {/* Decorative glowing overlay when unlocked */}
                  {cred.isUnlocked && (
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-400/5 to-transparent rounded-bl-full pointer-events-none" />
                  )}

                  {/* Header metadata row */}
                  <div>
                    <div className="flex justify-between items-start gap-2 border-b border-white/[0.06] pb-2">
                      <span className="text-[9px] font-mono text-slate-500 font-black tracking-widest">{cred.credentialId}</span>
                      <span className={`text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded leading-none border ${
                        cred.isUnlocked 
                          ? 'bg-cyan-950/40 text-cyan-400 border-cyan-400/35 shadow-[0_0_5px_rgba(6,182,212,0.2)]' 
                          : 'bg-slate-950 text-slate-500 border-white/10'
                      }`}>
                        {cred.isUnlocked ? 'SECURED ✓' : 'LOCKED ✕'}
                      </span>
                    </div>

                    {/* Logo + title row */}
                    <div className="flex items-start gap-3 mt-3.5">
                      <div className={`p-2 rounded-lg border shrink-0 ${
                        cred.isUnlocked 
                          ? 'bg-cyan-950/40 text-cyan-400 border-cyan-500/20' 
                          : 'bg-slate-950 text-slate-500 border-white/15'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[9px] font-mono font-extrabold text-cyan-400/80 block uppercase tracking-wider">{cred.type}</span>
                        <h4 className={`font-black text-sm uppercase tracking-wide truncate mt-0.5 ${cred.isUnlocked ? 'text-white' : 'text-slate-400'}`}>
                          {cred.title}
                        </h4>
                        <p className="text-[10px] text-slate-500 truncate mt-0.5 font-sans italic">{cred.description}</p>
                      </div>
                    </div>

                    {/* Details section */}
                    <p className="text-[11px] text-slate-450 leading-relaxed font-sans line-clamp-2 mt-3.5">
                      {cred.details}
                    </p>
                  </div>

                  {/* Actions footer row */}
                  <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between mt-4">
                    <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">{cred.issueDate}</span>
                    
                    {cred.isUnlocked ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedCred(cred)}
                          className="p-1 px-2 hover:bg-white/10 border border-white/10 text-slate-300 font-extrabold text-[9px] rounded uppercase tracking-wider transition flex items-center gap-1 cursor-pointer"
                          title="Preview transmittal details"
                        >
                          <Eye className="w-3 h-3 text-cyan-400" />
                          View
                        </button>
                        <button
                          onClick={() => printCredential(cred)}
                          className="p-1 px-2 hover:bg-white/10 border border-white/10 text-slate-300 font-extrabold text-[9px] rounded uppercase tracking-wider transition flex items-center gap-1 cursor-pointer"
                          title="Print official transmittal sheet"
                        >
                          <Printer className="w-3 h-3 text-cyan-400" />
                          Print
                        </button>
                        <button
                          onClick={() => downloadCredentialPDF(cred)}
                          className="p-1 px-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:brightness-110 font-bold text-[9px] rounded uppercase tracking-wider transition flex items-center gap-1 cursor-pointer"
                          title="Export professional PDF"
                        >
                          <Download className="w-3 o-3 text-black shrink-0" />
                          PDF
                        </button>
                      </div>
                    ) : (
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-black italic bg-slate-950/20 px-2 py-0.5 rounded border border-white/5">
                        {cred.minXpReq ? `${cred.minXpReq} XP Requirement` : 'Requires Activity Module'}
                      </span>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Comprehensive Activity Timeline (Transcript) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs no-print">
        <div className="border-b border-white/10 pb-3 flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest">// Chronological Transcript & Archive</h3>
          <span className="text-[10px] font-mono text-slate-500">STUDENT TIMELINE LOGS</span>
        </div>

        <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
          {timeline.map((item) => (
            <div key={item.id} className="flex gap-3 text-xs justify-between items-start border-b border-white/[0.05] pb-3 last:border-0">
              <div className="flex gap-2.5 items-start">
                <div className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${
                  item.category === 'story' ? 'bg-emerald-950/30 text-emerald-400 border-emerald-555/20' :
                  item.category === 'quiz' ? 'bg-amber-955/35' :
                  item.category === 'game' ? 'bg-indigo-950/30 text-indigo-400 border-indigo-505/20' :
                  item.category === 'login' ? 'bg-blue-950/30 text-blue-400 border-blue-505/20' :
                  item.category === 'milestone' ? 'bg-purple-950/30 text-purple-400 border-purple-505/20' :
                  'bg-slate-950 text-slate-400 border-white/10'
                }`}>
                  {item.category === 'story' && <BookOpen className="w-3.5 h-3.5 text-emerald-400" />}
                  {item.category === 'quiz' && <HelpCircle className="w-3.5 h-3.5" />}
                  {item.category === 'game' && <Gamepad2 className="w-3.5 h-3.5 text-indigo-400" />}
                  {item.category === 'login' && <UserCheck className="w-3.5 h-3.5 text-blue-400" />}
                  {item.category === 'milestone' && <Award className="w-3.5 h-3.5 text-purple-400" />}
                  {item.category === 'ai' && <Bot className="w-3.5 h-3.5 text-cyan-400" />}
                </div>
                <div>
                  <span className="font-bold text-slate-200 block uppercase tracking-wide">{item.activity}</span>
                  <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">{item.timestamp}</span>
                </div>
              </div>
              <span className="font-mono text-[11px] font-bold text-cyan-400 bg-cyan-950/20 px-2.5 py-0.5 rounded shrink-0 border border-cyan-500/25">
                +{item.xpEarned} XP
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. REDESIGNED HIGH-QUALITY PREVIEW POPUP OVERLAY */}
      {selectedCred && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn preview-modal-overlay">
          <div className="bg-slate-900 border border-white/20 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative flex flex-col preview-modal-content">
            
            {/* Header toolbar */}
            <div className="bg-slate-950 text-slate-300 p-4 border-b border-white/10 flex justify-between items-center no-print">
              <span className="text-[10px] font-mono font-black tracking-widest text-cyan-400 uppercase">// CYBER SIMULATOR CREDENTIAL TRANSMITTAL</span>
              <button 
                onClick={() => setSelectedCred(null)}
                className="text-slate-400 hover:text-white transition font-mono text-xs uppercase font-extrabold cursor-pointer"
              >
                ✕ Close
              </button>
            </div>

            {/* Simulated certificate preview body */}
            <div className="p-6 md:p-10 text-center bg-[#070a13] flex-grow border-b border-white/10 overflow-y-auto">
              
              <div 
                id="active-certificate-render-target"
                className="cyber-cert-card p-6 md:p-8 max-w-xl mx-auto relative overflow-hidden flex flex-col justify-between min-h-[390px]"
              >
                {/* Visual Corners / Watermarks/Framer */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-400/50" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-cyan-400/50" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-cyan-400/50" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-400/50" />

                {/* Secret background watermark stamp */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-25deg] pointer-events-none select-none text-[32px] font-mono font-black uppercase text-cyan-400/[0.03]">
                  {selectedCred.branding?.watermark || 'SPARC ACCREDITED'}
                </div>

                <div className="space-y-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-cyan-950/50 border border-cyan-400/30 flex items-center justify-center text-cyan-400 mx-auto shadow-lg shadow-cyan-500/10 mb-2">
                    <Award className="w-6.5 h-6.5 text-cyan-400" />
                  </div>
                  
                  <div className="space-y-1.5">
                    <span className="text-[10px] cyber-cert-organization block">
                      {selectedCred.branding?.organization || 'CYBERSIMULATOR ACADEMY'}
                    </span>
                    <h2 className="cyber-cert-title mt-2 block">
                      {selectedCred.title || 'Official Academic Credential'}
                    </h2>
                    <p className="text-[10.5px] cyber-cert-text-muted mt-1 block italic">
                      {selectedCred.description || 'Verified achievement certificate'}
                    </p>
                  </div>
                </div>

                <div className="my-6 relative z-10">
                  <span className="text-[11.5px] cyber-cert-text-muted font-medium block">
                    This official academic board hereby verifies and awards to
                  </span>
                  <span className="cyber-cert-recipient border-b-2 border-cyan-400/40 pb-1 mt-1 inline-block px-10">
                    {user.fullName || 'Verified Cadet'}
                  </span>
                  
                  <div className="mt-1.5">
                    <span className="text-[11px] cyber-cert-qualification font-extrabold block uppercase tracking-wider">
                      {selectedCred.type || 'QUALIFICATION'} &mdash; LEVEL SECURED
                    </span>
                  </div>

                  <p className="text-[11.5px] cyber-cert-text-white leading-relaxed mt-4 max-w-sm mx-auto p-3 bg-cyan-950/20 rounded border border-cyan-500/20 font-sans shadow-inner">
                    {selectedCred.details || 'Successfully satisfied all academic training milestones.'}
                  </p>
                </div>

                <div className="flex justify-between items-end text-[9px] mt-4 border-t border-white/[0.08] pt-3.5 font-mono relative z-10">
                  <div className="text-left">
                    <span className="cyber-cert-text-muted text-[8px] tracking-wider block">CREDENTIAL ID</span>
                    <span className="block cyber-cert-text-cyan font-bold font-mono text-[9.5px]">
                      {selectedCred.credentialId || 'N/A'}
                    </span>
                  </div>
                  <div className="text-center">
                    <div className="cyber-cert-signature-name text-[12px] mb-0.5 select-none font-medium">
                      {selectedCred.branding?.signatures?.[0] || 'SPARC Board'}
                    </div>
                    <div className="border-t border-white/[0.12] pt-1 font-mono text-[7px] font-bold uppercase tracking-wider cyber-cert-text-muted">
                       Authorized Signature
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="cyber-cert-text-muted text-[8px] tracking-wider block">SECURITY KEYHASH</span>
                    <span className="block cyber-cert-text-cyan font-bold font-mono text-[9.5px]">
                      #{selectedCred.verificationId || 'NONE'}
                    </span>
                  </div>
                </div>

              </div>

            </div>

            {/* Footer Control Menu */}
            <div className="bg-slate-950 p-4.5 flex justify-between items-center no-print">
              <button 
                onClick={() => copyCredId(selectedCred.credentialId)}
                className="px-4 py-2 hover:bg-slate-900 text-slate-350 rounded-lg text-xs font-bold transition font-mono border border-white/10 cursor-pointer"
              >
                {copiedId === selectedCred.credentialId ? 'Copied ID! ✓' : 'Copy Credential ID'}
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={() => setSelectedCred(null)}
                  className="px-4 py-2 hover:bg-slate-900 text-slate-400 rounded-lg text-xs font-bold transition border border-white/10 cursor-pointer"
                >
                  Close Preview
                </button>
                <button 
                  onClick={() => printCredential(selectedCred)}
                  className="px-4.5 py-2 hover:outline hover:outline-1 hover:outline-cyan-500/10 text-cyan-400 rounded-lg text-xs font-bold transition border border-cyan-500/20 cursor-pointer flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5 text-cyan-400" />
                  Print Document
                </button>
                <button 
                  onClick={() => downloadCredentialPDF(selectedCred)}
                  className="px-5 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-black rounded-lg text-xs font-extrabold transition shadow-xs cursor-pointer flex items-center gap-1.5 hover:brightness-110"
                >
                  <Download className="w-3.5 h-3.5 text-black" />
                  Download PDF
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

// Minimal placeholder component to satisfy typescript types
function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
