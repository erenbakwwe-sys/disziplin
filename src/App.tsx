import React, { useEffect, useState } from 'react';
import { useStore } from './store/useStore';
import { QUOTES, getTitleForLevel, getGpForLevel, GP_REWARDS, TaskCategory, Project } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, Flame, Trophy, Target, Activity, Plus, Trash2, Zap, Briefcase, Bot, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from './lib/utils';
import { Pomodoro } from './components/Pomodoro';
import { RewardMarket } from './components/RewardMarket';
import { WeeklyChart } from './components/WeeklyChart';
import { AIChatbot } from './components/AIChatbot';
import { EntrepreneurVault } from './components/EntrepreneurVault';
import { PanicButton } from './components/PanicButton';
import { DailyReflection } from './components/DailyReflection';
import { DailyTip } from './components/DailyTip';
import { ContributionGraph } from './components/ContributionGraph';
import { MotivationDose } from './components/MotivationDose';
import { SaaSRevenue } from './components/SaaSRevenue';
import { MarketCompetition } from './components/MarketCompetition';
import { CRM } from './components/CRM';
import { SkillTree } from './components/SkillTree';
import { FocusHeatmap } from './components/FocusHeatmap';
import { WeeklyReport } from './components/WeeklyReport';
import { EntrepreneurRadar } from './components/EntrepreneurRadar';
import { PromptBank } from './components/PromptBank';
import { TimeLeverage } from './components/TimeLeverage';
import { TimeLeverageModal } from './components/TimeLeverageModal';
import { ProjectSelector } from './components/ProjectSelector';
import { Globe } from 'lucide-react';
import { t } from './translations';

export default function App() {
  const { tasks, stats, activeProject, projectContext, addTask, toggleTask, deleteTask, checkDailyReset, getTodayRecord, setAppLanguage } = useStore();
  const lang = stats.appLanguage || 'tr';
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDifficulty, setNewTaskDifficulty] = useState<'kolay' | 'orta' | 'zor'>('orta');
  const [newTaskCategory, setNewTaskCategory] = useState<TaskCategory>('zorunlu');
  const [newTaskProject, setNewTaskProject] = useState<Project>('Genel');
  const [quote, setQuote] = useState(QUOTES[0]);
  const [isShaking, setIsShaking] = useState(false);
  const [showTimePrompt, setShowTimePrompt] = useState(false);
  const [completedTaskId, setCompletedTaskId] = useState<string | null>(null);

  useEffect(() => {
    checkDailyReset();
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
    
    const interval = setInterval(checkDailyReset, 60000);
    return () => clearInterval(interval);
  }, [checkDailyReset]);

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    let inactivityTimer: NodeJS.Timeout;

    const resetInactivityTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        if (Notification.permission === 'granted') {
          new Notification('Eren, Ciğerci Apo projesi bekliyor, haydi masaya!', {
            icon: '/favicon.ico'
          });
        }
      }, 60 * 60 * 1000);
    };

    window.addEventListener('mousemove', resetInactivityTimer);
    window.addEventListener('keydown', resetInactivityTimer);
    window.addEventListener('click', resetInactivityTimer);

    resetInactivityTimer();

    return () => {
      clearTimeout(inactivityTimer);
      window.removeEventListener('mousemove', resetInactivityTimer);
      window.removeEventListener('keydown', resetInactivityTimer);
      window.removeEventListener('click', resetInactivityTimer);
    };
  }, []);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask(newTaskTitle.trim(), newTaskDifficulty, newTaskCategory, newTaskProject);
    setNewTaskTitle('');
  };

  const handleToggleTask = (id: string, currentlyCompleted: boolean) => {
    toggleTask(id);
    if (!currentlyCompleted) {
      try {
        const audio = new Audio('https://cdn.freesound.org/previews/320/320655_527080-lq.mp3');
        audio.volume = 0.5;
        audio.play();
      } catch (e) {}
      
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#22c55e', '#16a34a', '#15803d']
      });

      // Show time prompt after a short delay
      setTimeout(() => {
        setCompletedTaskId(id);
        setShowTimePrompt(true);
      }, 1000);
    } else {
      try {
        const audio = new Audio('https://cdn.freesound.org/previews/331/331912_3248244-lq.mp3');
        audio.volume = 0.3;
        audio.play();
      } catch (e) {}
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const currentLevelGp = getGpForLevel(stats.level);
  const nextLevelGp = getGpForLevel(stats.level + 1);
  const gpProgress = Math.max(0, Math.min(100, ((stats.gp - currentLevelGp) / (nextLevelGp - currentLevelGp)) * 100));
  
  const todayRecord = getTodayRecord();
  const mustDoTasks = tasks.filter(t => t.category === 'zorunlu');
  const dynamicTasks = tasks.filter(t => t.isDailyDynamic);
  const otherTasks = tasks.filter(t => t.category !== 'zorunlu' && !t.isDailyDynamic);

  const completedMustDo = mustDoTasks.filter(t => t.completed).length;
  const disciplineScore = mustDoTasks.length > 0 ? Math.round((completedMustDo / mustDoTasks.length) * 100) : 0;

  const allTasksCompleted = tasks.length > 0 && tasks.every(t => t.completed);

  const [showMissionAccomplished, setShowMissionAccomplished] = useState(false);

  useEffect(() => {
    if (tasks.length > 0 && tasks.every(t => t.completed)) {
      setShowMissionAccomplished(true);
      const timer = setTimeout(() => setShowMissionAccomplished(false), 3000);
      return () => clearTimeout(timer);
    } else {
      setShowMissionAccomplished(false);
    }
  }, [tasks]);

  const getThemeClasses = () => {
    switch (activeProject) {
      case 'Ciğerci Apo': return 'selection:bg-orange-500/30';
      case 'Hansewasserfilter': return 'selection:bg-blue-500/30';
      case 'SaaS Satış':
      case 'SaaS App': return 'selection:bg-purple-500/30';
      default: return 'selection:bg-emerald-500/30';
    }
  };

  const getAccentColor = () => {
    switch (activeProject) {
      case 'Ciğerci Apo': return 'text-orange-400';
      case 'Hansewasserfilter': return 'text-blue-400';
      case 'SaaS Satış':
      case 'SaaS App': return 'text-purple-400';
      default: return 'text-emerald-400';
    }
  };

  const getBorderColor = () => {
    switch (activeProject) {
      case 'Ciğerci Apo': return 'border-l-orange-500';
      case 'Hansewasserfilter': return 'border-l-blue-500';
      case 'SaaS Satış':
      case 'SaaS App': return 'border-l-purple-500';
      default: return 'border-l-emerald-500';
    }
  };

  const getBgColor = () => {
    switch (activeProject) {
      case 'Ciğerci Apo': return 'bg-orange-500/20';
      case 'Hansewasserfilter': return 'bg-blue-500/20';
      case 'SaaS Satış':
      case 'SaaS App': return 'bg-purple-500/20';
      default: return 'bg-emerald-500/20';
    }
  };

  // Contextual Logic
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('goodMorning', lang);
    if (hour < 18) return t('goodAfternoon', lang);
    if (hour < 22) return t('goodEvening', lang);
    return t('goodNight', lang);
  };

  const getWarning = () => {
    if (projectContext?.advice) return projectContext.advice;

    // Simple logic: if there are uncompleted tasks for a project, warn about it
    const uncompletedProjects = tasks.filter(t => !t.completed && t.project !== 'Genel').map(t => t.project);
    if (uncompletedProjects.includes('Hansewasserfilter')) {
      return t('hanseWarning', lang);
    }
    if (uncompletedProjects.includes('Ciğerci Apo')) {
      return t('cigerciWarning', lang);
    }
    return null;
  };

  const warning = getWarning();

  const renderTask = (task: any) => {
    let neonClass = "";
    if (!task.completed) {
      if (task.project === 'Ciğerci Apo') neonClass = "border-orange-500/50 shadow-[0_0_10px_rgba(249,115,22,0.3)]";
      else if (task.project === 'Hansewasserfilter') neonClass = "border-blue-500/50 shadow-[0_0_10px_rgba(59,130,246,0.3)]";
      else if (task.project === 'SaaS Satış') neonClass = "border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.3)]";
    }

    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
        key={task.id}
        className={cn(
          "group flex items-center justify-between p-4 rounded-2xl border transition-all duration-300",
          task.completed 
            ? "bg-zinc-900/30 border-zinc-800/50 opacity-60 glow-success" 
            : cn("glass-card glass-card-hover", neonClass)
        )}
      >
      <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => handleToggleTask(task.id, task.completed)}>
        <button className="focus:outline-none shrink-0">
          {task.completed ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          ) : (
            <Circle className="w-6 h-6 text-zinc-500 group-hover:text-emerald-500 transition-colors" />
          )}
        </button>
        <div className="flex-1">
          <h4 className={cn(
            "text-lg font-medium transition-all duration-300",
            task.completed ? "line-through text-zinc-500" : "text-zinc-100"
          )}>
            {task.title}
          </h4>
          <div className="flex items-center gap-3 mt-1 flex-wrap">
            <span className={cn(
              "text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border",
              task.difficulty === 'kolay' ? "text-blue-400 border-blue-400/20 bg-blue-400/5" :
              task.difficulty === 'orta' ? "text-yellow-400 border-yellow-400/20 bg-yellow-400/5" :
              "text-red-400 border-red-400/20 bg-red-400/5"
            )}>
              {task.difficulty}
            </span>
            <span className="text-xs text-zinc-500 font-mono">
              +{GP_REWARDS[task.difficulty as keyof typeof GP_REWARDS]} GP
            </span>
            {task.category !== 'zorunlu' && (
              <span className="text-xs text-zinc-600 font-mono uppercase">
                {task.category}
              </span>
            )}
            {task.project && task.project !== 'Genel' && (
              <span className="text-xs text-indigo-400 border border-indigo-400/20 bg-indigo-400/5 px-2 py-0.5 rounded-full font-mono">
                {task.project}
              </span>
            )}
          </div>
        </div>
      </div>
      
      {!task.isDailyDynamic && (
        <button 
          onClick={() => deleteTask(task.id)}
          className="opacity-0 group-hover:opacity-100 p-2 text-zinc-500 hover:text-red-400 transition-all focus:outline-none"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      )}
    </motion.div>
  );
  };

  if (!activeProject) {
    return <ProjectSelector />;
  }

  return (
    <div className={cn(
      "min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans transition-all duration-75 pb-24",
      getThemeClasses(),
      isShaking && "translate-x-[-4px] translate-y-[2px] bg-red-950/20"
    )}>
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Top Bar: MRR & Language */}
        <div className="flex justify-between items-center mb-8 bg-zinc-900/50 p-4 rounded-2xl border border-white/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 rounded-lg border border-emerald-500/30">
              <Activity className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{t('potentialMrr', lang)}</div>
              <div className="text-xl font-bold text-emerald-400">₺{(stats.virtualMRR || 0).toLocaleString('tr-TR')}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => useStore.getState().setActiveProject(null)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-zinc-800/50 hover:bg-zinc-700/50 rounded-lg border border-white/5 cursor-pointer transition-all group"
              title={t('changeProject', lang)}
            >
              <ArrowLeft className="w-3 h-3 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">{t('activeOperation', lang)} <span className="text-zinc-200 font-bold">{activeProject}</span></span>
            </button>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-zinc-500" />
              <select 
                value={stats.appLanguage || 'tr'}
                onChange={(e) => setAppLanguage(e.target.value as 'tr' | 'en' | 'de')}
                className="bg-transparent border-none text-sm font-bold text-zinc-300 outline-none cursor-pointer"
              >
                <option value="tr">TR</option>
                <option value="en">EN</option>
                <option value="de">DE</option>
              </select>
            </div>
          </div>
        </div>

        {/* Header & Quote */}
        <header className="mb-12">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent">
                {t('title', lang)}
              </h1>
              <p className="text-zinc-400 mt-2 font-mono text-sm uppercase tracking-widest">
                {t('subtitle', lang)}
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="hidden md:block max-w-md border-l-2 border-emerald-500 pl-4 py-1">
                <p className="text-sm font-medium italic text-zinc-300">"{projectContext?.quote || quote}"</p>
              </div>
              <EntrepreneurVault />
            </div>
          </motion.div>

          {/* Smart Reminder */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("glass-card p-4 rounded-2xl border-l-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", getBorderColor())}
          >
            <div className="flex items-center gap-3">
              <div className={cn("p-2 rounded-full", getBgColor())}>
                <Bot className={cn("w-5 h-5", getAccentColor())} />
              </div>
              <p className="font-bold text-zinc-100">{getGreeting()}</p>
            </div>
            {warning && (
              <div className="text-sm font-mono text-orange-400 bg-orange-400/10 px-3 py-1.5 rounded-lg border border-orange-400/20">
                ⚠️ {warning}
              </div>
            )}
          </motion.div>

          {/* Discipline Route (for new projects) */}
          {projectContext?.route && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-6 glass-card rounded-2xl border border-emerald-500/20"
            >
              <h3 className="text-lg font-bold text-emerald-400 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                {t('disciplineRoute', lang)}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projectContext.route.map((step, idx) => (
                  <div key={idx} className="bg-zinc-900/50 p-4 rounded-xl border border-white/5 flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0">
                      {idx + 1}
                    </div>
                    <p className="text-sm text-zinc-300">{step}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Stats & Dashboard */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Level Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-6 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <Trophy className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{t('level', lang)} {stats.level}</h2>
                    <p className="text-emerald-400 font-mono text-xs uppercase tracking-wider">{getTitleForLevel(stats.level)}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-zinc-400">
                  <span>{stats.gp} GP</span>
                  <span>{nextLevelGp} GP</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${gpProgress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-5"
              >
                <div className="flex items-center gap-2 text-orange-500 mb-2">
                  <Flame className="w-5 h-5" />
                  <span className="font-mono text-xs uppercase tracking-wider">{t('streak', lang)}</span>
                </div>
                <div className="text-3xl font-bold">{stats.streak} <span className="text-lg text-zinc-500 font-normal">{t('days', lang)}</span></div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-5"
              >
                <div className="flex items-center gap-2 text-blue-500 mb-2">
                  <Activity className="w-5 h-5" />
                  <span className="font-mono text-xs uppercase tracking-wider">{t('discipline', lang)}</span>
                </div>
                <div className="text-3xl font-bold">{disciplineScore}<span className="text-lg text-zinc-500 font-normal">%</span></div>
              </motion.div>
            </div>

            <MarketCompetition />
            <SaaSRevenue />
            <TimeLeverage />
            <Pomodoro />
            <FocusHeatmap />
            <SkillTree />
            <WeeklyReport />
            <PanicButton />
            <MotivationDose />
            <WeeklyChart />
            <ContributionGraph />

          </div>

          {/* Right Column: Tasks & Rewards */}
          <div className="lg:col-span-8 space-y-8">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <EntrepreneurRadar />
              <PromptBank />
            </div>

            <CRM />

            {/* Must Do Tasks */}
            <section>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-emerald-400">
                <Target className="w-6 h-6" />
                {t('mustDoTasks', lang)}
              </h3>
              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {mustDoTasks.length === 0 ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8 border border-dashed border-zinc-800 rounded-2xl glass-card"
                    >
                      <p className="text-zinc-500">{t('noMustDoTasks', lang)}</p>
                    </motion.div>
                  ) : (
                    mustDoTasks.map(renderTask)
                  )}
                </AnimatePresence>
              </div>
            </section>

            {/* Dynamic Tasks */}
            {dynamicTasks.length > 0 && (
              <section>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-400">
                  <Zap className="w-6 h-6" />
                  {t('dynamicTasks', lang)}
                </h3>
                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {dynamicTasks.map(renderTask)}
                  </AnimatePresence>
                </div>
                
                <div className="mt-6 space-y-4">
                  <DailyReflection />
                  <DailyTip />
                </div>
              </section>
            )}

            {/* Add Task Form & Other Tasks */}
            <section>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-zinc-300">
                <Briefcase className="w-6 h-6" />
                {t('extraTasks', lang)}
              </h3>
              
              <motion.form 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleAddTask}
                className="glass-card p-2 flex flex-col gap-2 mb-4"
              >
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder={t('addTaskPlaceholder', lang)}
                    className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-zinc-100 placeholder:text-zinc-600"
                  />
                  <div className="flex gap-2 px-2 sm:px-0 pb-2 sm:pb-0 flex-wrap">
                    <select
                      value={newTaskProject}
                      onChange={(e) => setNewTaskProject(e.target.value as Project)}
                      className="bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-sm outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="Genel">{t('general', lang)}</option>
                      <option value="Ciğerci Apo">Ciğerci Apo</option>
                      <option value="Hansewasserfilter">Hansewasserfilter</option>
                      <option value="SaaS Geliştirme">SaaS Geliştirme</option>
                    </select>
                    <select
                      value={newTaskCategory}
                      onChange={(e) => setNewTaskCategory(e.target.value as TaskCategory)}
                      className="bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-sm outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="zorunlu">{t('mandatory', lang)}</option>
                      <option value="teknik">{t('technical', lang)}</option>
                      <option value="girisimcilik">{t('entrepreneurship', lang)}</option>
                      <option value="disiplin">{t('discipline', lang)}</option>
                      <option value="kisisel">{t('personal', lang)}</option>
                    </select>
                    <select
                      value={newTaskDifficulty}
                      onChange={(e) => setNewTaskDifficulty(e.target.value as 'kolay' | 'orta' | 'zor')}
                      className="bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-sm outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="kolay">{t('easy', lang)} (+10 GP)</option>
                      <option value="orta">{t('medium', lang)} (+25 GP)</option>
                      <option value="zor">{t('hard', lang)} (+50 GP)</option>
                    </select>
                    <button 
                      type="submit"
                      disabled={!newTaskTitle.trim()}
                      className="bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:hover:bg-white px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span className="hidden sm:inline">{t('add', lang)}</span>
                    </button>
                  </div>
                </div>

                {/* Quick Add Chips */}
                <div className="flex flex-col gap-3 px-2 pb-2 mt-2 border-t border-white/5 pt-4">
                  {/* Discipline */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider whitespace-nowrap flex items-center gap-1">
                      <Flame className="w-3 h-3" /> {t('discipline', lang)}:
                    </span>
                    {[
                      { title: lang === 'en' ? '06:00 Wake Up' : lang === 'de' ? '06:00 Aufwachen' : '06:00 Uyanış', diff: 'zor', cat: 'disiplin' },
                      { title: lang === 'en' ? '100 Pushups' : lang === 'de' ? '100 Liegestütze' : '100 Şınav', diff: 'orta', cat: 'disiplin' },
                      { title: lang === 'en' ? 'Cold Shower' : lang === 'de' ? 'Kalte Dusche' : 'Soğuk Duş', diff: 'zor', cat: 'disiplin' },
                      { title: lang === 'en' ? '30 Min Reading' : lang === 'de' ? '30 Min Lesen' : '30 Dk Okuma', diff: 'kolay', cat: 'kisisel' }
                    ].map((t, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => addTask(t.title, t.diff as any, t.cat as any, 'Genel')}
                        className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/5 hover:border-emerald-500/30 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition-colors whitespace-nowrap flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" /> {t.title}
                      </button>
                    ))}
                  </div>

                  {/* Project Suggestions */}
                  {projectContext?.suggestedTasks && (
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider whitespace-nowrap flex items-center gap-1">
                        <Briefcase className="w-3 h-3" /> {activeProject}:
                      </span>
                      {projectContext.suggestedTasks.map((t, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => addTask(t.title, t.difficulty, t.category, activeProject)}
                          className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/5 hover:border-blue-500/30 text-xs font-medium text-zinc-400 hover:text-blue-400 transition-colors whitespace-nowrap flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" /> {t.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.form>

              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {otherTasks.map(renderTask)}
                </AnimatePresence>
              </div>
            </section>

            <RewardMarket />

          </div>
        </div>
      </div>
      
      <AIChatbot />
      
      <AnimatePresence>
        {showTimePrompt && (
          <TimeLeverageModal 
            onClose={() => {
              setShowTimePrompt(false);
              setCompletedTaskId(null);
            }} 
          />
        )}
      </AnimatePresence>

      {/* Mission Accomplished Overlay */}
      <AnimatePresence>
        {showMissionAccomplished && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: -50 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-emerald-300 to-emerald-600 drop-shadow-[0_0_30px_rgba(16,185,129,0.8)]">
                {t('missionAccomplished', lang)}
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-emerald-400 mt-4 tracking-widest uppercase">
                {t('ceoStatus', lang)}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
