// App Configuration
export const APP_CONFIG = {
  VERSION: '1.0.0',
  NAME: '副業ロードマップAI',
  DESCRIPTION: 'あなたに最適な副業プランをAIが自動生成',
};

// Subscription Plans
export const SUBSCRIPTION_PLANS = {
  FREE: {
    id: 'free',
    name: '無料プラン',
    price: 0,
    currency: 'JPY',
    features: {
      aiDiagnosis: 1,
      roadmapAccess: true,
      taskManagement: 'basic',
      chatLimit: 5,
      progressTracking: 'basic',
    },
  },
  PREMIUM: {
    id: 'premium',
    name: 'プレミアムプラン',
    price: 1480,
    currency: 'JPY',
    features: {
      aiDiagnosis: -1, // unlimited
      roadmapAccess: true,
      roadmapCustomization: true,
      weeklyTasks: true,
      taskManagement: 'advanced',
      chatLimit: 30,
      progressTracking: 'advanced',
      prioritySupport: true,
      earlyAccess: true,
    },
  },
};

// Side Job Categories
export const SIDE_JOB_CATEGORIES = [
  {
    id: 'writing',
    name: 'ライティング',
    description: 'Webライター、ブログ執筆、コピーライティング',
    difficulty: 'beginner' as const,
    timeRequired: 10,
    potentialIncome: { min: 30000, max: 150000 },
  },
  {
    id: 'video_editing',
    name: '動画編集',
    description: 'YouTube動画編集、プロモーション動画制作',
    difficulty: 'intermediate' as const,
    timeRequired: 15,
    potentialIncome: { min: 50000, max: 200000 },
  },
  {
    id: 'design',
    name: 'デザイン',
    description: 'ロゴデザイン、バナー制作、UI/UXデザイン',
    difficulty: 'intermediate' as const,
    timeRequired: 12,
    potentialIncome: { min: 40000, max: 300000 },
  },
  {
    id: 'programming',
    name: 'プログラミング',
    description: 'Webサイト制作、アプリ開発、システム開発',
    difficulty: 'advanced' as const,
    timeRequired: 20,
    potentialIncome: { min: 100000, max: 500000 },
  },
  {
    id: 'resale',
    name: 'せどり',
    description: '商品転売、輸入転売、メルカリ販売',
    difficulty: 'beginner' as const,
    timeRequired: 15,
    potentialIncome: { min: 20000, max: 100000 },
  },
  {
    id: 'handmade',
    name: 'ハンドメイド',
    description: 'アクセサリー制作、雑貨制作、オーダーメイド',
    difficulty: 'beginner' as const,
    timeRequired: 10,
    potentialIncome: { min: 15000, max: 80000 },
  },
  {
    id: 'teaching',
    name: 'オンライン講師',
    description: 'オンライン家庭教師、スキル講座、語学レッスン',
    difficulty: 'intermediate' as const,
    timeRequired: 8,
    potentialIncome: { min: 30000, max: 120000 },
  },
  {
    id: 'consulting',
    name: 'コンサルティング',
    description: 'ビジネスコンサル、専門知識の提供',
    difficulty: 'advanced' as const,
    timeRequired: 10,
    potentialIncome: { min: 80000, max: 400000 },
  },
];

// Task Priorities
export const TASK_PRIORITIES = {
  LOW: { value: 'low', label: '低', color: '#10b981' },
  MEDIUM: { value: 'medium', label: '普通', color: '#f59e0b' },
  HIGH: { value: 'high', label: '重要', color: '#ef4444' },
};

// Colors
export const COLORS = {
  PRIMARY: '#6366f1',
  SECONDARY: '#10b981',
  WARNING: '#f59e0b',
  ERROR: '#ef4444',
  SUCCESS: '#10b981',
  INFO: '#3b82f6',
  BACKGROUND: '#f8fafc',
  SURFACE: '#ffffff',
  TEXT_PRIMARY: '#1f2937',
  TEXT_SECONDARY: '#6b7280',
  TEXT_MUTED: '#9ca3af',
  BORDER: '#e5e7eb',
};

// Experience Levels
export const EXPERIENCE_LEVELS = [
  { value: 'beginner', label: '初心者', description: '副業未経験または始めたばかり' },
  { value: 'intermediate', label: '経験あり', description: '副業経験があり基本的な知識がある' },
  { value: 'advanced', label: '上級者', description: '副業で安定的に収入を得ている' },
];

// Notification Types
export const NOTIFICATION_TYPES = {
  WEEKLY_REMINDER: 'weekly_reminder',
  TASK_REMINDER: 'task_reminder',
  MOTIVATION_MESSAGE: 'motivation_message',
  ACHIEVEMENT: 'achievement',
  UPDATE: 'update',
};

// Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'userPreferences',
  CHAT_HISTORY: 'chatHistory',
  PROGRESS_DATA: 'progressData',
  NOTIFICATION_SETTINGS: 'notificationSettings',
  ONBOARDING_COMPLETED: 'onboardingCompleted',
};

// API Endpoints (if using external APIs)
export const API_ENDPOINTS = {
  OPENAI_CHAT: 'https://api.openai.com/v1/chat/completions',
  FIREBASE_FUNCTIONS: 'https://your-region-your-project.cloudfunctions.net',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'ネットワークエラーが発生しました。インターネット接続を確認してください。',
  AUTHENTICATION_FAILED: '認証に失敗しました。もう一度お試しください。',
  INVALID_INPUT: '入力内容に誤りがあります。',
  SERVER_ERROR: 'サーバーエラーが発生しました。しばらくしてからもう一度お試しください。',
  SUBSCRIPTION_ERROR: 'サブスクリプションの処理中にエラーが発生しました。',
  AI_ERROR: 'AI処理中にエラーが発生しました。',
  DATA_SYNC_ERROR: 'データの同期に失敗しました。',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  PROFILE_UPDATED: 'プロフィールを更新しました。',
  TASK_COMPLETED: 'タスクを完了しました！',
  ROADMAP_GENERATED: 'ロードマップを生成しました。',
  SUBSCRIPTION_ACTIVATED: 'プレミアムプランをご利用いただけます。',
  DATA_EXPORTED: 'データをエクスポートしました。',
  SETTINGS_SAVED: '設定を保存しました。',
};