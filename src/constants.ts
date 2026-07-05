/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LearningPreference, EducationLevel, UserRole } from './types';

export const LEARNING_PREFERENCES: LearningPreference[] = [
  {
    id: 'networks',
    label: 'Network Security',
    description: 'Learn secure firewalls, visual port mapping, router intrusion prevention, and Wi-Fi protection.',
    icon: 'ShieldAlert'
  },
  {
    id: 'crypto',
    label: 'Practical Cryptography',
    description: 'Understand symmetric encryption, RSA, hashing functions, and visual key exchange simulations.',
    icon: 'KeyRound'
  },
  {
    id: 'phishing',
    label: 'Social Engineering',
    description: 'Identify phishing tactics, multi-factor bypass attempts, and social manipulation traps.',
    icon: 'MailWarning'
  },
  {
    id: 'vulnerabilities',
    label: 'Web Penetration & OWASP',
    description: 'Detect SQL insertions, cross-site scripting (XSS), and insecure request vectors safely.',
    icon: 'Bug'
  },
  {
    id: 'passwords',
    label: 'Credential Safety',
    description: 'Implement secure password entropy models, biometric standards, and credential stuffing defenses.',
    icon: 'Lock'
  },
  {
    id: 'forensics',
    label: 'Digital Threat Forensics',
    description: 'Trace digital breaches, read system logs, isolate malicious code fragments, and rebuild files.',
    icon: 'FileSearch'
  }
];

export const AVATAR_COLORS = [
  '#2563EB', // Accent Blue
  '#059669', // Emerald
  '#D97706', // Amber
  '#7C3AED', // Violet
  '#DC2626', // Red
  '#0891B2', // Cyan
  '#4F46E5', // Indigo
  '#DB2777'  // Pink
];

export const EDUCATION_LEVELS = [
  {
    level: EducationLevel.SCHOOL,
    subtitle: 'K-12 Foundations',
    description: 'Basic cybersecurity terms, safe web-browsing habits, simple password health, and personal identity protection.'
  },
  {
    level: EducationLevel.INTERMEDIATE,
    subtitle: 'High School & Prep',
    description: 'Introduction to firewalls, social engineering hazards, simple scripting, and security certificate logic.'
  },
  {
    level: EducationLevel.UNDERGRADUATE,
    subtitle: 'Higher Ed Focus',
    description: 'Deep-dive cryptography, secure network architecture, software vulnerabilities, and compliance frameworks.'
  },
  {
    level: EducationLevel.POSTGRADUATE,
    subtitle: 'Advanced Academy',
    description: 'Vulnerability exploit patterns, kernel-level thread analysis, industrial control safety systems, and threat hunting.'
  }
];

// Seed initial users to show interactive potential
export const INITIAL_SIMULATED_USERS = [
  {
    fullName: 'Jane Doe',
    email: 'student@cyberacademy.edu',
    password: 'password123',
    educationLevel: EducationLevel.UNDERGRADUATE,
    avatarSeed: 'JD',
    avatarColor: '#2563EB',
    preferences: ['networks', 'crypto'],
    isOnboarded: true,
    xpPoints: 340,
    streakDays: 5,
    badges: ['First Responder', 'Crypto Pioneer', 'Clean Login'],
    role: UserRole.STUDENT
  },
  {
    fullName: 'Alex Carter',
    email: 'alex@schools.org',
    password: 'securepass99',
    educationLevel: EducationLevel.SCHOOL,
    avatarSeed: 'AC',
    avatarColor: '#059669',
    preferences: ['phishing', 'passwords'],
    isOnboarded: true,
    xpPoints: 120,
    streakDays: 2,
    badges: ['Phish Catcher'],
    role: UserRole.STUDENT
  },
  {
    fullName: 'Dr. Evelyn Forge',
    email: 'mentor@cyberacademy.edu',
    password: 'password123',
    educationLevel: EducationLevel.POSTGRADUATE,
    avatarSeed: 'EF',
    avatarColor: '#8B5CF6',
    preferences: ['networks', 'crypto', 'phishing'],
    isOnboarded: true,
    xpPoints: 850,
    streakDays: 8,
    badges: ['Storyteller Elite', 'Compliance Master'],
    role: UserRole.MENTOR
  },
  {
    fullName: 'Staff Security Officer',
    email: 'admin@cyberacademy.edu',
    password: 'password123',
    educationLevel: EducationLevel.POSTGRADUATE,
    avatarSeed: 'SO',
    avatarColor: '#EF4444',
    preferences: ['networks', 'crypto', 'phishing', 'passwords'],
    isOnboarded: true,
    xpPoints: 1200,
    streakDays: 14,
    badges: ['System Administrator', 'NIST Liaison'],
    role: UserRole.ADMIN
  },
  {
    fullName: 'Root Super Administrator',
    email: 'superadmin@cyberacademy.edu',
    password: 'password123',
    educationLevel: EducationLevel.POSTGRADUATE,
    avatarSeed: 'SA',
    avatarColor: '#06B6D4',
    preferences: ['networks', 'crypto', 'phishing', 'passwords'],
    isOnboarded: true,
    xpPoints: 5000,
    streakDays: 30,
    badges: ['Platform Architect', 'NIST Liaison', 'System Administrator'],
    role: UserRole.SUPER_ADMIN
  }
];

export const WELCOME_TOUR_SLIDES = [
  {
    title: 'Visual Cybersecurity Simulations',
    description: 'Step into active learning scenarios. Learn to map malicious network intrusion vectors, inspect rogue packets, or sandbox visual vulnerability loops yourself.',
    icon: 'Terminal',
    category: 'SIMULATOR'
  },
  {
    title: 'Interactive Guided Quizzes & Storylines',
    description: 'Apply concepts through rich text scenarios, critical decision branching trees, and structured academic assessments matching modern frameworks like NIST and OWASP.',
    icon: 'BookOpen',
    category: 'CURRICULUM'
  },
  {
    title: 'Academic Progress Hub',
    description: 'Build your transcript. Earn performance badges, maintain active study streaks, climb academic boards, and track your development across six essential security dimensions.',
    icon: 'Award',
    category: 'TRANSCRIPT'
  },
  {
    title: 'Autonomous Security Companion',
    description: 'Powered by server-side AI instruction helpers. Ask questions regarding system vulnerabilities, cryptography proofs, or standard security questions at any phase of your simulation.',
    icon: 'Cpu',
    category: 'AI ASSISTANCE'
  }
];
