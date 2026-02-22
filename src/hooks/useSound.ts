import { useCallback, useRef, useEffect } from 'react';
import { useTypingStore } from '@/store/useTypingStore';

export const useSound = () => {
  const { settings } = useTypingStore();
  const audioContext = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        audioContext.current = new AudioCtx();
      }
    }
  }, []);

  const playTone = useCallback((freq: number, type: 'sine' | 'square' | 'triangle' | 'sawtooth', duration: number) => {
    if (!settings.soundEnabled || !audioContext.current) return;

    // Resume context if suspended (browser policy)
    if (audioContext.current.state === 'suspended') {
      audioContext.current.resume();
    }

    const osc = audioContext.current.createOscillator();
    const gain = audioContext.current.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioContext.current.currentTime);

    gain.gain.setValueAtTime(0.1, audioContext.current.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.current.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioContext.current.destination);

    osc.start();
    osc.stop(audioContext.current.currentTime + duration);
  }, [settings.soundEnabled]);

  const playClick = useCallback(() => playTone(800, 'sine', 0.05), [playTone]);
  const playError = useCallback(() => playTone(200, 'sawtooth', 0.15), [playTone]);
  const playSuccess = useCallback(() => playTone(1200, 'sine', 0.1), [playTone]);

  return { playClick, playError, playSuccess };
};
