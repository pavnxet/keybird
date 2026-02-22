'use client';

import React from 'react';
import { twMerge } from 'tailwind-merge';

interface VirtualKeyboardProps {
  unlockedKeys: string[];
  currentKeys: string[];
  activeKey?: string;
  errorKey?: string;
}

const ROWS = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
  ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['CapsLock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'],
  ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'Shift'],
  ['Space']
];

const KEY_WIDTHS: Record<string, string> = {
  Backspace: 'w-24',
  Tab: 'w-24',
  CapsLock: 'w-28',
  Enter: 'w-28',
  Shift: 'w-32',
  Space: 'w-96'
};

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  unlockedKeys,
  currentKeys,
  activeKey,
  errorKey
}) => {
  const getKeyStatus = (keyLabel: string) => {
    const k = keyLabel.toLowerCase();

    // Normalize activeKey/errorKey
    const normalizedActive = activeKey?.toLowerCase();
    const normalizedError = errorKey?.toLowerCase();

    if (k === normalizedError) return 'error';
    if (k === normalizedActive) return 'active';

    // Special keys
    if (keyLabel.length > 1) return 'special';

    if (currentKeys.map(c => c.toLowerCase()).includes(k)) return 'learning';
    if (unlockedKeys.map(c => c.toLowerCase()).includes(k)) return 'mastered';

    return 'locked';
  };

  return (
    <div className="flex flex-col gap-2 p-6 bg-gray-900/80 rounded-3xl shadow-2xl border border-gray-800 select-none max-w-6xl mx-auto backdrop-blur-md mt-8">
      {ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-2">
          {row.map((keyLabel, keyIndex) => {
            const status = getKeyStatus(keyLabel);
            const width = KEY_WIDTHS[keyLabel] || 'w-12 md:w-14';

            return (
              <div
                key={`${rowIndex}-${keyIndex}`}
                className={twMerge(
                  "h-12 md:h-14 flex items-center justify-center rounded-lg font-bold text-sm md:text-base transition-all duration-150 border-b-4 shadow-md",
                  width,
                  status === 'error' && "bg-red-500 border-red-700 text-white translate-y-1 border-b-0", // Pressed effect on error
                  status === 'active' && "bg-blue-500 border-blue-700 text-white shadow-[0_0_15px_rgba(59,130,246,0.6)] -translate-y-1",
                  status === 'learning' && "bg-yellow-500 border-yellow-700 text-black",
                  status === 'mastered' && "bg-emerald-600 border-emerald-800 text-white",
                  status === 'locked' && "bg-gray-800 border-gray-950 text-gray-600 opacity-50",
                  status === 'special' && "bg-gray-700 border-gray-900 text-gray-400"
                )}
              >
                {keyLabel === 'Space' ? '' : keyLabel.toUpperCase()}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
