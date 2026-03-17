import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { format, subDays } from 'date-fns';
import { Task, UserStats, DailyRecord, GP_REWARDS, calculateLevel, DYNAMIC_TASKS, Reward, Project, CandidateStatus, Candidate, ProjectContext } from '../types';

interface AppState {
  tasks: Task[];
  stats: UserStats;
  activeProject: string | null;
  projectContext: ProjectContext | null;
  addTask: (title: string, difficulty: Task['difficulty'], category: Task['category'], project: Project) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  checkDailyReset: () => void;
  getTodayRecord: () => DailyRecord | undefined;
  purchaseReward: (reward: Reward) => boolean;
  saveReflection: (learned: string, improve: string) => void;
  addVaultTransaction: (amount: number, description: string) => void;
  addCandidate: (name: string, project: Project, status: CandidateStatus) => void;
  updateCandidateStatus: (id: string, status: CandidateStatus) => void;
  addFocusSession: (durationMinutes: number) => void;
  updateMarketCompetition: (amount: number) => void;
  addTimeSaved: (minutes: number) => void;
  addRadarContact: () => void;
  removeRadarContact: () => void;
  unlockAchievement: (id: string, gpReward: number) => void;
  setAppLanguage: (lang: 'tr' | 'en' | 'de') => void;
  addVirtualMRR: (amount: number) => void;
  setActiveProject: (project: string | null, context?: ProjectContext) => void;
}

const getTodayString = () => format(new Date(), 'yyyy-MM-dd');

const initialState: UserStats = {
  gp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: getTodayString(),
  highestStreak: 0,
  totalTasksCompleted: 0,
  history: [],
  purchasedRewards: [],
  categoryGp: {
    teknik: 0,
    girisimcilik: 0,
    disiplin: 0,
    zorunlu: 0,
    kisisel: 0,
    'Satış': 0,
    'AI Otomasyon': 0
  },
  vaultBalance: 0,
  vaultHistory: [],
  marketCompetition: 50,
  candidates: [],
  focusSessions: [],
  skills: {
    ai: 0,
    saas: 0,
    business: 0
  },
  timeSaved: 0,
  radarContactsToday: 0,
  unlockedAchievements: [],
  virtualMRR: 0,
  appLanguage: 'tr'
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      tasks: [],
      stats: initialState,
      activeProject: null,
      projectContext: null,

      setActiveProject: (project, context) => {
        set({ activeProject: project, projectContext: context || null });
      },

      addTask: (title, difficulty, category, project) => {
        const newTask: Task = {
          id: crypto.randomUUID(),
          title,
          difficulty,
          category,
          project,
          completed: false,
          createdAt: Date.now(),
        };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
      },

      toggleTask: (id) => {
        set((state) => {
          const task = state.tasks.find((t) => t.id === id);
          if (!task) return state;

          const isCompleting = !task.completed;
          const gpChange = isCompleting ? GP_REWARDS[task.difficulty] : -GP_REWARDS[task.difficulty];
          
          const newGp = Math.max(0, state.stats.gp + gpChange);
          const newLevel = calculateLevel(newGp);

          const updatedTasks = state.tasks.map((t) =>
            t.id === id ? { ...t, completed: isCompleting, completedAt: isCompleting ? Date.now() : undefined } : t
          );

          // Update category GP
          const newCategoryGp = { ...state.stats.categoryGp };
          newCategoryGp[task.category] = Math.max(0, (newCategoryGp[task.category] || 0) + gpChange);

          // Update Market Competition
          let marketChange = 0;
          if (isCompleting) {
            if (task.difficulty === 'kolay') marketChange = -2;
            if (task.difficulty === 'orta') marketChange = -5;
            if (task.difficulty === 'zor') marketChange = -10;
          } else {
            if (task.difficulty === 'kolay') marketChange = 2;
            if (task.difficulty === 'orta') marketChange = 5;
            if (task.difficulty === 'zor') marketChange = 10;
          }
          const newMarketCompetition = Math.max(0, Math.min(100, state.stats.marketCompetition + marketChange));

          // Update Skills
          const newSkills = { ...state.stats.skills };
          if (task.category === 'teknik') newSkills.ai = Math.max(0, newSkills.ai + gpChange);
          if (task.category === 'girisimcilik') newSkills.business = Math.max(0, newSkills.business + gpChange);
          if (task.category === 'zorunlu' || task.category === 'disiplin') newSkills.saas = Math.max(0, newSkills.saas + gpChange);

          // Update Virtual MRR
          let newVirtualMRR = state.stats.virtualMRR || 0;
          if (isCompleting) {
            if (task.category === 'Satış') newVirtualMRR += 250;
            if (task.category === 'AI Otomasyon') newVirtualMRR += 100;
          } else {
            if (task.category === 'Satış') newVirtualMRR = Math.max(0, newVirtualMRR - 250);
            if (task.category === 'AI Otomasyon') newVirtualMRR = Math.max(0, newVirtualMRR - 100);
          }

          // Update today's record
          const today = getTodayString();
          const history = [...state.stats.history];
          const todayRecordIndex = history.findIndex((r) => r.date === today);
          
          const completedTasksCount = updatedTasks.filter(t => t.completed).length;
          const totalTasksCount = updatedTasks.length;
          
          const mustDoTasks = updatedTasks.filter(t => t.category === 'zorunlu');
          const mustDoCompleted = mustDoTasks.filter(t => t.completed).length;
          const mustDoTotal = mustDoTasks.length;

          if (todayRecordIndex >= 0) {
            history[todayRecordIndex] = {
              ...history[todayRecordIndex],
              gpGained: Math.max(0, history[todayRecordIndex].gpGained + gpChange),
              tasksCompleted: completedTasksCount,
              tasksTotal: totalTasksCount,
              mustDoCompleted,
              mustDoTotal
            };
          } else {
            history.push({
              date: today,
              gpGained: Math.max(0, gpChange),
              tasksCompleted: completedTasksCount,
              tasksTotal: totalTasksCount,
              mustDoCompleted,
              mustDoTotal
            });
          }

          return {
            tasks: updatedTasks,
            stats: {
              ...state.stats,
              gp: newGp,
              level: newLevel,
              totalTasksCompleted: state.stats.totalTasksCompleted + (isCompleting ? 1 : -1),
              history,
              categoryGp: newCategoryGp,
              marketCompetition: newMarketCompetition,
              skills: newSkills,
              virtualMRR: newVirtualMRR
            },
          };
        });
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id === id),
        }));
      },

      purchaseReward: (reward) => {
        const state = get();
        if (state.stats.gp >= reward.cost) {
          set((state) => ({
            stats: {
              ...state.stats,
              gp: state.stats.gp - reward.cost,
              purchasedRewards: [
                { id: crypto.randomUUID(), title: reward.title, date: Date.now() },
                ...state.stats.purchasedRewards
              ]
            }
          }));
          return true;
        }
        return false;
      },

      saveReflection: (learned, improve) => {
        set((state) => {
          const today = getTodayString();
          const history = [...state.stats.history];
          const todayRecordIndex = history.findIndex((r) => r.date === today);
          
          if (todayRecordIndex >= 0) {
            history[todayRecordIndex] = {
              ...history[todayRecordIndex],
              reflection: { learned, improve }
            };
          }
          
          return { stats: { ...state.stats, history } };
        });
      },

      addVaultTransaction: (amount, description) => {
        set((state) => {
          const bonusGp = Math.floor(amount / 100) * 10;
          const newGp = state.stats.gp + bonusGp;
          const newLevel = calculateLevel(newGp);
          
          return {
            stats: {
              ...state.stats,
              gp: newGp,
              level: newLevel,
              vaultBalance: state.stats.vaultBalance + amount,
              vaultHistory: [
                { id: crypto.randomUUID(), amount, description, date: Date.now() },
                ...state.stats.vaultHistory
              ]
            }
          };
        });
      },

      addCandidate: (name, project, status) => {
        set((state) => ({
          stats: {
            ...state.stats,
            candidates: [
              { id: crypto.randomUUID(), name, project, status, createdAt: Date.now() },
              ...(state.stats.candidates || [])
            ]
          }
        }));
      },

      updateCandidateStatus: (id, status) => {
        set((state) => {
          const candidates = state.stats.candidates.map(c => 
            c.id === id ? { ...c, status } : c
          );
          
          let newGp = state.stats.gp;
          let newLevel = state.stats.level;
          
          if (status === 'Kapandı') {
            newGp += 100; // Bonus GP
            newLevel = calculateLevel(newGp);
          }

          return {
            stats: {
              ...state.stats,
              candidates,
              gp: newGp,
              level: newLevel
            }
          };
        });
      },

      addFocusSession: (durationMinutes) => {
        set((state) => ({
          stats: {
            ...state.stats,
            focusSessions: [
              ...(state.stats.focusSessions || []),
              { timestamp: Date.now(), durationMinutes }
            ]
          }
        }));
      },

      updateMarketCompetition: (amount) => {
        set((state) => ({
          stats: {
            ...state.stats,
            marketCompetition: Math.max(0, Math.min(100, state.stats.marketCompetition + amount))
          }
        }));
      },

      addTimeSaved: (minutes) => {
        set((state) => ({
          stats: {
            ...state.stats,
            timeSaved: (state.stats.timeSaved || 0) + minutes
          }
        }));
      },

      addRadarContact: () => {
        set((state) => {
          const newGp = state.stats.gp + 50; // Big GP reward for radar contact
          const newLevel = calculateLevel(newGp);
          return {
            stats: {
              ...state.stats,
              gp: newGp,
              level: newLevel,
              radarContactsToday: (state.stats.radarContactsToday || 0) + 1
            }
          };
        });
      },

      removeRadarContact: () => {
        set((state) => {
          if ((state.stats.radarContactsToday || 0) <= 0) return state;
          const newGp = Math.max(0, state.stats.gp - 50);
          const newLevel = calculateLevel(newGp);
          return {
            stats: {
              ...state.stats,
              gp: newGp,
              level: newLevel,
              radarContactsToday: state.stats.radarContactsToday - 1
            }
          };
        });
      },

      setAppLanguage: (lang) => {
        set((state) => ({
          stats: {
            ...state.stats,
            appLanguage: lang
          }
        }));
      },

      addVirtualMRR: (amount) => {
        set((state) => ({
          stats: {
            ...state.stats,
            virtualMRR: (state.stats.virtualMRR || 0) + amount
          }
        }));
      },

      unlockAchievement: (id, gpReward) => {
        set((state) => {
          if (state.stats.unlockedAchievements?.includes(id)) return state;
          
          const newGp = state.stats.gp + gpReward;
          const newLevel = calculateLevel(newGp);
          
          return {
            stats: {
              ...state.stats,
              gp: newGp,
              level: newLevel,
              unlockedAchievements: [...(state.stats.unlockedAchievements || []), id]
            }
          };
        });
      },

      checkDailyReset: () => {
        const state = get();
        const today = getTodayString();
        const lastActive = state.stats.lastActiveDate;

        if (today !== lastActive) {
          const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
          
          let newStreak = state.stats.streak;
          
          // Check if streak is broken (if they didn't complete all MUST DO tasks yesterday)
          const yesterdayTasks = state.tasks;
          const yesterdayMustDo = yesterdayTasks.filter(t => t.category === 'zorunlu');
          const completedMustDo = yesterdayMustDo.filter(t => t.completed).length;
          
          if (yesterdayMustDo.length > 0 && completedMustDo < yesterdayMustDo.length) {
            newStreak = 0; // Streak broken
          } else if (yesterdayMustDo.length > 0 && completedMustDo === yesterdayMustDo.length && lastActive === yesterday) {
            newStreak += 1; // Streak continues
          }

          // Keep only 'zorunlu' tasks, reset their completed status
          const mustDoTasks = state.tasks
            .filter(t => t.category === 'zorunlu')
            .map(t => ({ ...t, completed: false, completedAt: undefined }));

          // Add 3 random dynamic tasks from 3 channels
          const cigerciTasks = DYNAMIC_TASKS.filter(t => t.project === 'Ciğerci Apo').sort(() => 0.5 - Math.random());
          const hanseTasks = DYNAMIC_TASKS.filter(t => t.project === 'Hansewasserfilter').sort(() => 0.5 - Math.random());
          const saasTasks = DYNAMIC_TASKS.filter(t => t.project === 'SaaS Satış').sort(() => 0.5 - Math.random());

          const selectedDynamic = [
            ...(cigerciTasks[0] ? [cigerciTasks[0]] : []),
            ...(hanseTasks[0] ? [hanseTasks[0]] : []),
            ...(saasTasks[0] ? [saasTasks[0]] : [])
          ].map(t => ({
            id: crypto.randomUUID(),
            title: t.title,
            category: t.category,
            difficulty: t.difficulty,
            project: t.project,
            completed: false,
            createdAt: Date.now(),
            isDailyDynamic: true
          }));

          set((state) => ({
            tasks: [...mustDoTasks, ...selectedDynamic],
            activeProject: null,
            projectContext: null,
            stats: {
              ...state.stats,
              streak: newStreak,
              highestStreak: Math.max(state.stats.highestStreak, newStreak),
              lastActiveDate: today,
              radarContactsToday: 0,
            },
          }));
        } else if (state.tasks.length === 0) {
          // Initial load if no tasks exist
          const cigerciTasks = DYNAMIC_TASKS.filter(t => t.project === 'Ciğerci Apo').sort(() => 0.5 - Math.random());
          const hanseTasks = DYNAMIC_TASKS.filter(t => t.project === 'Hansewasserfilter').sort(() => 0.5 - Math.random());
          const saasTasks = DYNAMIC_TASKS.filter(t => t.project === 'SaaS Satış').sort(() => 0.5 - Math.random());

          const selectedDynamic = [
            ...(cigerciTasks[0] ? [cigerciTasks[0]] : []),
            ...(hanseTasks[0] ? [hanseTasks[0]] : []),
            ...(saasTasks[0] ? [saasTasks[0]] : [])
          ].map(t => ({
            id: crypto.randomUUID(),
            title: t.title,
            category: t.category,
            difficulty: t.difficulty,
            project: t.project,
            completed: false,
            createdAt: Date.now(),
            isDailyDynamic: true
          }));
          set({ tasks: selectedDynamic });
        }
      },

      getTodayRecord: () => {
        const today = getTodayString();
        return get().stats.history.find(r => r.date === today);
      }
    }),
    {
      name: 'apex-discipline-storage-v4',
    }
  )
);
