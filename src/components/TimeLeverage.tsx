import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Clock, Zap, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

export const TimeLeverage: React.FC = () => {
  const { stats, addTimeSaved } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [minutesToAdd, setMinutesToAdd] = useState(60);

  const handleSaveTime = () => {
    addTimeSaved(minutesToAdd);
    setIsAdding(false);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#8b5cf6', '#3b82f6', '#10b981']
    });
  };

  const totalHours = Math.floor((stats.timeSaved || 0) / 60);
  const remainingMinutes = (stats.timeSaved || 0) % 60;

  return (
    <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-violet-500/20 rounded-full blur-3xl group-hover:bg-violet-500/30 transition-colors duration-700" />

      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-violet-500/20 border border-violet-500/50 text-violet-400">
            <Clock className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-zinc-100">Zaman Kaldıracı</h2>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400 hover:text-white transition-colors"
        >
          <Zap className="w-4 h-4" />
        </button>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center py-4">
        <div className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-violet-400 to-blue-500 mb-2 drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]">
          +{totalHours}<span className="text-2xl text-zinc-500">s</span> {remainingMinutes}<span className="text-2xl text-zinc-500">d</span>
        </div>
        <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
          AI ile Kazanılan Zaman
        </p>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden relative z-10"
          >
            <div className="pt-6 border-t border-white/5 mt-4">
              <p className="text-sm text-zinc-400 text-center mb-4">
                Bu görevi AI ile yaparak ne kadar zaman kazandın?
              </p>
              
              <div className="flex items-center justify-center gap-4 mb-6">
                <button
                  onClick={() => setMinutesToAdd(Math.max(15, minutesToAdd - 15))}
                  className="p-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400 transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                
                <div className="w-24 text-center">
                  <span className="text-2xl font-bold text-zinc-100">{minutesToAdd}</span>
                  <span className="text-sm text-zinc-500 ml-1">dk</span>
                </div>

                <button
                  onClick={() => setMinutesToAdd(minutesToAdd + 15)}
                  className="p-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={handleSaveTime}
                className="w-full py-3 bg-violet-500 hover:bg-violet-600 text-white rounded-xl font-bold transition-colors shadow-[0_0_20px_rgba(139,92,246,0.4)]"
              >
                ZAMANI KAYDET
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
