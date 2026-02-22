'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTypingStore } from '@/store/useTypingStore';
import { generateWordBatch } from '@/lib/wordGenerator';
import { checkMastery, calculateWPM } from '@/lib/progression';
import { CURRICULUM } from '@/lib/curriculum';
import { useSound } from '@/hooks/useSound';
import { SessionStats } from '@/types';
import { RotateCcw, AlertCircle } from 'lucide-react';
import { VirtualKeyboard } from './VirtualKeyboard';

const TypingArea = () => {
  const userProgressHistory = useTypingStore(state => state.userProgress.history);
  const currentLevelId = useTypingStore(state => state.userProgress.currentLevel);
  const unlockedKeys = useTypingStore(state => state.userProgress.unlockedKeys);
  const settings = useTypingStore(state => state.settings);

  const updateKeyStats = useTypingStore(state => state.updateKeyStats);
  const recordSession = useTypingStore(state => state.recordSession);
  const unlockNextLevel = useTypingStore(state => state.unlockNextLevel);

  const { playClick, playError, playSuccess } = useSound();

  const [text, setText] = useState('');
  const [input, setInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [errors, setErrors] = useState(0);
  const [lastKeystrokeTime, setLastKeystrokeTime] = useState<number | null>(null);
  const [wrongKey, setWrongKey] = useState<string | undefined>(undefined);
  const [isFocused, setIsFocused] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  const [ghostIndex, setGhostIndex] = useState(0);
  const ghostIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentLevel = CURRICULUM.find(l => l.id === currentLevelId) || CURRICULUM[0];

  const generateText = useCallback(() => {
    const words = generateWordBatch(
      30,
      unlockedKeys,
      currentLevel.newKeys,
      settings.mode
    );
    setText(words.join(' '));
    setInput('');
    setStartTime(null);
    setEndTime(null);
    setWpm(0);
    setErrors(0);
    setGhostIndex(0);
    setLastKeystrokeTime(null);
    setWrongKey(undefined);
    setIsFocused(true);

    if (ghostIntervalRef.current) clearInterval(ghostIntervalRef.current);
    if (inputRef.current) inputRef.current.focus();
  }, [unlockedKeys, currentLevel, settings.mode]);

  useEffect(() => {
    generateText();
  }, [generateText]);

  useEffect(() => {
    const state = useTypingStore.getState();
    const result = checkMastery(state.userProgress, currentLevelId);

    if (result.passed && userProgressHistory.length > 0) {
      const lastSession = userProgressHistory[userProgressHistory.length - 1];
      if (lastSession.level === currentLevelId) {
         unlockNextLevel();
      }
    }
  }, [userProgressHistory, currentLevelId, unlockNextLevel, endTime]);

  const handleContainerClick = () => {
    inputRef.current?.focus();
  };

  const handleFocus = () => {
    setIsFocused(true);
    // Optionally resume ghost timer if it was paused
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Optionally pause ghost timer
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (endTime) return;

    const char = e.key;

    if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab'].includes(char)) return;

    const now = Date.now();

    if (!startTime) {
      setStartTime(now);
      setLastKeystrokeTime(now);

      if (settings.ghostEnabled) {
        const msPerChar = 60000 / (settings.targetWPM * 5);
        ghostIntervalRef.current = setInterval(() => {
          setGhostIndex(prev => {
             if (prev >= text.length) {
                if (ghostIntervalRef.current) clearInterval(ghostIntervalRef.current);
                return prev;
             }
             return prev + 1;
          });
        }, msPerChar);
      }
    }

    if (char === 'Backspace') {
      if (input.length > 0) {
        setInput(prev => prev.slice(0, -1));
        setWrongKey(undefined);
      }
      return;
    }

    if (input.length >= text.length) return;

    const expectedChar = text[input.length];
    const isCorrect = char === expectedChar;
    const latency = lastKeystrokeTime ? now - lastKeystrokeTime : 0;
    setLastKeystrokeTime(now);

    if (isCorrect) {
      playClick();
      setInput(prev => prev + char);
      updateKeyStats(char, latency, false);
      setWrongKey(undefined);

      if (input.length + 1 === text.length) {
        finishSession();
      }
    } else {
      playError();
      setErrors(prev => prev + 1);
      updateKeyStats(expectedChar, latency, true);
      setWrongKey(char);
      setTimeout(() => setWrongKey(undefined), 300);

      if (!settings.stopOnError) {
        setInput(prev => prev + char);
        if (input.length + 1 === text.length) {
          finishSession();
        }
      }
    }
  };

  const finishSession = () => {
    const end = Date.now();
    setEndTime(end);
    if (ghostIntervalRef.current) clearInterval(ghostIntervalRef.current);
    playSuccess();

    const durationSeconds = (end - (startTime || end)) / 1000;
    const finalWpm = calculateWPM(text.length, durationSeconds);
    const accuracyVal = (text.length > 0 ? (text.length - errors) / text.length : 1);

    const sessionStats: SessionStats = {
      timestamp: end,
      level: currentLevelId,
      wpm: finalWpm,
      accuracy: accuracyVal,
      charsTotal: text.length,
      errors: errors,
      duration: durationSeconds,
      mistakes: {},
      keyLatencies: {},
    };

    recordSession(sessionStats);
  };

  const renderText = () => {
    return text.split('').map((char, index) => {
      let className = "text-2xl font-mono transition-colors duration-75 ";
      // Handle space visibility explicitly
      if (char === ' ') {
         className += " min-w-[0.6em] "; // Ensure space has width
      }

      if (index < input.length) {
        const typedChar = input[index];
        if (typedChar === char) {
          className += "text-green-400";
        } else {
          className += "text-red-500 bg-red-900/20";
        }
      } else if (index === input.length) {
        className += "bg-blue-500/50 text-white animate-pulse rounded-sm";
      } else {
        className += "text-gray-600";
      }

      const isGhost = settings.ghostEnabled && index === ghostIndex && index > input.length;

      return (
        <span key={index} className="relative inline-block">
          <span className={className}>{char === ' ' ? '\u00A0' : char}</span>
          {isGhost && (
            <span className="absolute bottom-0 left-0 w-full h-1 bg-yellow-500/50 transition-all duration-300" />
          )}
        </span>
      );
    });
  };

  useEffect(() => {
    if (startTime && !endTime) {
      const interval = setInterval(() => {
        const duration = (Date.now() - startTime) / 1000;
        const currentWpm = calculateWPM(input.length, duration);
        setWpm(currentWpm);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [startTime, endTime, input.length]);

  const activeKey = input.length < text.length ? text[input.length] : undefined;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto p-4 md:p-8" onClick={handleContainerClick}>
      <div className="flex justify-between w-full mb-8 text-gray-400 font-mono select-none">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-widest">Speed</span>
          <span className="text-white text-3xl">{Math.round(wpm)} <span className="text-sm text-gray-500">wpm</span></span>
        </div>
        <div className="flex flex-col items-center">
             <span className="text-xs uppercase tracking-widest text-blue-400">Level {currentLevelId}</span>
             <span className="text-gray-300 text-sm">{currentLevel.description}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase tracking-widest">Accuracy</span>
          <span className={`text-3xl ${errors > 0 ? 'text-yellow-400' : 'text-green-400'}`}>
            {Math.round((input.length > 0 ? (input.length - errors) / input.length : 1) * 100)}%
          </span>
        </div>
      </div>

      <div
        className={`relative w-full min-h-[300px] bg-gray-900/50 rounded-2xl p-10 shadow-2xl border border-gray-800 backdrop-blur-sm cursor-text transition-all ${isFocused ? 'focus-within:border-blue-500/30 focus-within:ring-1 focus-within:ring-blue-500/20' : 'opacity-80'}`}
        ref={textContainerRef}
      >
        <div className="flex flex-wrap content-start leading-loose break-all pointer-events-none select-none">
           {renderText()}
        </div>

        <input
          ref={inputRef}
          type="text"
          className="opacity-0 absolute inset-0 w-full h-full cursor-default"
          value={input}
          onChange={() => {}}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          data-gramm="false"
          data-m-gramm="false"
        />

        {/* Focus Lost Overlay */}
        {!isFocused && !endTime && (
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center rounded-2xl z-20 backdrop-blur-sm cursor-pointer animate-in fade-in duration-200">
             <AlertCircle size={48} className="text-gray-400 mb-4" />
             <h2 className="text-xl font-bold text-white mb-2">Click to Resume</h2>
          </div>
        )}

        {endTime && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center rounded-2xl z-20 backdrop-blur-md animate-in fade-in duration-300">
             <h2 className="text-3xl font-bold text-white mb-8">Lesson Complete</h2>

             <div className="grid grid-cols-2 gap-12 mb-10">
               <div className="text-center">
                 <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">WPM</div>
                 <div className="text-6xl font-mono text-green-400 font-bold">{Math.round(wpm)}</div>
               </div>
               <div className="text-center">
                 <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Accuracy</div>
                 <div className="text-6xl font-mono text-blue-400 font-bold">
                    {Math.round((text.length > 0 ? (text.length - errors) / text.length : 1) * 100)}%
                 </div>
               </div>
             </div>

             <button
               onClick={generateText}
               className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-blue-50 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-white/10"
             >
               <RotateCcw size={20} className="group-hover:-rotate-180 transition-transform duration-500" />
               Next Lesson
             </button>
          </div>
        )}
      </div>

      {settings.showKeyboard && (
        <div className="mt-8 w-full">
           <VirtualKeyboard
             unlockedKeys={unlockedKeys}
             currentKeys={currentLevel.newKeys}
             activeKey={activeKey}
             errorKey={wrongKey}
           />
        </div>
      )}

      <div className="mt-8 flex gap-8 text-gray-600 text-xs uppercase tracking-widest font-mono select-none">
        {/* Removed "Space: Skip" label to prevent confusion */}
        <span>Backspace: Correct</span>
        <span>Enter: Restart</span>
      </div>
    </div>
  );
};

export default TypingArea;
