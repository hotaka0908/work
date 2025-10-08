// User types
export interface User {
  id: string;
  email: string;
  name: string;
  profileCompleted: boolean;
  createdAt: Date;
  subscriptionStatus: 'free' | 'premium';
  profile?: UserProfile;
}

export interface UserProfile {
  occupation: string;
  desiredSideJob: string[];
  skills: string[];
  experience: string;
  availableTime: number; // hours per week
  goals: string;
  currentIncome: number;
  targetIncome: number;
}

// Side job types
export interface SideJobCategory {
  id: string;
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  timeRequired: number; // hours per week
  potentialIncome: {
    min: number;
    max: number;
  };
}

// Roadmap types
export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  estimatedDuration: number; // days
  order: number;
  completed: boolean;
  resources: Resource[];
}

export interface Roadmap {
  id: string;
  userId: string;
  category: string;
  title: string;
  description: string;
  totalDuration: number; // days
  steps: RoadmapStep[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Resource {
  type: 'article' | 'video' | 'course' | 'tool';
  title: string;
  url: string;
  description?: string;
}

// Task types
export interface Task {
  id: string;
  roadmapId: string;
  stepId: string;
  title: string;
  description: string;
  dueDate: Date;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export interface WeeklyTasks {
  weekStart: Date;
  tasks: Task[];
}

// Chat types
export interface ChatMessage {
  id: string;
  userId: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

// Progress types
export interface ProgressData {
  date: Date;
  tasksCompleted: number;
  totalTasks: number;
  completionRate: number;
  motivationLevel: number; // 1-5 scale
  notes?: string;
}

// Subscription types
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  duration: 'monthly' | 'yearly';
}

// API types
export interface OpenAIRequest {
  prompt: string;
  userProfile: UserProfile;
  conversationHistory?: ChatMessage[];
}

export interface OpenAIResponse {
  content: string;
  type: 'roadmap' | 'chat' | 'task_generation';
}

// Navigation types
export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  ProfileSetup: undefined;
  MainTabs: undefined;
  Home: undefined;
  Roadmap: { roadmapId: string };
  Tasks: undefined;
  Chat: undefined;
  Progress: undefined;
  Settings: undefined;
  Subscription: undefined;
};