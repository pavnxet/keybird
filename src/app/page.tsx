'use client';
import { useState } from 'react';
import TypingArea from '@/components/TypingArea';
import { Header } from '@/components/Header';
import { SettingsModal } from '@/components/SettingsModal';
import { useTypingStore } from '@/store/useTypingStore';
import { Settings } from 'lucide-react';

export default function Home() {
  const { settings } = useTypingStore();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className={`min-h-screen bg-black text-gray-200 selection:bg-blue-500/30 font-sans ${settings.theme === 'light' ? 'bg-gray-100 text-gray-900' : ''}`}>
      <Header />

      <main className="flex flex-col items-center w-full px-4 pb-12">
        <button
          onClick={() => setShowSettings(true)}
          className="fixed bottom-8 right-8 p-4 bg-gray-800 rounded-full hover:bg-blue-600 text-white shadow-lg transition z-40 border border-gray-700 active:scale-95"
          title="Settings"
        >
          <Settings size={24} />
        </button>

        {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}

        <TypingArea />
      </main>
    </div>
  );
}
