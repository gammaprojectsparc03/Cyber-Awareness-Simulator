/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EducationLevel, LearningPreference, SimulatedUser, TargetRoute } from '../types';
import { 
  LEARNING_PREFERENCES, 
  AVATAR_COLORS, 
  EDUCATION_LEVELS 
} from '../constants';
import { 
  ShieldAlert, 
  KeyRound, 
  MailWarning, 
  Bug, 
  Lock, 
  FileSearch,
  ArrowRight,
  ArrowLeft,
  User,
  Upload,
  Check,
  CheckCircle,
  HelpCircle,
  Sparkles,
  Shield,
  Fingerprint
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OnboardingFlowProps {
  user: SimulatedUser;
  onNavigate: (route: TargetRoute) => void;
  onOnboardingComplete: (updatedFields: Partial<SimulatedUser>) => void;
}

function getPreferenceIcon(iconName: string, className: string = "w-5 h-5") {
  switch (iconName) {
    case 'ShieldAlert': return <ShieldAlert className={className} />;
    case 'KeyRound': return <KeyRound className={className} />;
    case 'MailWarning': return <MailWarning className={className} />;
    case 'Bug': return <Bug className={className} />;
    case 'Lock': return <Lock className={className} />;
    case 'FileSearch': return <FileSearch className={className} />;
    default: return <HelpCircle className={className} />;
  }
}

export default function OnboardingFlow({ user, onNavigate, onOnboardingComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1: Education level state
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel>(
    user.educationLevel || EducationLevel.UNDERGRADUATE
  );

  // Step 2: Customizer states
  const [fullName, setFullName] = useState(user.fullName);
  const [avatarSeed, setAvatarSeed] = useState(user.avatarSeed || 'ST');
  const [selectedColor, setSelectedColor] = useState(user.avatarColor || AVATAR_COLORS[0]);
  const [selectedPrefs, setSelectedPrefs] = useState<string[]>(user.preferences || []);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleTogglePreference = (id: string) => {
    if (selectedPrefs.includes(id)) {
      setSelectedPrefs(prev => prev.filter(p => p !== id));
    } else {
      setSelectedPrefs(prev => [...prev, id]);
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFullName(val);
    const initials = val.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'ST';
    setAvatarSeed(initials);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFile(file.name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0].name);
    }
  };

  const handleStep1Submit = () => {
    setStep(2);
  };

  const handleStep2Submit = () => {
    onOnboardingComplete({
      educationLevel: selectedLevel,
      fullName: fullName,
      avatarSeed: avatarSeed,
      avatarColor: selectedColor,
      preferences: selectedPrefs,
    });
    // Jump straight to the welcome tour
    onNavigate(TargetRoute.ONBOARDING_TOUR);
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 font-sans flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative antialiased overflow-hidden">
      
      {/* Absolute laser header line */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 z-50 shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
      
      {/* Decorative cyber matrices */}
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-96 h-96 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      {/* Return button */}
      <div className="absolute top-6 left-6 z-10 font-mono">
        <button
          onClick={() => onNavigate(TargetRoute.LANDING)}
          className="px-4 py-2 border border-white/10 bg-[#0f1322]/80 backdrop-blur rounded-lg text-xs font-bold text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 shadow-md transition flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          [ DE_AUTH_TERMINAL ]
        </button>
      </div>

      <main className="sm:mx-auto sm:w-full sm:max-w-2xl relative z-10 font-mono">
        {/* Header brand details */}
        <div className="flex flex-col items-center mb-8 text-center">
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeOut' }}
            className="w-11 h-11 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center text-black shadow-[0_0_15px_rgba(6,182,212,0.4)] mb-3"
          >
            <Fingerprint className="w-6 h-6 stroke-[2]" />
          </motion.div>
          
          <h1 className="text-xl font-black tracking-widest text-white uppercase neon-glow-blue">CADET_CLEARANCE_STATION</h1>
          <p className="text-[10px] text-slate-400 tracking-wider uppercase mt-1">CONFIGURING INDUCTOR CODES & FOCUS VARIABLES</p>
        </div>

        {/* Multi-step progress tracker */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="flex items-center gap-1.5">
            <span className={`w-3 h-3 rounded-full flex items-center justify-center text-[8px] font-bold ${
              step >= 1 ? 'bg-cyan-400 text-black shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'bg-slate-800 text-slate-400'
            }`}>1</span>
            <span className={`text-[10px] font-bold tracking-widest ${step === 1 ? 'text-cyan-400' : 'text-slate-500'}`}>COGNITIVE_STAGERS</span>
          </div>
          <div className="w-8 h-px bg-white/10" />
          <div className="flex items-center gap-1.5">
            <span className={`w-3 h-3 rounded-full flex items-center justify-center text-[8px] font-bold ${
              step >= 2 ? 'bg-purple-500 text-slate-100 shadow-[0_0_8px_rgba(168,85,247,0.8)]' : 'bg-slate-800 text-slate-400'
            }`}>2</span>
            <span className={`text-[10px] font-bold tracking-widest ${step === 2 ? 'text-purple-400' : 'text-slate-500'}`}>SIM_CREDENTIALS</span>
          </div>
        </div>

        {/* Main Content Card frame */}
        <div className="bg-[#0f1322]/85 border border-cyan-500/20 rounded-xl shadow-[0_25px_50px_rgba(0,0,0,0.8),0_0_15px_rgba(6,182,212,0.05)] p-6 sm:p-8 backdrop-blur-md relative overflow-hidden">
          
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500" />

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="text-left border-b border-white/[0.08] pb-4">
                  <span className="text-[10px] text-cyan-400 font-bold tracking-widest block uppercase">// CLEARANCE STEP 1</span>
                  <h2 className="text-base font-black text-white uppercase tracking-wider mt-1">Select Academic Simulator Level</h2>
                  <p className="text-xs text-slate-450 font-sans mt-0.5 text-slate-400">This calibrates our smart interactive threat matrices, diagnostic labs, and learning speed presets dynamically.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {EDUCATION_LEVELS.map((lvl) => {
                    const isSelected = selectedLevel === lvl.level;
                    return (
                      <motion.button
                        key={lvl.level}
                        type="button"
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setSelectedLevel(lvl.level as EducationLevel)}
                        className={`p-4 text-left rounded-lg border transition duration-150 flex flex-col justify-between ${
                          isSelected 
                            ? 'bg-gradient-to-br from-cyan-950/40 to-blue-950/40 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)] text-white' 
                            : 'bg-[#070a13] border-white/10 text-slate-400 hover:border-slate-800 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-xs font-black uppercase tracking-wider">{lvl.level}</span>
                          <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-cyan-400 border-cyan-400 text-black' : 'border-white/20'
                          }`}>
                            {isSelected && <Check className="w-2.5 h-2.5 stroke-[3.5px]" />}
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-2 font-sans font-medium">{lvl.description}</p>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-8 pt-5 border-t border-white/[0.08] flex justify-end">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleStep1Submit}
                    className="bg-cyan-455 hover:bg-cyan-500 bg-cyan-400 text-black px-6 py-3 rounded-lg font-black text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center gap-1.5"
                  >
                    CONTINUE_PARAMETERS
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="text-left border-b border-white/[0.08] pb-4">
                  <span className="text-[10px] text-purple-400 font-bold tracking-widest block uppercase">// CLEARANCE STEP 2</span>
                  <h2 className="text-base font-black text-white uppercase tracking-wider mt-1">Configure Simulator Operator Signature</h2>
                  <p className="text-xs text-slate-450 font-sans mt-0.5 text-slate-400">Define code parameters, multi-select cybersecurity topics, and provide personal workspace validation markers.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Column: Avatar Customizer and Dragger */}
                  <div className="lg:col-span-5 space-y-4">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      1. OP_IDENTITY
                    </span>

                    <div className="flex flex-col gap-3 py-1 bg-slate-950/45 p-3.5 rounded-lg border border-white/[0.05]">
                      <div className="flex items-center gap-3.5">
                        <div 
                          className="w-12 h-12 rounded-lg flex items-center justify-center text-lg font-black text-white shadow-inner relative overflow-hidden"
                          style={{ backgroundColor: selectedColor }}
                        >
                          <span className="relative z-10">{avatarSeed}</span>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                        </div>
                        
                        <div className="flex-grow">
                          <span className="text-[9px] text-slate-500 block">UID_COORDINATES</span>
                          <div className="flex items-center gap-1.5 mt-1">
                            {AVATAR_COLORS.map((col) => (
                              <button
                                key={col}
                                type="button"
                                onClick={() => setSelectedColor(col)}
                                className={`w-4 h-4 rounded-full border transition cursor-pointer shrink-0 ${
                                  selectedColor === col ? 'border-white scale-125' : 'border-transparent hover:scale-110'
                                }`}
                                style={{ backgroundColor: col }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1 mt-1">
                        <label className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest block">
                          Workspace Name
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={handleNameChange}
                          className="w-full px-3 py-1.5 text-xs bg-[#070a13] border border-white/10 rounded focus:outline-none focus:border-cyan-400 text-white transition font-mono"
                          placeholder="Alex Mercer"
                        />
                      </div>
                    </div>

                    {/* Drag & Drop conforming to guidelines */}
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`border border-dashed rounded-xl p-4 text-center text-xs transition cursor-pointer bg-slate-950/30 ${
                        isDragOver ? 'border-purple-400 bg-purple-950/20' : 'border-white/10 hover:border-cyan-500/40'
                      }`}
                    >
                      <Upload className="w-5 h-5 text-purple-400 mx-auto mb-1.5" />
                      {uploadedFile ? (
                        <div className="text-cyan-3w font-bold flex items-center justify-center gap-1 text-[11px] text-cyan-400">
                          <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
                          <span className="truncate max-w-xs">{uploadedFile}</span>
                        </div>
                      ) : (
                        <div>
                          <label className="cursor-pointer font-bold text-cyan-400 hover:text-cyan-300">
                            Upload Avatar/Creds
                            <input 
                              type="file" 
                              className="hidden" 
                              accept="image/*"
                              onChange={handleFileSelect}
                            />
                          </label>
                          <p className="text-slate-500 text-[9px] mt-0.5">or drop cyber-badge here</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Inner Right: Domain Focus options */}
                  <div className="lg:col-span-7 space-y-3">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                      2. DIRECT FOCUS DOMAINS
                    </span>
                    
                    <div className="space-y-2 max-h-[195px] overflow-y-auto pr-1">
                      {LEARNING_PREFERENCES.map((pref) => {
                        const isChecked = selectedPrefs.includes(pref.id);
                        return (
                          <button
                            key={pref.id}
                            type="button"
                            onClick={() => handleTogglePreference(pref.id)}
                            className={`w-full p-2 text-left rounded-lg border transition duration-155 flex items-start gap-2.5 cursor-pointer ${
                              isChecked 
                                ? 'bg-purple-950/20 border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.1)]' 
                                : 'bg-[#070a13] border-white/10 hover:border-slate-800'
                            }`}
                          >
                            <div className={`p-1.5 rounded-md shrink-0 transition text-xs ${
                              isChecked ? 'bg-purple-600 text-white' : 'bg-slate-900 text-slate-500'
                            }`}>
                              {getPreferenceIcon(pref.icon, "w-3.5 h-3.5")}
                            </div>
                            <div className="flex-grow min-w-0">
                              <div className="flex items-center justify-between">
                                <span className={`text-xs font-black truncate ${isChecked ? 'text-white' : 'text-slate-300'}`}>{pref.label}</span>
                                <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 transition ${
                                  isChecked ? 'bg-purple-600 border-purple-600 text-white' : 'border-white/20'
                                }`}>
                                  {isChecked && <Check className="w-2.5 h-2.5 stroke-[3.5px]" />}
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-white/[0.08] flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-300 transition flex items-center gap-1 uppercase"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous
                  </button>
                  <motion.button
                    type="button"
                    onClick={handleStep2Submit}
                    disabled={!fullName}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-purple-500 hover:bg-purple-400 text-slate-100 px-6 py-3 rounded-lg font-black text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(168,85,247,0.4)] disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
                  >
                    ACTIVATE_VERIFICATION_TOUR
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
}
