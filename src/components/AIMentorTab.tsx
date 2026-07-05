import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, 
  Send, 
  HelpCircle, 
  ArrowRight, 
  Award, 
  Lightbulb, 
  BookOpen, 
  Activity, 
  User, 
  ChevronRight, 
  ShieldAlert, 
  Compass,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Zap,
  Terminal,
  Cpu,
  Plus,
  Trash2,
  Edit3,
  Copy,
  Check,
  Search,
  MessageSquare
} from 'lucide-react';
import { SimulatedUser } from '../types';

interface Message {
  sender: 'student' | 'ai';
  text: string;
  timestamp: string;
  isOffline?: boolean;
}

interface ChatSession {
  id: string;
  title: string;
  timestamp: string;
  sessionDate: string;
  messages: Message[];
}

interface AIMentorTabProps {
  user: SimulatedUser;
  completedQuizzes: string[];
  completedStories: string[];
  completedGames: string[];
}

export default function AIMentorTab({ user, completedQuizzes, completedStories, completedGames }: AIMentorTabProps) {
  // Chat sessions local storage
  const storageKey = `cyber_chats_${user.email || 'guest'}`;

  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load chat history:', e);
    }

    // Default initial session
    const initialText = `Hello, ${user.fullName}! I am your academic AI Cyber Mentor. 

I can act as your:
1. **Cybersecurity Tutor**: Ask me to define terms like "OWASP Top 10", "Zero Trust", or "Salted Hashes" in simple, relatable analogies.
2. **Story Assistant**: Confused about why a scenario choice was dangerous? Ask me to evaluate story decisions.
3. **Quiz Assistant**: Need hints on asymmetric cryptographic algorithms without spoiling direct quiz answers? Ask for explanations.

What cybersecurity concept shall we explore together today?`;

    const defaultSession: ChatSession = {
      id: 'default-session-id',
      title: 'Initial Cyber Briefing',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sessionDate: new Date().toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }),
      messages: [
        { sender: 'ai', text: initialText, timestamp: 'Just now' }
      ]
    };
    return [defaultSession];
  });

  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed[0].id;
      }
    } catch (_) {}
    return 'default-session-id';
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editTitleVal, setEditTitleVal] = useState<string>('');
  const [inputVal, setInputVal] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [copiedMessageId, setCopiedMessageId] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Sync sessions to localStorage
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(sessions));
  }, [sessions, storageKey]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [sessions, activeSessionId, isTyping]);

  const activeSession = sessions.find(s => s.id === activeSessionId) || sessions[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleCreateNewChat = () => {
    const newSessionId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: newSessionId,
      title: `Session Logs #${sessions.length + 1}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sessionDate: new Date().toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }),
      messages: [
        {
          sender: 'ai',
          text: `Interactive terminal established. I am fully loaded with your academic diagnostic context (+${user.xpPoints} XP, level simulated). Ready to investigate new cybersecurity concepts.`,
          timestamp: 'Just now'
        }
      ]
    };

    setSessions([newSession, ...sessions]);
    setActiveSessionId(newSessionId);
    showToast("New chat session created.");
  };

  const handleRenameSession = (id: string, currentTitle: string) => {
    setEditingSessionId(id);
    setEditTitleVal(currentTitle);
  };

  const saveRenameSession = (id: string) => {
    if (!editTitleVal.trim()) return;
    setSessions(prev => prev.map(s => s.id === id ? { ...s, title: editTitleVal.trim() } : s));
    setEditingSessionId(null);
    showToast("Session renamed successfully.");
  };

  const handleDeleteSession = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (sessions.length <= 1) {
      showToast("Cannot delete the last remaining chat session.");
      return;
    }
    const updated = sessions.filter(s => s.id !== id);
    setSessions(updated);
    if (activeSessionId === id) {
      setActiveSessionId(updated[0].id);
    }
    showToast("Session deleted.");
  };

  const handleCopyResponse = async (text: string, msgIndex: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessageId(msgIndex);
      showToast("Response copied successfully.");
      setTimeout(() => setCopiedMessageId(null), 2000);
    } catch (e) {
      console.error("Failed to copy text:", e);
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    const timestampStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const studentMsg: Message = { sender: 'student', text: textToSend, timestamp: timestampStr };
    
    // Update local chat history dynamically
    const updatedMessages = [...activeSession.messages, studentMsg];
    
    // Update active session messages
    setSessions(prev => prev.map(s => s.id === activeSessionId ? {
      ...s,
      messages: updatedMessages,
      timestamp: timestampStr
    } : s));

    setInputVal('');
    setIsTyping(true);

    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: updatedMessages,
          context: {
            fullName: user.fullName,
            xpPoints: user.xpPoints,
            streakDays: user.streakDays,
            preferences: user.preferences || [],
            completedQuizzes,
            completedStories,
            completedGames
          }
        })
      });

      if (!res.ok) {
        throw new Error("Server API returned non-200 state.");
      }

      const data = await res.json();
      
      const aiMsg: Message = {
        sender: 'ai',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOffline: data.isOffline
      };

      setSessions(prev => prev.map(s => s.id === activeSessionId ? {
        ...s,
        messages: [...s.messages, aiMsg],
        // Dynamically auto-title if it was default name
        title: s.title.startsWith('Session Logs #') && s.messages.length <= 2 
          ? textToSend.slice(0, 24) + (textToSend.length > 24 ? "..." : "")
          : s.title
      } : s));

    } catch (err) {
      console.warn("API communication failed or offline mode triggered. Using simulated companion intelligence.", err);
      // Fallback local smart response generator matching offline student constraints
      setTimeout(() => {
        const fallbackText = getOfflineMentorResponse(textToSend);
        const aiMsg: Message = {
          sender: 'ai',
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isOffline: true
        };

        setSessions(prev => prev.map(s => s.id === activeSessionId ? {
          ...s,
          messages: [...s.messages, aiMsg],
          title: s.title.startsWith('Session Logs #') && s.messages.length <= 2
            ? textToSend.slice(0, 24) + (textToSend.length > 24 ? "..." : "")
            : s.title
        } : s));
      }, 800);
    } finally {
      setIsTyping(false);
    }
  };

  const getOfflineMentorResponse = (query: string): string => {
    const norm = query.toLowerCase();
    if (norm.includes("phishing")) {
      return `### Phishing Threat Vector Analysis (Tutor Module)
Phishing is an attack vector exploiting psychological user manipulation rather than software vulnerabilities. 

**Red Flag Indicators:**
1. **Look-Alike URLs:** Email sender domains resembling familiar services (e.g. \`student-support@github-validation.net\` instead of standard \`github.com\`).
2. **Artificial Pressure:** Threatening account closures within short timelines.
3. **Deceptive Links:** Anchor text displaying legal links that map secretly to external malware vectors on hover.

**Analogy:** Like painting a cardboard door to look like a bank vault. If you enter your key, you give access away to the bad actor standing behind the board.`;
    }

    if (norm.includes("password") || norm.includes("passphrase")) {
      return `### Password Entropy Guidance (Tutor Module)
Standard complexity mandates (such as \`P@ss1!\`) are outdated. Modern cybersecurity emphasizes **entropy through length**.

- **Brute Force Defense**: Passwords like \`Teapot-Sunset-Gasket-Hammer-4\` are exponentially safer because each added word multiplies the total search space needed for computer decrypters, while remaining simple for humans to remember.
- **Rules**: Turn passwords into memorized sentences or unrelated four-word phrases.`;
    }

    if (norm.includes("asymmetric") || norm.includes("rsa") || norm.includes("cryptography")) {
      return `### Asymmetric Cryptography Basics (Quiz Assistant)
Unlike symmetric frameworks where a single shared key performs both transactions, asymmetric cryptography separates tasks into **Two Keys**:
1. **Public Key**: Broadcasted openly. Anyone can use it to encrypt a message.
2. **Private Key**: Kept entirely secret. Only this match can decrypt the cipher block.

**Modulo Primer**: RSA builds key links using prime factors (e.g. N = p * q). This math relies on the extremely high computing cost of factoring massive integers N back to their source primes.`;
    }

    if (norm.includes("progress") || norm.includes("analyze") || norm.includes("weak")) {
      const pendingQuizzes = completedQuizzes.length < 2 ? "RSA Foundations & Port Audits" : "None";
      const pendingGames = completedGames.length < 3 ? "Spot Phishing or Forensic Threat Hunting" : "None";
      
      return `### Live Academic Performance Insights:
- **XP Rating**: ${user.xpPoints} XP points.
- **Verified Module Mastery**: Quizzes (${completedQuizzes.length}), Stories (${completedStories.length}), Games (${completedGames.length}).

**AI Study Guide Path**:
1. **Under-practiced concept**: It looks like you have room to grow in **${pendingGames !== 'None' ? 'Forensics & Cyber Defense' : 'Applied Encryption Standards'}**.
2. **Action Item**: Complete the active sandbox missions to unlock the supreme cybersecurity credentials!`;
    }

    return `### Academic AI Counsel
I have scanned your input parameter. To guide your learning journey, choose from these focus directions or ask specific diagnostic queries:
- **Explain Phishing**: Analogy-backed security reviews on social engineering.
- **Symmetric vs Asymmetric ciphers**: Insights into key infrastructure rules.
- **Incident containment checks**: Explanations behind story failures.

Let me know what you want to explore!`;
  };

  const getAIRecommendations = () => {
    const list = [];
    if (completedQuizzes.length === 0) {
      list.push({
        title: "Foundation Quiz Audit",
        type: "Quiz Core",
        priority: "High",
        desc: "Complete your initial Cryptography and Firewall state accesses."
      });
    }
    if (completedGames.length < 2) {
      list.push({
        title: "Spot the Phishing Attack",
        type: "Interactive Lab",
        priority: "High",
        desc: "Train interactive email threat indicator detection."
      });
    }
    if (completedStories.length < 1) {
      list.push({
        title: "Cyber Stories & Narratives",
        type: "Compliance Story",
        priority: "Medium",
        desc: "Step through structural scenario paths to build situational intelligence."
      });
    }
    if (list.length === 0) {
      list.push({
        title: "Threat Hunter Workspace",
        type: "Advanced Audit",
        priority: "Low",
        desc: "Examine high-level TCP listening ports and reverse-engineer Trojan headers."
      });
    }
    return list;
  };

  const currentRecs = getAIRecommendations();

  // Filter sessions based on search query
  const filteredSessions = sessions.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.messages.some(m => m.text.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const SUGGESTED_QUERIES = [
    { label: "Explain Phishing", text: "What is phishing and what are its core warning variables?" },
    { label: "Password Strength", text: "Why are multiword passphrases safer than short passwords?" },
    { label: "Asymmetric Cryptography", text: "How does asymmetric cryptography work in RSA?" },
    { label: "Analyze My Progress", text: "Review my simulator progress and give me personalized guidelines." }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-slate-100 font-mono relative">
      
      {/* Dynamic Toast Message */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="fixed top-6 right-6 z-50 px-4 py-2 bg-cyan-900/90 border border-cyan-400/50 text-cyan-200 rounded-lg text-xs font-bold font-mono shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEFT: Chat sessions sidebar (3 cols in desktop, full width on small screens) */}
      <div className="lg:col-span-3 bg-[#0a0d18]/85 border border-cyan-500/10 rounded-xl p-4 shadow-2xl backdrop-blur-md space-y-4 flex flex-col h-[560px]">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <MessageSquare className="w-4 h-4" />
            <span className="font-extrabold text-[11px] uppercase tracking-widest">// CHAT_ARCHIVE</span>
          </div>
          <button
            onClick={handleCreateNewChat}
            className="p-1 px-2 bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-500/20 hover:border-cyan-400 rounded text-[9px] text-cyan-400 font-bold uppercase transition flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            <span>NEW</span>
          </button>
        </div>

        {/* Search Conversation Bar */}
        <div className="relative">
          <Search className="absolute left-2.5 top-2 ml-0.5 w-3.5 h-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search terminal logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#05070f] border border-white/10 rounded-lg py-1.5 pl-8 pr-3 text-[10px] text-slate-300 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
          />
        </div>

        {/* Sessions list */}
        <div className="flex-grow overflow-y-auto space-y-2 scrollbar-thin scrollbar-thumb-white/5 pr-1">
          {filteredSessions.length === 0 ? (
            <div className="text-center py-8 text-slate-650 text-[10px] uppercase italic">// NO_LOGS_FOUND_</div>
          ) : (
            filteredSessions.map(sess => {
              const isActive = sess.id === activeSessionId;
              const isEditing = sess.id === editingSessionId;
              return (
                <div
                  key={sess.id}
                  onClick={() => !isEditing && setActiveSessionId(sess.id)}
                  className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer relative group flex flex-col gap-1 ${
                    isActive
                      ? 'bg-cyan-950/30 border-cyan-400/40 shadow-[0_0_10px_rgba(6,182,212,0.1)]'
                      : 'bg-[#05070f]/50 border-white/[0.05] hover:border-white/10 hover:bg-[#070914]'
                  }`}
                >
                  {isEditing ? (
                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="text"
                        value={editTitleVal}
                        onChange={(e) => setEditTitleVal(e.target.value)}
                        className="bg-slate-950 text-[10px] border border-cyan-500/45 rounded px-1 py-0.5 text-white flex-grow font-sans"
                        autoFocus
                        onKeyDown={(e) => e.key === 'Enter' && saveRenameSession(sess.id)}
                      />
                      <button
                        onClick={() => saveRenameSession(sess.id)}
                        className="text-cyan-400 hover:text-white p-0.5 text-[9px] font-bold uppercase"
                      >
                        OK
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between">
                      <span className="font-bold text-[10.5px] truncate text-slate-200 uppercase tracking-tight max-w-[85%] font-sans">
                        {sess.title}
                      </span>
                      <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleRenameSession(sess.id, sess.title)}
                          className="p-0.5 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 rounded"
                          title="Rename logs"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => handleDeleteSession(sess.id, e)}
                          className="p-0.5 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded"
                          title="Delete logs"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[8px] text-slate-500 uppercase">
                    <span>{sess.messages.length} messages</span>
                    <span>{sess.sessionDate}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* CENTER: Conversations chat module (6 cols) */}
      <div className="lg:col-span-6 bg-[#0f1322]/85 border border-cyan-500/20 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[560px] relative backdrop-blur-md">
        
        {/* Chat top info header */}
        <div className="bg-slate-950 p-4 flex items-center justify-between border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.15)] relative overflow-hidden">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
                className="absolute inset-0 border border-dashed border-cyan-400/20 rounded-full"
              />
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="font-extrabold text-xs block leading-tight text-white uppercase tracking-wider">AI_COGNITIVE_CORE // MENTOR_SYS</span>
              <span className="text-[9px] uppercase tracking-widest text-[#00f3ff] block mt-1">
                {activeSession.title}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f3ff] animate-ping" />
            <span className="text-[9px] font-black text-cyan-400 tracking-wider">SECURE_LINK</span>
          </div>
        </div>

        {/* Conversation flow thread */}
        <div 
          ref={scrollRef}
          className="flex-grow p-4 space-y-4 overflow-y-auto bg-slate-950/20 text-xs leading-relaxed flex flex-col scrollbar-thin scrollbar-thumb-white/10"
        >
          {activeSession.messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`max-w-[88%] rounded-lg p-3.5 shadow-xl border relative group/msg ${
                msg.sender === 'student' 
                  ? 'bg-gradient-to-br from-cyan-950/40 to-blue-950/40 border-cyan-500/40 text-white self-end font-semibold shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
                  : 'bg-[#0a0d18] border-white/10 text-slate-300 self-start shadow-md'
              }`}
            >
              {/* Copy response capability (for AI answers) */}
              {msg.sender === 'ai' && (
                <button
                  onClick={() => handleCopyResponse(msg.text, idx)}
                  className="absolute right-2 top-2 p-1 rounded bg-slate-900/60 hover:bg-cyan-900/40 text-slate-400 hover:text-cyan-400 opacity-0 group-hover/msg:opacity-100 transition-opacity border border-white/5"
                  title="Copy response to clipboard"
                >
                  {copiedMessageId === idx ? <Check className="w-3.5 h-3.5 text-emerald-450" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              )}

              <div className="whitespace-pre-wrap space-y-2">
                {msg.text.split('\n\n').map((paragraph, pIdx) => {
                  if (paragraph.startsWith('###')) {
                    return <h4 key={pIdx} className="font-black text-cyan-400 border-b border-cyan-500/20 pb-1 text-xs mt-2 uppercase tracking-widest leading-none flex items-center gap-1.5">// {paragraph.replace('###', '').trim()}</h4>;
                  }
                  if (paragraph.startsWith('**') || paragraph.startsWith('-') || paragraph.startsWith('1.')) {
                    return (
                      <div key={pIdx} className="pl-3 border-l-2 border-purple-500 py-1 font-mono text-[11px] text-slate-400 leading-relaxed italic bg-purple-950/20 rounded-r">
                        {paragraph}
                      </div>
                    );
                  }
                  return <p key={pIdx} className="leading-relaxed font-sans">{paragraph}</p>;
                })}
              </div>

              <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/[0.05] text-[9px] text-slate-500 font-mono tracking-widest uppercase">
                <span>{msg.sender === 'student' ? `${user.fullName.toUpperCase()} (STUDENT)` : 'AI_MENTOR_SYNAPSE'}</span>
                <div className="flex items-center gap-1">
                  {msg.isOffline && <span className="text-[8px] bg-cyan-950/50 text-cyan-400 px-1.5 py-0.5 rounded uppercase font-bold border border-cyan-500/20 font-mono">OFFLINE_COGNITION</span>}
                  <span>{msg.timestamp}</span>
                </div>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div 
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0a0d18] border border-cyan-500/20 text-slate-400 p-3.5 px-4.5 rounded-lg self-start flex items-center gap-3 shadow-xl font-mono text-[10px]"
            >
              <div className="flex items-center gap-1.5 bg-cyan-950/40 py-1 px-2 rounded border border-cyan-500/10">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse animate-bounce [animation-delay:0.4s]" />
              </div>
              <span className="text-cyan-300 font-bold uppercase tracking-widest">// CORTEX_DECODING_ACTIVE_SESSION...</span>
            </motion.div>
          )}
        </div>

        {/* Suggested Quick Starts prompts bar */}
        <div className="bg-slate-950/80 border-t border-white/[0.05] p-3 flex gap-2.5 overflow-x-auto shrink-0 select-none scrollbar-none border-b">
          {SUGGESTED_QUERIES.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q.text)}
              className="px-3 py-1.5 bg-[#0a0d18] hover:bg-[#121629] text-slate-400 hover:text-cyan-400 border border-white/10 hover:border-cyan-500/20 rounded text-[9.5px] font-black uppercase tracking-wider transition shrink-0 cursor-pointer"
            >
              {q.label}
            </button>
          ))}
        </div>

        {/* Input box tool bar (No uppercase text-transform anymore) */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputVal);
          }}
          className="bg-slate-950/90 p-3.5 flex items-center gap-2.5 shrink-0"
        >
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type your security queries here normally..."
            className="flex-grow p-3 bg-[#0a0d18] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-sans tracking-wide"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!inputVal.trim() || isTyping}
            className={`p-3 rounded-lg text-black transition-all shrink-0 cursor-pointer flex items-center justify-center shadow-lg ${
              inputVal.trim() && !isTyping ? 'bg-cyan-400 hover:bg-cyan-300' : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-white/5'
            }`}
          >
            <Send className="w-4.5 h-4.5 stroke-[2.5]" />
          </motion.button>
        </form>

      </div>

      {/* RIGHT: Recommendations and insights section (3 cols) */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* Recommendation Panel */}
        <div className="bg-[#0f1322]/85 border border-cyan-500/20 rounded-xl p-4 shadow-2xl relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-20 h-0.5 bg-cyan-400" />
          
          <div className="flex items-center gap-2 border-b border-white/[0.08] pb-2 text-cyan-400 font-mono">
            <Compass className="w-4 h-4 stroke-[2]" />
            <span className="font-extrabold text-[11px] uppercase tracking-widest">// AI DIAGNOSTIC_VECTORS</span>
          </div>

          <div className="space-y-4 pt-3">
            <p className="text-[10px] text-slate-400 font-sans font-medium uppercase tracking-wide leading-relaxed">
              Based on simulator diagnostic metrics, resolve these primary vulnerability spots first:
            </p>

            <div className="space-y-3">
              {currentRecs.map((rec, i) => (
                <div key={i} className="p-3 border border-white/10 rounded-lg bg-[#070a13] space-y-1.5">
                  <div className="flex items-center justify-between font-mono">
                    <span className="text-[9px] uppercase bg-cyan-950/40 border border-cyan-500/25 text-cyan-400 px-2 py-0.5 rounded font-black tracking-wider">
                      {rec.type}
                    </span>
                    <span className={`text-[8px] font-black tracking-widest ${
                      rec.priority === 'High' ? 'text-pink-500' : rec.priority === 'Medium' ? 'text-amber-500' : 'text-slate-550'
                    }`}>
                      {rec.priority.toUpperCase()}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-white uppercase tracking-wider">{rec.title}</h4>
                  <p className="text-[10.5px] text-slate-405 leading-normal font-sans mt-0.5">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Reference Guidance Tips card */}
        <div className="bg-[#0f1322]/85 border border-cyan-500/20 rounded-xl p-4 shadow-2xl relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-20 h-0.5 bg-purple-500" />
          
          <div className="flex items-center gap-2 border-b border-white/[0.08] pb-2 text-purple-400 font-mono">
            <Lightbulb className="w-4 h-4 stroke-[2]" />
            <span className="font-extrabold text-[11px] uppercase tracking-widest">// SYSTEM_METRIC_VARS</span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed font-sans pt-3">
            Cadet: {user.fullName}<br/>
            Current Level: {Math.max(1, Math.floor(user.xpPoints / 100))}<br/>
            XP points collected: {user.xpPoints}<br/>
            Active Streak: {user.streakDays} Days<br/>
            Completed Quizzes: {completedQuizzes.length}<br/>
            Completed Games: {completedGames.length}<br/>
          </p>

          <span className="text-[8px] font-mono text-slate-500 block border-t border-white/[0.05] pt-3 mt-3 tracking-widest uppercase">
            SECURE ACADEMIC CACHE OK
          </span>
        </div>

      </div>

    </div>
  );
}
