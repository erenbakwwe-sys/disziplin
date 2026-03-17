import React, { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Activity, Brain } from 'lucide-react';
import { format } from 'date-fns';

export const FocusHeatmap: React.FC = () => {
  const { stats } = useStore();

  const data = useMemo(() => {
    const hours = Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      label: `${i.toString().padStart(2, '0')}:00`,
      minutes: 0
    }));

    const sessions = stats.focusSessions || [];
    
    // Sadece bugünün verilerini al (veya son 7 günün ortalaması da olabilir)
    // Şimdilik tüm zamanların saatlik dağılımını gösterelim
    sessions.forEach(session => {
      const date = new Date(session.timestamp);
      const hour = date.getHours();
      hours[hour].minutes += session.durationMinutes;
    });

    return hours;
  }, [stats.focusSessions]);

  const bestHour = useMemo(() => {
    let max = 0;
    let best = 0;
    data.forEach(d => {
      if (d.minutes > max) {
        max = d.minutes;
        best = d.hour;
      }
    });
    
    if (max === 0) return null;
    return `${best.toString().padStart(2, '0')}:00 - ${(best + 2).toString().padStart(2, '0')}:00`;
  }, [data]);

  return (
    <div className="glass-card p-6 mt-6">
      <div className="flex items-center gap-2 text-emerald-500 mb-6">
        <Activity className="w-5 h-5" />
        <h3 className="font-bold uppercase tracking-wider text-sm">Odaklanma Isı Haritası</h3>
      </div>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="label" 
              stroke="#52525b" 
              fontSize={10} 
              tickLine={false}
              axisLine={false}
              interval={3}
            />
            <YAxis 
              stroke="#52525b" 
              fontSize={10} 
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}m`}
            />
            <Tooltip 
              cursor={{ fill: '#27272a', opacity: 0.4 }}
              contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
              labelStyle={{ color: '#a1a1aa', marginBottom: '4px' }}
              itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
            />
            <Bar dataKey="minutes" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.minutes > 0 ? '#10b981' : '#27272a'} 
                  fillOpacity={entry.minutes > 0 ? Math.max(0.3, Math.min(1, entry.minutes / 60)) : 1}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {bestHour ? (
        <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3">
          <Brain className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">AI Çıkarımı</div>
            <div className="text-sm text-zinc-300">
              Verilerine göre en verimli saatin: <span className="font-mono font-bold text-emerald-400">{bestHour}</span>. 
              En zorlu görevlerini bu zaman dilimine planlamalısın.
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 text-xs text-zinc-500 text-center">
          Henüz yeterli odaklanma verisi yok. Pomodoro'yu kullanmaya başla.
        </div>
      )}
    </div>
  );
};
