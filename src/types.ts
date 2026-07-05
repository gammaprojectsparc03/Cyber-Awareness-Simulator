/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum TargetRoute {
  LANDING = 'landing',
  LOGIN = 'login',
  SIGNUP = 'signup',
  FORGOT_PASSWORD = 'forgot_password',
  ONBOARDING_EDUCATION_LEVEL = 'onboarding_education',
  ONBOARDING_PROFILE = 'onboarding_profile',
  ONBOARDING_TOUR = 'onboarding_tour',
  DASHBOARD = 'dashboard'
}

export enum EducationLevel {
  SCHOOL = 'School Student',
  INTERMEDIATE = 'Intermediate Student',
  UNDERGRADUATE = 'Undergraduate Student',
  POSTGRADUATE = 'Postgraduate Student'
}

export interface LearningPreference {
  id: string;
  label: string;
  description: string;
  icon: string; // lucide icon name
}

export enum UserRole {
  STUDENT = 'Student',
  MENTOR = 'Mentor',
  ADMIN = 'Admin',
  SUPER_ADMIN = 'Super Admin'
}

export interface UserProfile {
  fullName: string;
  email: string;
  educationLevel?: EducationLevel;
  avatarSeed?: string; // used to display dynamic, beautiful avatars
  avatarColor?: string; // hex string for avatar bg
  preferences: string[]; // list of LearningPreference IDs
  streakDays: number;
  xpPoints: number;
  badges: string[];
  lastStreakTime?: string;
  role?: UserRole;
  school?: string;
  goals?: string[];
  studyIntensity?: string;
}

export interface SimulatedUser {
  fullName: string;
  email: string;
  password?: string;
  educationLevel?: EducationLevel;
  avatarSeed?: string;
  avatarColor?: string;
  preferences?: string[];
  isOnboarded: boolean;
  xpPoints: number;
  streakDays: number;
  badges: string[];
  lastStreakTime?: string;
  role?: UserRole;
  school?: string;
  goals?: string[];
  studyIntensity?: string;
  completedTutorials?: string[];
  completedQuizzes?: string[];
}

export interface RoleChangeEvent {
  id: string;
  userEmail: string;
  grantedBy: string;
  dateTime: string;
  previousRole: string;
  newRole: string;
}

