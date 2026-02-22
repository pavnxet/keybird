import { UserProgress, KeyLevel, KeyPerformance, SessionStats } from '@/types';
import { CURRICULUM } from './curriculum';

export const calculateWPM = (chars: number, timeSeconds: number): number => {
  if (timeSeconds <= 0) return 0;
  const minutes = timeSeconds / 60;
  const words = chars / 5;
  return Math.round(words / minutes);
};

export const checkMastery = (
  userProgress: UserProgress,
  currentLevelId: number
): { passed: boolean; reason?: string } => {
  const level = CURRICULUM.find(l => l.id === currentLevelId);
  if (!level) return { passed: false, reason: 'Level not found' };

  // Get last 3 sessions for this level
  const relevantHistory = userProgress.history
    .filter(s => s.level === currentLevelId)
    .slice(-3); // Last 3

  if (relevantHistory.length < 3) {
    return { passed: false, reason: `Need 3 successful sessions to assess mastery (Current: ${relevantHistory.length})` };
  }

  // Calculate average WPM and Accuracy over last 3 sessions
  const avgWPM = relevantHistory.reduce((a, b) => a + b.wpm, 0) / 3;
  const avgAcc = relevantHistory.reduce((a, b) => a + b.accuracy, 0) / 3;

  // 1. Accuracy Check
  if (avgAcc < level.minAccuracy) {
    return { passed: false, reason: `Average Accuracy too low (${(avgAcc * 100).toFixed(1)}% < ${(level.minAccuracy * 100).toFixed(0)}%)` };
  }

  // 2. Current Speed Check
  if (avgWPM < level.targetWPM) {
    return { passed: false, reason: `Average Speed too low (${avgWPM.toFixed(1)} WPM < ${level.targetWPM} WPM)` };
  }

  // 3. Legacy Stability Check
  // Get all keys unlocked BEFORE this level
  const previousLevels = CURRICULUM.filter(l => l.id < currentLevelId);
  const legacyKeys = previousLevels.flatMap(l => l.newKeys);

  if (legacyKeys.length > 0) {
    const legacyWPMs = legacyKeys.map(k => {
      const stats = userProgress.keyStats[k.toLowerCase()];
      return stats ? stats.wpm : 0;
    });

    // Average of averages
    const avgLegacyWPM = legacyWPMs.reduce((a, b) => a + b, 0) / legacyKeys.length;

    // Use reviewTargetWPM if set, otherwise standard targetWPM
    const target = level.reviewTargetWPM || level.targetWPM;

    // Allow small buffer (e.g. 90% of target) or strict? Prompt implies Strict "remains >= Target".
    if (avgLegacyWPM < target) {
      return { passed: false, reason: `Legacy keys speed too low (${avgLegacyWPM.toFixed(1)} WPM < ${target} WPM)` };
    }
  }

  return { passed: true };
};

export const shouldTriggerReview = (
  keyStats: Record<string, KeyPerformance>,
  currentLevelId: number
): boolean => {
   const level = CURRICULUM.find(l => l.id === currentLevelId);
   if (!level) return false;

   const previousLevels = CURRICULUM.filter(l => l.id < currentLevelId);
   const legacyKeys = previousLevels.flatMap(l => l.newKeys);

   if (legacyKeys.length === 0) return false;

   const legacyWPMs = legacyKeys.map(k => keyStats[k.toLowerCase()]?.wpm || 0);
   const avgLegacyWPM = legacyWPMs.reduce((a, b) => a + b, 0) / legacyKeys.length;

   const target = level.reviewTargetWPM || level.targetWPM;
   return avgLegacyWPM < target;
};
