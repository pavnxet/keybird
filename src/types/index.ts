export interface KeyLevel {
  id: number;
  newKeys: string[];
  description: string;
  targetWPM: number;
  minAccuracy: number;
  reviewTargetWPM?: number; // For Levels 11+ to enforce legacy mastery
}

export interface KeyPerformance {
  char: string;
  wpm: number;
  accuracy: number;
  samples: number;
  totalLatency: number; // sum of latencies in ms to calculate avg
  bestWpm: number;
  status: 'locked' | 'learning' | 'mastered';
}

export interface SessionStats {
  timestamp: number;
  level: number;
  wpm: number;
  accuracy: number;
  charsTotal: number;
  errors: number;
  duration: number; // in seconds
  mistakes: Record<string, number>; // char -> count
  keyLatencies: Record<string, number[]>; // char -> milliseconds
}

export type TypingMode = 'dictionary' | 'drill' | 'hybrid';

export interface Settings {
  targetWPM: number;
  mode: TypingMode;
  soundEnabled: boolean;
  ghostEnabled: boolean;
  stopOnError: boolean;
  forgiveErrors: boolean;
  showKeyboard: boolean;
  showHands: boolean;
  theme: 'dark' | 'light';
}

export interface UserProgress {
  currentLevel: number;
  unlockedKeys: string[];
  keyStats: Record<string, KeyPerformance>;
  history: SessionStats[];
  streak: number;
  lastPlayed: string | null; // ISO Date
}
