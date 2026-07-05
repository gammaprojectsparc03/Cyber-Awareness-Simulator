/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TargetRoute } from '../types';
import { 
  Shield, 
  ArrowRight, 
  Lock, 
  BookOpen, 
  Terminal, 
  Award, 
  Cpu, 
  CheckCircle, 
  Menu, 
  X,
  GraduationCap,
  Sparkles,
  Zap,
  Activity,
  Server
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import NetworkBackground from './NetworkBackground';
// @ts-ignore
import sparcLogo from '../assets/images/sparc_logo_1781872448685.jpg';

interface LandingPageProps {
  onNavigate: (route: TargetRoute) => void;
  activeUserEmail?: string;
  onLogout?: () => void;
}

export default function LandingPage({ onNavigate, activeUserEmail, onLogout }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSparcDoc, setShowSparcDoc] = useState(false);

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 font-sans flex flex-col antialiased relative overflow-hidden" onClick={() => setShowSparcDoc(false)}>
      
      {/* Dynamic Digital Scan Line Accent */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 z-50 shadow-[0_2px_15px_rgba(6,182,212,0.8)]" />
      
      {/* Glowing background meshes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-500/10 blur-[150px] pointer-events-none z-0" />

      {/* Cyberpunk Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0f1322]/80 border-b border-white/[0.06] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo + Partnership */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-5">
            <div className="flex items-center gap-2.5 shrink-0">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(6,182,212,0.45)]"
              >
                <Shield className="w-5.5 h-5.5 text-[#070a13] stroke-[2.5]" />
              </motion.div>
              <div>
                <span className="font-bold text-base sm:text-lg tracking-tight text-white block leading-none neon-glow-blue">
                  CMA
                </span>
                <span className="text-[9px] font-mono tracking-widest text-cyan-400 uppercase font-black block mt-0.5">
                  ACADEMIC // OPS
                </span>
              </div>
            </div>

            {/* Connecting Symbol */}
            <span className="text-slate-600 font-light select-none text-xs sm:text-sm">×</span>

            {/* Collaboration Badge */}
            <div 
              className="relative shrink-0"
              onMouseEnter={() => setShowSparcDoc(true)}
              onMouseLeave={() => setShowSparcDoc(false)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSparcDoc(!showSparcDoc);
                }}
                className="flex items-center gap-1.5 bg-[#161c30]/90 border border-white/10 rounded-full px-2 py-1 transition duration-150 text-left focus:outline-hidden hover:border-cyan-500/40"
              >
                <div className="w-6 h-6 rounded-full overflow-hidden border border-white/20 flex items-center justify-center bg-white shadow-3xs shrink-0">
                  <img 
                    src={sparcLogo} 
                    alt="SPARC Logo" 
                    className="object-contain w-full h-full scale-[1.1]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Desktop Badge text */}
                <span className="hidden sm:inline-block text-[10px] text-cyan-300 leading-none py-0.5 font-mono font-bold tracking-wider">
                  <strong className="text-pink-500 font-mono font-black">sparc org</strong>
                </span>
                {/* Mobile text */}
                <span className="inline-block sm:hidden text-[10px] text-pink-500 font-bold leading-none py-0.5">
                  sparc org
                </span>
              </button>

              {/* Advanced Cyberpunk Tooltip */}
              <AnimatePresence>
                {showSparcDoc && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full left-0 mt-3 w-72 sm:w-80 bg-[#0f1322] border border-cyan-500/30 rounded-lg p-4 shadow-[0_10px_35px_rgba(0,0,0,0.6)] z-50 text-slate-300 pointer-events-auto"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="font-bold text-white mb-2 flex items-center gap-2 text-xs font-mono tracking-wider">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block animate-ping"></span>
                      SPARC // INT_ACCESS_LOG
                    </div>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                      Scientific Program for Academic Research Cube (SPARC) — Empowering next-generation students through simulation labs, academic encryption models, and community defensive learning.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs tracking-widest text-slate-400">
            <a href="#features" className="hover:text-cyan-400 transition-colors duration-200">
              [ KEY_FEATURES ]
            </a>
            <a href="#curriculum" className="hover:text-purple-400 transition-colors duration-200">
              [ CURRICULUM_CORE ]
            </a>
            <a href="#benefits" className="hover:text-pink-400 transition-colors duration-200">
              [ ACADEMIC_BENEFITS ]
            </a>
          </nav>

          {/* User Status / Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {activeUserEmail ? (
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-cyan-400/80 font-mono tracking-wider">
                  SYS_USER // {activeUserEmail.toUpperCase()}
                </span>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate(TargetRoute.DASHBOARD)}
                  className="px-4 py-2 text-xs font-bold font-mono tracking-wider bg-gradient-to-r from-cyan-400 to-blue-500 text-black rounded-md transition shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center gap-1.5 hover:brightness-110 cursor-pointer"
                >
                  DASHBOARD_TERMINAL
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </motion.button>
                <button 
                  onClick={onLogout}
                  className="text-xs text-pink-500 hover:text-pink-400 font-mono tracking-wider font-bold transition cursor-pointer"
                >
                  [ DISCONNECT ]
                </button>
              </div>
            ) : (
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(225,29,72,0.6)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(TargetRoute.LOGIN)}
                className="px-4 py-2 text-xs font-bold font-mono tracking-wider bg-[#e11d48] text-white rounded-md transition hover:brightness-110 border border-[#f43f5e]/30 shadow-[0_0_10px_rgba(225,29,72,0.4)] cursor-pointer flex items-center gap-1.5"
              >
                Sign In / Sign Up
              </motion.button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow text-left relative z-10">
        
        {/* Giant Cyber Background Container */}
        <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32 bg-[#070a13]">
          
          {/* WebGL/Canvas background placeholder wrapper */}
          <NetworkBackground />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              
              {/* Left Column: Typography Content */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-300 text-xs font-black mb-6 w-fit leading-none tracking-widest font-mono"
                >
                  <Activity className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
                  NIST-COMPLIANT ACTIVE DEFENSIVE BLUEPRINTS
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-5.5xl font-black text-white tracking-tight leading-[1.08] mb-6 font-mono"
                >
                  MASTER SECURE CYBER DIAGNOSTICS THROUGH <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">EXPERIENCE</span>.
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed mb-8 max-w-xl font-sans"
                >
                  An immersive simulation core engineered to let you master decryption protocols, active firewall diagnostics, SQL payload structures, and threat response logs completely inside a secure classroom sandbox.
                </motion.p>

                {/* Primary CTA Frame */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
                >
                  {activeUserEmail ? (
                    <motion.button 
                      whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(6, 182, 212, 0.6)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onNavigate(TargetRoute.DASHBOARD)}
                      className="px-8 py-4 text-sm font-black font-mono tracking-widest bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-black hover:brightness-110 rounded-lg transition shadow-[0_0_25px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2.5 w-full sm:w-auto cursor-pointer"
                    >
                      DASHBOARD_TERMINAL
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  ) : (
                    <motion.button 
                      whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(236,72,153,0.65)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onNavigate(TargetRoute.LOGIN)}
                      className="relative px-8 py-4 text-sm font-black font-mono tracking-widest bg-[#e11d48] text-white rounded-lg transition duration-300 flex items-center justify-center gap-2.5 w-full sm:w-auto overflow-hidden group cursor-pointer border border-[#f43f5e]/30 shadow-[0_0_20px_rgba(225,29,72,0.4)]"
                    >
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <span className="relative z-10 flex items-center gap-2.5 font-bold">
                        Join the Experience
                        <Zap className="w-4 h-4 text-cyan-300 animate-pulse" />
                      </span>
                    </motion.button>
                  )}
                </motion.div>

                {/* Cyber statistics counters */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-3 gap-6 max-w-lg font-mono"
                >
                  <div>
                    <span className="block text-2xl font-black text-cyan-450 neon-glow-blue">100%</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">SECURE SANDBOX</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-purple-400">4_STAGES</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ACADEMIC LEVELERS</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-pink-500 neon-glow-pink">SEC OPS</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">NIST 800 MATRIX</span>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Immersive Terminal & Glassmorphic Dashboard Preview */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="lg:col-span-5 relative w-full h-full min-h-[400px] lg:min-h-[480px] flex items-center justify-center"
              >
                {/* Neon Glow Outer Container */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl opacity-10 blur-xl pointer-events-none" />
                
                <div className="relative w-full max-w-[450px] bg-[#0f1322]/85 rounded-2xl border border-cyan-500/30 p-6 shadow-[0_25px_50px_rgba(0,0,0,0.8)] relative overflow-hidden backdrop-blur-md">
                  
                  {/* Digital Grid pattern header */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(rgba(6,182,212,0.15)_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-60 pointer-events-none" />

                  {/* Red/Yellow/Cyan Window Controls */}
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-pink-500/80" />
                      <div className="w-3 h-3 rounded-full bg-cyan-400/80" />
                      <div className="w-3 h-3 rounded-full bg-purple-500/80" />
                    </div>
                    <span className="font-mono text-[10px] text-cyan-400/70 tracking-widest font-bold">OPERATIONAL_FEED // PORT_8080</span>
                  </div>

                  {/* Core Console Log Output */}
                  <div className="bg-[#070a13] border border-white/[0.06] rounded-lg p-4 font-mono text-[11px] text-slate-400 mb-4 h-64 flex flex-col justify-between">
                    <div>
                      <div className="text-cyan-450 font-black flex items-center gap-1 mb-2">
                        <Server className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                        COMPILING CORE INTEL ENGINE:
                      </div>
                      <div className="text-slate-500 leading-normal space-y-1">
                        <div className="text-cyan-400/80">[08:44:20] SEC_DAEMON: ONLINE</div>
                        <div className="text-cyan-400/80">[08:44:21] FIREWALL: INT_ACTIVE (NIST 800-53)</div>
                        <div className="text-purple-400">[08:44:22] AES_ENCRYPTION_LAYER_GCM: STABLE</div>
                        <div className="text-pink-500 animate-pulse">[08:44:23] THREAT_MATRIX: SCANS_COMPLETED</div>
                      </div>
                    </div>

                    {/* Integrated mini Encryption Tunnel Widget */}
                    <div className="my-2 bg-slate-900/60 border border-cyan-500/20 p-2.5 rounded flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <div>
                          <div className="text-[9.5px] font-bold text-white font-mono">ENCRYPTION ENGINE</div>
                          <p className="text-[8px] text-slate-500 font-sans">SHA-256 integrity tunnel online</p>
                        </div>
                      </div>
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[8px] font-mono font-bold">TUNNEL_OK</span>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-white/[0.05] text-[9.5px] font-mono text-cyan-300">
                      <span>STUDENT_XP: 240_PTS</span>
                      <span>PREF_MATCH: 100%</span>
                    </div>
                  </div>

                  {/* Dynamic peer activity indicator */}
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-1.5">
                      <div className="w-7 h-7 rounded-full bg-cyan-900 text-cyan-100 border border-cyan-400 flex items-center justify-center text-[9px] font-mono font-bold">X01</div>
                      <div className="w-7 h-7 rounded-full bg-purple-900 text-purple-100 border border-purple-400 flex items-center justify-center text-[9px] font-mono font-bold">Y42</div>
                      <div className="w-7 h-7 rounded-full bg-pink-900 text-pink-100 border border-pink-400 flex items-center justify-center text-[9px] font-mono font-bold">Z77</div>
                    </div>
                    <span className="text-[10px] text-slate-400/90 font-mono">Active cadet simulators running in secure sandbox pipeline.</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Cyberpunk Feature Pillars */}
        <section id="features" className="py-20 bg-[#0f1322] border-t border-b border-white/[0.06] relative">
          
          <div className="absolute inset-0 bg-[radial-gradient(rgba(157,78,221,0.03)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="font-mono text-[10px] font-bold text-[#00f3ff] tracking-widest uppercase mb-2 block">// FUNCTIONAL ARCHITECTURE</span>
              <h2 className="text-3xl font-black text-white tracking-tight leading-none mb-4 font-mono">
                SECURE INTERACTIVE LEARNING SYSTEMS
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans max-w-xl mx-auto">
                No gamified shortcuts or superficial fluff. CyberSimulator delivers actual cybersecurity exercises crafted to teach serious defense concepts across multiple core disciplines.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <motion.div 
                whileHover={{ y: -6, borderColor: 'rgba(6, 182, 212, 0.45)' }}
                className="p-6 bg-[#070a13] border border-white/[0.08] rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition duration-300 relative group overflow-hidden"
              >
                <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-6 shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                  <Terminal className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 font-mono group-hover:text-cyan-400 transition-colors">Labs & Cyber Sandbox</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Execute hands-on cyber routines. Safely audit active firewall topologies, handle routing algorithms, and analyze cryptographic hash variations.
                </p>
              </motion.div>

              {/* Feature 2 */}
              <motion.div 
                whileHover={{ y: -6, borderColor: 'rgba(168, 85, 247, 0.45)' }}
                className="p-6 bg-[#070a13] border border-white/[0.08] rounded-xl hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition duration-300 relative group overflow-hidden"
              >
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-6 shadow-[0_0_10px_rgba(168,85,247,0.1)]">
                  <BookOpen className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 font-mono group-hover:text-purple-400 transition-colors">Incident Storylines</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Explore deep structural cyber incidents. Interrogate active threat reviews, detect systemic exploits, and select tactical diagnostics to alter narrative paths.
                </p>
              </motion.div>

              {/* Feature 3 */}
              <motion.div 
                whileHover={{ y: -6, borderColor: 'rgba(236, 72, 153, 0.45)' }}
                className="p-6 bg-[#070a13] border border-white/[0.08] rounded-xl hover:shadow-[0_0_20px_rgba(236,72,153,0.15)] transition duration-300 relative group overflow-hidden"
              >
                <div className="w-12 h-12 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center mb-6 shadow-[0_0_10px_rgba(236,72,153,0.1)]">
                  <Cpu className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 font-mono group-hover:text-pink-400 transition-colors">AI Core Cyber Companion</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  The secure server-side expert AI checks your cyber posture, resolves logic errors, and guides cryptanalysis equations directly on command.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Curriculum Framework Section */}
        <section id="curriculum" className="py-20 bg-[#070a13] relative overflow-hidden">
          
          <div className="absolute bottom-[10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-cyan-400 tracking-widest">// SEC_STAGE_MONITOR</span>
                <h2 className="text-3xl font-black text-white tracking-tight font-mono mt-2 mb-6">
                  ADAPTABLE CYBER THREAT STAGES
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6 font-sans">
                  From fundamental malware safety filters in secondary school environments to structural RSA mathematics modules for University students, CyberSimulator shifts dynamic curriculum nodes to challenge learning limits perfectly.
                </p>
                
                <div className="space-y-4">
                  {[
                    'Engineered in harmony with standard NIST 800-181 frameworks.',
                    'Transcribes scoring history, certifications, and active XP badges in real time.',
                    'Lightweight container architecture requires zero bulky browser downloads.'
                  ].map((benefit, idx) => (
                    <div className="flex items-start gap-3" key={idx}>
                      <div className="w-5 h-5 rounded-full bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center mt-0.5 shrink-0">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
                      </div>
                      <span className="text-xs font-semibold text-slate-300 font-sans">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Framework Panel representation */}
              <div className="bg-[#0f1322] border border-white/[0.08] p-6 rounded-2xl shadow-[0_20px_45px_rgba(0,0,0,0.6)] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
                
                <h3 className="text-sm font-bold text-white border-b border-white/[0.08] pb-4 mb-5 flex items-center justify-between font-mono">
                  <span>CURRICULUM STAGES TREE</span>
                  <span className="px-2 py-0.5 text-[9px] font-mono font-bold rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">BUILD_COORDINATE_A4</span>
                </h3>

                <div className="space-y-3.5">
                  {[
                    { title: 'Level 1: School Foundations', target: 'Secondary Years', focus: 'Device security, safety rules, phishing recognition' },
                    { title: 'Level 2: High School / Intermediate', target: 'Advanced Basic', focus: 'Public-key logs, simple network threats, router sandboxing' },
                    { title: 'Level 3: Undergraduate Path', target: 'Undergrad Study', focus: 'RSA architecture models, SQL injection vectors, OWASP lists' },
                    { title: 'Level 4: Postgrad / Master Class', target: 'Expert Level Project', focus: 'Advanced forensic parsing, log tracing, intrusion diagnostics' }
                  ].map((lvl, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.02)' }}
                      className="p-3 bg-[#070a13] border border-white/[0.04] rounded-lg flex justify-between items-center text-xs"
                    >
                      <div className="font-mono">
                        <div className="font-black text-slate-200">{lvl.title}</div>
                        <p className="text-slate-400 text-[10px] sm:text-xs mt-0.5 font-sans font-medium">{lvl.focus}</p>
                      </div>
                      <span className="text-[9px] font-mono tracking-wider font-bold px-2 py-1 rounded bg-[#161c30] border border-white/10 text-cyan-300 text-right capitalize shrink-0">
                        {lvl.target}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Benefits Segment */}
        <section id="benefits" className="py-24 bg-[#0f1322] border-t border-b border-white/[0.06] relative">
          
          <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] rounded-full bg-pink-500/5 blur-[120px] pointer-events-none" />

          <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl font-black text-white tracking-tight font-mono mb-5">
              SECURE YOUR ACADEMIC POSTURE
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl mx-auto mb-8 font-sans">
              Track active streaks, verify live badge accomplishments, and document diagnostics logs styling your credentials directly into a beautiful encrypted dashboard.
            </p>
          </div>
        </section>
      </main>

      {/* Cyberpunk Footer */}
      <footer className="bg-[#070a13] border-t border-white/[0.06] py-12 mt-auto relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black font-semibold shadow-[0_0_8px_rgba(6,182,212,0.3)]">
              <Shield className="w-4.5 h-4.5 stroke-[2.5]" />
            </div>
            <span className="text-sm font-black font-mono tracking-wider text-white">CMA OPS</span>
          </div>
          <p className="text-[10px] text-slate-500 font-mono font-bold tracking-wider">
            &copy; 2026 CMA CO-PILOT SIMS. ALL INTEL INTEGRATION VERIFIED BY SPARC.
          </p>
        </div>
      </footer>
    </div>
  );
}
