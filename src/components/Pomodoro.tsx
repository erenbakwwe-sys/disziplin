import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw, Timer, Music, Volume2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useStore } from '../store/useStore';

const AUDIO_TRACKS = {
  'Focus': 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3',
  'Deep Work': 'https://cdn.pixabay.com/download/audio/2022/10/14/audio_9939f792cb.mp3?filename=deep-focus-124036.mp3',
  'Lo-Fi': 'https://cdn.pixabay.com/download/audio/2021/08/09/audio_dc39bde808.mp3?filename=lofi-chill-medium-version-159456.mp3'
};

export function Pomodoro() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [selectedTrack, setSelectedTrack] = useState<keyof typeof AUDIO_TRACKS>('Focus');
  const [volume, setVolume] = useState(0.2);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const { addFocusSession } = useStore();

  useEffect(() => {
    let interval: number | undefined;

    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      
      // Play completion sound
      try {
        const audio = new Audio('https://cdn.freesound.org/previews/320/320655_527080-lq.mp3');
        audio.play();
      } catch (e) {}
      
      if (mode === 'work') {
        // Save focus session
        addFocusSession(25); // Assuming 25 mins for now, could be dynamic
        setMode('break');
        setTimeLeft(5 * 60);
      } else {
        setMode('work');
        setTimeLeft(25 * 60);
      }
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, addFocusSession]);

  // Handle Audio and Glow Effect
  useEffect(() => {
    if (isActive && mode === 'work') {
      document.body.classList.add('is-focusing');
      if (audioRef.current) {
        audioRef.current.volume = volume;
        audioRef.current.play().catch(() => console.log("Audio play blocked"));
      }
    } else {
      document.body.classList.remove('is-focusing');
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
    
    return () => {
      document.body.classList.remove('is-focusing');
    };
  }, [isActive, mode, volume, selectedTrack]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'work' ? 25 * 60 : 5 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="glass-card p-6 relative overflow-hidden neon-border-rotate">
      <div className="flex items-center justify-between mb-6 relative z-10">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Timer className={cn("w-5 h-5", isActive && mode === 'work' ? "text-emerald-500 animate-pulse" : "text-zinc-400")} />
          Odak Modu
        </h3>
        <div className="flex gap-2 bg-zinc-800/50 p-1 rounded-lg">
          <button
            onClick={() => { setMode('work'); setTimeLeft(25 * 60); setIsActive(false); }}
            className={cn("px-3 py-1 text-xs font-medium rounded-md transition-colors", mode === 'work' ? "bg-zinc-700 text-white" : "text-zinc-400 hover:text-zinc-200")}
          >
            Çalışma
          </button>
          <button
            onClick={() => { setMode('break'); setTimeLeft(5 * 60); setIsActive(false); }}
            className={cn("px-3 py-1 text-xs font-medium rounded-md transition-colors", mode === 'break' ? "bg-zinc-700 text-white" : "text-zinc-400 hover:text-zinc-200")}
          >
            Mola
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-4 relative z-10">
        <div className={cn(
          "text-6xl font-mono font-bold tracking-tighter mb-8 transition-colors duration-500",
          isActive && mode === 'work' ? "text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" : "text-zinc-100"
        )}>
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>

        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={toggleTimer}
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center transition-all",
              isActive ? "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 shadow-inner" : "bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:scale-105"
            )}
          >
            {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
          </button>
          <button
            onClick={resetTimer}
            className="w-12 h-12 rounded-full bg-zinc-800/50 text-zinc-400 flex items-center justify-center hover:bg-zinc-700 hover:text-zinc-100 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Audio Player Controls */}
        <div className="w-full bg-zinc-900/50 rounded-xl p-3 border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">
              <Music className="w-3 h-3" /> Ses Döngüsü
            </div>
            <div className="flex items-center gap-2">
              <Volume2 className="w-3 h-3 text-zinc-500" />
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05" 
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-16 h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          </div>
          <div className="flex gap-1">
            {(Object.keys(AUDIO_TRACKS) as Array<keyof typeof AUDIO_TRACKS>).map(track => (
              <button
                key={track}
                onClick={() => setSelectedTrack(track)}
                className={cn(
                  "flex-1 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-colors",
                  selectedTrack === track ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-zinc-800/50 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300 border border-transparent"
                )}
              >
                {track}
              </button>
            ))}
          </div>
        </div>
        
        <audio 
          ref={audioRef} 
          src={AUDIO_TRACKS[selectedTrack]} 
          loop 
          className="hidden" 
        />
      </div>
    </div>
  );
}
