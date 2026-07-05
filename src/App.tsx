/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from 'react';

import {
  auth
} from "./firebase";

import {
  onAuthStateChanged,
  signOut
} from "firebase/auth";

import {
  doc,
  getDoc,
  updateDoc
} from "firebase/firestore";

import { db } from "./firebase";
import { TargetRoute, SimulatedUser, UserRole } from './types';
import LandingPage from './components/LandingPage';
import AuthScreens from './components/AuthScreens';
import OnboardingFlow from './components/OnboardingFlow';
import WelcomeTour from './components/WelcomeTour';
import Dashboard from './components/Dashboard';
import SparcIntroLoading from './components/SparcIntroLoading';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  
  const [currentRoute, setCurrentRoute] = useState<TargetRoute>(TargetRoute.LANDING);
  const [activeUser, setActiveUser] = useState<SimulatedUser | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);

  // Manual URL routing and Role-Based Access Control (RBAC) path interception
  useEffect(() => {
    const path = window.location.pathname;
    const adminPaths = ['/admin', '/control-panel', '/admin-dashboard', '/admin/logs'];
    
    if (adminPaths.some(p => path.toLowerCase().startsWith(p))) {
      const session = localStorage.getItem('cyber_simulator_active_session');
      let isAuthorized = false;
      let userName = 'Anonymous Cadet';
      let userRole = 'Student';
      let parsedUser: SimulatedUser | null = null;
      
      if (session) {
        try {
          parsedUser = JSON.parse(session) as SimulatedUser;
          userName = parsedUser.fullName;
          userRole = parsedUser.role || 'Student';
          if (parsedUser.role === UserRole.ADMIN || parsedUser.role === UserRole.SUPER_ADMIN) {
            isAuthorized = true;
          }
        } catch (e) {
          console.error(e);
        }
      }
      
      // Dispatch intrusion log to secure backend
      if (!isAuthorized) {
        fetch('/api/admin/action', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            role: userRole,
            operator: userName,
            actionName: 'DIRECT_ROUTE_INTRUSION_ATTEMPT',
            resourceName: `Manual path URL traversal: ${path}`
          })
        })
        .then(() => console.log('Successfully posted intrusion log to root audit logs.'))
        .catch(err => console.error('Failed to post intrusion log:', err));
        
        // Show informative warning notice informing student they have been denied
        alert(`ACCESS DENIED: Role "${userRole}" has insufficient clearance to access direct path: ${path}. This penetration attempt has been logged.`);
        
        // Rewrite address bar to secure cadet space
        window.history.replaceState({}, '', '/');
        
        // Redirect route state back to dashboard or landing
        if (parsedUser) {
          setActiveUser(parsedUser);
          if (parsedUser.isOnboarded) {
            setCurrentRoute(TargetRoute.DASHBOARD);
          } else {
            setCurrentRoute(TargetRoute.ONBOARDING_EDUCATION_LEVEL);
          }
        } else {
          setCurrentRoute(TargetRoute.LANDING);
        }
      } else {
        // If authorized admin user, let them enter and force the admin tab open inside Dashboard
        localStorage.setItem('cyber_simulator_force_admin_tab', 'true');
        window.history.replaceState({}, '', '/');
        if (parsedUser) {
          setActiveUser(parsedUser);
          setCurrentRoute(TargetRoute.DASHBOARD);
        }
      }
    }
  }, []);

  // Restore Firebase Session
useEffect(() => {

    const unsubscribe = onAuthStateChanged(
        auth,
        async (firebaseUser) => {

            if (!firebaseUser) {

                setActiveUser(null);
                setCurrentRoute(TargetRoute.LANDING);
                return;

            }

            try {

                const snap = await getDoc(
                    doc(db, "users", firebaseUser.uid)
                );

                if (!snap.exists()) return;

                const user =
                    snap.data() as SimulatedUser;

                setActiveUser(user);

                if (user.isOnboarded) {

                    setCurrentRoute(TargetRoute.DASHBOARD);

                } else {

                    setCurrentRoute(
                        TargetRoute.ONBOARDING_EDUCATION_LEVEL
                    );

                }

            } catch (err) {

                console.error(err);

            }

        }
    );

    return () => unsubscribe();

}, []);

  const handleNavigate = (route: TargetRoute) => {
    setCurrentRoute(route);
  };

  const handleLoginSuccess = (user: SimulatedUser) => {
    setActiveUser(user);
    // Save active session state
   

    if (user.isOnboarded) {
      setCurrentRoute(TargetRoute.DASHBOARD);
    } else {
      setCurrentRoute(TargetRoute.ONBOARDING_EDUCATION_LEVEL);
    }
  };

  const handleLogout = async () => {

    await signOut(auth);

    setActiveUser(null);

    setCurrentRoute(TargetRoute.LANDING);

  };

  // Upgrades active student metadata fields during onboarding step stages
  const handleOnboardingComplete = async (updatedFields: Partial<SimulatedUser>) => {

    if (!activeUser) return;

    const updated: SimulatedUser = {
        ...activeUser,
        ...updatedFields,
        isOnboarded: true
    };

    setActiveUser(updated);

    // Keep localStorage for now (we'll remove it later)
    localStorage.setItem(
        "cyber_simulator_active_session",
        JSON.stringify(updated)
    );

    const allUsersJson =
        localStorage.getItem("cyber_simulator_users");

    if (allUsersJson) {

        try {

            const users =
                JSON.parse(allUsersJson) as SimulatedUser[];

            const filtered =
                users.filter(
                    u =>
                        u.email.toLowerCase() !==
                        updated.email.toLowerCase()
                );

            const merged = [...filtered, updated];

            localStorage.setItem(
                "cyber_simulator_users",
                JSON.stringify(merged)
            );

        } catch (err) {

            console.error(err);

        }

    }

    // ⭐ Save onboarding status to Firestore
    if (auth.currentUser) {

        await updateDoc(
            doc(db, "users", auth.currentUser.uid),
            {
                ...updatedFields,
                isOnboarded: true
            }
        );

    }

  };
  const handleMarkOnboarded = async () => {

    if (!activeUser) return;

    const finishedUser: SimulatedUser = {
        ...activeUser,
        isOnboarded: true,
        xpPoints: activeUser.xpPoints + 100,
        badges: [...activeUser.badges, "Onboarded Cadet"]
    };

    setActiveUser(finishedUser);

    // Keep localStorage temporarily
    localStorage.setItem(
        "cyber_simulator_active_session",
        JSON.stringify(finishedUser)
    );

    // Keep localStorage temporarily
    const allUsersJson =
        localStorage.getItem("cyber_simulator_users");

    if (allUsersJson) {

        try {

            const users =
                JSON.parse(allUsersJson) as SimulatedUser[];

            const filtered =
                users.filter(
                    u =>
                        u.email.toLowerCase() !==
                        finishedUser.email.toLowerCase()
                );

            const merged = [...filtered, finishedUser];

            localStorage.setItem(
                "cyber_simulator_users",
                JSON.stringify(merged)
            );

        } catch (err) {

            console.error(err);

        }

    }

    // ⭐ Save everything to Firestore
    if (auth.currentUser) {

        try {

            await updateDoc(
                doc(db, "users", auth.currentUser.uid),
                {
                    isOnboarded: true,
                    xpPoints: finishedUser.xpPoints,
                    badges: finishedUser.badges
                }
            );

        } catch (err) {

            console.error("Firestore update failed:", err);

        }

    }

  };

  const handleUpdateDashboardUser = async (fields: Partial<SimulatedUser>) => {
    console.log("Received fields:", fields);
    if (!activeUser) return;

    const updated: SimulatedUser = {
      ...activeUser,
      ...fields
    };

    setActiveUser(updated);
    localStorage.setItem('cyber_simulator_active_session', JSON.stringify(updated));

    const allUsersJson = localStorage.getItem('cyber_simulator_users');
    if (allUsersJson) {
      try {
        const users = JSON.parse(allUsersJson) as SimulatedUser[];
        const filtered = users.filter(u => u.email.toLowerCase() !== updated.email.toLowerCase());
        const merged = [...filtered, updated];
        localStorage.setItem('cyber_simulator_users', JSON.stringify(merged));
      } catch (err) {
        console.error('Failed to update dashboard achievements:', err);
      }
    }
    if (auth.currentUser) {
      try {
        console.log("Fields:", fields);
        console.log("Updated:", updated);

        await updateDoc(
          doc(db, "users", auth.currentUser.uid),
          fields
        );
        console.log("Firestore updated successfully");
      } catch (err) {
        console.error("Failed to update Firestore:", err);
      }
    }
  };

  // Render proper screen targeting active routing state
  const renderActiveRoute = () => {
    switch (currentRoute) {
      case TargetRoute.LANDING:
        return (
          <LandingPage 
            onNavigate={handleNavigate} 
            activeUserEmail={activeUser?.email}
            onLogout={handleLogout}
          />
        );

      case TargetRoute.LOGIN:
      case TargetRoute.SIGNUP:
      case TargetRoute.FORGOT_PASSWORD:
        return (
          <AuthScreens 
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            onLoginSuccess={handleLoginSuccess}
          />
        );

      case TargetRoute.ONBOARDING_EDUCATION_LEVEL:
      case TargetRoute.ONBOARDING_PROFILE:
        if (!activeUser) {
          // Guard route
          setCurrentRoute(TargetRoute.LANDING);
          return null;
        }
        return (
          <OnboardingFlow
            user={activeUser}
            onNavigate={handleNavigate}
            onOnboardingComplete={handleOnboardingComplete}
          />
        );

      case TargetRoute.ONBOARDING_TOUR:
        if (!activeUser) {
          setCurrentRoute(TargetRoute.LANDING);
          return null;
        }
        return (
          <WelcomeTour
            onNavigate={handleNavigate}
            onMarkOnboarded={handleMarkOnboarded}
          />
        );

      case TargetRoute.DASHBOARD:
        if (!activeUser) {
          setCurrentRoute(TargetRoute.LANDING);
          return null;
        }
        return (
          <Dashboard
            user={activeUser}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            onUpdateUser={handleUpdateDashboardUser}
          />
        );

      default:
        return (
          <LandingPage 
            onNavigate={handleNavigate} 
            activeUserEmail={activeUser?.email}
            onLogout={handleLogout}
          />
        );
    }
  };

  return (
    <div id="cyber_simulator_app_container" className="min-h-screen bg-[#050816] text-[#F8FAFC] select-normal">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <SparcIntroLoading key="intro" onComplete={() => setShowIntro(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen"
          >
            {renderActiveRoute()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
