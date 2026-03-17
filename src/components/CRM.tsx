import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Users, Plus, CheckCircle2, Clock, MessageSquare, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Project, CandidateStatus } from '../types';
import { cn } from '../lib/utils';

export const CRM: React.FC = () => {
  const { stats, addCandidate, updateCandidateStatus } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [project, setProject] = useState<Project>('Genel');
  const [status, setStatus] = useState<CandidateStatus>('İlk Mesaj');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCandidate(name.trim(), project, status);
    setName('');
    setIsAdding(false);
  };

  const handleStatusChange = (id: string, newStatus: CandidateStatus) => {
    updateCandidateStatus(id, newStatus);
    if (newStatus === 'Kapandı') {
      try {
        const audio = new Audio('https://cdn.freesound.org/previews/320/320655_527080-lq.mp3');
        audio.volume = 0.5;
        audio.play();
      } catch (e) {}
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#f59e0b']
      });
    }
  };

  const getStatusIcon = (s: CandidateStatus) => {
    if (s === 'İlk Mesaj') return <MessageSquare className="w-4 h-4 text-blue-400" />;
    if (s === 'Randevu') return <Clock className="w-4 h-4 text-yellow-400" />;
    return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-indigo-400">
          <Briefcase className="w-5 h-5" />
          <h3 className="font-bold uppercase tracking-wider text-sm">Satış ve Görüşme Hattı</h3>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1"
        >
          <Plus className="w-3 h-3" /> Yeni Aday
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAdd}
            className="mb-6 bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 space-y-3 overflow-hidden"
          >
            <input
              type="text"
              placeholder="Müşteri İsmi"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500 text-zinc-100"
              autoFocus
            />
            <div className="flex gap-2">
              <select
                value={project}
                onChange={(e) => setProject(e.target.value as Project)}
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500 text-zinc-100"
              >
                <option value="Genel">Genel</option>
                <option value="Ciğerci Apo">Ciğerci Apo</option>
                <option value="Hansewasserfilter">Hansewasserfilter</option>
                <option value="SaaS Geliştirme">SaaS Geliştirme</option>
              </select>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as CandidateStatus)}
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500 text-zinc-100"
              >
                <option value="İlk Mesaj">İlk Mesaj</option>
                <option value="Randevu">Randevu</option>
                <option value="Kapandı">Kapandı</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-3 py-1.5 text-xs font-bold text-zinc-400 hover:text-zinc-200"
              >
                İptal
              </button>
              <button
                type="submit"
                disabled={!name.trim()}
                className="bg-indigo-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold disabled:opacity-50"
              >
                Ekle
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence>
          {stats.candidates?.length === 0 ? (
            <div className="text-center py-8 border border-dashed border-zinc-800 rounded-xl text-zinc-500 text-sm">
              Henüz aday eklenmedi. Satış hattını doldur.
            </div>
          ) : (
            stats.candidates?.map((candidate) => (
              <motion.div
                key={candidate.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={cn(
                  "p-4 rounded-xl border flex items-center justify-between group transition-all duration-300",
                  candidate.status === 'Kapandı' ? "bg-emerald-500/5 border-emerald-500/20" : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
                )}
              >
                <div>
                  <div className="font-medium text-zinc-100">{candidate.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded-full">
                      {candidate.project}
                    </span>
                  </div>
                </div>
                
                <select
                  value={candidate.status}
                  onChange={(e) => handleStatusChange(candidate.id, e.target.value as CandidateStatus)}
                  className={cn(
                    "bg-zinc-900 border rounded-lg px-2 py-1 text-xs outline-none cursor-pointer appearance-none text-center font-medium",
                    candidate.status === 'İlk Mesaj' ? "border-blue-500/30 text-blue-400" :
                    candidate.status === 'Randevu' ? "border-yellow-500/30 text-yellow-400" :
                    "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
                  )}
                >
                  <option value="İlk Mesaj">İlk Mesaj</option>
                  <option value="Randevu">Randevu</option>
                  <option value="Kapandı">Kapandı</option>
                </select>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
