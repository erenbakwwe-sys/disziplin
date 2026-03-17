import React, { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { TrendingUp, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const MarketCompetition: React.FC = () => {
  const { stats, updateMarketCompetition } = useStore();
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    // Increase by 2% every hour
    const interval = setInterval(() => {
      updateMarketCompetition(2);
    }, 60 * 60 * 1000); // 1 hour

    return () => clearInterval(interval);
  }, [updateMarketCompetition]);

  useEffect(() => {
    if (stats.marketCompetition >= 100) {
      setIsWarning(true);
      const timeout = setTimeout(() => setIsWarning(false), 5000);
      return () => clearTimeout(timeout);
    }
  }, [stats.marketCompetition]);

  const percentage = stats.marketCompetition;

  return (
    <>
      <div className={cn(
        "glass-card p-6 relative overflow-hidden group transition-colors duration-500",
        percentage >= 80 ? "border-red-500/50 bg-red-950/20" : ""
      )}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-red-500">
            <TrendingUp className="w-5 h-5" />
            <h3 className="font-bold uppercase tracking-wider text-sm">Pazar Rekabeti</h3>
          </div>
          <span className="font-mono text-sm font-bold text-zinc-300">
            {percentage}%
          </span>
        </div>

        <div className="h-3 bg-zinc-800 rounded-full overflow-hidden relative">
          <motion.div 
            className={cn(
              "h-full transition-all duration-1000 ease-out",
              percentage >= 80 ? "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)]" :
              percentage >= 50 ? "bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]" :
              "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
            )}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-xs text-zinc-500 mt-3">
          Rakipler her saat %2 büyüyor. Görev tamamlayarak pazar payını geri al.
        </p>
      </div>

      <AnimatePresence>
        {isWarning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none bg-red-900/20 flex items-center justify-center backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-red-950/90 border border-red-500 p-8 rounded-3xl flex flex-col items-center gap-4 shadow-[0_0_100px_rgba(239,68,68,0.5)]"
            >
              <AlertTriangle className="w-16 h-16 text-red-500 animate-pulse" />
              <h2 className="text-4xl font-black text-red-500 tracking-tighter uppercase">Pazar Payı Kaybedildi!</h2>
              <p className="text-red-200 text-center max-w-md">
                Rakiplerin seni geçmek üzere. Hemen bir görev tamamla ve pazar payını geri kazan!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
