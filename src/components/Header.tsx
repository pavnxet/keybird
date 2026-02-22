'use client';
import Link from 'next/link';
import { useTypingStore } from '@/store/useTypingStore';
import { User, Keyboard, HelpCircle } from 'lucide-react';

export const Header = () => {
  const { userProgress } = useTypingStore();

  return (
    <header className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto p-6 text-gray-300 border-b border-gray-800 mb-8 gap-4">
      <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white hover:text-blue-400 transition">
        <Keyboard className="w-8 h-8 text-blue-500" />
        <span className="tracking-tight">Type<span className="text-blue-500">Mastery</span></span>
      </Link>

      <nav className="flex items-center gap-8 font-medium">
        <Link href="/" className="hover:text-white transition border-b-2 border-transparent hover:border-blue-500 pb-1">Practice</Link>
        <Link href="/profile" className="flex items-center gap-2 hover:text-white transition border-b-2 border-transparent hover:border-blue-500 pb-1">
          <User size={18} /> Profile
        </Link>
        <Link href="/help" className="flex items-center gap-2 hover:text-white transition border-b-2 border-transparent hover:border-blue-500 pb-1">
           <HelpCircle size={18} /> Help
        </Link>
      </nav>

      <div className="flex items-center gap-6 bg-gray-900/50 px-6 py-2 rounded-full border border-gray-800">
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-gray-500">Streak</span>
          <span className="font-mono text-lg text-orange-400 leading-none">🔥 {userProgress.streak}</span>
        </div>
        <div className="w-px h-8 bg-gray-800" />
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-gray-500">Level</span>
          <span className="font-mono text-lg text-blue-400 leading-none">{userProgress.currentLevel}</span>
        </div>
      </div>
    </header>
  );
};
