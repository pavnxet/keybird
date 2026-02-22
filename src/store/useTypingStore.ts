import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CURRICULUM } from '@/lib/curriculum';
import { UserProgress, Settings, KeyPerformance, SessionStats } from '@/types';

interface TypingState {
  // Persistent State
  userProgress: UserProgress;
  settings: Settings;

  // Actions
  updateSettings: (settings: Partial<Settings>) => void;
  recordSession: (stats: SessionStats) => void;
  unlockNextLevel: () => void;
  updateKeyStats: (char: string, latency: number, isError: boolean) => void;
  resetProgress: () => void;
}

const INITIAL_SETTINGS: Settings = {
  targetWPM: 30, // Starting default
  mode: 'hybrid',
  soundEnabled: true,
  ghostEnabled: true,
  stopOnError: true,
  forgiveErrors: false,
  showKeyboard: true,
  showHands: true,
  theme: 'dark',
};

const INITIAL_PROGRESS: UserProgress = {
  currentLevel: 1,
  unlockedKeys: CURRICULUM[0].newKeys,
  keyStats: {},
  history: [],
  streak: 0,
  lastPlayed: null,
};

export const useTypingStore = create<TypingState>()(
  persist(
    (set) => ({
      userProgress: INITIAL_PROGRESS,
      settings: INITIAL_SETTINGS,

      updateSettings: (newSettings) =>
        set((state) => ({ settings: { ...state.settings, ...newSettings } })),

      recordSession: (stats) =>
        set((state) => {
          const history = [...state.userProgress.history, stats];

          // Simple streak logic
          const today = new Date().toISOString().split('T')[0];
          const last = state.userProgress.lastPlayed ? state.userProgress.lastPlayed.split('T')[0] : null;
          let streak = state.userProgress.streak;

          if (today !== last) {
             const yesterday = new Date();
             yesterday.setDate(yesterday.getDate() - 1);
             const yesterdayStr = yesterday.toISOString().split('T')[0];

             if (last === yesterdayStr) {
               streak += 1;
             } else {
               streak = 1;
             }
          }

          return {
            userProgress: {
              ...state.userProgress,
              history,
              streak,
              lastPlayed: new Date().toISOString(),
            }
          };
        }),

      unlockNextLevel: () =>
        set((state) => {
          const nextLevelId = state.userProgress.currentLevel + 1;
          const nextLevelConfig = CURRICULUM.find(l => l.id === nextLevelId);

          if (nextLevelConfig) {
            // Add new keys to unlocked list, avoiding duplicates
            const newKeys = nextLevelConfig.newKeys.filter(k => !state.userProgress.unlockedKeys.includes(k));

            return {
              userProgress: {
                ...state.userProgress,
                currentLevel: nextLevelId,
                unlockedKeys: [...state.userProgress.unlockedKeys, ...newKeys],
              }
            };
          }
          return state;
        }),

      updateKeyStats: (char, latency, isError) =>
        set((state) => {
          const key = char.toLowerCase();
          // Initialize stats if not exists
          const currentStats = state.userProgress.keyStats[key] || {
            char: key,
            wpm: 0,
            accuracy: 1,
            samples: 0,
            totalLatency: 0,
            bestWpm: 0,
            status: 'learning'
          };

          const newSamples = currentStats.samples + 1;
          const newTotalLatency = currentStats.totalLatency + latency;

          // WPM calculation: (1 char / latency ms) * 60000 ms/min * (1/5 words/char) = 12000 / latency
          // This is instantaneous WPM for a single key press.
          const instantWpm = latency > 0 ? 12000 / latency : 0;

          // Average WPM based on average latency
          const avgLatency = newTotalLatency / newSamples;
          const newWpm = avgLatency > 0 ? 12000 / avgLatency : 0;

          // Accuracy update (cumulative moving average)
          // new accuracy = (old_acc * old_samples + (isError ? 0 : 1)) / new_samples
          const newAccuracy = ((currentStats.accuracy * currentStats.samples) + (isError ? 0 : 1)) / newSamples;

          return {
            userProgress: {
              ...state.userProgress,
              keyStats: {
                ...state.userProgress.keyStats,
                [key]: {
                  ...currentStats,
                  samples: newSamples,
                  totalLatency: newTotalLatency,
                  wpm: newWpm,
                  accuracy: newAccuracy,
                  bestWpm: Math.max(currentStats.bestWpm, instantWpm)
                }
              }
            }
          };
        }),

      resetProgress: () => set({ userProgress: INITIAL_PROGRESS }),
    }),
    {
      name: 'typing-tutor-storage',
    }
  )
);
