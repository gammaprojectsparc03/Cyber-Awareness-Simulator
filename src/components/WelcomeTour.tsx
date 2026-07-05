/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TargetRoute } from '../types';
import { WELCOME_TOUR_SLIDES } from '../constants';
import { 
  Terminal, 
  BookOpen, 
  Award, 
  Cpu, 
  ArrowRight, 
  ArrowLeft,
  ChevronRight,
  Shield,
  HelpCircle,
  Eye,
  Radar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WelcomeTourProps {
  onNavigate: (route: TargetRoute) => void;
  onMarkOnboarded: () => void;
}

function getSlideIcon(iconName: string, className: string = "w-10 h-10 text-cyan-400") {
  switch (iconName) {
    case 'Terminal': return <Terminal className={className} />;
    case 'BookOpen': return <BookOpen className={className} />;
    case 'Award': return <Award className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    default: return <HelpCircle className={className} />;
  }
}

export default function WelcomeTour({ onNavigate, onMarkOnboarded }: WelcomeTourProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const totalSlides = WELCOME_TOUR_SLIDES.length;

  const handleNext = () => {
    if (activeIdx < totalSlides - 1) {
      setActiveIdx(prev => prev + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrev = () => {
    if (activeIdx > 0) {
      setActiveIdx(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    onMarkOnboarded();
    onNavigate(TargetRoute.DASHBOARD);
  };

  const currentSlide = WELCOME_TOUR_SLIDES[activeIdx];

  return (
    <div className="min-h-screen bg-[#070a13] font-sans flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative antialiased overflow-hidden">
      
      {/* Top Laser highlight line */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 z-50 shadow-[0_0_15px_rgba(6,182,212,0.8)]" />

      {/* Decorative cyber ambient mesh */}
      <div className="absolute top-[30%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[30%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      {/* Platform banner in background */}
      <div className="absolute top-6 flex items-center gap-2">
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-black"
        >
          <Shield className="w-4.5 h-4.5 stroke-[2.5]" />
        </motion.div>
        <span className="font-extrabold text-xs tracking-widest text-[#00f3ff] uppercase font-mono">
          CMA // DEPLOYMENT_WIZARD
        </span>
      </div>

      <div className="max-w-2xl w-full bg-[#0f1322]/85 border border-cyan-500/20 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_15px_rgba(6,182,212,0.05)] overflow-hidden p-8 sm:p-12 space-y-8 flex flex-col justify-between min-h-[480px] relative backdrop-blur-md">
        
        {/* Real neon indicator overlay */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-purple-600" />

        {/* Skip button in header */}
        <div className="flex justify-between items-center pb-4 border-b border-white/[0.08] font-mono">
          <span className="text-[10px] font-bold text-slate-450 tracking-widest text-cyan-400 uppercase">
            // SLIDE_COORDINATES: {activeIdx + 1} _OF_ {totalSlides}
          </span>
          <button
            onClick={handleFinish}
            className="text-[10px] font-bold tracking-widest text-pink-500 hover:text-pink-400 transition"
          >
            [ SKIP_TOUR ]
          </button>
        </div>

        {/* Dynamic Carousel Frame with Motion AnimatePresence */}
        <div className="flex-grow py-6 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex items-start md:items-center gap-4">
                <div className="p-3.5 bg-cyan-950/40 border border-cyan-500/30 rounded-xl w-fit shadow-[0_0_12px_rgba(6,182,212,0.2)] shrink-0">
                  {getSlideIcon(currentSlide.icon)}
                </div>
                <div>
                  <span className="text-[9px] font-mono tracking-widest font-black text-cyan-300 uppercase bg-cyan-950/60 border border-cyan-500/30 px-2.5 py-1 rounded inline-block">
                    SYSTEM_NODE :: {currentSlide.category.toUpperCase()}
                  </span>
                  <h2 className="text-xl sm:text-2.5xl font-black text-white mt-1.5 leading-none tracking-tight font-mono">
                    {currentSlide.title}
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans pt-2">
                {currentSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators and Navigation Controls bar */}
        <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between font-mono">
          
          {/* Back button */}
          <button
            onClick={handlePrev}
            disabled={activeIdx === 0}
            className="px-3.5 py-2 text-xs font-bold text-slate-500 hover:text-white disabled:opacity-20 transition flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {WELCOME_TOUR_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-1.5 cursor-pointer transition-all duration-300 ${
                  idx === activeIdx ? 'w-6 bg-cyan-400' : 'w-2 bg-slate-800 hover:bg-slate-700'
                }`}
                aria-label={`Go to onboarding slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Next/Finish button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="px-5 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black rounded text-xs font-black transition shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center gap-1.5 cursor-pointer leading-none uppercase tracking-widest hover:brightness-110"
          >
            {activeIdx === totalSlides - 1 ? (
              <>
                LAUNCH SYSTEM
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                NEXT NODE
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </div>
      </div>

      <div className="text-center mt-6 text-[10px] text-slate-500 font-mono tracking-widest uppercase">
        SECURE EDUCATION SYSTEM STANDARDS ENGAGED // GOOD LUCK CO-PILOT
      </div>
    </div>
  );
}
