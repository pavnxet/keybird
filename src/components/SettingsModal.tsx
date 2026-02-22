'use client';
import { useTypingStore } from '@/store/useTypingStore';
import { X, Volume2, Ghost, ShieldAlert, Monitor, Keyboard, Settings as SettingsIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const { settings, updateSettings } = useTypingStore();

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-gray-900 border border-gray-700 rounded-3xl p-8 max-w-lg w-full shadow-2xl relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition bg-gray-800 rounded-full p-2">
          <X size={20} />
        </button>

        <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
          <SettingsIcon size={28} className="text-blue-500" /> Settings
        </h2>

        <div className="space-y-6">
          <div className="flex justify-between items-center group">
            <div className="flex items-center gap-4">
              <div className="bg-gray-800 p-3 rounded-xl text-blue-400 group-hover:text-blue-300 transition">
                <Monitor size={24} />
              </div>
              <div>
                <label className="text-white font-medium block">Target Speed (WPM)</label>
                <span className="text-sm text-gray-500">Goal for unlocking new keys</span>
              </div>
            </div>
            <input
              type="number"
              value={settings.targetWPM}
              onChange={(e) => updateSettings({ targetWPM: Number(e.target.value) })}
              className="bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 w-24 text-center focus:border-blue-500 focus:outline-none transition"
            />
          </div>

          <Toggle
            label="Sound Effects"
            desc="Click and error sounds"
            icon={<Volume2 size={24} />}
            checked={settings.soundEnabled}
            onChange={(checked: boolean) => updateSettings({ soundEnabled: checked })}
          />

          <Toggle
            label="Ghost Cursor"
            desc="Visual pacer at target speed"
            icon={<Ghost size={24} />}
            checked={settings.ghostEnabled}
            onChange={(checked: boolean) => updateSettings({ ghostEnabled: checked })}
          />

          <Toggle
            label="Stop on Error"
            desc="Force correction before proceeding"
            icon={<ShieldAlert size={24} />}
            checked={settings.stopOnError}
            onChange={(checked: boolean) => updateSettings({ stopOnError: checked })}
          />

           <Toggle
            label="Show Keyboard"
            desc="Visual guide for finger placement"
            icon={<Keyboard size={24} />}
            checked={settings.showKeyboard}
            onChange={(checked: boolean) => updateSettings({ showKeyboard: checked })}
          />
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800 flex justify-end">
           <button onClick={onClose} className="px-6 py-2 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition">
             Done
           </button>
        </div>
      </motion.div>
    </div>
  );
};

interface ToggleProps {
  label: string;
  desc: string;
  icon: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const Toggle: React.FC<ToggleProps> = ({ label, desc, icon, checked, onChange }) => (
  <div className="flex justify-between items-center group cursor-pointer" onClick={() => onChange(!checked)}>
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-xl transition duration-300 ${checked ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-800 text-gray-500'}`}>
        {icon}
      </div>
      <div>
        <label className="text-white font-medium block cursor-pointer group-hover:text-blue-200 transition">{label}</label>
        <span className="text-sm text-gray-500">{desc}</span>
      </div>
    </div>
    <div className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${checked ? 'bg-blue-500' : 'bg-gray-700'}`}>
      <div className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
    </div>
  </div>
);
