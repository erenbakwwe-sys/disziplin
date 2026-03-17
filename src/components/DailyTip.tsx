import React, { useMemo } from 'react';
import { Lightbulb } from 'lucide-react';
import { DAILY_TIPS } from '../types';

export const DailyTip: React.FC = () => {
  const tip = useMemo(() => {
    const today = new Date().toDateString();
    // Use date string to seed the random selection so it stays the same all day
    let hash = 0;
    for (let i = 0; i < today.length; i++) {
      hash = today.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % DAILY_TIPS.length;
    return DAILY_TIPS[index];
  }, []);

  return (
    <div className="glass-card p-5 border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg shrink-0">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-amber-500 mb-1">Günün İpucu</h3>
          <p className="text-sm text-zinc-300 leading-relaxed italic">"{tip}"</p>
        </div>
      </div>
    </div>
  );
};
