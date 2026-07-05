/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Cpu, Globe, Zap } from 'lucide-react';
// @ts-ignore
import sparcLogo from '../assets/images/sparc_logo_1781872448685.jpg';

interface SparcIntroLoadingProps {
  onComplete: () => void;
  key?: string;
}

export default function SparcIntroLoading({ onComplete }: SparcIntroLoadingProps) {
  const [phase, setPhase] = useState<'network' | 'logo' | 'text' | 'collaboration' | 'conclude'>( 'network' );
  const [typedTitle, setTypedTitle] = useState('');
  
  const titleText = "SPARC ORG";
  const taglineText = "Empowering Innovation • Research • Learning";

  useEffect(() => {
    // Stage sequence triggers
    // Phase 'network' starts immediately
    const tLogo = setTimeout(() => setPhase('logo'), 1000);
    const tText = setTimeout(() => setPhase('text'), 1800);
    const tCollab = setTimeout(() => setPhase('collaboration'), 3200);
    const tConclude = setTimeout(() => setPhase('conclude'), 4400);
    const tEnd = setTimeout(() => {
      onComplete();
    }, 4900);

    return () => {
      clearTimeout(tLogo);
      clearTimeout(tText);
      clearTimeout(tCollab);
      clearTimeout(tConclude);
      clearTimeout(tEnd);
    };
  }, [onComplete]);

  const typedStarted = React.useRef(false);

  // Typewriter effect simulation for the primary title
  useEffect(() => {
    if (phase !== 'network' && !typedStarted.current) {
      typedStarted.current = true;
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < titleText.length) {
          setTypedTitle(titleText.substring(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [phase]);

  // Network connection nodes positions
  const nodes = [
    { x: 12, y: 15, size: 3, duration: 4 },
    { x: 25, y: 35, size: 4, duration: 5 },
    { x: 18, y: 75, size: 2.5, duration: 3.5 },
    { x: 78, y: 20, size: 4, duration: 4.5 },
    { x: 88, y: 55, size: 3, duration: 6 },
    { x: 82, y: 78, size: 3.5, duration: 4.2 },
    { x: 50, y: 10, size: 2, duration: 3 },
    { x: 45, y: 90, size: 2.5, duration: 5.5 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] text-[#F8FAFC] font-mono overflow-hidden select-none">
      
      {/* Background Cyber Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(0, 229, 255, 0.08) 0%, transparent 60%),
            linear-gradient(to right, rgba(0, 229, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 229, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 50px 50px, 50px 50px'
        }}
      />

      {/* Futuristic SVG Network Topology Background */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30 select-none">
        {/* Connection Lines */}
        <motion.line 
          x1="12%" y1="15%" x2="25%" y2="35%"
          stroke="rgba(0, 229, 255, 0.25)" strokeWidth="1"
          strokeDasharray="6,4"
        />
        <motion.line 
          x1="25%" y1="35%" x2="45%" y2="90%"
          stroke="rgba(168, 85, 247, 0.25)" strokeWidth="1"
        />
        <motion.line 
          x1="78%" y1="20%" x2="88%" y2="55%"
          stroke="rgba(0, 229, 255, 0.25)" strokeWidth="1"
          strokeDasharray="8,5"
        />
        <motion.line 
          x1="88%" y1="55%" x2="82%" y2="78%"
          stroke="rgba(168, 85, 247, 0.25)" strokeWidth="1.2"
        />
        <motion.line 
          x1="25%" y1="35%" x2="50%" y2="50%"
          stroke="rgba(0, 229, 255, 0.2)" strokeWidth="1"
        />
        <motion.line 
          x1="78%" y1="20%" x2="50%" y2="50%"
          stroke="rgba(0, 229, 255, 0.2)" strokeWidth="1"
        />
        <motion.line 
          x1="82%" y1="78%" x2="45%" y2="90%"
          stroke="rgba(168, 85, 247, 0.2)" strokeWidth="1"
        />

        {/* Animated flow particle running along key networks */}
        <motion.circle
          r="3"
          fill="#00E5FF"
          style={{ filter: 'drop-shadow(0 0 6px #00E5FF)' }}
          animate={{
            cx: ["12%", "25%", "50%"],
            cy: ["15%", "35%", "50%"]
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.circle
          r="2.5"
          fill="#A855F7"
          style={{ filter: 'drop-shadow(0 0 5px #A855F7)' }}
          animate={{
            cx: ["78%", "88%", "82%"],
            cy: ["20%", "55%", "78%"]
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Dynamic Nodes */}
        {nodes.map((node, i) => (
          <g key={i}>
            <motion.circle
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r={node.size}
              fill={i % 2 === 0 ? "#22D3EE" : "#A855F7"}
              animate={{ opacity: [0.3, 1, 0.3], r: [node.size, node.size * 1.5, node.size] }}
              transition={{ duration: node.duration, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r={node.size * 3}
              fill="transparent"
              stroke={i % 2 === 0 ? "rgba(34, 211, 238, 0.15)" : "rgba(168, 85, 247, 0.15)"}
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>

      {/* Futuristic sweep scan line */}
      <div className="absolute inset-x-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent shadow-[0_0_10px_#00E5FF] opacity-40 pointer-events-none scanner-line" />

      {/* Core central stage container */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-lg text-center px-6">

        {/* Circular Holographic Orbit Ring with Energy Pulse */}
        <div className="relative w-44 h-44 flex items-center justify-center mb-8">
          
          {/* External Pulsating Halo Ring */}
          <motion.div 
            className="absolute inset-0 rounded-full border border-[#00E5FF]/20"
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          
          {/* Animated Dashed Cyber Ring */}
          <motion.div 
            className="absolute inset-2 rounded-full border-2 border-dashed border-[#A855F7]/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          />

          {/* Solid Neon Blue Ring Accent */}
          <div className="absolute inset-4 rounded-full border border-[#00E5FF]/40 shadow-[0_0_15px_rgba(0,229,255,0.15)]" />

          {/* Premium Logo Reveal Stage */}
          <AnimatePresence mode="wait">
            {phase !== 'network' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
                className="relative z-20 w-28 h-28 rounded-full bg-slate-950 border-2 border-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.4)] flex items-center justify-center overflow-hidden"
              >
                <img 
                  src={sparcLogo} 
                  alt="SPARC Logo" 
                  className="w-full h-full object-cover rounded-full" 
                  referrerPolicy="no-referrer"
                />

                {/* Cyber particle sweeps on logo surface */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent w-full h-full rotate-45 transform translate-y-full hover:translate-y-[-100%] transition-transform duration-1000 animate-[pulse_3s_infinite]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Text Area */}
        <div className="min-h-[140px] flex flex-col items-center">
          
          <AnimatePresence mode="wait">
            {phase !== 'collaboration' && phase !== 'conclude' ? (
              <motion.div
                key="sparc-text"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="space-y-3"
              >
                {/* Title */}
                <h1 className="text-2xl font-black text-white tracking-widest uppercase flex items-center justify-center gap-2">
                  <span className="text-[#00E5FF]">{typedTitle}</span>
                  {(phase === 'logo' || phase === 'text') && typedTitle.length < titleText.length && (
                    <span className="w-1.5 h-6 bg-[#00E5FF] animate-pulse shrink-0" />
                  )}
                </h1>

                {/* Tagline */}
                {phase === 'text' && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-xs text-[#94A3B8] uppercase tracking-wider font-sans font-medium"
                  >
                    Empowering Innovation <span className="text-[#A855F7]">•</span> Research <span className="text-[#A855F7]">•</span> Learning
                  </motion.p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="collab-text"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <span className="text-[10px] text-[#A855F7] font-black uppercase tracking-widest block animate-pulse">
                  // OFFICIAL_COLLABORATION_METRICS
                </span>

                <h3 className="text-sm font-bold text-[#94A3B8] uppercase tracking-widest">
                  IN COLLABORATION WITH
                </h3>

                <h2 className="text-lg font-black text-white tracking-wider uppercase leading-snug bg-gradient-to-r from-[#00E5FF] via-white to-[#A855F7] bg-clip-text text-transparent px-4">
                  CYBER SIMULATOR AWARENESS
                </h2>

                <div className="flex items-center justify-center gap-1.5 mt-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00FF9D] animate-ping" />
                  <span className="text-[9px] font-bold text-[#00FF9D] uppercase tracking-widest">Link Secured 100%</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Tiny security credentials footer marker */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1 }}
          className="mt-12 text-[8px] tracking-widest text-[#94A3B8] uppercase"
        >
          NIST SECURE INTERFACE PROTOCOL // SPARC_SEC_COORD
        </motion.div>

      </div>

    </div>
  );
}
