import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Network, Bot, TrendingUp, Briefcase, X, Lock, Unlock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

const SKILLS = {
  ai: [
    { id: 'ai1', name: 'ChatGPT Plus Aboneliği', gpReward: 50 },
    { id: 'ai2', name: 'İlk AI Otomasyonu (Make/Zapier)', gpReward: 100 },
    { id: 'ai3', name: 'Karmaşık AI Promptu Hazırlama', gpReward: 200 },
    { id: 'ai4', name: 'AI ile Tam Uygulama Kodlama', gpReward: 500 },
    { id: 'ai5', name: 'Kendi AI Ajanını Geliştirme', gpReward: 1000 },
  ],
  saas: [
    { id: 's1', name: 'İlk Müşteri Görüşmesi', gpReward: 50 },
    { id: 's2', name: 'Gümüş Paket Satışı', gpReward: 100 },
    { id: 's3', name: 'Altın Paket Satışı', gpReward: 200 },
    { id: 's4', name: 'Platin Paket Satışı', gpReward: 500 },
    { id: 's5', name: 'Otomatik Satış Makinesi (MRR)', gpReward: 1000 },
  ],
  business: [
    { id: 'b1', name: 'Pazar & Rakip Analizi', gpReward: 50 },
    { id: 'b2', name: 'Hansewasserfilter İlk Bayi', gpReward: 100 },
    { id: 'b3', name: 'Ciğerci Apo Büyüme Stratejisi', gpReward: 200 },
    { id: 'b4', name: 'Yeni Sektör Ortaklığı', gpReward: 500 },
    { id: 'b5', name: 'Başarılı Exit / Devir', gpReward: 1000 },
  ]
};

export const SkillTree: React.FC = () => {
  const { stats, unlockAchievement } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  const handleUnlock = (id: string, gpReward: number, name: string) => {
    if (stats.unlockedAchievements?.includes(id)) return;
    
    if (window.confirm(`"${name}" başarısını gerçekten tamamladın mı? Bu işlem geri alınamaz ve sana +${gpReward} GP kazandıracak.`)) {
      unlockAchievement(id, gpReward);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#f59e0b']
      });
      try {
        const audio = new Audio('https://cdn.freesound.org/previews/320/320655_527080-lq.mp3');
        audio.volume = 0.5;
        audio.play();
      } catch (e) {}
    }
  };

  const renderBranch = (title: string, icon: React.ReactNode, nodes: typeof SKILLS.ai, color: string) => {
    return (
      <div className="flex-1 min-w-[250px] p-6 glass-card border-t-4" style={{ borderTopColor: color }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-zinc-900/80 border border-white/5" style={{ color }}>
            {icon}
          </div>
          <div>
            <h3 className="font-bold text-lg uppercase tracking-wider text-zinc-100">{title}</h3>
          </div>
        </div>

        <div className="relative space-y-6">
          {/* Connecting Line */}
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-zinc-800" />
          
          {nodes.map((node, idx) => {
            const isUnlocked = stats.unlockedAchievements?.includes(node.id);
            const isNext = !isUnlocked && (idx === 0 || stats.unlockedAchievements?.includes(nodes[idx - 1].id));
            
            return (
              <div key={node.id} className="relative flex items-center gap-4 z-10">
                <button 
                  onClick={() => isNext && handleUnlock(node.id, node.gpReward, node.name)}
                  disabled={!isNext && !isUnlocked}
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                    isUnlocked ? "bg-zinc-900 shadow-[0_0_15px_currentColor]" : 
                    isNext ? "bg-zinc-900 border-dashed animate-pulse cursor-pointer hover:scale-110" : "bg-zinc-950 border-zinc-800 text-zinc-700 cursor-not-allowed"
                  )}
                  style={{ borderColor: isUnlocked || isNext ? color : undefined, color: isUnlocked || isNext ? color : undefined }}
                >
                  {isUnlocked ? <CheckCircle2 className="w-5 h-5" /> : isNext ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                </button>
                
                <div className={cn(
                  "flex-1 p-3 rounded-xl border transition-all duration-300",
                  isUnlocked ? "bg-zinc-900/80 border-white/10" : 
                  isNext ? "bg-zinc-900/40 border-white/5" : "bg-transparent border-transparent opacity-50"
                )}>
                  <div className={cn("font-bold text-sm", isUnlocked ? "text-zinc-100" : "text-zinc-500")}>{node.name}</div>
                  <div className="text-xs font-mono text-emerald-500/80">+{node.gpReward} GP</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-full mt-4 glass-card glass-card-hover text-zinc-300 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 group"
      >
        <Network className="w-5 h-5 group-hover:text-emerald-400 transition-colors" />
        YETENEK AĞACI
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-6xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col max-h-full"
            >
              <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50 sticky top-0 z-20">
                <div className="flex items-center gap-3">
                  <Network className="w-6 h-6 text-emerald-500" />
                  <h2 className="text-2xl font-black uppercase tracking-widest text-zinc-100">Yetenek Ağacı</h2>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto custom-scrollbar">
                <p className="text-zinc-400 mb-8 text-center max-w-2xl mx-auto">
                  Gerçek hayattaki iş başarılarını tamamladıkça kilitleri aç. Her başarı sana büyük miktarda GP kazandırır. Dürüst ol, sadece gerçekten başardıklarını işaretle.
                </p>

                <div className="flex flex-col lg:flex-row gap-6 justify-center">
                  {renderBranch('AI Hakimiyeti', <Bot className="w-6 h-6" />, SKILLS.ai, '#3b82f6')}
                  {renderBranch('SaaS & Satış', <TrendingUp className="w-6 h-6" />, SKILLS.saas, '#f59e0b')}
                  {renderBranch('İş Geliştirme', <Briefcase className="w-6 h-6" />, SKILLS.business, '#10b981')}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
