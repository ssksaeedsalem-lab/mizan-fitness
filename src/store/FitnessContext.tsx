import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import type {
  AppTab,
  BodyView,
  CompletedSetLog,
  Exercise,
  Language,
  MuscleGroupId,
  ReminderSettings,
  ScheduleTarget,
  ThemeMode,
  UserProfile,
  WeekdayIndex,
  WorkoutSessionRecord,
} from '../types';
import {
  ACHIEVEMENTS,
  DEFAULT_WEEKLY_SCHEDULE,
  EXERCISES,
  MUSCLE_GROUPS,
} from '../data/exercises';
import { FREE_EXERCISES } from '../data/freeWorkoutLibrary';
import { addDays, calculateStreak, getLast7Days, toLocalDateISO } from '../utils/dateUtils';
import { calculateLoggedWorkoutCalories } from '../utils/calories';
import { playSoftChime } from '../utils/sound';

const STORAGE_KEY = 'mizan_studio_state_v1';

interface PersistedState {
  language: Language;
  theme: ThemeMode;
  profile: UserProfile;
  schedule: Record<WeekdayIndex, ScheduleTarget>;
  history: WorkoutSessionRecord[];
  reminder: ReminderSettings;
}

export interface ActiveWorkoutSession {
  muscleGroup: MuscleGroupId;
  exerciseIds: string[];
  currentIndex: number;
  elapsedSeconds: number;
  isPaused: boolean;
  setsByExercise: Record<string, CompletedSetLog[]>;
  restRemaining: number;
  restTotal: number;
}

export interface CompletionCelebration {
  record: WorkoutSessionRecord;
  unlockedIds: string[];
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface FitnessContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;

  todayScheduleTarget: ScheduleTarget;
  todayMuscle: MuscleGroupId;
  selectedMuscle: MuscleGroupId;
  selectMuscle: (muscle: MuscleGroupId, openPanel?: boolean) => void;
  muscleDrawerOpen: boolean;
  setMuscleDrawerOpen: (open: boolean) => void;

  bodyView: BodyView;
  setBodyView: (view: BodyView) => void;

  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;

  schedule: Record<WeekdayIndex, ScheduleTarget>;
  updateDaySchedule: (day: WeekdayIndex, target: ScheduleTarget) => void;
  applySchedulePreset: (preset: '4day' | '5day' | '6day') => void;

  history: WorkoutSessionRecord[];
  streak: number;
  completedToday: boolean;
  weeklyCompletedCount: number;
  weeklyCompletionPct: number;
  unlockedAchievementIds: string[];

  inspectedExercise: Exercise | null;
  setInspectedExercise: (ex: Exercise | null) => void;

  activeSession: ActiveWorkoutSession | null;
  startFullWorkout: (muscle: MuscleGroupId) => void;
  startSingleExerciseWorkout: (exercise: Exercise) => void;
  toggleSessionPause: () => void;
  setSessionExerciseIndex: (idx: number) => void;
  updateSetValue: (exerciseId: string, setIdx: number, patch: Partial<CompletedSetLog>) => void;
  completeSet: (exerciseId: string, setIdx: number) => void;
  adjustRestTimer: (deltaSeconds: number) => void;
  skipRestTimer: () => void;
  finishActiveSession: () => void;
  cancelActiveSession: () => void;
  recordCustomWorkoutCompletion: (record: WorkoutSessionRecord, showModal?: boolean) => void;

  celebration: CompletionCelebration | null;
  dismissCelebration: () => void;

  reminder: ReminderSettings;
  updateReminder: (patch: Partial<ReminderSettings>) => void;
  reminderBannerVisible: boolean;
  triggerReminderPreview: () => void;
  dismissReminderBanner: () => void;

  resetAllProgress: () => void;
  restoreStarterSample: () => void;

  canInstallPwa: boolean;
  triggerPwaInstall: () => Promise<void>;
}

function buildStarterHistory(today: Date = new Date()): WorkoutSessionRecord[] {
  const d1 = addDays(today, -3);
  const d2 = addDays(today, -2);
  const d3 = addDays(today, -1);

  return [
    {
      id: 'seed-1',
      dateISO: toLocalDateISO(d1),
      completedAt: new Date(d1.getFullYear(), d1.getMonth(), d1.getDate(), 18, 15).toISOString(),
      muscleGroup: 'legs',
      durationSeconds: 1580,
      exercisesCompleted: 4,
      totalExercises: 4,
      totalSets: 12,
      totalReps: 129,
      exerciseLogs: [
        { exerciseId: '1760', setsCompleted: 3, totalReps: 30, weightKg: 8 },
        { exerciseId: '0336', setsCompleted: 3, totalReps: 24, weightKg: 6 },
        { exerciseId: '1459', setsCompleted: 3, totalReps: 30, weightKg: 8 },
        { exerciseId: '0417', setsCompleted: 3, totalReps: 45, weightKg: 8 },
      ],
    },
    {
      id: 'seed-2',
      dateISO: toLocalDateISO(d2),
      completedAt: new Date(d2.getFullYear(), d2.getMonth(), d2.getDate(), 18, 40).toISOString(),
      muscleGroup: 'shoulders',
      durationSeconds: 1340,
      exercisesCompleted: 4,
      totalExercises: 4,
      totalSets: 12,
      totalReps: 132,
      exerciseLogs: [
        { exerciseId: '0426', setsCompleted: 3, totalReps: 30, weightKg: 6 },
        { exerciseId: '0334', setsCompleted: 3, totalReps: 36, weightKg: 4 },
        { exerciseId: '0310', setsCompleted: 3, totalReps: 30, weightKg: 4 },
        { exerciseId: '0380', setsCompleted: 3, totalReps: 36, weightKg: 4 },
      ],
    },
    {
      id: 'seed-3',
      dateISO: toLocalDateISO(d3),
      completedAt: new Date(d3.getFullYear(), d3.getMonth(), d3.getDate(), 19, 5).toISOString(),
      muscleGroup: 'arms',
      durationSeconds: 1310,
      exercisesCompleted: 4,
      totalExercises: 4,
      totalSets: 12,
      totalReps: 138,
      exerciseLogs: [
        { exerciseId: '0294', setsCompleted: 3, totalReps: 36, weightKg: 6 },
        { exerciseId: '0313', setsCompleted: 3, totalReps: 36, weightKg: 6 },
        { exerciseId: '0430', setsCompleted: 3, totalReps: 30, weightKg: 6 },
        { exerciseId: '0420', setsCompleted: 3, totalReps: 36, weightKg: 4 },
      ],
    },
  ];
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Saeed',
  bodyType: 'male',
  bodyWeightKg: 75,
  dumbbellWeightKg: 6,
  weeklyGoalDays: 4,
  fitnessLevel: 'beginner',
  soundEnabled: true,
};

const DEFAULT_REMINDER: ReminderSettings = {
  enabled: true,
  time: '18:00',
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      const mergedProfile = { ...DEFAULT_PROFILE, ...(parsed.profile ?? {}) };
      if (mergedProfile.name === 'Tariq' || mergedProfile.name === 'طارق') {
        mergedProfile.name = 'Saeed';
      }
      return {
        language: parsed.language === 'ar' ? 'ar' : 'en',
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        profile: mergedProfile,
        schedule: { ...DEFAULT_WEEKLY_SCHEDULE, ...(parsed.schedule ?? {}) },
        history: Array.isArray(parsed.history) ? parsed.history : buildStarterHistory(),
        reminder: { ...DEFAULT_REMINDER, ...(parsed.reminder ?? {}) },
      };
    }
  } catch {
    // Fallback to clean defaults
  }
  return {
    language: 'en',
    theme: 'dark',
    profile: DEFAULT_PROFILE,
    schedule: DEFAULT_WEEKLY_SCHEDULE,
    history: buildStarterHistory(),
    reminder: DEFAULT_REMINDER,
  };
}

function computeUnlockedAchievements(
  history: WorkoutSessionRecord[],
  streak: number,
  weeklyCompletionPct: number
): string[] {
  const count = history.length;
  return ACHIEVEMENTS.filter((ach) => {
    if (ach.metric === 'workouts') return count >= ach.targetValue;
    if (ach.metric === 'streak') return streak >= ach.targetValue;
    if (ach.metric === 'weekly_consistency') return weeklyCompletionPct >= ach.targetValue;
    return false;
  }).map((a) => a.id);
}

const FitnessContext = createContext<FitnessContextValue | null>(null);

export const FitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persisted, setPersisted] = useState<PersistedState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');

  const todayDow = new Date().getDay() as WeekdayIndex;
  const todayScheduleTarget = persisted.schedule[todayDow] ?? 'chest';
  const todayMuscle: MuscleGroupId =
    todayScheduleTarget === 'rest' ? 'chest' : todayScheduleTarget;

  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroupId>(todayMuscle);
  const [muscleDrawerOpen, setMuscleDrawerOpen] = useState<boolean>(false);
  const [bodyView, setBodyView] = useState<BodyView>(
    MUSCLE_GROUPS[todayMuscle].preferredView
  );
  const [inspectedExercise, setInspectedExercise] = useState<Exercise | null>(null);
  const [activeSession, setActiveSession] = useState<ActiveWorkoutSession | null>(null);
  const [celebration, setCelebration] = useState<CompletionCelebration | null>(null);
  const [manualReminderPreview, setManualReminderPreview] = useState<boolean>(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  // Upgrade old placeholder name automatically even during live HMR
  useEffect(() => {
    if (persisted.profile.name === 'Tariq' || persisted.profile.name === 'طارق') {
      setPersisted((p) => ({
        ...p,
        profile: { ...p.profile, name: 'Saeed' },
      }));
    }
  }, [persisted.profile.name]);

  // Sync HTML attributes & persist state
  useEffect(() => {
    const root = document.documentElement;
    root.lang = persisted.language;
    root.dir = persisted.language === 'ar' ? 'rtl' : 'ltr';
    root.dataset.theme = persisted.theme;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', persisted.theme === 'dark' ? '#0F3040' : '#F7F3EE');
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  // Register Service Worker & PWA prompt listener
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
    }
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Live workout session elapsed & rest timer tick
  useEffect(() => {
    if (!activeSession || activeSession.isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSession((prev) => {
        if (!prev || prev.isPaused) return prev;
        let nextRest = prev.restRemaining;
        if (nextRest > 0) {
          nextRest -= 1;
          if (nextRest === 0 && persisted.profile.soundEnabled) {
            playSoftChime('restDone');
          }
        }
        return {
          ...prev,
          elapsedSeconds: prev.elapsedSeconds + 1,
          restRemaining: nextRest,
        };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeSession, persisted.profile.soundEnabled]);

  const setLanguage = useCallback((language: Language) => {
    setPersisted((p) => ({ ...p, language }));
  }, []);

  const toggleLanguage = useCallback(() => {
    setPersisted((p) => ({ ...p, language: p.language === 'en' ? 'ar' : 'en' }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setPersisted((p) => ({ ...p, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPersisted((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const selectMuscle = useCallback((muscle: MuscleGroupId, openPanel = true) => {
    setSelectedMuscle(muscle);
    // Flip view automatically if selecting Chest/Core while on Back, or Back while on Front
    if (muscle === 'chest' || muscle === 'core') {
      setBodyView('front');
    } else if (muscle === 'back') {
      setBodyView('back');
    }
    if (openPanel) {
      setMuscleDrawerOpen(true);
    }
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setPersisted((p) => ({ ...p, profile: { ...p.profile, ...patch } }));
  }, []);

  const updateDaySchedule = useCallback((day: WeekdayIndex, target: ScheduleTarget) => {
    setPersisted((p) => ({
      ...p,
      schedule: { ...p.schedule, [day]: target },
    }));
  }, []);

  const applySchedulePreset = useCallback((preset: '4day' | '5day' | '6day') => {
    const maps: Record<'4day' | '5day' | '6day', Record<WeekdayIndex, ScheduleTarget>> = {
      '4day': {
        0: 'back',
        1: 'rest',
        2: 'legs',
        3: 'rest',
        4: 'shoulders',
        5: 'rest',
        6: 'chest',
      },
      '5day': DEFAULT_WEEKLY_SCHEDULE,
      '6day': {
        0: 'back',
        1: 'rest',
        2: 'shoulders',
        3: 'legs',
        4: 'arms',
        5: 'core',
        6: 'chest',
      },
    };
    setPersisted((p) => ({
      ...p,
      schedule: maps[preset],
      profile: {
        ...p.profile,
        weeklyGoalDays: preset === '4day' ? 4 : preset === '5day' ? 5 : 6,
      },
    }));
  }, []);

  const todayISO = toLocalDateISO(new Date());
  const completedToday = useMemo(
    () => persisted.history.some((h) => h.dateISO === todayISO),
    [persisted.history, todayISO]
  );

  const streak = useMemo(() => calculateStreak(persisted.history), [persisted.history]);

  const weeklyCompletedCount = useMemo(() => {
    const last7 = new Set(getLast7Days().map((d) => d.dateISO));
    const uniqueDays = new Set(
      persisted.history.filter((h) => last7.has(h.dateISO)).map((h) => h.dateISO)
    );
    return uniqueDays.size;
  }, [persisted.history]);

  const weeklyCompletionPct = useMemo(() => {
    const goal = Math.max(1, persisted.profile.weeklyGoalDays);
    return Math.min(100, Math.round((weeklyCompletedCount / goal) * 100));
  }, [weeklyCompletedCount, persisted.profile.weeklyGoalDays]);

  const unlockedAchievementIds = useMemo(
    () => computeUnlockedAchievements(persisted.history, streak, weeklyCompletionPct),
    [persisted.history, streak, weeklyCompletionPct]
  );

  const buildSessionState = useCallback(
    (muscle: MuscleGroupId, specificExercises: Exercise[]): ActiveWorkoutSession => {
      const setsMap: Record<string, CompletedSetLog[]> = {};
      specificExercises.forEach((ex) => {
        setsMap[ex.id] = Array.from({ length: ex.sets }, (_, idx) => ({
          setNumber: idx + 1,
          reps: ex.defaultRepsCount,
          weightKg: ex.equipmentNote.en.toLowerCase().includes('bodyweight on')
            ? 0
            : persisted.profile.dumbbellWeightKg,
          completed: false,
        }));
      });
      return {
        muscleGroup: muscle,
        exerciseIds: specificExercises.map((e) => e.id),
        currentIndex: 0,
        elapsedSeconds: 0,
        isPaused: false,
        setsByExercise: setsMap,
        restRemaining: 0,
        restTotal: 60,
      };
    },
    [persisted.profile.dumbbellWeightKg]
  );

  const startFullWorkout = useCallback(
    (muscle: MuscleGroupId) => {
      const list = EXERCISES.filter((e) => e.muscleGroup === muscle);
      setSelectedMuscle(muscle);
      setInspectedExercise(null);
      setMuscleDrawerOpen(false);
      setActiveSession(buildSessionState(muscle, list));
      setActiveTab('workout');
    },
    [buildSessionState]
  );

  const startSingleExerciseWorkout = useCallback(
    (exercise: Exercise) => {
      setSelectedMuscle(exercise.muscleGroup);
      setInspectedExercise(null);
      setMuscleDrawerOpen(false);
      setActiveSession(buildSessionState(exercise.muscleGroup, [exercise]));
      setActiveTab('workout');
    },
    [buildSessionState]
  );

  const toggleSessionPause = useCallback(() => {
    setActiveSession((prev) => (prev ? { ...prev, isPaused: !prev.isPaused } : null));
  }, []);

  const setSessionExerciseIndex = useCallback((idx: number) => {
    setActiveSession((prev) => {
      if (!prev) return null;
      const clamped = Math.max(0, Math.min(prev.exerciseIds.length - 1, idx));
      return { ...prev, currentIndex: clamped };
    });
  }, []);

  const updateSetValue = useCallback(
    (exerciseId: string, setIdx: number, patch: Partial<CompletedSetLog>) => {
      setActiveSession((prev) => {
        if (!prev) return null;
        const currentSets = prev.setsByExercise[exerciseId] ?? [];
        const nextSets = currentSets.map((s, i) => (i === setIdx ? { ...s, ...patch } : s));
        return {
          ...prev,
          setsByExercise: { ...prev.setsByExercise, [exerciseId]: nextSets },
        };
      });
    },
    []
  );

  const completeSet = useCallback(
    (exerciseId: string, setIdx: number) => {
      const ex =
        EXERCISES.find((e) => e.id === exerciseId) ??
        FREE_EXERCISES.find((e) => e.id === exerciseId);
      const restSecs = ex?.restSeconds ?? 60;

      setActiveSession((prev) => {
        if (!prev) return null;
        const currentSets = prev.setsByExercise[exerciseId] ?? [];
        const target = currentSets[setIdx];
        if (!target) return prev;
        const togglingToDone = !target.completed;
        const nextSets = currentSets.map((s, i) =>
          i === setIdx ? { ...s, completed: togglingToDone } : s
        );
        if (togglingToDone && persisted.profile.soundEnabled) {
          playSoftChime('set');
        }
        return {
          ...prev,
          setsByExercise: { ...prev.setsByExercise, [exerciseId]: nextSets },
          restRemaining: togglingToDone ? restSecs : prev.restRemaining,
          restTotal: togglingToDone ? restSecs : prev.restTotal,
        };
      });
    },
    [persisted.profile.soundEnabled]
  );

  const adjustRestTimer = useCallback((deltaSeconds: number) => {
    setActiveSession((prev) => {
      if (!prev) return null;
      const next = Math.max(0, prev.restRemaining + deltaSeconds);
      return {
        ...prev,
        restRemaining: next,
        restTotal: Math.max(prev.restTotal, next),
      };
    });
  }, []);

  const skipRestTimer = useCallback(() => {
    setActiveSession((prev) => (prev ? { ...prev, restRemaining: 0 } : null));
  }, []);

  const finishActiveSession = useCallback(() => {
    if (!activeSession) return;

    const prevUnlocked = new Set(unlockedAchievementIds);

    const exerciseLogs = activeSession.exerciseIds.map((id) => {
      const sets = activeSession.setsByExercise[id] ?? [];
      const doneSets = sets.filter((s) => s.completed);
      // If user clicks Finish Session quickly without checking every box, count at least 1 set or checked sets
      const effectiveSets = doneSets.length > 0 ? doneSets : sets;
      const totalReps = effectiveSets.reduce((acc, s) => acc + s.reps, 0);
      const maxWeight = effectiveSets.reduce((m, s) => Math.max(m, s.weightKg), 0);
      return {
        exerciseId: id,
        setsCompleted: effectiveSets.length,
        totalReps,
        weightKg: maxWeight,
      };
    });

    const totalSets = exerciseLogs.reduce((a, b) => a + b.setsCompleted, 0);
    const totalReps = exerciseLogs.reduce((a, b) => a + b.totalReps, 0);
    const avgWeight =
      exerciseLogs.length > 0
        ? exerciseLogs.reduce((a, b) => a + b.weightKg, 0) / exerciseLogs.length
        : persisted.profile.dumbbellWeightKg;
    const durationSecs = Math.max(60, activeSession.elapsedSeconds);
    const caloriesBurned = calculateLoggedWorkoutCalories(
      activeSession.muscleGroup,
      durationSecs,
      totalSets,
      persisted.profile.bodyWeightKg,
      avgWeight
    );

    const record: WorkoutSessionRecord = {
      id: `ws-${Date.now()}`,
      dateISO: toLocalDateISO(new Date()),
      completedAt: new Date().toISOString(),
      muscleGroup: activeSession.muscleGroup,
      durationSeconds: durationSecs,
      exercisesCompleted: exerciseLogs.length,
      totalExercises: activeSession.exerciseIds.length,
      totalSets,
      totalReps,
      caloriesBurned,
      exerciseLogs,
    };

    const nextHistory = [record, ...persisted.history];
    const nextStreak = calculateStreak(nextHistory);
    const last7 = new Set(getLast7Days().map((d) => d.dateISO));
    const nextWeeklyDays = new Set(
      nextHistory.filter((h) => last7.has(h.dateISO)).map((h) => h.dateISO)
    ).size;
    const nextPct = Math.min(
      100,
      Math.round((nextWeeklyDays / Math.max(1, persisted.profile.weeklyGoalDays)) * 100)
    );
    const nextUnlocked = computeUnlockedAchievements(nextHistory, nextStreak, nextPct);
    const newlyUnlocked = nextUnlocked.filter((id) => !prevUnlocked.has(id));

    if (persisted.profile.soundEnabled) {
      playSoftChime('workoutComplete');
    }

    setPersisted((p) => ({ ...p, history: nextHistory }));
    setActiveSession(null);
    setCelebration({ record, unlockedIds: newlyUnlocked });
  }, [activeSession, persisted.history, persisted.profile, unlockedAchievementIds]);

  const cancelActiveSession = useCallback(() => {
    setActiveSession(null);
  }, []);

  const recordCustomWorkoutCompletion = useCallback(
    (record: WorkoutSessionRecord, showModal = true) => {
      const prevUnlocked = new Set(unlockedAchievementIds);
      const nextHistory = [record, ...persisted.history];
      const nextStreak = calculateStreak(nextHistory);
      const last7 = new Set(getLast7Days().map((d) => d.dateISO));
      const nextWeeklyDays = new Set(
        nextHistory.filter((h) => last7.has(h.dateISO)).map((h) => h.dateISO)
      ).size;
      const nextPct = Math.min(
        100,
        Math.round((nextWeeklyDays / Math.max(1, persisted.profile.weeklyGoalDays)) * 100)
      );
      const nextUnlocked = computeUnlockedAchievements(nextHistory, nextStreak, nextPct);
      const newlyUnlocked = nextUnlocked.filter((id) => !prevUnlocked.has(id));

      if (persisted.profile.soundEnabled) {
        playSoftChime('workoutComplete');
      }

      setPersisted((p) => ({ ...p, history: nextHistory }));
      if (showModal) {
        setCelebration({ record, unlockedIds: newlyUnlocked });
      }
    },
    [persisted.history, persisted.profile, unlockedAchievementIds]
  );

  const dismissCelebration = useCallback(() => {
    setCelebration(null);
  }, []);

  const updateReminder = useCallback((patch: Partial<ReminderSettings>) => {
    setPersisted((p) => ({ ...p, reminder: { ...p.reminder, ...patch } }));
  }, []);

  const reminderBannerVisible = useMemo(() => {
    if (manualReminderPreview) return true;
    if (!persisted.reminder.enabled) return false;
    if (completedToday || todayScheduleTarget === 'rest') return false;
    if (persisted.reminder.dismissedForDate === todayISO) return false;
    const now = new Date();
    const [hh, mm] = persisted.reminder.time.split(':').map(Number);
    if (Number.isNaN(hh) || Number.isNaN(mm)) return false;
    const nowMins = now.getHours() * 60 + now.getMinutes();
    return nowMins >= hh * 60 + mm;
  }, [
    manualReminderPreview,
    persisted.reminder,
    completedToday,
    todayScheduleTarget,
    todayISO,
  ]);

  const triggerReminderPreview = useCallback(() => {
    setManualReminderPreview(true);
  }, []);

  const dismissReminderBanner = useCallback(() => {
    setManualReminderPreview(false);
    setPersisted((p) => ({
      ...p,
      reminder: { ...p.reminder, dismissedForDate: todayISO },
    }));
  }, [todayISO]);

  const resetAllProgress = useCallback(() => {
    setPersisted((p) => ({ ...p, history: [] }));
  }, []);

  const restoreStarterSample = useCallback(() => {
    setPersisted((p) => ({ ...p, history: buildStarterHistory() }));
  }, []);

  const triggerPwaInstall = useCallback(async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  }, [deferredPrompt]);

  const value: FitnessContextValue = {
    language: persisted.language,
    setLanguage,
    toggleLanguage,
    theme: persisted.theme,
    setTheme,
    toggleTheme,
    activeTab,
    setActiveTab,

    todayScheduleTarget,
    todayMuscle,
    selectedMuscle,
    selectMuscle,
    muscleDrawerOpen,
    setMuscleDrawerOpen,

    bodyView,
    setBodyView,

    profile: persisted.profile,
    updateProfile,

    schedule: persisted.schedule,
    updateDaySchedule,
    applySchedulePreset,

    history: persisted.history,
    streak,
    completedToday,
    weeklyCompletedCount,
    weeklyCompletionPct,
    unlockedAchievementIds,

    inspectedExercise,
    setInspectedExercise,

    activeSession,
    startFullWorkout,
    startSingleExerciseWorkout,
    toggleSessionPause,
    setSessionExerciseIndex,
    updateSetValue,
    completeSet,
    adjustRestTimer,
    skipRestTimer,
    finishActiveSession,
    cancelActiveSession,
    recordCustomWorkoutCompletion,

    celebration,
    dismissCelebration,

    reminder: persisted.reminder,
    updateReminder,
    reminderBannerVisible,
    triggerReminderPreview,
    dismissReminderBanner,

    resetAllProgress,
    restoreStarterSample,

    canInstallPwa: Boolean(deferredPrompt),
    triggerPwaInstall,
  };

  return <FitnessContext.Provider value={value}>{children}</FitnessContext.Provider>;
};

export function useFitness(): FitnessContextValue {
  const ctx = useContext(FitnessContext);
  if (!ctx) {
    throw new Error('useFitness must be used within FitnessProvider');
  }
  return ctx;
}
