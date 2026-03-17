import React, { useState, useEffect } from 'react';
import { AlertOctagon } from 'lucide-react';
import { MICRO_TASKS } from '../types';

export const PanicButton: React.FC = () => {
  const [isPanicMode, setIsPanicMode] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [currentTask, setCurrentTask] = useState('');

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPanicMode && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isPanicMode && timeLeft === 0) {
      // Play sound and end panic mode
      const audio = new Audio('https://cdn.freesound.org/previews/320/320655_527080-lq.mp3');
      audio.play().catch(console.error);
      setIsPanicMode(false);
    }
    return () => clearInterval(timer);
  }, [isPanicMode, timeLeft]);

  const handlePanic = () => {
    const randomTask = MICRO_TASKS[Math.floor(Math.random() * MICRO_TASKS.length)];
    setCurrentTask(randomTask);
    setTimeLeft(600);
    setIsPanicMode(true);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <button
        onClick={handlePanic}
        className="w-full mt-4 glass-card glass-card-hover border-red-500/30 text-red-400 font-bold py-3 rounded-xl flex items-center justify-center gap-2 group"
      >
        <AlertOctagon className="w-5 h-5 group-hover:scale-110 transition-transform" />
        ERTELEME KRİZİNDEYİM!
      </button>

      {isPanicMode && (
        <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full text-center space-y-8">
            <div className="text-red-500 animate-pulse">
              <AlertOctagon className="w-24 h-24 mx-auto" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-white tracking-tight">ACİL ODAK MODU</h2>
              <p className="text-zinc-400">Başka hiçbir şey düşünme. Sadece buna odaklan.</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
              <div className="text-7xl font-mono font-bold text-white mb-6 tracking-tighter">
                {formatTime(timeLeft)}
              </div>
              
              <div className="bg-zinc-950 rounded-xl p-6 border border-zinc-800/50">
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold mb-2">10 Dakikalık Mikro Görev</p>
                <p className="text-xl text-emerald-400 font-medium">{currentTask}</p>
              </div>
            </div>

            <button
              onClick={() => setIsPanicMode(false)}
              className="text-zinc-500 hover:text-white text-sm underline underline-offset-4 transition-colors"
            >
              Krizi atlattım, normale dön.
            </button>
          </div>
        </div>
      )}
    </>
  );
};
