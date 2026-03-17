import React, { useState, useRef } from 'react';
import { useStore } from '../store/useStore';
import { FileText, Download, X, Briefcase, Clock, Target, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import html2canvas from 'html2canvas';

export const WeeklyReport: React.FC = () => {
  const { stats } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!reportRef.current) return;
    
    try {
      const canvas = await html2canvas(reportRef.current, {
        backgroundColor: '#09090b', // zinc-950
        scale: 2,
        logging: false,
        useCORS: true
      });
      
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `Haftalik_Rapor_CEO_Eren_${new Date().toISOString().split('T')[0]}.png`;
      link.click();
    } catch (err) {
      console.error("Rapor indirilemedi", err);
    }
  };

  // Calculate stats
  const totalFocusMinutes = (stats.focusSessions || []).reduce((acc, s) => acc + s.durationMinutes, 0);
  const totalFocusHours = (totalFocusMinutes / 60).toFixed(1);
  
  const closedDeals = (stats.candidates || []).filter(c => c.status === 'Kapandı').length;
  const totalCandidates = (stats.candidates || []).length;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-full mt-4 glass-card glass-card-hover text-zinc-300 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 group"
      >
        <FileText className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
        HAFTALIK İNCELEME
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col max-h-full"
            >
              <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50 sticky top-0 z-20">
                <div className="flex items-center gap-3">
                  <FileText className="w-6 h-6 text-blue-500" />
                  <h2 className="text-2xl font-black uppercase tracking-widest text-zinc-100">Yönetici Özeti</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownload}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors text-sm"
                  >
                    <Download className="w-4 h-4" /> İndir
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="p-8 overflow-y-auto custom-scrollbar bg-zinc-950" ref={reportRef}>
                <div className="border-b-2 border-zinc-800 pb-6 mb-8 flex justify-between items-end">
                  <div>
                    <h1 className="text-4xl font-black tracking-tighter text-white uppercase">Haftalık Disiplin Raporu</h1>
                    <p className="text-zinc-400 font-mono mt-2">Dönem: {new Date().toLocaleDateString('tr-TR')}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-blue-500 font-bold uppercase tracking-widest text-sm">Hazırlayan</div>
                    <div className="text-2xl font-black text-white">CEO Eren</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="glass-card p-6 border-l-4 border-l-emerald-500">
                    <div className="flex items-center gap-3 text-emerald-500 mb-2">
                      <Clock className="w-6 h-6" />
                      <h3 className="font-bold uppercase tracking-wider">Odaklanma</h3>
                    </div>
                    <div className="text-4xl font-black text-white font-mono">{totalFocusHours} <span className="text-xl text-zinc-500 font-sans">Saat</span></div>
                    <p className="text-sm text-zinc-400 mt-2">Toplam derin çalışma süresi.</p>
                  </div>

                  <div className="glass-card p-6 border-l-4 border-l-indigo-500">
                    <div className="flex items-center gap-3 text-indigo-500 mb-2">
                      <Users className="w-6 h-6" />
                      <h3 className="font-bold uppercase tracking-wider">Satış Hattı</h3>
                    </div>
                    <div className="text-4xl font-black text-white font-mono">{closedDeals} <span className="text-xl text-zinc-500 font-sans">/ {totalCandidates}</span></div>
                    <p className="text-sm text-zinc-400 mt-2">Kapanan satış / Toplam aday.</p>
                  </div>
                </div>

                <div className="glass-card p-6 mb-8">
                  <div className="flex items-center gap-3 text-yellow-500 mb-6">
                    <Briefcase className="w-6 h-6" />
                    <h3 className="font-bold uppercase tracking-wider">Proje İlerlemesi</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {['Ciğerci Apo', 'Hansewasserfilter', 'SaaS Geliştirme'].map(proj => {
                      const projCandidates = (stats.candidates || []).filter(c => c.project === proj);
                      const closed = projCandidates.filter(c => c.status === 'Kapandı').length;
                      const total = projCandidates.length;
                      const progress = total > 0 ? Math.round((closed / total) * 100) : 0;
                      
                      return (
                        <div key={proj}>
                          <div className="flex justify-between text-sm font-bold text-zinc-300 mb-1">
                            <span>{proj}</span>
                            <span className="font-mono text-zinc-500">{progress}%</span>
                          </div>
                          <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-yellow-500"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="text-center pt-8 border-t border-zinc-800 text-zinc-500 text-sm font-mono">
                  "Disiplin, özgürlüktür." - Apex Discipline OS
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
