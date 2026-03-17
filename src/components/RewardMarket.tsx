import React from 'react';
import { useStore } from '../store/useStore';
import { DEFAULT_REWARDS, Reward } from '../types';
import { motion } from 'motion/react';
import { ShoppingCart, Gamepad2, Utensils, Film, Smartphone, CheckCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

const iconMap: Record<string, React.ElementType> = {
  gamepad: Gamepad2,
  utensils: Utensils,
  film: Film,
  smartphone: Smartphone,
};

export function RewardMarket() {
  const { stats, purchaseReward } = useStore();

  const handlePurchase = (reward: Reward) => {
    if (purchaseReward(reward)) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#fbbf24', '#d97706']
      });
      try {
        const audio = new Audio('https://cdn.freesound.org/previews/320/320655_527080-lq.mp3');
        audio.volume = 0.5;
        audio.play();
      } catch (e) {}
    } else {
      // Not enough GP
      try {
        const audio = new Audio('https://cdn.freesound.org/previews/331/331912_3248244-lq.mp3');
        audio.volume = 0.3;
        audio.play();
      } catch (e) {}
    }
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-amber-500" />
          Ödül Marketi
        </h3>
        <div className="bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full text-sm font-mono font-bold border border-amber-500/20">
          {stats.gp} GP
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {DEFAULT_REWARDS.map((reward) => {
          const Icon = iconMap[reward.icon] || ShoppingCart;
          const canAfford = stats.gp >= reward.cost;

          return (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              key={reward.id}
              onClick={() => handlePurchase(reward)}
              className={cn(
                "flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300",
                canAfford 
                  ? "bg-zinc-800/50 border-zinc-700 hover:border-amber-500/50 hover:bg-zinc-800" 
                  : "bg-zinc-900/30 border-zinc-800/50 opacity-50 cursor-not-allowed"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                canAfford ? "bg-amber-500/10 text-amber-500" : "bg-zinc-800 text-zinc-500"
              )}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-zinc-200">{reward.title}</h4>
                <p className="text-sm font-mono text-amber-500/80">{reward.cost} GP</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {stats.purchasedRewards.length > 0 && (
        <div className="mt-6 pt-6 border-t border-zinc-800">
          <h4 className="text-sm font-medium text-zinc-400 mb-3">Son Alınan Ödüller</h4>
          <div className="space-y-2">
            {stats.purchasedRewards.slice(0, 3).map((r, i) => (
              <div key={r.id} className="flex items-center gap-2 text-sm text-zinc-500">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>{r.title}</span>
                <span className="ml-auto text-xs font-mono">{new Date(r.date).toLocaleDateString('tr-TR')}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
