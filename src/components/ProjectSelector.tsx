import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';
import { Briefcase, Plus, Target, Zap, ChevronRight, Bot } from 'lucide-react';
import { ProjectContext } from '../types';
import { t } from '../translations';

export const ProjectSelector: React.FC = () => {
  const { setActiveProject, addTask, stats } = useStore();
  const lang = stats.appLanguage || 'tr';
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const EXISTING_PROJECTS = [
    { id: 'Ciğerci Apo', label: 'Ciğerci Apo', color: 'from-orange-500 to-red-500' },
    { id: 'Hansewasserfilter', label: 'Hansewasserfilter', color: 'from-blue-500 to-cyan-500' },
    { id: 'SaaS App', label: 'SaaS App', color: 'from-purple-500 to-pink-500' },
  ];

  const handleSelectExisting = (projectId: string) => {
    let context: ProjectContext | undefined;
    
    if (projectId === 'Ciğerci Apo') {
      context = {
        advice: "Eren, dijital menüdeki UX akışını AI ile optimize etmeyi unutma, restoran sahibi sonuçlara bayılacak.",
        quote: "Geleneksel işleri teknolojiyle harmanlayanlar geleceği yönetir.",
        suggestedTasks: [
          { title: "Dijital Menü QR Kodlarını Test Et", difficulty: "kolay", category: "teknik" },
          { title: "Müşteri Geri Bildirim Formu Oluştur", difficulty: "orta", category: "girisimcilik" },
          { title: "Aylık Ciro Raporunu AI ile Analiz Et", difficulty: "zor", category: "AI Otomasyon" }
        ]
      };
    } else if (projectId === 'Hansewasserfilter') {
      context = {
        advice: "Bugün kaç filtre satışı için görüşme planladın? Unutma, her görüşme bir ciro ihtimalidir.",
        quote: "Satış bir sayı oyunudur. Ne kadar çok kapı çalarsan, o kadar çok evet duyarsın.",
        suggestedTasks: [
          { title: "5 Yeni Potansiyel Müşteriyi Ara", difficulty: "zor", category: "Satış" },
          { title: "Satış Sunumunu Revize Et", difficulty: "orta", category: "girisimcilik" },
          { title: "Eski Müşterilere Follow-up Maili At", difficulty: "kolay", category: "Satış" }
        ]
      };
    } else if (projectId === 'SaaS App') {
      context = {
        advice: "SaaS projesinde MRR artırmak için bugün hangi upsell stratejisini test ediyoruz?",
        quote: "Yazılım uyurken bile senin için çalışan bir ordudur.",
        suggestedTasks: [
          { title: "Landing Page Dönüşüm Oranını İyileştir", difficulty: "orta", category: "teknik" },
          { title: "Yeni Bir Özellik İçin Kod Yaz", difficulty: "zor", category: "teknik" },
          { title: "Churn Eden 3 Kullanıcıya Ulaş", difficulty: "zor", category: "Satış" }
        ]
      };
    }

    setActiveProject(projectId, context);
  };

  const handleCreateNew = () => {
    if (!newProjectDesc.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI Analysis
    setTimeout(() => {
      const lowerDesc = newProjectDesc.toLowerCase();
      let theme = 'Genel';
      if (lowerDesc.includes('saas') || lowerDesc.includes('yazılım') || lowerDesc.includes('app')) theme = 'SaaS';
      else if (lowerDesc.includes('satış') || lowerDesc.includes('pazarlama') || lowerDesc.includes('müşteri')) theme = 'Satış';
      else if (lowerDesc.includes('ai') || lowerDesc.includes('yapay zeka')) theme = 'AI';

      const context: ProjectContext = {
        route: [
          "Pazar araştırması ve rakip analizi yap",
          "AI araçlarıyla MVP (Minimum Viable Product) kurgula",
          "İlk 5 potansiyel müşteriyle görüşme ayarla"
        ],
        quote: "Büyük imparatorluklar, küçük ama disiplinli adımlarla kurulur.",
        quickWin: "Projenin değer önerisini (Value Proposition) 1 cümleyle yaz.",
        advice: `Eren, ${theme} odaklı bu projede hızlı hareket etmelisin. Mükemmeli bekleme, hemen test et.`
      };

      // Extract a short name from description (first 2 words)
      const words = newProjectDesc.trim().split(' ');
      const projectName = words.slice(0, 2).join(' ') + (words.length > 2 ? '...' : '');

      setActiveProject(projectName, context);
      if (context.quickWin) {
        addTask(`[Hızlı Kazanım] ${context.quickWin}`, 'kolay', 'girisimcilik', projectName);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Particle Background Simulation */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/30 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -50, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-[120px]" 
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full relative z-10"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400 tracking-tight">
          {t('greeting', lang)}
        </h1>

        <AnimatePresence mode="wait">
          {!isCreatingNew ? (
            <motion.div 
              key="existing"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {EXISTING_PROJECTS.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => handleSelectExisting(proj.id)}
                    className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:scale-105 transition-all duration-300 group border border-white/5 hover:border-white/20"
                  >
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${proj.color} flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-shadow`}>
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <span className="font-bold text-zinc-200">{proj.label}</span>
                  </button>
                ))}
              </div>

              <div className="pt-8 flex justify-center">
                <button
                  onClick={() => setIsCreatingNew(true)}
                  className="px-8 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 hover:text-white transition-all flex items-center gap-3 font-bold group"
                >
                  <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                  {t('newEmpire', lang)}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="new"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="glass-card p-8 rounded-3xl border border-white/10"
            >
              <h2 className="text-2xl font-bold text-zinc-100 mb-6 flex items-center gap-3">
                <Target className="w-6 h-6 text-emerald-400" />
                {t('newProjectAnalysis', lang)}
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-mono text-zinc-400 mb-2 uppercase tracking-wider">
                    {t('projectVision', lang)}
                  </label>
                  <textarea
                    value={newProjectDesc}
                    onChange={(e) => setNewProjectDesc(e.target.value)}
                    placeholder={t('projectVisionPlaceholder', lang)}
                    className="w-full bg-zinc-900/50 border border-white/10 rounded-xl p-4 text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all min-h-[120px] resize-none"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setIsCreatingNew(false)}
                    className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-bold transition-colors"
                  >
                    {t('cancel', lang)}
                  </button>
                  <button
                    onClick={handleCreateNew}
                    disabled={!newProjectDesc.trim() || isAnalyzing}
                    className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:hover:bg-emerald-500 text-white font-bold transition-all flex items-center justify-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <Bot className="w-5 h-5 animate-pulse" />
                        {t('analyzeAI', lang)}
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5" />
                        {t('createRoute', lang)}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
