import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { BookOpen, CheckCircle2 } from 'lucide-react';

export const DailyReflection: React.FC = () => {
  const { getTodayRecord, saveReflection } = useStore();
  const todayRecord = getTodayRecord();
  
  const [learned, setLearned] = useState('');
  const [improve, setImprove] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (todayRecord?.reflection) {
      setLearned(todayRecord.reflection.learned);
      setImprove(todayRecord.reflection.improve);
    }
  }, [todayRecord]);

  const handleSave = () => {
    saveReflection(learned, improve);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
          <BookOpen className="w-5 h-5" />
        </div>
        <h2 className="text-lg font-bold text-white">Gün Sonu Yansıması</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            Bugün ne öğrendim?
          </label>
          <textarea
            value={learned}
            onChange={(e) => setLearned(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-indigo-500 min-h-[80px] resize-none"
            placeholder="Bugün öğrendiğin en önemli ders veya bilgi..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            Neyi daha iyi yapabilirdim?
          </label>
          <textarea
            value={improve}
            onChange={(e) => setImprove(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-indigo-500 min-h-[80px] resize-none"
            placeholder="Yarın neleri farklı yapmalısın?"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          {saved ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400">Kaydedildi</span>
            </>
          ) : (
            'Yansımayı Kaydet'
          )}
        </button>
      </div>
    </div>
  );
};
