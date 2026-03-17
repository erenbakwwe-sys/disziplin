import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Radar, Target, CheckCircle2, Users } from 'lucide-react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

const DAILY_GOALS = [
  { id: 'g1', title: '5 yeni restoran sahibiyle konuş', target: 5 },
  { id: 'g2', title: 'Filtre işi için 2 potansiyel bayi bul', target: 2 },
  { id: 'g3', title: '1 SaaS demosu ayarla', target: 1 },
];

export const EntrepreneurRadar: React.FC = () => {
  const { stats, addRadarContact } = useStore();
  const [contactsToday, setContactsToday] = useState(stats.radarContactsToday || 0);

  useEffect(() => {
    setContactsToday(stats.radarContactsToday || 0);
  }, [stats.radarContactsToday]);

  const handleContact = () => {
    addRadarContact();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#10b981', '#3b82f6']
    });
  };

  const isActive = contactsToday > 0;

  return (
    <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2 rounded-xl border transition-colors duration-500",
            isActive ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400" : "bg-zinc-900 border-white/5 text-zinc-400"
          )}>
            <Radar className={cn("w-5 h-5", isActive && "animate-spin-slow")} />
          </div>
          <h2 className="text-lg font-bold text-zinc-100">Girişimci Radarı</h2>
        </div>
        <div className="text-xs font-mono text-zinc-500 bg-zinc-900/50 px-3 py-1 rounded-full border border-white/5">
          {contactsToday} Temas Bugün
        </div>
      </div>

      {/* Radar Animation Area */}
      <div className="relative w-full h-48 mb-6 bg-zinc-950/50 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center">
        {/* Radar Circles */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <div className="w-16 h-16 rounded-full border border-emerald-500/50" />
          <div className="absolute w-32 h-32 rounded-full border border-emerald-500/30" />
          <div className="absolute w-48 h-48 rounded-full border border-emerald-500/10" />
        </div>
        
        {/* Radar Sweep */}
        <div className={cn(
          "absolute w-1/2 h-1/2 origin-bottom-right right-1/2 bottom-1/2 border-r-2",
          isActive ? "border-emerald-500 bg-gradient-to-br from-transparent to-emerald-500/20 animate-radar-spin" : "border-zinc-700 bg-gradient-to-br from-transparent to-zinc-700/20"
        )} />

        {/* Center Dot */}
        <div className={cn(
          "absolute w-3 h-3 rounded-full shadow-[0_0_15px_currentColor]",
          isActive ? "bg-emerald-400 text-emerald-400" : "bg-zinc-600 text-zinc-600"
        )} />

        {/* Blips (Simulated contacts) */}
        {Array.from({ length: Math.min(contactsToday, 10) }).map((_, i) => (
          <div 
            key={i}
            className="absolute w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_10px_#34d399] animate-pulse"
            style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${20 + Math.random() * 60}%`,
              animationDelay: `${i * 0.2}s`
            }}
          />
        ))}
      </div>

      <div className="space-y-3 mb-6">
        <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
          <Target className="w-4 h-4" />
          Günlük Hedefler
        </h3>
        {DAILY_GOALS.map(goal => {
          const progress = Math.min(contactsToday, goal.target);
          const isCompleted = progress >= goal.target;
          
          return (
            <div key={goal.id} className="bg-zinc-900/50 p-3 rounded-xl border border-white/5">
              <div className="flex justify-between items-center mb-2">
                <span className={cn("text-sm", isCompleted ? "text-emerald-400 line-through opacity-70" : "text-zinc-300")}>
                  {goal.title}
                </span>
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <span className="text-xs font-mono text-zinc-500">{progress}/{goal.target}</span>
                )}
              </div>
              <div className="h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                <div 
                  className={cn("h-full transition-all duration-500", isCompleted ? "bg-emerald-500" : "bg-blue-500")}
                  style={{ width: `${(progress / goal.target) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleContact}
          className="flex-1 py-3 bg-zinc-900 hover:bg-zinc-800 border border-white/10 hover:border-emerald-500/50 text-zinc-300 hover:text-emerald-400 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group"
        >
          <Users className="w-4 h-4 group-hover:scale-110 transition-transform" />
          YENİ TEMAS EKLE (+50 GP)
        </button>
        {contactsToday > 0 && (
          <button
            onClick={() => useStore.getState().removeRadarContact()}
            className="px-4 py-3 bg-zinc-900 hover:bg-zinc-800 border border-white/10 hover:border-red-500/50 text-zinc-500 hover:text-red-400 rounded-xl font-bold transition-all flex items-center justify-center"
            title="Geri Al"
          >
            Geri Al
          </button>
        )}
      </div>
    </div>
  );
};
