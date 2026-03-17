import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Clock, Zap, Plus, Minus, X } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

interface TimeLeverageModalProps {
  onClose: () => void;
}

export const TimeLeverageModal: React.FC<TimeLeverageModalProps> = ({ onClose }) => {
  const { addTimeSaved } = useStore();
  const [minutesToAdd, setMinutesToAdd] = useState(60);

  const handleSaveTime = () => {
    if (minutesToAdd > 0) {
      addTimeSaved(minutesToAdd);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#8b5cf6', '#3b82f6', '#10b981']
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-md bg-zinc-950 border border-violet-500/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(139,92,246,0.2)] relative"
      >
        {/* Background Glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-violet-500/20 rounded-full blur-3xl" />

        <div className="p-6 border-b border-zinc-800 flex justify-between items-center relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-violet-500/20 border border-violet-500/50 text-violet-400">
              <Zap className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-zinc-100">Zaman Kaldıracı</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 relative z-10 flex flex-col items-center">
          <p className="text-zinc-300 text-center mb-8 text-lg">
            Tebrikler! Bu görevi AI yardımıyla yaparak ne kadar zaman kazandın?
          </p>
          
          <div className="flex items-center justify-center gap-6 mb-8">
            <button
              onClick={() => setMinutesToAdd(Math.max(0, minutesToAdd - 15))}
              className="p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400 transition-colors"
            >
              <Minus className="w-6 h-6" />
            </button>
            
            <div className="w-32 text-center">
              <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-violet-400 to-blue-500 drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                {minutesToAdd}
              </span>
              <span className="text-lg text-zinc-500 ml-2 font-bold">dk</span>
            </div>

            <button
              onClick={() => setMinutesToAdd(minutesToAdd + 15)}
              className="p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400 transition-colors"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>

          <div className="flex gap-4 w-full">
            <button
              onClick={onClose}
              className="flex-1 py-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-xl font-bold transition-colors border border-white/5"
            >
              GEÇ
            </button>
            <button
              onClick={handleSaveTime}
              className="flex-[2] py-4 bg-violet-500 hover:bg-violet-600 text-white rounded-xl font-bold transition-colors shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              ZAMANI KAYDET
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
