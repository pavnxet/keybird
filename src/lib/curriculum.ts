import { KeyLevel } from '@/types';

export const CURRICULUM: KeyLevel[] = [
  // Phase 1: Home Row (The Foundation)
  {
    id: 1,
    newKeys: ['f', 'j'],
    description: 'Home Row Index Fingers (Anchors)',
    targetWPM: 20,
    minAccuracy: 0.96
  },
  {
    id: 2,
    newKeys: ['d', 'k'],
    description: 'Home Row Middle Fingers',
    targetWPM: 25,
    minAccuracy: 0.96
  },
  {
    id: 3,
    newKeys: ['s', 'l'],
    description: 'Home Row Ring Fingers',
    targetWPM: 30,
    minAccuracy: 0.96
  },
  {
    id: 4,
    newKeys: ['a', ';'],
    description: 'Home Row Pinky Fingers',
    targetWPM: 35,
    minAccuracy: 0.96
  },
  {
    id: 5,
    newKeys: ['g', 'h'],
    description: 'Home Row Stretches',
    targetWPM: 35,
    minAccuracy: 0.96
  },

  // Phase 2: The Top Row (Upward Reach)
  {
    id: 6,
    newKeys: ['e', 'i'],
    description: 'Top Row Middle/Index',
    targetWPM: 40,
    minAccuracy: 0.96
  },
  {
    id: 7,
    newKeys: ['r', 'u'],
    description: 'Top Row Index Fingers',
    targetWPM: 40,
    minAccuracy: 0.96
  },
  {
    id: 8,
    newKeys: ['t', 'y'],
    description: 'Top Row Stretches',
    targetWPM: 45,
    minAccuracy: 0.96
  },
  {
    id: 9,
    newKeys: ['w', 'o'],
    description: 'Top Row Ring Fingers',
    targetWPM: 45,
    minAccuracy: 0.96
  },
  {
    id: 10,
    newKeys: ['q', 'p'],
    description: 'Top Row Pinky Fingers',
    targetWPM: 50,
    minAccuracy: 0.96
  },

  // Phase 3: The Bottom Row (Downward Reach)
  // Requires "Legacy Review" logic for Level 11+
  {
    id: 11,
    newKeys: ['v', 'm'],
    description: 'Bottom Row Index Fingers',
    targetWPM: 50,
    minAccuracy: 0.96,
    reviewTargetWPM: 45
  },
  {
    id: 12,
    newKeys: ['c', ','],
    description: 'Bottom Row Middle Fingers',
    targetWPM: 50,
    minAccuracy: 0.96,
    reviewTargetWPM: 45
  },
  {
    id: 13,
    newKeys: ['b', 'n'],
    description: 'Bottom Row Stretches',
    targetWPM: 50,
    minAccuracy: 0.96,
    reviewTargetWPM: 45
  },
  {
    id: 14,
    newKeys: ['x', '.'],
    description: 'Bottom Row Ring Fingers',
    targetWPM: 50,
    minAccuracy: 0.96,
    reviewTargetWPM: 45
  },
  {
    id: 15,
    newKeys: ['z', '/'],
    description: 'Bottom Row Pinky Fingers',
    targetWPM: 50,
    minAccuracy: 0.96,
    reviewTargetWPM: 45
  },

  // Phase 4: Capitalization & Punctuation
  {
    id: 16,
    newKeys: ['ShiftLeft'],
    description: 'Left Shift (Capitalization)',
    targetWPM: 50,
    minAccuracy: 0.96
  },
  {
    id: 17,
    newKeys: ['ShiftRight'],
    description: 'Right Shift (Capitalization)',
    targetWPM: 50,
    minAccuracy: 0.96
  },
  {
    id: 18,
    newKeys: ['?', '"', ':', "'"],
    description: 'Common Punctuation',
    targetWPM: 50,
    minAccuracy: 0.96
  },

  // Phase 5: The Number Row (Optional/Advanced)
  {
    id: 19,
    newKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    description: 'Number Row',
    targetWPM: 50,
    minAccuracy: 0.96
  },
];
