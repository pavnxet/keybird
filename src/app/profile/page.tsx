'use client';
import React from 'react';
import { Header } from '@/components/Header';
import { useTypingStore } from '@/store/useTypingStore';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';

export default function Profile() {
  const { userProgress } = useTypingStore();

  // Prepare data for chart
  const historyData = userProgress.history.map((s, i) => ({
    index: i + 1,
    wpm: s.wpm,
    accuracy: Math.round(s.accuracy * 100),
    date: new Date(s.timestamp).toLocaleDateString()
  })).slice(-30); // Last 30 sessions

  // Key stats sorted by WPM (ascending = slowest first)
  const keyStatsData = Object.entries(userProgress.keyStats)
    .map(([char, stats]) => ({
      char: char.toUpperCase(),
      wpm: Math.round(stats.wpm),
      accuracy: Math.round(stats.accuracy * 100),
      samples: stats.samples
    }))
    .filter(k => k.samples > 2) // Only show keys with meaningful data
    .sort((a, b) => a.wpm - b.wpm);

  const totalTime = userProgress.history.reduce((acc, s) => acc + s.duration, 0);
  const totalSessions = userProgress.history.length;
  const avgWpm = totalSessions > 0
    ? Math.round(userProgress.history.reduce((acc, s) => acc + s.wpm, 0) / totalSessions)
    : 0;

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans">
      <Header />

      <main className="max-w-7xl mx-auto px-6 pb-12">
        <h1 className="text-4xl font-bold mb-8 text-white tracking-tight">Your Progress</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
           <Card title="Time Practiced" value={`${(totalTime / 60).toFixed(0)} min`} />
           <Card title="Sessions" value={totalSessions} />
           <Card title="Average WPM" value={avgWpm} />
           <Card title="Highest WPM" value={Math.max(...userProgress.history.map(s => s.wpm), 0)} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
           <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 h-[400px]">
              <h3 className="text-xl font-bold mb-6 text-gray-300">Speed Trend</h3>
              {historyData.length > 1 ? (
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={historyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                      <XAxis dataKey="index" stroke="#6B7280" tick={{fontSize: 12}} />
                      <YAxis stroke="#6B7280" tick={{fontSize: 12}} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Line type="monotone" dataKey="wpm" stroke="#3B82F6" strokeWidth={3} dot={{r: 4, fill: '#3B82F6'}} activeDot={{r: 6}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex items-center justify-center h-[300px] text-gray-500">
                  Complete more sessions to see your trend
                </div>
              )}
           </div>

           <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 h-[400px]">
              <h3 className="text-xl font-bold mb-6 text-gray-300">Problem Keys (Slowest)</h3>
              {keyStatsData.length > 0 ? (
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={keyStatsData.slice(0, 10)} layout="vertical" margin={{left: 0}}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
                      <XAxis type="number" stroke="#6B7280" hide />
                      <YAxis dataKey="char" type="category" stroke="#9CA3AF" width={30} tick={{fontSize: 14, fontWeight: 'bold'}} />
                      <Tooltip
                        cursor={{fill: '#374151', opacity: 0.2}}
                        contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                      />
                      <Bar dataKey="wpm" fill="#EF4444" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex items-center justify-center h-[300px] text-gray-500">
                  No key data yet
                </div>
              )}
           </div>
        </div>

        {/* Detailed History Table */}
         <div className="bg-gray-900/50 rounded-2xl border border-gray-800 overflow-hidden">
            <h3 className="text-xl font-bold p-6 border-b border-gray-800 text-gray-300">Recent Sessions</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-800 text-gray-400 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Date</th>
                    <th className="p-4">Level</th>
                    <th className="p-4">WPM</th>
                    <th className="p-4">Accuracy</th>
                    <th className="p-4">Errors</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {[...userProgress.history].reverse().slice(0, 10).map((session, i) => (
                    <tr key={i} className="hover:bg-gray-800/50 transition">
                      <td className="p-4 text-gray-500 font-mono text-sm">{new Date(session.timestamp).toLocaleDateString()}</td>
                      <td className="p-4 text-blue-400 font-bold">{session.level}</td>
                      <td className="p-4 font-bold text-white">{Math.round(session.wpm)}</td>
                      <td className="p-4 text-gray-300">{(session.accuracy * 100).toFixed(1)}%</td>
                      <td className="p-4 text-red-400">{session.errors}</td>
                    </tr>
                  ))}
                  {userProgress.history.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-gray-500">No sessions recorded yet. Start practicing!</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
         </div>

      </main>
    </div>
  );
}

const Card = ({ title, value }: { title: string, value: string | number }) => (
  <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-lg hover:border-blue-500/50 transition duration-300">
    <div className="text-gray-500 text-xs uppercase tracking-widest mb-2 font-bold">{title}</div>
    <div className="text-3xl font-bold text-white font-mono">{value}</div>
  </div>
);
