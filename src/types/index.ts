export type TaskCategory = 'teknik' | 'girisimcilik' | 'disiplin' | 'zorunlu' | 'kisisel' | 'Satış' | 'AI Otomasyon';
export type TaskDifficulty = 'kolay' | 'orta' | 'zor';
export type Project = 'Ciğerci Apo' | 'Hansewasserfilter' | 'SaaS Satış' | 'SaaS App' | 'Genel' | string;
export type CandidateStatus = 'İlk Mesaj' | 'Randevu' | 'Kapandı';

export interface ProjectContext {
  advice: string;
  quickWin?: string;
  route?: string[];
  quote?: string;
  suggestedTasks?: { title: string; difficulty: TaskDifficulty; category: TaskCategory }[];
}

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  difficulty: TaskDifficulty;
  project: Project;
  completed: boolean;
  createdAt: number;
  completedAt?: number;
  isDailyDynamic?: boolean;
}

export interface Reward {
  id: string;
  title: string;
  cost: number;
  icon: string;
}

export interface DailyRecord {
  date: string; // YYYY-MM-DD
  gpGained: number;
  tasksCompleted: number;
  tasksTotal: number;
  mustDoCompleted: number;
  mustDoTotal: number;
  reflection?: {
    learned: string;
    improve: string;
  };
}

export interface VaultTransaction {
  id: string;
  amount: number;
  description: string;
  date: number;
}

export interface Candidate {
  id: string;
  name: string;
  project: Project;
  status: CandidateStatus;
  createdAt: number;
}

export interface FocusSession {
  timestamp: number;
  durationMinutes: number;
}

export interface SkillPoints {
  ai: number;
  saas: number;
  business: number;
}

export interface UserStats {
  gp: number; // Gelişim Puanı
  level: number;
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
  highestStreak: number;
  totalTasksCompleted: number;
  history: DailyRecord[];
  purchasedRewards: { id: string; title: string; date: number }[];
  categoryGp: Record<TaskCategory, number>;
  vaultBalance: number;
  vaultHistory: VaultTransaction[];
  marketCompetition: number; // 0-100
  candidates: Candidate[];
  focusSessions: FocusSession[];
  skills: SkillPoints;
  timeSaved: number; // in minutes
  radarContactsToday: number;
  unlockedAchievements: string[];
  virtualMRR: number;
  appLanguage: 'tr' | 'en' | 'de';
}

export const GP_REWARDS = {
  kolay: 10,
  orta: 25,
  zor: 50,
};

export const DEFAULT_REWARDS: Reward[] = [
  { id: '1', title: '1 Saat Oyun', cost: 100, icon: 'gamepad' },
  { id: '2', title: 'Dışarıda Yemek', cost: 300, icon: 'utensils' },
  { id: '3', title: '1 Film İzle', cost: 150, icon: 'film' },
  { id: '4', title: 'Sosyal Medya (30 dk)', cost: 50, icon: 'smartphone' },
];

export const DYNAMIC_TASKS: Omit<Task, 'id' | 'completed' | 'createdAt'>[] = [
  { title: "QR menü sistemindeki bir UX sorununu AI'ya analiz ettir ve çözüm promptu yaz", category: 'AI Otomasyon', difficulty: 'orta', project: 'Ciğerci Apo' },
  { title: "Restoran sahibi için bir haftalık rapor simülasyonu oluştur", category: 'teknik', difficulty: 'kolay', project: 'Ciğerci Apo' },
  { title: "Samsun veya çevresindeki 5 potansiyel kurumsal müşteriyi (ofis, kafe) listele", category: 'Satış', difficulty: 'orta', project: 'Hansewasserfilter' },
  { title: "Satış kapatma oranını artıracak bir AI satış asistanı promptu kurgula", category: 'AI Otomasyon', difficulty: 'zor', project: 'Hansewasserfilter' },
  { title: "Gümüş paketten Altın pakete geçişi sağlayacak 'Upsell' stratejisi belirle", category: 'Satış', difficulty: 'zor', project: 'SaaS Satış' },
  { title: "Müşteri itirazlarına karşı 3 adet profesyonel cevap taslağı hazırla", category: 'Satış', difficulty: 'orta', project: 'SaaS Satış' },
];

export const MICRO_TASKS = [
  "Sadece 1 satır kod yaz.",
  "Sadece 1 müşteriye mail at.",
  "5 dakika boyunca odaklanmış derin çalışma yap.",
  "Masandaki çöpleri at ve toparla.",
  "Sadece 1 sayfa kitap oku.",
  "Gözlerini kapat ve 2 dakika derin nefes al.",
  "Bugünün en önemli 1 hedefini kağıda yaz."
];

export const DAILY_TIPS = [
  "Mükemmeliyetçilik, ertelemenin süslü adıdır. Sadece başla ve yolda düzelt.",
  "Günde %1'lik gelişim, yıl sonunda seni 37 kat daha iyi yapar. Bileşik etkiyi hafife alma.",
  "Müşteriler kodunun ne kadar temiz olduğuyla değil, problemini çözüp çözmediğiyle ilgilenir.",
  "Disiplin, ne istediğini şimdi istediğin şeye feda etmemektir.",
  "Büyük hedefleri mikro görevlere böl. Beyin küçük zaferleri sever.",
  "Başarısızlık bir son değil, sadece bir veri noktasıdır. Analiz et ve devam et.",
  "En iyi kod, yazılmayan koddur. Karmaşıklıktan kaçın, basitliği kucakla."
];

export const calculateLevel = (gp: number) => {
  const level = Math.floor((1 + Math.sqrt(1 + 8 * (gp / 100))) / 2);
  return Math.max(1, level);
};

export const getGpForLevel = (level: number) => {
  return ((level - 1) * level) / 2 * 100;
};

export const getTitleForLevel = (level: number) => {
  if (level >= 100) return "İmparator";
  if (level >= 50) return "Lider";
  if (level >= 20) return "Elit";
  if (level >= 10) return "Acımasız";
  if (level >= 5) return "Disiplinli";
  if (level >= 2) return "Uyanmış";
  return "Çaylak";
};

export const QUOTES = [
  "Disiplin, özgürlüktür.",
  "Hadi Eren, bugün senin günün!",
  "Hayatını ya sen kontrol edersin, ya da o seni.",
  "Zayıf günler zayıf insanlar yaratır. Sen onlardan değilsin.",
  "İlham amatörler içindir, bizler sadece kalkıp işe koyuluruz.",
  "Mazeretler zayıflar içindir. Sonuçlar ise elitler için.",
  "Bugün yapacağın küçük bir adım, yarının büyük imparatorluğunun temelidir.",
  "Acı geçicidir. Vasatlık ise kalıcı.",
  "Kimse seni kurtarmaya gelmeyecek. Kendi kahramanın ol.",
  "Finansal özgürlük, acımasız bir disiplin gerektirir."
];
