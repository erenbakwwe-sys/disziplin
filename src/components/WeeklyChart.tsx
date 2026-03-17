import React, { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';
import { format, subDays } from 'date-fns';
import { tr } from 'date-fns/locale';
import { BarChart3, TrendingUp, TrendingDown } from 'lucide-react';

export function WeeklyChart() {
  const { stats } = useStore();

  const { currentWeekData, previousWeekGp, currentWeekGp, radarData } = useMemo(() => {
    let currentGp = 0;
    let previousGp = 0;
    
    const currentWeekData = Array.from({ length: 7 }).map((_, i) => {
      const date = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd');
      const record = stats.history.find(r => r.date === date);
      const gp = record?.gpGained || 0;
      currentGp += gp;
      return {
        name: format(new Date(date), 'EEE', { locale: tr }),
        tasks: record?.tasksCompleted || 0,
        gp: gp,
      };
    });

    Array.from({ length: 7 }).forEach((_, i) => {
      const date = format(subDays(new Date(), 13 - i), 'yyyy-MM-dd');
      const record = stats.history.find(r => r.date === date);
      previousGp += record?.gpGained || 0;
    });

    const radarData = [
      { subject: 'Teknik', A: stats.categoryGp.teknik || 0, fullMark: 100 },
      { subject: 'Girişimcilik', A: stats.categoryGp.girisimcilik || 0, fullMark: 100 },
      { subject: 'Disiplin', A: stats.categoryGp.disiplin || 0, fullMark: 100 },
      { subject: 'Zorunlu', A: stats.categoryGp.zorunlu || 0, fullMark: 100 },
      { subject: 'Kişisel', A: stats.categoryGp.kisisel || 0, fullMark: 100 },
    ];

    return { currentWeekData, previousWeekGp: previousGp, currentWeekGp: currentGp, radarData };
  }, [stats.history, stats.categoryGp]);

  const wowChange = previousWeekGp === 0 ? 100 : Math.round(((currentWeekGp - previousWeekGp) / previousWeekGp) * 100);
  const isPositive = wowChange >= 0;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-indigo-400" />
          Haftalık Performans
        </h3>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium">Bu Hafta</p>
            <p className="text-xl font-bold text-white">{currentWeekGp} GP</p>
          </div>
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(wowChange)}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={currentWeekData}>
              <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: '#27272a' }}
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                itemStyle={{ color: '#e4e4e7' }}
              />
              <Bar dataKey="gp" fill="#818cf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="#3f3f46" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 10 }} />
              <Radar name="GP" dataKey="A" stroke="#818cf8" fill="#818cf8" fillOpacity={0.5} />
              <Tooltip
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                itemStyle={{ color: '#e4e4e7' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
