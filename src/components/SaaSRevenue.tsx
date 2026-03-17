import React from 'react';
import { useStore } from '../store/useStore';
import { DollarSign, Shield, Award, Crown } from 'lucide-react';
import CountUp from 'react-countup';
import { cn } from '../lib/utils';

export const SaaSRevenue: React.FC = () => {
  const { stats } = useStore();
  const mrr = stats.gp; // 1 GP = 1$

  const tiers = [
    { name: 'Gümüş', threshold: 500, icon: Shield, color: 'text-zinc-400', bg: 'bg-zinc-400/10', border: 'border-zinc-400/20' },
    { name: 'Altın', threshold: 1500, icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
    { name: 'Platin', threshold: 3000, icon: Crown, color: 'text-cyan-400', bg: 'bg-cyan-400/10', border: 'border-cyan-400/20' },
  ];

  return (
    <div className="glass-card p-6 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="flex items-center gap-2 text-emerald-500 mb-4">
        <DollarSign className="w-5 h-5" />
        <h3 className="font-bold uppercase tracking-wider text-sm">SaaS Gelir Projeksiyonu</h3>
      </div>

      <div className="mb-6">
        <div className="text-sm text-zinc-500 font-mono mb-1">Sanal MRR (1 GP = $1)</div>
        <div className="text-4xl md:text-5xl font-bold text-white font-mono flex items-center">
          $
          <CountUp end={mrr} duration={2} separator="," />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {tiers.map((tier, idx) => {
          const isReached = mrr >= tier.threshold;
          const Icon = tier.icon;
          
          return (
            <div 
              key={idx}
              className={cn(
                "flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-500",
                isReached ? cn(tier.bg, tier.border, "shadow-[0_0_15px_rgba(0,0,0,0.2)]") : "bg-zinc-900/50 border-white/5 opacity-50 grayscale"
              )}
            >
              <Icon className={cn("w-6 h-6 mb-2", isReached ? tier.color : "text-zinc-500")} />
              <div className="text-xs font-bold text-zinc-300">{tier.name}</div>
              <div className="text-[10px] font-mono text-zinc-500">${tier.threshold}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
