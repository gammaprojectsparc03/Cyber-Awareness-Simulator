/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SimulatedUser } from '../types';
import { 
  Users, 
  GraduationCap, 
  Award, 
  Briefcase, 
  Search, 
  Calendar, 
  Clock, 
  Video, 
  Star, 
  Bookmark, 
  Compass, 
  ArrowRight, 
  CheckCircle2, 
  FileText,
  UserCheck,
  Zap,
  Tag,
  ThumbsUp
} from 'lucide-react';

interface MentorsTabProps {
  user: SimulatedUser;
  completedQuizzes: string[];
  completedStories: string[];
  completedGames: string[];
}

interface Mentor {
  id: string;
  name: string;
  category: 'industry' | 'academic' | 'career';
  designation: string;
  organization: string;
  experience: number;
  rating: number;
  expertTags: string[];
  bio: string;
  achievements: string[];
  avatarBg: string; // colors to render nice placeholder avatars
  slots: string[];
}

interface BookedSession {
  id: string;
  mentor: Mentor;
  dateTime: string;
  status: 'upcoming' | 'completed';
  meetingLink: string;
  notes?: string;
  feedback?: string;
}

const MOCK_MENTORS: Mentor[] = [
  {
    id: 'm1',
    name: 'Dr. Helen Vance',
    category: 'academic',
    designation: 'Distinguished Professor & SPARC Cybersecurity Lead',
    organization: 'SPARC Organization & MIT Research Lab',
    experience: 16,
    rating: 4.9,
    expertTags: ['Research Guidance', 'Cybersecurity Awareness', 'Cryptography', 'NIST Frameworks'],
    bio: 'Dr. Vance heads institutional cybersecurity initiatives, centering research on automated trust negotiation and post-quantum key infrastructures.',
    achievements: [
      'Published 40+ Peer-Reviewed Cryptology papers',
      'Lead Investigator for SPARC Academic Network',
      'Former Security Architect at NIST Cyber Matrix'
    ],
    avatarBg: 'bg-emerald-605 bg-emerald-600',
    slots: ['Wed, Jun 24 at 10:00 AM', 'Wed, Jun 24 at 02:30 PM', 'Fri, Jun 26 at 09:00 AM']
  },
  {
    id: 'm2',
    name: 'Marcus Brody, CISSP',
    category: 'industry',
    designation: 'Senior Lead Intrusion & Threat Analyst',
    organization: 'CloudStrike Incident Response Team',
    experience: 11,
    rating: 4.8,
    expertTags: ['Incident Response', 'Threat Intelligence', 'Network Security', 'Ethical Hacking'],
    bio: 'Marcus specializes in real-time lateral threat containment, advanced malware analysis, and perimeter containment protocols.',
    achievements: [
      'Successfully resolved 200+ production critical breach incidents',
      'Author of "Modular Defensive Firewall Tactics"',
      'Certified GIAC Exploit Analyst'
    ],
    avatarBg: 'bg-sky-600',
    slots: ['Tue, Jun 23 at 01:00 PM', 'Thu, Jun 25 at 04:00 PM', 'Fri, Jun 26 at 11:30 AM']
  },
  {
    id: 'm3',
    name: 'Siddharth Mehta',
    category: 'career',
    designation: 'Senior Strategic Recruiter & Executive Resume Coach',
    organization: 'Apex Defensive Talents Group',
    experience: 9,
    rating: 4.9,
    expertTags: ['Career Development', 'Resume Reviews', 'Interview Prep', 'LinkedIn Guidance'],
    bio: 'Siddharth helps students map direct career pathways in ethical hacking and SOC diagnostics. He guides candidates through modern tech panels.',
    achievements: [
      'Placed 500+ student cadets into global incident response firms',
      'Curator of "Optimal Cyber Resumes (2026 Edition)"',
      'Advisory recruiter for SPARC student programs'
    ],
    avatarBg: 'bg-indigo-600',
    slots: ['Mon, Jun 22 at 09:30 AM', 'Mon, Jun 22 at 03:00 PM', 'Tue, Jun 23 at 10:00 AM']
  },
  {
    id: 'm4',
    name: 'Janice Lee',
    category: 'industry',
    designation: 'Staff Penetration Tester & Security Forensics Lead',
    organization: 'DefconSec Advisory Systems',
    experience: 10,
    rating: 4.7,
    expertTags: ['Digital Forensics', 'Ethical Hacking', 'Threat Intelligence', 'Offensive Safeguards'],
    bio: 'Janice designs sandboxed environment simulation attacks. She specializes in training academic cohorts in defense metrics.',
    achievements: [
      'Recognized Top-10 Global Bug Bounty expert',
      'Keynote Speaker on Zero-Trust Architecture',
      'Author of multiple open-source exploit decoders'
    ],
    avatarBg: 'bg-violet-600',
    slots: ['Wed, Jun 24 at 01:00 PM', 'Thu, Jun 25 at 10:30 AM']
  },
  {
    id: 'm5',
    name: 'Prof. Alistair Sterling',
    category: 'academic',
    designation: 'Director of Advanced Network Protocols Laboratory',
    organization: 'Federal Technology Institute',
    experience: 20,
    rating: 4.95,
    expertTags: ['Network Security', 'Research Guidance', 'NIST Frameworks', 'Incident Response'],
    bio: 'Alistair researches high-density system routing logic and secure telemetry pipelines under industrial constraints.',
    achievements: [
      'Principal Investigator for Defense Infrastructure grants',
      '30+ patents in secure routing and mesh cryptography',
      'Founder, Student Cyber Defense Coalition'
    ],
    avatarBg: 'bg-blue-600',
    slots: ['Tue, Jun 23 at 03:00 PM', 'Fri, Jun 26 at 02:00 PM']
  }
];

export default function MentorsTab({ user, completedQuizzes, completedStories, completedGames }: MentorsTabProps) {
  // Navigation internal state
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'industry' | 'academic' | 'career'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Selected mentor for detail profiling
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  
  // Dynamic slot booking state
  const [chosenSlot, setChosenSlot] = useState<string>('');
  
  // Booked sessions storage list (stateful simulation)
  const [sessions, setSessions] = useState<BookedSession[]>([
    {
      id: 's_prev_1',
      mentor: MOCK_MENTORS[0], // Dr. Helen Vance
      dateTime: 'Friday, Jun 12 at 10:00 AM',
      status: 'completed',
      meetingLink: 'https://cyber-simulator.web.app/meet/h-vance',
      notes: 'Completed: Reviewed foundational RSA modulus cryptography and private keys.',
      feedback: 'Excellent preparedness. Advised to complete sandbox firewall scenario exercises next.'
    }
  ]);

  // Toast notifications
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  // RECOMMENDATION LOGIC:
  // Base recommendations on student's profile preferences, level, or activity.
  // E.g., if user has completed games, or is a school/undergrad student.
  const getRecommendedMentors = () => {
    // Return Dr. Helen Vance and Marcus Brody defaultly with personalized prompt labels
    return [
      {
        mentor: MOCK_MENTORS[0],
        reason: 'Recommended based on your interest in NIST academic compliance and SPARC initiatives.'
      },
      {
        mentor: MOCK_MENTORS[1],
        reason: 'Recommended matching your completed Firewall Simulator credentials.'
      }
    ];
  };

  const filteredMentors = MOCK_MENTORS.filter(mentor => {
    const matchesCategory = activeCategoryFilter === 'all' || mentor.category === activeCategoryFilter;
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          mentor.expertTags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          mentor.designation.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBookingConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMentor || !chosenSlot) return;

    const newSession: BookedSession = {
      id: `s_${Date.now()}`,
      mentor: selectedMentor,
      dateTime: chosenSlot,
      status: 'upcoming',
      meetingLink: `https://meet.cybersimulator.ac/${selectedMentor.id}-${Math.floor(Math.random() * 10000)}`,
      notes: 'Initial strategy mapping session.'
    };

    setSessions([newSession, ...sessions]);
    showToast(`✓ Session scheduled successfully with ${selectedMentor.name}! Details added to your dashboard.`);
    
    // Clear selections
    setChosenSlot('');
    setSelectedMentor(null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.4 }} 
      className="space-y-8"
    >
      
      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-20 right-8 z-50 max-w-sm bg-slate-900 text-slate-100 px-5 py-3 rounded-xl shadow-xl border border-slate-800 text-xs font-semibold flex items-center gap-2.5 animate-slideIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* 1. SECTION BANNER */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-7 shadow-[0_1px_4px_rgb(0,0,0,0.01)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-blue-600 font-bold tracking-wider block uppercase">Expert Guidance & Compliance Advisory</span>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Professional Mentorship Matrix</h2>
          <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
            Succeed in academic cybersecurity tracks. Book dedicated sessions with leading researchers, certified threat analysts, and academic mentors to guide your research and map direct career credentials.
          </p>
        </div>
      </div>

      {/* 2. COMPACT MENTORSHIP ACTIVE DASHBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Scheduled Sessions list */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6.5 shadow-xs flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Your Booked Mentorship Schedule</h3>
              <p className="text-[11px] text-slate-500 mt-0.5">Manage digital meetings, view previous notes, and review action items.</p>
            </div>
            <span className="text-[10px] font-mono bg-blue-50 text-blue-700 font-bold px-2.5 py-1 rounded border border-blue-105">
              {sessions.filter(s => s.status === 'upcoming').length} ACTIVE SESSIONS
            </span>
          </div>

          <div className="space-y-4">
            {sessions.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <Users className="w-8 h-8 mx-auto stroke-1.5 opacity-60 mb-2" />
                <p className="text-xs">No mentorship sessions currently mapped. Book an slots below to begin.</p>
              </div>
            ) : (
              sessions.map((session) => (
                <div 
                  key={session.id} 
                  className={`p-4 border rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all ${
                    session.status === 'completed' 
                      ? 'bg-slate-50/70 border-slate-200 opacity-75' 
                      : 'bg-white border-blue-200 ring-1 ring-blue-500/5'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 ${session.mentor.avatarBg}`}>
                      <span className="font-bold text-sm">{session.mentor.name.charAt(4) || session.mentor.name.substring(4, 5)}</span>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-slate-850 block">{session.mentor.name}</span>
                        <span className={`text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded ${
                          session.status === 'upcoming' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-slate-200 text-slate-650'
                        }`}>
                          {session.status.toUpperCase()}
                        </span>
                      </div>
                      
                      <p className="text-[10px] text-slate-450 leading-normal font-mono font-semibold">
                        {session.mentor.designation} // {session.mentor.organization}
                      </p>
                      
                      <div className="flex items-center gap-3 text-[11px] text-slate-550 pt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {session.dateTime}
                        </span>
                      </div>

                      {session.feedback && (
                        <div className="bg-white border border-slate-150 rounded-lg p-2.5 mt-2.5 text-[10.5px] text-slate-600 leading-normal">
                          <strong className="text-slate-800 block text-[9.5px] font-mono uppercase mb-0.5">Mentor Notes & Feedback:</strong>
                          "{session.feedback}"
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 w-full sm:w-auto text-right">
                    {session.status === 'upcoming' ? (
                      <a 
                        href="#join"
                        onClick={(e) => {
                          e.preventDefault();
                          showToast(`Simulating Meet Room launch. Handshaking secure line... Click ok.`);
                        }}
                        className="w-full sm:w-auto text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-2xs transition"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Join Call (Simulated)
                      </a>
                    ) : (
                      <button 
                        disabled 
                        className="w-full sm:w-auto text-center px-4 py-2 bg-slate-100 border border-slate-155 rounded-lg text-xs text-slate-400 font-semibold cursor-not-allowed"
                      >
                        Session Concluded
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right column: Study Advisor Recommendations */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider block">Recommended matching your profile</span>
            <h4 className="text-sm font-bold text-slate-900 mt-1 pb-3 border-b border-slate-100">Advisor Recommendations</h4>
          </div>

          <div className="space-y-4">
            {getRecommendedMentors().map((rec, i) => (
              <div key={i} className="flex flex-col gap-2 p-3 bg-blue-50/20 border border-blue-105 rounded-xl">
                <div className="flex items-center gap-2.5">
                  <div className={`w-7.5 h-7.5 rounded-lg flex items-center justify-center text-white text-xs font-black shrink-0 ${rec.mentor.avatarBg}`}>
                    {rec.mentor.name.substring(4, 5) || 'M'}
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-slate-850 block truncate">{rec.mentor.name}</span>
                    <span className="text-[9.5px] text-slate-450 truncate block leading-none">{rec.mentor.designation}</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed italic font-normal">
                  "{rec.reason}"
                </p>
                <button
                  onClick={() => setSelectedMentor(rec.mentor)}
                  className="text-left text-[10.5px] text-blue-600 hover:text-blue-750 font-bold flex items-center gap-1 mt-1 font-mono uppercase"
                >
                  Configure slots <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl">
            <h5 className="text-[10.5px] font-mono font-bold text-slate-700 uppercase flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-500" />
              NIST Certified Experts
            </h5>
            <p className="text-[10px] text-slate-500 mt-1 leading-normal font-normal">
              Every mentor completes rigorous academic verification before mapping slots on SPARC Organization databases.
            </p>
          </div>
        </div>
      </div>

      {/* 3. MENTOR DISCOVERY PAGE */}
      <div className="bg-white border border-slate-200 rounded-xl p-6.5 shadow-xs">
        
        {/* Filters and search line */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-slate-100 pb-5 mb-6">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">Mentor Discovery Directory</h3>
            <p className="text-[11px] text-slate-500">Filter parameters based on your desired educational trajectory objectives.</p>
          </div>

          {/* Search bar */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-400 focus-within:border-blue-500 max-w-xs w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input 
              type="text" 
              placeholder="Search experts, tags, tech..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none outline-none text-slate-700 placeholder-slate-450 w-full"
            />
          </div>
        </div>

        {/* Tab category filters */}
        <div className="flex gap-1 overflow-x-auto pb-4 border-b border-slate-100/60 mb-6 scrollbar-thin">
          {[
            { id: 'all', label: 'All Advisory Mentors', icon: Users },
            { id: 'industry', label: 'Industry Cybersecurity Experts', icon: Briefcase },
            { id: 'academic', label: 'Academic Mentors & Researchers', icon: GraduationCap },
            { id: 'career', label: 'Career Advisory Specialists', icon: UserCheck }
          ].map(cat => {
            const CatIcon = cat.icon;
            const isFilterActive = activeCategoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryFilter(cat.id as any)}
                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all ${
                  isFilterActive 
                    ? 'bg-slate-900 text-white shadow-xs' 
                    : 'text-slate-550 hover:bg-slate-50 hover:text-slate-800 border border-transparent hover:border-slate-200'
                }`}
              >
                <CatIcon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Expert List Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map((mentor) => (
            <div 
              key={mentor.id}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-350 hover:shadow-sm transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5 text-left">
                {/* Avatar Banner profile */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 ${mentor.avatarBg}`}>
                      <span className="font-bold text-base leading-none">{mentor.name.substring(4, 5) || 'M'}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xs.5 text-slate-905">{mentor.name}</h4>
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-tight block">
                        {mentor.category.toUpperCase()} ADVISORY
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span className="text-[10.5px] font-bold font-mono text-slate-700">{mentor.rating}</span>
                  </div>
                </div>

                {/* Info titles */}
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-800 leading-snug">{mentor.designation}</p>
                  <p className="text-[10px] font-mono text-slate-450 uppercase leading-none">{mentor.organization}</p>
                </div>

                {/* Brief details */}
                <p className="text-[11px] text-slate-500 leading-relaxed italic pr-1 font-normal">
                  "{mentor.bio}"
                </p>

                {/* Technical Expertise tags */}
                <div className="flex flex-wrap gap-1 pt-1.5">
                  {mentor.expertTags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="text-[9px] font-semibold text-slate-550 bg-slate-55 px-2 py-0.5 rounded border border-slate-200/60 leading-tight"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Concluding CTA booking details */}
              <div className="border-t border-slate-100 pt-3.5 flex justify-between items-center text-xs">
                <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase leading-none">
                  {mentor.experience} Years Exp
                </span>
                
                <button
                  onClick={() => {
                    setSelectedMentor(mentor);
                    setChosenSlot(mentor.slots[0] || '');
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-750 text-white rounded-lg text-[11px] font-bold tracking-tight shadow-xs transition"
                >
                  Schedule Slot
                </button>
              </div>
            </div>
          ))}

          {filteredMentors.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400">
              <Users className="w-12 h-12 stroke-1.5 opacity-60 mx-auto mb-2" />
              <p className="text-sm font-medium">No mentors match your selected filter parameters or search terms.</p>
              <button 
                onClick={() => {
                  setActiveCategoryFilter('all');
                  setSearchTerm('');
                }}
                className="mt-3 text-xs text-blue-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4. MENTOR PROFILE DETAIL POPOVER MODAL */}
      {selectedMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs select-none">
          <div 
            className="bg-white border border-slate-200 rounded-xl max-w-lg w-full shadow-2xl overflow-hidden animate-scaleIn text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className={`p-6 text-white relative ${selectedMentor.avatarBg}`}>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-slate-100 bg-black/10 px-2 py-0.5 rounded uppercase">
                    {selectedMentor.category} Expert Profile
                  </span>
                  <h3 className="text-lg font-bold block mt-1">{selectedMentor.name}</h3>
                  <p className="text-xs text-blue-100 font-mono italic">{selectedMentor.designation}</p>
                </div>
                <button 
                  onClick={() => setSelectedMentor(null)}
                  className="p-1 rounded-lg bg-black/10 hover:bg-black/20 text-white/90 hover:text-white transition focus:outline-hidden"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Profile body content info */}
            <form onSubmit={handleBookingConfirm} className="p-6 space-y-5 max-h-[460px] overflow-y-auto">
              
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block tracking-wider">Expert background & achievements</span>
                <ul className="space-y-1.5">
                  {selectedMentor.achievements.map((ach, idx) => (
                    <li key={idx} className="text-xs text-slate-650 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block tracking-wider">Available scheduling slots</span>
                <div className="space-y-2">
                  {selectedMentor.slots.map((slot, idx) => {
                    const isSelected = chosenSlot === slot;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setChosenSlot(slot)}
                        className={`w-full text-left p-3 rounded-xl border transition-all flex justify-between items-center ${
                          isSelected ? 'bg-blue-50/50 border-blue-500 text-blue-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-xs font-semibold">{slot}</span>
                        <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center ${
                          isSelected ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'
                        }`}>
                          {isSelected && <Star className="w-3 h-3 fill-white" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Info panel */}
              <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl text-center text-[10.5px] text-slate-500 leading-normal">
                By booking, you agree to attend at the chosen slot. Cancellation checks enforce compliance rules. Scheduled lines are recorded on SPARC educational databases.
              </div>

              {/* Session booking triggers CTA */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedMentor(null)}
                  className="px-4 py-2 hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg text-xs font-bold text-slate-650 transition"
                >
                  Close Profile
                </button>
                <button
                  type="submit"
                  disabled={!chosenSlot}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-755 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition shadow-md disabled:bg-slate-200 disabled:text-slate-401 disabled:cursor-not-allowed"
                >
                  Confirm Mentorship Session
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </motion.div>
  );
}
