import React, { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { format, subDays, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';

export const ContributionGraph: React.FC = () => {
  const { stats } = useStore();

  const days = useMemo(() => {
    const result = [];
    const today = new Date();
    // Generate last 180 days (approx 6 months)
    for (let i = 179; i >= 0; i--) {
      const date = subDays(today, i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const record = stats.history.find(r => r.date === dateStr);
      
      let level = 0; // 0: none, 1: partial, 2: all must-do completed
      if (record) {
        if (record.mustDoTotal > 0 && record.mustDoCompleted === record.mustDoTotal) {
          level = 2;
        } else if (record.tasksCompleted > 0) {
          level = 1;
        }
      }
      
      result.push({ date, level, dateStr });
    }
    return result;
  }, [stats.history]);

  // Group into weeks for the grid
  const weeks = [];
  let currentWeek = [];
  
  days.forEach((day, i) => {
    currentWeek.push(day);
    if (currentWeek.length === 7 || i === days.length - 1) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  const getColor = (level: number) => {
    if (level === 2) return 'bg-emerald-500';
    if (level === 1) return 'bg-emerald-900/60';
    return 'bg-zinc-800';
  };

  return (
    <div className="glass-card p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-white">Disiplin Tarihçesi</h2>
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span>Az</span>
          <div className="w-3 h-3 rounded-sm bg-zinc-800"></div>
          <div className="w-3 h-3 rounded-sm bg-emerald-900/60"></div>
          <div className="w-3 h-3 rounded-sm bg-emerald-500"></div>
          <span>Çok</span>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
        {weeks.map((week, i) => (
          <div key={i} className="flex flex-col gap-1">
            {week.map((day) => (
              <div
                key={day.dateStr}
                className={`w-3 h-3 rounded-sm ${getColor(day.level)} transition-colors`}
                title={`${format(day.date, 'd MMMM yyyy', { locale: tr })}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
