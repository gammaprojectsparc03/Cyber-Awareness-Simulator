/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TargetRoute, SimulatedUser, UserRole } from '../types';
import { 
  Shield, 
  Lock, 
  Mail, 
  User, 
  ArrowLeft, 
  ArrowRight,
  CheckCircle, 
  AlertCircle, 
  Eye, 
  EyeOff,
  RefreshCw,
  Terminal,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';
import { INITIAL_SIMULATED_USERS } from '../constants';
import { auth, db } from "../firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";

import { doc, setDoc, getDoc } from "firebase/firestore";
interface AuthScreensProps {
  currentRoute: TargetRoute;
  onNavigate: (route: TargetRoute) => void;
  onLoginSuccess: (user: SimulatedUser) => void;
}

export default function AuthScreens({ currentRoute, onNavigate, onLoginSuccess }: AuthScreensProps) {
  // Input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // Portal routing state: select portal, student form, admin form
  const [authPortalMode, setAuthPortalMode] = useState<'select' | 'student' | 'admin'>('select');

  // Validation/Interactive feedback
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Persistent Simulated Users database
  const getSimulatedUsers = (): SimulatedUser[] => {
    const stored = localStorage.getItem('cyber_simulator_users');
    if (!stored) {
      localStorage.setItem('cyber_simulator_users', JSON.stringify(INITIAL_SIMULATED_USERS));
      return INITIAL_SIMULATED_USERS;
    }
    return JSON.parse(stored);
  };

  const saveSimulatedUser = (user: SimulatedUser) => {
    const current = getSimulatedUsers();
    const filtered = current.filter(u => u.email.toLowerCase() !== user.email.toLowerCase());
    const updated = [...filtered, user];
    localStorage.setItem('cyber_simulator_users', JSON.stringify(updated));
  };

  // Action: LOGIN
 const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
        setErrorMsg("Please enter your email and password.");
        return;
    }

    try {

        const credential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const uid = credential.user.uid;

        const docSnap = await getDoc(doc(db, "users", uid));

        if (!docSnap.exists()) {
            setErrorMsg("User profile not found.");
            return;
        }

        const user = docSnap.data() as SimulatedUser;

        onLoginSuccess(user);

    } catch (error: any) {
        setErrorMsg(error.message);
    }
};
  // Action: SIGN UP
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMsg('');
    setSuccessMsg('');

    if (!fullName || !email || !password || !confirmPassword) {
        setErrorMsg("All credential parameters are required.");
        return;
    }

    if (password !== confirmPassword) {
        setErrorMsg("Passwords do not match.");
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const firebaseUser = userCredential.user;

        const newUser: SimulatedUser = {
            fullName,
            email,
            password: "",
            role: UserRole.STUDENT,
            isOnboarded: false,
            xpPoints: 0,
            streakDays: 1,
            badges: [],
            preferences: []
        };

        await setDoc(doc(db, "users", firebaseUser.uid), newUser);

        setSuccessMsg("Account created successfully!");

        onLoginSuccess(newUser);

    } catch (error: any) {
    console.error("Firebase Signup Error:", error);
    console.error("Code:", error.code);
    console.error("Message:", error.message);

    setErrorMsg(`${error.code}: ${error.message}`);
}
};
     

  // Action: FORGOT PASSWORD
 const handleForgotPassword = async (
    e: React.FormEvent
) => {

    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (!email) {

        setErrorMsg(
            "Enter your email."
        );

        return;

    }

    try {

        await sendPasswordResetEmail(
            auth,
            email
        );

        setSuccessMsg(
            "Password reset email sent."
        );

    } catch (err: any) {

        setErrorMsg(err.message);

    }

};

  // Render Login Card
  const renderLogin = (portalMode: 'student' | 'admin') => {
    const isStudent = portalMode === 'student';
    return (
      <form onSubmit={(e) => handleLogin(e, portalMode)} className="space-y-5 font-mono">
        <div className="text-center pb-2">
          <h2 className={`text-xl font-black uppercase tracking-wider ${isStudent ? 'text-cyan-400 neon-glow-blue' : 'text-pink-500 neon-glow-pink'}`}>
            {isStudent ? '// STUDENT_SECURITY_GATEWAY' : '// ADMINISTRATIVE_COMMAND_UPLINK'}
          </h2>
          <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">
            {isStudent ? 'PROMPT PROTOCOL ACCESS TERMINAL' : 'SECURE ROOT TELEMETRY COMMAND CONSOLE'}
          </p>
        </div>

        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="p-3.5 bg-pink-950/40 border border-pink-500/40 rounded text-pink-400 text-xs flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-pink-500" />
            <span className="font-semibold">{errorMsg}</span>
          </motion.div>
        )}

        {successMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            className={`p-3.5 rounded text-xs flex items-start gap-2.5 border ${
              isStudent ? 'bg-cyan-950/40 border-cyan-500/40 text-cyan-300' : 'bg-pink-950/40 border-pink-500/40 text-pink-300'
            }`}
          >
            <CheckCircle className={`w-4 h-4 mt-0.5 shrink-0 ${isStudent ? 'text-cyan-400' : 'text-pink-400'}`} />
            <span className="font-semibold">{successMsg}</span>
          </motion.div>
        )}

        {/* Input 1: Email */}
        <div className="space-y-1.5">
          <label htmlFor="email_login" className={`block text-[10px] font-black uppercase tracking-widest ${isStudent ? 'text-cyan-400' : 'text-pink-400'}`}>
            {isStudent ? 'CADET_EMAIL_MAPPING' : 'ADMIN_CREDENTIAL_MAPPING'}
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
              <Mail className="w-4 h-4" />
            </span>
            <input
              id="email_login"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isStudent ? "Jane.doe@cyberacademy.edu" : "admin@cyberacademy.edu"}
              className={`w-full pl-10 pr-4 py-3 text-xs bg-[#070a13] border rounded-md focus:outline-none focus:ring-1 text-white transition duration-200 ${
                isStudent ? 'border-white/10 focus:border-cyan-400 focus:ring-cyan-400' : 'border-white/10 focus:border-pink-500 focus:ring-pink-500'
              }`}
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Input 2: Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="pass_login" className={`block text-[10px] font-black uppercase tracking-widest ${isStudent ? 'text-cyan-400' : 'text-pink-400'}`}>
              SEC_PASSPHRASE
            </label>
            <button
              type="button"
              onClick={() => {
                setErrorMsg('');
                setSuccessMsg('');
                onNavigate(TargetRoute.FORGOT_PASSWORD);
              }}
              className="text-[10px] text-pink-500 hover:text-pink-400 transition"
            >
              [ RECOVER_PASSPHRASE ]
            </button>
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
              <Lock className="w-4 h-4" />
            </span>
            <input
              id="pass_login"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className={`w-full pl-10 pr-10 py-3 text-xs bg-[#070a13] border rounded-md focus:outline-none focus:ring-1 text-white transition duration-200 ${
                isStudent ? 'border-white/10 focus:border-cyan-400 focus:ring-cyan-400' : 'border-white/10 focus:border-pink-500 focus:ring-pink-500'
              }`}
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-300 transition"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Remember me Filter */}
        <div className="flex items-center">
          <label className="flex items-center gap-2 select-none cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className={`w-4 h-4 rounded bg-[#070a13] border-white/10 focus:ring-offset-0 transition ${
                isStudent ? 'text-cyan-500 focus:ring-cyan-400' : 'text-pink-500 focus:ring-pink-500'
              }`}
            />
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">SECURE THIS TERMINAL FOR 30 DAYS</span>
          </label>
        </div>

        {/* Submit Login */}
        <motion.button
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className={`w-full py-3 px-4 rounded font-black text-xs uppercase tracking-widest transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer ${
            isStudent 
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:brightness-110' 
              : 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.3)] hover:brightness-110'
          }`}
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              {isStudent ? 'SYNCHRONIZING SECURE TUNNELS...' : 'ESTABLISHING ROOT LINK...'}
            </>
          ) : (
            <>
              {isStudent ? 'ESTABLISH CONNECTION' : 'AUTHENTICATE ACCESS'}
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </motion.button>

        {/* Interactive Helper Hint */}
        <div className={`p-3 bg-[#070a13] border rounded text-[10px] space-y-1 ${isStudent ? 'border-cyan-500/20' : 'border-pink-500/20'}`}>
          <span className={`font-black block ${isStudent ? 'text-cyan-400' : 'text-pink-400'}`}>
            {isStudent ? '// INJECTED STUDENT SIGNIN PRESETS:' : '// INJECTED ADMINISTRATOR SIGNIN PRESETS:'}
          </span>
          <div className="flex justify-between text-slate-400">
            <span>EMAIL_UID: <code className="bg-slate-900 border border-white/5 px-1 rounded text-cyan-300 select-all">{isStudent ? 'student@cyberacademy.edu' : 'admin@cyberacademy.edu'}</code></span>
          </div>
          {isStudent && (
            <div className="flex justify-between text-slate-400">
              <span>EMAIL_UID: <code className="bg-slate-900 border border-white/5 px-1 rounded text-cyan-300 select-all">mentor@cyberacademy.edu</code></span>
            </div>
          )}
          {!isStudent && (
            <div className="flex justify-between text-slate-400">
              <span>EMAIL_UID: <code className="bg-slate-900 border border-white/5 px-1 rounded text-cyan-300 select-all">superadmin@cyberacademy.edu</code></span>
            </div>
          )}
          <div className="flex justify-between text-slate-400">
            <span>PASSPHRASE: <code className="bg-slate-900 border border-white/5 px-1 rounded text-pink-400 select-all">password123</code></span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
          <button
            type="button"
            onClick={() => {
              setErrorMsg('');
              setSuccessMsg('');
              setAuthPortalMode('select');
            }}
            className="text-[10px] font-bold text-slate-400 hover:text-white transition flex items-center gap-1.5 uppercase cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Portal Selection
          </button>
          
          {isStudent && (
            <div className="text-[11px] text-slate-400 uppercase tracking-wider">
              NEW CADET?{' '}
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setSuccessMsg('');
                  onNavigate(TargetRoute.SIGNUP);
                }}
                className="font-black text-[#00f3ff] hover:underline"
              >
                GENERATE_ID
              </button>
            </div>
          )}
        </div>
      </form>
    );
  };

  // Render Signup Card
  const renderSignUp = () => (
    <form onSubmit={handleSignUp} className="space-y-4 font-mono">
      <div className="text-center pb-2">
        <h2 className="text-xl font-black text-white uppercase tracking-wider neon-glow-pink">// REGISTER_NEW_SIMULATOR</h2>
        <p className="text-[11px] text-slate-400 mt-1 uppercase tracking-widest">INITIALIZE ACADEMIC MATRIX ID</p>
      </div>

      {errorMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 bg-pink-950/40 border border-pink-500/40 rounded text-pink-400 text-xs flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-pink-500" />
          <span className="font-semibold">{errorMsg}</span>
        </motion.div>
      )}

      {successMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 bg-cyan-950/40 border border-cyan-500/40 rounded text-cyan-300 text-xs flex items-start gap-2.5"
        >
          <CheckCircle className="w-4 h-4 mt-0.5 shrink-0 text-cyan-400" />
          <span className="font-semibold">{successMsg}</span>
        </motion.div>
      )}

      {/* Input 1: Full Name */}
      <div className="space-y-1.5">
        <label htmlFor="signup_name" className="block text-[10px] font-black text-pink-500 uppercase tracking-widest">
          CADET_FULL_NAME
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
            <User className="w-4 h-4" />
          </span>
          <input
            id="signup_name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Mercer"
            className="w-full pl-10 pr-4 py-3 text-xs bg-[#070a13] border border-white/10 rounded-md focus:outline-none focus:border-pink-550 focus:ring-1 focus:ring-pink-500 text-white transition duration-200"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Input 2: Email */}
      <div className="space-y-1.5">
        <label htmlFor="signup_email" className="block text-[10px] font-black text-pink-500 uppercase tracking-widest">
          CADET_EMAIL_ROUTING
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
            <Mail className="w-4 h-4" />
          </span>
          <input
            id="signup_email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@cyberacademy.edu"
            className="w-full pl-10 pr-4 py-3 text-xs bg-[#070a13] border border-white/10 rounded-md focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 text-white transition duration-200"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Input 3: Password */}
      <div className="space-y-1.5">
        <label htmlFor="signup_password" className="block text-[10px] font-black text-pink-500 uppercase tracking-widest">
          CYBER_SEC_PASSPHRASE
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
            <Lock className="w-4 h-4" />
          </span>
          <input
            id="signup_password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full pl-10 pr-10 py-3 text-xs bg-[#070a13] border border-white/10 rounded-md focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 text-white transition duration-200"
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-300 transition"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Input 4: Confirm Password */}
      <div className="space-y-1.5">
        <label htmlFor="signup_confirm" className="block text-[10px] font-black text-pink-500 uppercase tracking-widest">
          VERIFY_SEC_PASSPHRASE
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
            <Lock className="w-4 h-4" />
          </span>
          <input
            id="signup_confirm"
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full pl-10 pr-4 py-3 text-xs bg-[#070a13] border border-white/10 rounded-md focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 text-white transition duration-200"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Submit Register */}
      <motion.button
        type="submit"
        disabled={isLoading}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="w-full py-3 px-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded font-black text-xs uppercase tracking-widest transition shadow-[0_0_15px_rgba(236,72,153,0.3)] hover:brightness-110 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin" />
            GENERATING SECURE MATRIX...
          </>
        ) : (
          <>
            PROVISION SECURITY TERMINAL
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </motion.button>

      <div className="text-center pt-2 text-[11px] text-slate-400 uppercase tracking-wider">
        RETURNING CADET OFFICER?{' '}
        <button
          type="button"
          onClick={() => {
            setErrorMsg('');
            setSuccessMsg('');
            onNavigate(TargetRoute.LOGIN);
          }}
          className="font-black text-pink-500 hover:underline"
        >
          SEC_LOGIN
        </button>
      </div>
    </form>
  );

  // Render Forgot Password Card
  const renderForgotPassword = () => (
    <form onSubmit={handleForgotPassword} className="space-y-5 font-mono">
      <div className="text-center pb-2">
        <h2 className="text-xl font-black text-white uppercase tracking-wider neon-glow-purple">// DECRYPT_RECOVERY</h2>
        <p className="text-[11px] text-slate-400 mt-1 uppercase tracking-widest">TRANSMIT PASSKEY DECRYPTION ATTESTATION</p>
      </div>

      {errorMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 bg-pink-950/40 border border-pink-500/40 rounded text-pink-400 text-xs flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-pink-500" />
          <span className="font-semibold">{errorMsg}</span>
        </motion.div>
      )}

      {successMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 bg-cyan-950/40 border border-cyan-500/40 rounded text-cyan-300 text-xs flex items-start gap-2.5 font-sans"
        >
          <CheckCircle className="w-4 h-4 mt-0.5 shrink-0 text-cyan-400" />
          <span className="font-medium leading-tight">{successMsg}</span>
        </motion.div>
      )}

      {/* Input Email */}
      <div className="space-y-1.5">
        <label htmlFor="reset_email" className="block text-[10px] font-black text-purple-400 uppercase tracking-widest">
          REGISTERED_EMAIL_UID
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
            <Mail className="w-4 h-4" />
          </span>
          <input
            id="reset_email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@cyberacademy.edu"
            className="w-full pl-10 pr-4 py-3 text-xs bg-[#070a13] border border-white/10 rounded-md focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 text-white transition duration-200"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Reset submit */}
      <motion.button
        type="submit"
        disabled={isLoading}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded font-black text-xs uppercase tracking-widest transition shadow-[0_0_15px_rgba(157,78,221,0.3)] hover:brightness-110 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin" />
            TRANSMITTING SECURE RECOVERY KEY...
          </>
        ) : (
          <>
            GENERATE RECOVERY ATTRIBUTES
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </motion.button>

      <div className="flex items-center justify-between pt-2 border-t border-white/[0.08]">
        <button
          type="button"
          onClick={() => {
            setErrorMsg('');
            setSuccessMsg('');
            onNavigate(TargetRoute.LOGIN);
          }}
          className="text-[10px] font-bold text-slate-400 hover:text-white transition flex items-center gap-1.5 uppercase"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Return to Login
        </button>
        <button
          type="button"
          onClick={() => {
            setErrorMsg('');
            setSuccessMsg('');
            onNavigate(TargetRoute.SIGNUP);
          }}
          className="text-[10px] font-bold text-pink-500 hover:text-pink-400 transition uppercase"
        >
          Enroll New ID
        </button>
      </div>
    </form>
  );

  const renderPortalSelection = () => (
    <div className="space-y-6 font-mono text-left">
      <div className="text-center pb-2 border-b border-white/[0.06]">
        <h2 className="text-lg font-black text-white uppercase tracking-wider neon-glow-blue">
          // SYSTEM_ACCESS_LEVEL_AUTHENTICATION
        </h2>
        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">
          CHOOSE YOUR SECURE AUTHENTICATION PORTAL
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        {/* Student Terminal selection card */}
        <motion.div
          whileHover={{ y: -3, borderColor: 'rgba(6, 182, 212, 0.4)', boxShadow: '0 0 20px rgba(6,182,212,0.15)' }}
          onClick={() => {
            setErrorMsg('');
            setSuccessMsg('');
            setAuthPortalMode('student');
          }}
          className="border border-white/[0.08] bg-[#070a13]/70 p-5 rounded-lg cursor-pointer transition-all flex flex-col justify-between group h-full hover:bg-cyan-950/5"
        >
          <div className="space-y-3.5">
            <div className="w-10 h-10 rounded bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/25 group-hover:text-cyan-300 transition-colors">
              <Zap className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xs font-black text-cyan-400 uppercase tracking-widest">
                [ STUDENT_PORTAL ]
              </h3>
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed font-sans normal-case">
                Access your cybersecurity sandbox, take campaigns, participate in threat-hunting stories, solve interactive lab quizzes, chat with AI mentors, claim NFT credentials, and track your active learning streak progress.
              </p>
            </div>
          </div>
          <div className="pt-5 border-t border-white/[0.04] mt-4">
            <span className="text-[9px] font-bold text-cyan-400 flex items-center gap-1 group-hover:translate-x-1.5 transition-transform uppercase tracking-wider">
              INITIATE_STUDENT_SESSION <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </motion.div>

        {/* Admin uplink gateway selection card */}
        <motion.div
          whileHover={{ y: -3, borderColor: 'rgba(244, 63, 94, 0.4)', boxShadow: '0 0 20px rgba(244,63,94,0.15)' }}
          onClick={() => {
            setErrorMsg('');
            setSuccessMsg('');
            setAuthPortalMode('admin');
          }}
          className="border border-white/[0.08] bg-[#070a13]/70 p-5 rounded-lg cursor-pointer transition-all flex flex-col justify-between group h-full hover:bg-pink-950/5"
        >
          <div className="space-y-3.5">
            <div className="w-10 h-10 rounded bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 group-hover:bg-pink-500/25 group-hover:text-pink-300 transition-colors">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-black text-pink-500 uppercase tracking-widest">
                [ ADMIN_GATEWAY ]
              </h3>
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed font-sans normal-case">
                Manage platform database content nodes, customize academic stories/quizzes, alter user records, oversee leaderboard scoring matrices, analyze live platform telemetry, and review security access audit trails.
              </p>
            </div>
          </div>
          <div className="pt-5 border-t border-white/[0.04] mt-4">
            <span className="text-[9px] font-bold text-pink-500 flex items-center gap-1 group-hover:translate-x-1.5 transition-transform uppercase tracking-wider">
              ESTABLISH_ADMIN_UPLINK <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </motion.div>
      </div>

      <div className="text-center pt-3 border-t border-white/[0.06] text-[9px] text-slate-500 uppercase tracking-widest">
        CRITICAL: All unauthorized administrative login attempts are securely logged.
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#070a13] font-sans flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative antialiased overflow-hidden">
      
      {/* Laser line effect mapping */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 z-50 shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
      
      {/* Background neon glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      {/* Absolute top return button */}
      <div className="absolute top-6 left-6 z-10">
        <motion.button
          whileHover={{ x: -2 }}
          onClick={() => onNavigate(TargetRoute.LANDING)}
          className="px-4 py-2 border border-white/10 bg-[#0f1322]/80 backdrop-blur rounded-lg text-xs font-mono font-bold text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 shadow-md transition flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          [ BACK_PORTAL ]
        </motion.button>
      </div>

      <div className={`sm:mx-auto sm:w-full relative z-10 transition-all duration-300 ${
        currentRoute === TargetRoute.LOGIN && authPortalMode === 'select' ? 'sm:max-w-2xl' : 'sm:max-w-md'
      }`}>
        <div className="flex justify-center items-center gap-2.5 mb-6">
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-black transition-all ${
              currentRoute === TargetRoute.LOGIN && authPortalMode === 'admin' 
                ? 'bg-gradient-to-br from-pink-400 to-rose-600' 
                : 'bg-gradient-to-br from-cyan-400 to-blue-600'
            }`}
          >
            <Shield className="w-5.5 h-5.5 stroke-[2.5]" />
          </motion.div>
          <span className={`font-extrabold text-xl tracking-wider font-mono transition-colors ${
            currentRoute === TargetRoute.LOGIN && authPortalMode === 'admin' ? 'text-pink-500 neon-glow-pink' : 'text-cyan-450 neon-glow-blue'
          }`}>CMA</span>
        </div>

        {/* Outer Glassmorphic Card structure layout conforming to guidelines */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className={`bg-[#0f1322]/85 border p-8 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_15px_rgba(6,182,212,0.1)] relative backdrop-blur-md transition-colors duration-300 ${
            currentRoute === TargetRoute.LOGIN && authPortalMode === 'admin' ? 'border-pink-500/20 shadow-[0_0_20px_rgba(244,63,94,0.15)]' : 'border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.15)]'
          }`}
        >
          <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r transition-all duration-300 ${
            currentRoute === TargetRoute.LOGIN && authPortalMode === 'admin' ? 'from-pink-500 to-rose-600' : 'from-cyan-400 to-purple-600'
          }`} />
          
          {currentRoute === TargetRoute.LOGIN && authPortalMode === 'select' && renderPortalSelection()}
          {currentRoute === TargetRoute.LOGIN && authPortalMode === 'student' && renderLogin('student')}
          {currentRoute === TargetRoute.LOGIN && authPortalMode === 'admin' && renderLogin('admin')}
          {currentRoute === TargetRoute.SIGNUP && renderSignUp()}
          {currentRoute === TargetRoute.FORGOT_PASSWORD && renderForgotPassword()}
        </motion.div>

        {/* Legal credentials context footer */}
        <div className="text-center mt-8 text-[10px] text-slate-500 font-mono tracking-widest leading-normal uppercase">
          SECURE ENCRYPTED NODE HANDSHAKE IN SESSION // TLS_V1.3
          <br />
          COMPLIES WITH FIPS-140 COMPLIANT ARCH SYSTEM LOGS
        </div>
      </div>
    </div>
  );
}
