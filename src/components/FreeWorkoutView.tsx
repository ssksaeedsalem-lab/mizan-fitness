import React, { useEffect, useMemo, useState } from 'react';
import {
  Sparkles,
  Dumbbell,
  Sliders,
  Calendar,
  BookOpen,
  Play,
  Pause,
  Check,
  CheckCircle2,
  RefreshCw,
  ArrowLeftRight,
  Clock,
  Repeat,
  Timer,
  ShieldCheck,
  Home,
  Building2,
  ChevronLeft,
  ChevronRight,
  SkipForward,
  Plus,
  Minus,
  X,
  Flame,
} from 'lucide-react';
import type {
  CompletedSetLog,
  FreeDayPlan,
  FreeEquipmentChoice,
  FreeEquipmentItem,
  FreeExercise,
  FreeExperienceLevel,
  FreeGeneratedPlan,
  FreeMuscleCategory,
  FreeQuestionnaireAnswers,
  FreeWorkoutLocation,
  WeekdayIndex,
  WorkoutSessionRecord,
} from '../types';
import {
  FREE_EQUIPMENT_LABELS,
  FREE_EXERCISES,
  FREE_EXERCISE_BY_ID,
  FREE_MUSCLE_LABELS,
} from '../data/freeWorkoutLibrary';
import {
  MIZAN_WEEK_ORDER,
  createPlannedExerciseFromSwap,
  generatePersonalizedFreePlan,
  getAlternativeExercisesForSlot,
} from '../utils/freeWorkoutGenerator';
import { UI_STRINGS, formatClock, formatNumber, tText } from '../data/translations';
import { useFitness } from '../store/FitnessContext';
import { calculateLoggedWorkoutCalories, estimateSessionCalories } from '../utils/calories';
import { toLocalDateISO } from '../utils/dateUtils';
import { playSoftChime } from '../utils/sound';

const FREE_STORAGE_KEY = 'mizan_free_workout_v1';

interface PersistedFreeState {
  answers: FreeQuestionnaireAnswers;
  plan: FreeGeneratedPlan | null;
}

const DEFAULT_ANSWERS: FreeQuestionnaireAnswers = {
  age: 26,
  heightCm: undefined,
  weightKg: undefined,
  location: 'gym',
  equipment: 'both',
  experience: 'beginner',
  trainingDays: 4,
  sessionMinutes: 30,
};

function loadFreeState(): PersistedFreeState {
  try {
    const raw = localStorage.getItem(FREE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedFreeState>;
      if (parsed.answers) {
        return {
          answers: { ...DEFAULT_ANSWERS, ...parsed.answers },
          plan: parsed.plan ?? null,
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return { answers: DEFAULT_ANSWERS, plan: null };
}

interface ActiveFreeSession {
  dayWeekday: WeekdayIndex;
  dayTitle: { en: string; ar: string };
  primaryMuscleGroup: FreeDayPlan['primaryMuscleGroup'];
  exerciseIds: string[];
  currentIndex: number;
  setsByExercise: Record<string, CompletedSetLog[]>;
  elapsedSeconds: number;
  isPaused: boolean;
  restRemaining: number;
  restTotal: number;
}

export const FreeWorkoutView: React.FC = () => {
  const {
    language,
    profile,
    setInspectedExercise,
    recordCustomWorkoutCompletion,
  } = useFitness();

  const isRtl = language === 'ar';
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const [persisted, setPersisted] = useState<PersistedFreeState>(() => loadFreeState());
  const { answers, plan } = persisted;

  // Sub-view inside Free Workout: 'plan' | 'builder' | 'library'
  const [subView, setSubView] = useState<'plan' | 'builder' | 'library'>(() =>
    persisted.plan ? 'plan' : 'plan'
  );
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);

  // Selected weekday in Personalized Weekly Schedule (defaults to today's weekday)
  const todayWeekday = new Date().getDay() as WeekdayIndex;
  const [selectedWeekday, setSelectedWeekday] = useState<WeekdayIndex>(todayWeekday);

  // Swap modal state
  const [swapTarget, setSwapTarget] = useState<{
    weekday: WeekdayIndex;
    slotIndex: number;
    currentExerciseId: string;
  } | null>(null);

  // Library filters
  const [eqFilter, setEqFilter] = useState<'all' | FreeEquipmentItem>('all');
  const [muscleFilter, setMuscleFilter] = useState<'all' | FreeMuscleCategory>('all');

  // Active Interactive Guided Session inside Free Workout
  const [liveSession, setLiveSession] = useState<ActiveFreeSession | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(FREE_STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore quota errors
    }
  }, [persisted]);

  // Live session stopwatch + rest countdown
  useEffect(() => {
    if (!liveSession || liveSession.isPaused) return;
    const id = window.setInterval(() => {
      setLiveSession((prev) => {
        if (!prev || prev.isPaused) return prev;
        const nextRest = prev.restRemaining > 0 ? prev.restRemaining - 1 : 0;
        if (prev.restRemaining === 1 && nextRest === 0 && profile.soundEnabled) {
          playSoftChime('restDone');
        }
        return {
          ...prev,
          elapsedSeconds: prev.elapsedSeconds + 1,
          restRemaining: nextRest,
        };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [liveSession, profile.soundEnabled]);

  const updateAnswers = (patch: Partial<FreeQuestionnaireAnswers>) => {
    setPersisted((p) => ({
      ...p,
      answers: { ...p.answers, ...patch },
    }));
  };

  const handleGeneratePlan = () => {
    const newPlan = generatePersonalizedFreePlan(answers);
    setPersisted((p) => ({
      ...p,
      plan: newPlan,
    }));
    // Focus today if it's a workout day, else first workout day
    const todayEntry = newPlan.days.find((d) => d.weekday === todayWeekday);
    const firstWorkout = newPlan.days.find((d) => !d.isRestDay);
    setSelectedWeekday(
      todayEntry && !todayEntry.isRestDay
        ? todayWeekday
        : firstWorkout?.weekday ?? todayWeekday
    );
    setSubView('plan');
  };

  const handleRegenerateCurrentPlan = () => {
    const regenerated = generatePersonalizedFreePlan(answers);
    setPersisted((p) => ({
      ...p,
      plan: {
        ...regenerated,
        completedDatesByWeekday: p.plan?.completedDatesByWeekday ?? {},
      },
    }));
  };

  const todayISO = toLocalDateISO(new Date());

  const isDayCompletedThisWeek = (weekday: WeekdayIndex): boolean => {
    if (!plan) return false;
    const dates = plan.completedDatesByWeekday[String(weekday)] ?? [];
    return dates.length > 0;
  };

  const toggleDayCompletedManual = (day: FreeDayPlan) => {
    if (!plan || day.isRestDay) return;
    const key = String(day.weekday);
    const existing = plan.completedDatesByWeekday[key] ?? [];
    const alreadyDone = existing.length > 0;

    const nextMap = {
      ...plan.completedDatesByWeekday,
      [key]: alreadyDone ? [] : [todayISO],
    };

    setPersisted((p) =>
      p.plan
        ? {
            ...p,
            plan: {
              ...p.plan,
              completedDatesByWeekday: nextMap,
            },
          }
        : p
    );

    if (!alreadyDone) {
      const totalSets = day.exercises.reduce((a, b) => a + b.sets, 0);
      const totalReps = day.exercises.reduce((a, b) => a + b.sets * b.defaultRepsCount, 0);
      const durationSeconds = day.estimatedMinutes * 60;
      const bodyKg = answers.weightKg || profile.bodyWeightKg || 75;
      const kcal = calculateLoggedWorkoutCalories(
        day.primaryMuscleGroup,
        durationSeconds,
        totalSets,
        bodyKg,
        profile.dumbbellWeightKg
      );
      const rec: WorkoutSessionRecord = {
        id: `fw-${Date.now()}`,
        dateISO: todayISO,
        completedAt: new Date().toISOString(),
        muscleGroup: day.primaryMuscleGroup,
        durationSeconds,
        exercisesCompleted: day.exercises.length,
        totalExercises: day.exercises.length,
        totalSets,
        totalReps,
        caloriesBurned: kcal,
        exerciseLogs: day.exercises.map((pe) => ({
          exerciseId: pe.exerciseId,
          setsCompleted: pe.sets,
          totalReps: pe.sets * pe.defaultRepsCount,
          weightKg: profile.dumbbellWeightKg,
        })),
      };
      recordCustomWorkoutCompletion(rec, false);
    }
  };

  const startDayGuidedSession = (day: FreeDayPlan) => {
    if (day.isRestDay || day.exercises.length === 0) return;
    const setsByExercise: Record<string, CompletedSetLog[]> = {};
    day.exercises.forEach((pe) => {
      const ex = FREE_EXERCISE_BY_ID[pe.exerciseId];
      const defaultWt =
        ex?.equipmentCategory === 'bodyweight'
          ? 0
          : ex?.equipmentCategory === 'cable'
          ? 15
          : profile.dumbbellWeightKg;
      setsByExercise[pe.exerciseId] = Array.from({ length: pe.sets }, (_, i) => ({
        setNumber: i + 1,
        reps: pe.defaultRepsCount,
        weightKg: defaultWt,
        completed: false,
      }));
    });

    setLiveSession({
      dayWeekday: day.weekday,
      dayTitle: day.title,
      primaryMuscleGroup: day.primaryMuscleGroup,
      exerciseIds: day.exercises.map((e) => e.exerciseId),
      currentIndex: 0,
      setsByExercise,
      elapsedSeconds: 0,
      isPaused: false,
      restRemaining: 0,
      restTotal: 60,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finishGuidedSession = () => {
    if (!liveSession) return;

    const exerciseLogs = liveSession.exerciseIds.map((id) => {
      const sets = liveSession.setsByExercise[id] ?? [];
      const done = sets.filter((s) => s.completed);
      const effective = done.length > 0 ? done : sets;
      return {
        exerciseId: id,
        setsCompleted: effective.length,
        totalReps: effective.reduce((a, s) => a + s.reps, 0),
        weightKg: effective.reduce((m, s) => Math.max(m, s.weightKg), 0),
      };
    });

    const totalSets = exerciseLogs.reduce((a, b) => a + b.setsCompleted, 0);
    const totalReps = exerciseLogs.reduce((a, b) => a + b.totalReps, 0);
    const durationSecs = Math.max(60, liveSession.elapsedSeconds);
    const bodyKg = answers.weightKg || profile.bodyWeightKg || 75;
    const caloriesBurned = calculateLoggedWorkoutCalories(
      liveSession.primaryMuscleGroup,
      durationSecs,
      totalSets,
      bodyKg,
      profile.dumbbellWeightKg
    );

    const record: WorkoutSessionRecord = {
      id: `fw-live-${Date.now()}`,
      dateISO: todayISO,
      completedAt: new Date().toISOString(),
      muscleGroup: liveSession.primaryMuscleGroup,
      durationSeconds: durationSecs,
      exercisesCompleted: exerciseLogs.length,
      totalExercises: liveSession.exerciseIds.length,
      totalSets,
      totalReps,
      caloriesBurned,
      exerciseLogs,
    };

    // Mark day completed in Free Workout plan
    setPersisted((p) => {
      if (!p.plan) return p;
      const key = String(liveSession.dayWeekday);
      return {
        ...p,
        plan: {
          ...p.plan,
          completedDatesByWeekday: {
            ...p.plan.completedDatesByWeekday,
            [key]: [todayISO],
          },
        },
      };
    });

    setLiveSession(null);
    recordCustomWorkoutCompletion(record, true);
  };

  const handleConfirmSwap = (newEx: FreeExercise) => {
    if (!swapTarget || !plan) return;
    const nextDays = plan.days.map((d) => {
      if (d.weekday !== swapTarget.weekday) return d;
      const nextExs = d.exercises.map((item, idx) =>
        idx === swapTarget.slotIndex
          ? createPlannedExerciseFromSwap(newEx, plan.answers)
          : item
      );
      return { ...d, exercises: nextExs };
    });

    setPersisted((p) =>
      p.plan
        ? {
            ...p,
            plan: {
              ...p.plan,
              days: nextDays,
            },
          }
        : p
    );
    setSwapTarget(null);
  };

  // Filtered library exercises
  const filteredLibrary = useMemo(() => {
    return FREE_EXERCISES.filter((ex) => {
      if (eqFilter !== 'all' && ex.equipmentCategory !== eqFilter) return false;
      if (muscleFilter !== 'all' && ex.subMuscle !== muscleFilter) return false;
      return true;
    });
  }, [eqFilter, muscleFilter]);

  const orderedPlanDays = useMemo(() => {
    if (!plan) return [];
    return MIZAN_WEEK_ORDER.map(
      (wd) => plan.days.find((d) => d.weekday === wd)!
    ).filter(Boolean);
  }, [plan]);

  const activeDayPlan = useMemo(() => {
    if (!plan) return null;
    return (
      plan.days.find((d) => d.weekday === selectedWeekday) ?? orderedPlanDays[0] ?? null
    );
  }, [plan, selectedWeekday, orderedPlanDays]);

  const swapAlternatives = useMemo(() => {
    if (!swapTarget || !plan) return [];
    const day = plan.days.find((d) => d.weekday === swapTarget.weekday);
    if (!day) return [];
    return getAlternativeExercisesForSlot(
      swapTarget.currentExerciseId,
      day.focusCategories,
      day.exercises.map((e) => e.exerciseId),
      plan.answers
    );
  }, [swapTarget, plan]);

  // ==================== GUIDED INTERACTIVE SESSION VIEW ====================
  if (liveSession) {
    const currentId = liveSession.exerciseIds[liveSession.currentIndex];
    const ex = FREE_EXERCISE_BY_ID[currentId] ?? FREE_EXERCISES[0];
    const sets = liveSession.setsByExercise[ex.id] ?? [];

    const totalSetsCount = Object.values(liveSession.setsByExercise).reduce(
      (acc, s) => acc + s.length,
      0
    );
    const doneSetsCount = Object.values(liveSession.setsByExercise).reduce(
      (acc, s) => acc + s.filter((x) => x.completed).length,
      0
    );
    const progressPct =
      totalSetsCount > 0 ? Math.round((doneSetsCount / totalSetsCount) * 100) : 0;

    const allCurrentExSetsDone = sets.length > 0 && sets.every((s) => s.completed);

    const toggleLiveSet = (setIdx: number) => {
      const plannedRest =
        plan?.days
          .find((d) => d.weekday === liveSession.dayWeekday)
          ?.exercises.find((pe) => pe.exerciseId === ex.id)?.restSeconds ?? ex.restSeconds;

      setLiveSession((prev) => {
        if (!prev) return null;
        const list = prev.setsByExercise[ex.id] ?? [];
        const target = list[setIdx];
        if (!target) return prev;
        const toDone = !target.completed;
        const updated = list.map((s, i) => (i === setIdx ? { ...s, completed: toDone } : s));
        if (toDone && profile.soundEnabled) playSoftChime('set');
        return {
          ...prev,
          setsByExercise: { ...prev.setsByExercise, [ex.id]: updated },
          restRemaining: toDone ? plannedRest : prev.restRemaining,
          restTotal: toDone ? plannedRest : prev.restTotal,
        };
      });
    };

    const markAllCurrentExerciseSets = () => {
      setLiveSession((prev) => {
        if (!prev) return null;
        const list = prev.setsByExercise[ex.id] ?? [];
        const nextVal = !allCurrentExSetsDone;
        const updated = list.map((s) => ({ ...s, completed: nextVal }));
        if (nextVal && profile.soundEnabled) playSoftChime('set');
        return {
          ...prev,
          setsByExercise: { ...prev.setsByExercise, [ex.id]: updated },
          restRemaining: nextVal ? ex.restSeconds : prev.restRemaining,
          restTotal: nextVal ? ex.restSeconds : prev.restTotal,
        };
      });
    };

    const updateLiveSetField = (
      setIdx: number,
      patch: Partial<Pick<CompletedSetLog, 'reps' | 'weightKg'>>
    ) => {
      setLiveSession((prev) => {
        if (!prev) return null;
        const list = prev.setsByExercise[ex.id] ?? [];
        const updated = list.map((s, i) => (i === setIdx ? { ...s, ...patch } : s));
        return {
          ...prev,
          setsByExercise: { ...prev.setsByExercise, [ex.id]: updated },
        };
      });
    };

    const steps = language === 'ar' ? ex.steps.ar : ex.steps.en;

    return (
      <section className="space-y-5 animate-panel-enter">
        {/* Top Session Header */}
        <div
          className="p-4 sm:p-6 rounded-3xl border space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ backgroundColor: 'var(--peach)' }}
                />
                <span
                  className="text-xs font-semibold uppercase"
                  style={{ color: 'var(--terracotta)' }}
                >
                  {tText(UI_STRINGS.freeWorkout.title, language)} ·{' '}
                  {tText(UI_STRINGS.workout.liveSessionActive, language)}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display mt-1">
                {tText(liveSession.dayTitle, language)}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div
                className="px-3.5 py-2 rounded-xl border font-display font-bold text-base tabular-nums"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--peach)',
                }}
              >
                {formatClock(liveSession.elapsedSeconds)}
              </div>

              <button
                type="button"
                onClick={() =>
                  setLiveSession((p) => (p ? { ...p, isPaused: !p.isPaused } : null))
                }
                className="p-2.5 rounded-xl border cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                }}
                aria-label="Pause or Resume"
              >
                {liveSession.isPaused ? (
                  <Play className="w-4 h-4" />
                ) : (
                  <Pause className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setLiveSession(null)}
                className="p-2.5 rounded-xl border cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-muted)',
                }}
                aria-label={tText(UI_STRINGS.freeWorkout.exitSession, language)}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Workout Progress Bar */}
          <div className="space-y-2">
            <div
              className="flex items-center justify-between text-xs"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>
                {language === 'ar'
                  ? `${tText(UI_STRINGS.freeWorkout.exerciseXofY, 'ar')} ${formatNumber(liveSession.currentIndex + 1, 'ar')} من ${formatNumber(liveSession.exerciseIds.length, 'ar')}`
                  : `${tText(UI_STRINGS.freeWorkout.exerciseXofY, 'en')} ${formatNumber(liveSession.currentIndex + 1, 'en')} / ${formatNumber(liveSession.exerciseIds.length, 'en')}`}
              </span>
              <span className="font-semibold tabular-nums">
                {tText(UI_STRINGS.freeWorkout.sessionProgress, language)}:{' '}
                {formatNumber(progressPct, language)}%
              </span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: 'var(--terracotta)',
                }}
              />
            </div>

            {/* Exercise Stepper Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-1">
              {liveSession.exerciseIds.map((id, idx) => {
                const itemEx = FREE_EXERCISE_BY_ID[id];
                const itemSets = liveSession.setsByExercise[id] ?? [];
                const doneAll =
                  itemSets.length > 0 && itemSets.every((s) => s.completed);
                const isCurr = idx === liveSession.currentIndex;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() =>
                      setLiveSession((p) => (p ? { ...p, currentIndex: idx } : null))
                    }
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold border shrink-0 flex items-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: isCurr
                        ? 'var(--terracotta)'
                        : doneAll
                        ? 'rgba(217, 155, 127, 0.16)'
                        : 'var(--bg-subtle)',
                      borderColor: isCurr ? 'var(--terracotta)' : 'var(--border-color)',
                      color: isCurr ? 'var(--on-terracotta)' : 'var(--text-primary)',
                    }}
                  >
                    {doneAll && <Check className="w-3.5 h-3.5" />}
                    <span>
                      {formatNumber(idx + 1, language)}.{' '}
                      {itemEx ? tText(itemEx.name, language) : id}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Rest Timer Banner */}
        {liveSession.restRemaining > 0 && (
          <div
            className="p-4 sm:p-5 rounded-3xl border flex flex-wrap items-center justify-between gap-4 animate-panel-enter"
            style={{
              backgroundColor: 'var(--bg-hero-feature)',
              borderColor: 'var(--peach)',
              color: '#F6F1EC',
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl border-2 flex items-center justify-center font-display font-bold text-lg tabular-nums"
                style={{ borderColor: '#D99B7F', color: '#D99B7F' }}
              >
                {formatClock(liveSession.restRemaining)}
              </div>
              <div>
                <div className="text-xs font-semibold" style={{ color: '#D99B7F' }}>
                  {tText(UI_STRINGS.workout.restTimerTitle, language)}
                </div>
                <p className="text-xs mt-0.5" style={{ color: '#C8CCD6' }}>
                  {tText(UI_STRINGS.workout.painStopNotice, language)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setLiveSession((p) =>
                    p ? { ...p, restRemaining: Math.max(0, p.restRemaining - 15) } : null
                  )
                }
                className="px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
                style={{
                  backgroundColor: 'rgba(70, 72, 88, 0.5)',
                  borderColor: 'rgba(217, 155, 127, 0.3)',
                  color: '#F6F1EC',
                }}
              >
                {tText(UI_STRINGS.workout.sub15s, language)}
              </button>
              <button
                type="button"
                onClick={() =>
                  setLiveSession((p) =>
                    p
                      ? {
                          ...p,
                          restRemaining: p.restRemaining + 15,
                          restTotal: Math.max(p.restTotal, p.restRemaining + 15),
                        }
                      : null
                  )
                }
                className="px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
                style={{
                  backgroundColor: 'rgba(70, 72, 88, 0.5)',
                  borderColor: 'rgba(217, 155, 127, 0.3)',
                  color: '#F6F1EC',
                }}
              >
                {tText(UI_STRINGS.workout.add15s, language)}
              </button>
              <button
                type="button"
                onClick={() =>
                  setLiveSession((p) => (p ? { ...p, restRemaining: 0 } : null))
                }
                className="px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer"
                style={{ backgroundColor: '#D99B7F', color: '#0F3040' }}
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>{tText(UI_STRINGS.workout.skipRest, language)}</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Split: Exercise Illustration & Technique + Set Logger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: GIF + Instructions (5 cols) */}
          <div
            className="lg:col-span-5 p-5 rounded-3xl border space-y-4"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span
                  className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold mb-1.5"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--peach)',
                  }}
                >
                  {tText(FREE_EQUIPMENT_LABELS[ex.equipmentCategory], language)} ·{' '}
                  {tText(FREE_MUSCLE_LABELS[ex.subMuscle], language)}
                </span>
                <h3 className="text-lg sm:text-xl font-bold font-display">
                  {tText(ex.name, language)}
                </h3>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {language === 'ar' ? ex.name.en : ex.name.ar}
                </p>
              </div>
            </div>

            <div
              className="rounded-2xl border p-4 flex items-center justify-center aspect-square max-h-[260px] mx-auto w-full"
              style={{
                backgroundColor: 'var(--bg-gif-stage)',
                borderColor: 'var(--border-color)',
              }}
            >
              <img
                src={ex.gifUrl}
                alt={tText(ex.name, language)}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold" style={{ color: 'var(--terracotta)' }}>
                {tText(UI_STRINGS.workout.techniqueTitle, language)}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {tText(ex.techniqueNote, language)}
              </p>
            </div>

            <ol className="space-y-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {steps.map((st, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    className="w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-bold shrink-0 tabular-nums"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--peach)',
                    }}
                  >
                    {formatNumber(idx + 1, language)}
                  </span>
                  <span className="leading-relaxed">{st}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Sets & Repetitions Tracker + Prev/Next Controls (7 cols) */}
          <div
            className="lg:col-span-7 p-5 rounded-3xl border flex flex-col justify-between gap-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold font-display">
                    {language === 'ar'
                      ? 'المجموعات والتكرارات'
                      : `${tText(UI_STRINGS.workout.sets, 'en')} & ${tText(UI_STRINGS.workout.reps, 'en')}`}
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {formatNumber(sets.length, language)} × {tText(ex.reps, language)} ·{' '}
                    {tText(UI_STRINGS.workout.rest, language)}{' '}
                    {formatNumber(ex.restSeconds, language)}
                    {tText(UI_STRINGS.workout.secondsShort, language)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={markAllCurrentExerciseSets}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: allCurrentExSetsDone
                      ? 'var(--terracotta)'
                      : 'var(--bg-subtle)',
                    borderColor: allCurrentExSetsDone
                      ? 'var(--terracotta)'
                      : 'var(--border-color)',
                    color: allCurrentExSetsDone
                      ? 'var(--on-terracotta)'
                      : 'var(--text-primary)',
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {tText(
                      allCurrentExSetsDone
                        ? UI_STRINGS.freeWorkout.exerciseCompleted
                        : UI_STRINGS.freeWorkout.markExerciseDone,
                      language
                    )}
                  </span>
                </button>
              </div>

              <div className="space-y-2.5">
                {sets.map((s, idx) => (
                  <div
                    key={s.setNumber}
                    className="p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3 transition-colors"
                    style={{
                      backgroundColor: s.completed
                        ? 'rgba(165, 111, 99, 0.14)'
                        : 'var(--bg-primary)',
                      borderColor: s.completed
                        ? 'var(--terracotta)'
                        : 'var(--border-color)',
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold tabular-nums"
                        style={{
                          backgroundColor: s.completed
                            ? 'var(--terracotta)'
                            : 'var(--bg-subtle)',
                          color: s.completed
                            ? 'var(--on-terracotta)'
                            : 'var(--text-primary)',
                        }}
                      >
                        {formatNumber(s.setNumber, language)}
                      </span>
                      <span className="text-xs font-semibold">
                        {tText(UI_STRINGS.workout.setNumber, language)}{' '}
                        {formatNumber(s.setNumber, language)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {/* Reps Stepper */}
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateLiveSetField(idx, { reps: Math.max(1, s.reps - 1) })
                          }
                          className="w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            borderColor: 'var(--border-color)',
                          }}
                          aria-label="Decrease reps"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold tabular-nums min-w-[3.5rem] text-center">
                          {formatNumber(s.reps, language)}{' '}
                          {tText(UI_STRINGS.workout.reps, language)}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateLiveSetField(idx, { reps: s.reps + 1 })}
                          className="w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            borderColor: 'var(--border-color)',
                          }}
                          aria-label="Increase reps"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Weight Stepper (for Dumbbell & Cable) */}
                      {ex.equipmentCategory !== 'bodyweight' && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateLiveSetField(idx, {
                                weightKg: Math.max(1, s.weightKg - 2),
                              })
                            }
                            className="w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer"
                            style={{
                              backgroundColor: 'var(--bg-subtle)',
                              borderColor: 'var(--border-color)',
                            }}
                            aria-label="Decrease weight"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold tabular-nums min-w-[3.5rem] text-center">
                            {formatNumber(s.weightKg, language)}{' '}
                            {tText(UI_STRINGS.workout.weightKg, language)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateLiveSetField(idx, { weightKg: s.weightKg + 2 })
                            }
                            className="w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer"
                            style={{
                              backgroundColor: 'var(--bg-subtle)',
                              borderColor: 'var(--border-color)',
                            }}
                            aria-label="Increase weight"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleLiveSet(idx)}
                        className="px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                        style={{
                          backgroundColor: s.completed
                            ? 'var(--terracotta)'
                            : 'var(--peach)',
                          color: s.completed
                            ? 'var(--on-terracotta)'
                            : 'var(--on-peach)',
                        }}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>
                          {tText(
                            s.completed
                              ? UI_STRINGS.workout.setLogged
                              : UI_STRINGS.workout.completeSet,
                            language
                          )}
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pain-Stop Safety Guidance */}
              <div
                className="p-3.5 rounded-2xl border flex items-start gap-2.5 text-xs"
                style={{
                  backgroundColor: 'rgba(165, 111, 99, 0.09)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-secondary)',
                }}
              >
                <ShieldCheck
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: 'var(--terracotta)' }}
                />
                <span>{tText(UI_STRINGS.workout.painStopNotice, language)}</span>
              </div>
            </div>

            {/* Bottom Prev / Next / Finish Workout Bar */}
            <div
              className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={liveSession.currentIndex === 0}
                  onClick={() =>
                    setLiveSession((p) =>
                      p ? { ...p, currentIndex: Math.max(0, p.currentIndex - 1) } : null
                    )
                  }
                  className="px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <PrevIcon className="w-4 h-4" />
                  <span>{tText(UI_STRINGS.workout.prevExercise, language)}</span>
                </button>

                {liveSession.currentIndex < liveSession.exerciseIds.length - 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLiveSession((p) =>
                        p
                          ? {
                              ...p,
                              currentIndex: Math.min(
                                p.exerciseIds.length - 1,
                                p.currentIndex + 1
                              ),
                            }
                          : null
                      )
                    }
                    className="px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span>{tText(UI_STRINGS.workout.nextExercise, language)}</span>
                    <NextIcon className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={finishGuidedSession}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: 'var(--peach)',
                  color: 'var(--on-peach)',
                }}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{tText(UI_STRINGS.workout.finishWorkout, language)}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ==================== MAIN FREE WORKOUT SECTION ====================
  const completedCountThisWeek = plan
    ? plan.days.filter((d) => !d.isRestDay && isDayCompletedThisWeek(d.weekday)).length
    : 0;
  const totalWorkoutDays = plan ? plan.days.filter((d) => !d.isRestDay).length : 0;
  const weeklyPlanPct =
    totalWorkoutDays > 0
      ? Math.min(100, Math.round((completedCountThisWeek / totalWorkoutDays) * 100))
      : 0;

  const renderExerciseCard = (
    ex: FreeExercise,
    index: number,
    customPrescription?: { sets: number; reps: { en: string; ar: string }; restSeconds: number },
    onSwap?: () => void
  ) => {
    const secondaryName = language === 'ar' ? ex.name.en : ex.name.ar;
    const targeted = language === 'ar' ? ex.targetMuscles.ar : ex.targetMuscles.en;
    const setsVal = customPrescription?.sets ?? ex.sets;
    const repsVal = customPrescription?.reps ?? ex.reps;
    const restVal = customPrescription?.restSeconds ?? ex.restSeconds;

    return (
      <article
        key={`${ex.id}-${index}`}
        className="rounded-3xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Animated Exercise Illustration Stage */}
          <button
            type="button"
            onClick={() => setInspectedExercise(ex)}
            className="sm:w-36 sm:h-36 h-48 w-full rounded-2xl border overflow-hidden shrink-0 flex items-center justify-center p-2 cursor-pointer group relative"
            style={{
              backgroundColor: 'var(--bg-gif-stage)',
              borderColor: 'var(--border-color)',
            }}
            aria-label={tText(ex.name, language)}
          >
            <img
              src={ex.gifUrl}
              alt={tText(ex.name, language)}
              loading="lazy"
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span
              className="absolute top-2 start-2 px-2 py-0.5 rounded-md text-[10px] font-bold tabular-nums"
              style={{
                backgroundColor: '#0F3040',
                color: '#F6F1EC',
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </button>

          {/* Exercise Info */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold font-display leading-snug">
                  {tText(ex.name, language)}
                </h3>
                <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                  {secondaryName}
                </p>
              </div>
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 border"
                style={{
                  backgroundColor:
                    ex.equipmentCategory === 'cable'
                      ? 'rgba(165, 111, 99, 0.16)'
                      : 'var(--bg-subtle)',
                  borderColor: 'var(--border-color)',
                  color:
                    ex.equipmentCategory === 'cable'
                      ? 'var(--terracotta)'
                      : 'var(--peach)',
                }}
              >
                {tText(FREE_EQUIPMENT_LABELS[ex.equipmentCategory], language)}
              </span>
            </div>

            <p
              className="text-xs leading-relaxed line-clamp-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              {tText(ex.summary, language)}
            </p>

            {/* Muscle Category + Targeted Muscles Pills */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              <span
                className="px-2 py-0.5 rounded-md text-[11px] font-semibold"
                style={{
                  backgroundColor: 'rgba(217, 155, 127, 0.16)',
                  color: 'var(--peach)',
                }}
              >
                {tText(FREE_MUSCLE_LABELS[ex.subMuscle], language)}
              </span>
              {targeted.slice(0, 2).map((m) => (
                <span
                  key={m}
                  className="px-2 py-0.5 rounded-md text-[11px] font-medium"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Prescription & Actions */}
        <div
          className="pt-3.5 border-t flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <div
            className="flex items-center gap-3 text-xs"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="inline-flex items-center gap-1 font-semibold">
              <Repeat className="w-3.5 h-3.5" style={{ color: 'var(--terracotta)' }} />
              {formatNumber(setsVal, language)} × {tText(repsVal, language)}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Timer className="w-3.5 h-3.5" style={{ color: 'var(--peach)' }} />
              {formatNumber(restVal, language)}
              {tText(UI_STRINGS.workout.secondsShort, language)}
            </span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {onSwap && (
              <button
                type="button"
                onClick={onSwap}
                className="flex-1 sm:flex-initial px-3 py-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                <ArrowLeftRight
                  className="w-3.5 h-3.5"
                  style={{ color: 'var(--peach)' }}
                />
                <span>{tText(UI_STRINGS.freeWorkout.swapExercise, language)}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setInspectedExercise(ex)}
              className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              <BookOpen
                className="w-3.5 h-3.5"
                style={{ color: 'var(--terracotta)' }}
              />
              <span>{tText(UI_STRINGS.freeWorkout.viewDetails, language)}</span>
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-7 animate-panel-enter">
      {/* Top Hero Banner + Section Mode Switcher */}
      <section
        className="rounded-3xl border p-6 sm:p-8 space-y-5"
        style={{
          backgroundColor: 'var(--bg-hero-feature)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
          color: '#F6F1EC',
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: 'rgba(165, 111, 99, 0.30)',
                color: '#D99B7F',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {tText(UI_STRINGS.freeWorkout.badge, language)}
            </span>

            <h1 className="text-2xl sm:text-4xl font-bold font-display">
              {tText(UI_STRINGS.freeWorkout.introTitle, language)}
            </h1>

            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: '#C8CCD6' }}>
              {tText(UI_STRINGS.freeWorkout.introDesc, language)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setWizardStep(1);
                setSubView('builder');
              }}
              className="px-5 py-3.5 rounded-2xl text-sm font-semibold inline-flex items-center gap-2 transition-transform active:scale-[0.99] cursor-pointer"
              style={{
                backgroundColor: '#D99B7F',
                color: '#0F3040',
              }}
            >
              <Sliders className="w-4 h-4" />
              <span>
                {tText(
                  plan
                    ? UI_STRINGS.freeWorkout.editSetupBtn
                    : UI_STRINGS.freeWorkout.createPlanBtn,
                  language
                )}
              </span>
            </button>

            {plan && (
              <button
                type="button"
                onClick={handleRegenerateCurrentPlan}
                className="px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold border inline-flex items-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: 'rgba(70, 72, 88, 0.42)',
                  borderColor: 'rgba(217, 155, 127, 0.32)',
                  color: '#F6F1EC',
                }}
              >
                <RefreshCw className="w-4 h-4" style={{ color: '#D99B7F' }} />
                <span>{tText(UI_STRINGS.freeWorkout.regenerateBtn, language)}</span>
              </button>
            )}
          </div>
        </div>

        {/* Sub-Tabs Bar */}
        <div
          className="pt-4 border-t flex flex-wrap items-center gap-2"
          style={{ borderColor: 'rgba(217, 155, 127, 0.18)' }}
        >
          {[
            { id: 'plan' as const, label: UI_STRINGS.freeWorkout.tabPlan, icon: Calendar },
            { id: 'builder' as const, label: UI_STRINGS.freeWorkout.tabBuilder, icon: Sliders },
            { id: 'library' as const, label: UI_STRINGS.freeWorkout.tabLibrary, icon: Dumbbell },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubView(tab.id)}
                className="px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                style={{
                  backgroundColor: active ? '#A56F63' : 'rgba(70, 72, 88, 0.36)',
                  color: active ? '#FAF6F2' : '#C8CCD6',
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tText(tab.label, language)}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== SUB-VIEW 1: MULTI-STEP QUESTIONNAIRE ==================== */}
      {subView === 'builder' && (
        <section
          className="rounded-3xl border p-5 sm:p-8 space-y-6 animate-panel-enter"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {/* Step Progress Header */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span
                  className="text-xs font-semibold uppercase"
                  style={{ color: 'var(--terracotta)' }}
                >
                  {tText(UI_STRINGS.freeWorkout.stepOf, language)}{' '}
                  {formatNumber(wizardStep, language)} / {formatNumber(3, language)}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-display mt-0.5">
                  {tText(
                    wizardStep === 1
                      ? UI_STRINGS.freeWorkout.step1Title
                      : wizardStep === 2
                      ? UI_STRINGS.freeWorkout.step2Title
                      : UI_STRINGS.freeWorkout.step3Title,
                    language
                  )}
                </h2>
                <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {tText(
                    wizardStep === 1
                      ? UI_STRINGS.freeWorkout.step1Desc
                      : wizardStep === 2
                      ? UI_STRINGS.freeWorkout.step2Desc
                      : UI_STRINGS.freeWorkout.step3Desc,
                    language
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {[1, 2, 3].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setWizardStep(st as 1 | 2 | 3)}
                    className="w-9 h-9 rounded-xl font-bold text-xs tabular-nums border cursor-pointer"
                    style={{
                      backgroundColor:
                        wizardStep === st ? 'var(--terracotta)' : 'var(--bg-subtle)',
                      borderColor:
                        wizardStep === st ? 'var(--terracotta)' : 'var(--border-color)',
                      color:
                        wizardStep === st
                          ? 'var(--on-terracotta)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {formatNumber(st, language)}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="h-1.5 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${(wizardStep / 3) * 100}%`,
                  backgroundColor: 'var(--peach)',
                }}
              />
            </div>
          </div>

          {/* STEP 1: Age + Optional Height + Optional Weight */}
          {wizardStep === 1 && (
            <div className="space-y-5 animate-panel-enter">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. Age */}
                <div
                  className="p-4 rounded-2xl border space-y-2.5"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <label className="block text-xs font-semibold">
                    {tText(UI_STRINGS.freeWorkout.qAge, language)}
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateAnswers({ age: Math.max(14, (answers.age || 26) - 1) })
                      }
                      className="w-10 h-10 rounded-xl border flex items-center justify-center cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      min={14}
                      max={85}
                      value={answers.age}
                      onChange={(e) =>
                        updateAnswers({
                          age: Math.max(14, Math.min(85, Number(e.target.value) || 26)),
                        })
                      }
                      className="flex-1 px-3 py-2 rounded-xl border text-center font-bold tabular-nums text-base outline-none"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateAnswers({ age: Math.min(85, (answers.age || 26) + 1) })
                      }
                      className="w-10 h-10 rounded-xl border flex items-center justify-center cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {formatNumber(answers.age, language)}{' '}
                    {tText(UI_STRINGS.freeWorkout.yearsUnit, language)}
                  </div>
                </div>

                {/* 2. Height (Optional) */}
                <div
                  className="p-4 rounded-2xl border space-y-2.5"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <label className="block text-xs font-semibold">
                    {tText(UI_STRINGS.freeWorkout.qHeight, language)}
                  </label>
                  <input
                    type="number"
                    min={120}
                    max={230}
                    placeholder={tText(UI_STRINGS.freeWorkout.optionalPlaceholder, language)}
                    value={answers.heightCm ?? ''}
                    onChange={(e) => {
                      const v = e.target.value.trim();
                      updateAnswers({
                        heightCm: v === '' ? undefined : Number(v),
                      });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm tabular-nums outline-none"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {tText(UI_STRINGS.freeWorkout.cmUnit, language)}
                  </div>
                </div>

                {/* 3. Weight (Optional) */}
                <div
                  className="p-4 rounded-2xl border space-y-2.5"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <label className="block text-xs font-semibold">
                    {tText(UI_STRINGS.freeWorkout.qWeight, language)}
                  </label>
                  <input
                    type="number"
                    min={35}
                    max={200}
                    placeholder={tText(UI_STRINGS.freeWorkout.optionalPlaceholder, language)}
                    value={answers.weightKg ?? ''}
                    onChange={(e) => {
                      const v = e.target.value.trim();
                      updateAnswers({
                        weightKg: v === '' ? undefined : Number(v),
                      });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm tabular-nums outline-none"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {tText(UI_STRINGS.workout.weightKg, language)}
                  </div>
                </div>
              </div>

              <div
                className="p-3.5 rounded-2xl border flex items-center gap-2.5 text-xs"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                <ShieldCheck
                  className="w-4 h-4 shrink-0"
                  style={{ color: 'var(--peach)' }}
                />
                <span>{tText(UI_STRINGS.freeWorkout.optionalRespectNote, language)}</span>
              </div>
            </div>
          )}

          {/* STEP 2: Workout Location + Available Equipment */}
          {wizardStep === 2 && (
            <div className="space-y-6 animate-panel-enter">
              {/* 4. Workout Location */}
              <div className="space-y-3">
                <div className="text-sm font-bold">
                  {tText(UI_STRINGS.freeWorkout.qLocation, language)}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {(
                    [
                      {
                        id: 'home' as FreeWorkoutLocation,
                        title: UI_STRINGS.freeWorkout.locHome,
                        desc: UI_STRINGS.freeWorkout.locHomeDesc,
                        icon: Home,
                      },
                      {
                        id: 'gym' as FreeWorkoutLocation,
                        title: UI_STRINGS.freeWorkout.locGym,
                        desc: UI_STRINGS.freeWorkout.locGymDesc,
                        icon: Building2,
                      },
                    ] as const
                  ).map((opt) => {
                    const Icon = opt.icon;
                    const active = answers.location === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateAnswers({ location: opt.id })}
                        className="p-4 rounded-2xl border text-start flex items-start gap-3.5 transition-all cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? 'rgba(165, 111, 99, 0.15)'
                            : 'var(--bg-primary)',
                          borderColor: active
                            ? 'var(--terracotta)'
                            : 'var(--border-color)',
                        }}
                      >
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: active
                              ? 'var(--terracotta)'
                              : 'var(--bg-subtle)',
                            color: active ? 'var(--on-terracotta)' : 'var(--peach)',
                          }}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold">
                            {tText(opt.title, language)}
                          </div>
                          <p
                            className="text-xs mt-1 leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {tText(opt.desc, language)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5. Available Equipment */}
              <div className="space-y-3">
                <div className="text-sm font-bold">
                  {tText(UI_STRINGS.freeWorkout.qEquipment, language)}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {(
                    [
                      {
                        id: 'dumbbells' as FreeEquipmentChoice,
                        title: UI_STRINGS.freeWorkout.eqDumbbells,
                        desc: UI_STRINGS.freeWorkout.eqDumbbellsDesc,
                      },
                      {
                        id: 'cables' as FreeEquipmentChoice,
                        title: UI_STRINGS.freeWorkout.eqCables,
                        desc: UI_STRINGS.freeWorkout.eqCablesDesc,
                      },
                      {
                        id: 'both' as FreeEquipmentChoice,
                        title: UI_STRINGS.freeWorkout.eqBoth,
                        desc: UI_STRINGS.freeWorkout.eqBothDesc,
                      },
                      {
                        id: 'bodyweight' as FreeEquipmentChoice,
                        title: UI_STRINGS.freeWorkout.eqBodyweight,
                        desc: UI_STRINGS.freeWorkout.eqBodyweightDesc,
                      },
                    ] as const
                  ).map((eq) => {
                    const active = answers.equipment === eq.id;
                    return (
                      <button
                        key={eq.id}
                        type="button"
                        onClick={() => updateAnswers({ equipment: eq.id })}
                        className="p-4 rounded-2xl border text-start flex items-start justify-between gap-3 transition-all cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? 'rgba(165, 111, 99, 0.15)'
                            : 'var(--bg-primary)',
                          borderColor: active
                            ? 'var(--terracotta)'
                            : 'var(--border-color)',
                        }}
                      >
                        <div>
                          <div className="text-sm font-bold">
                            {tText(eq.title, language)}
                          </div>
                          <p
                            className="text-xs mt-1 leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {tText(eq.desc, language)}
                          </p>
                        </div>
                        <div
                          className="w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            backgroundColor: active ? 'var(--terracotta)' : 'transparent',
                            borderColor: active
                              ? 'var(--terracotta)'
                              : 'var(--border-color)',
                            color: 'var(--on-terracotta)',
                          }}
                        >
                          {active && <Check className="w-3 h-3" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Experience Level + Training Days + Workout Duration */}
          {wizardStep === 3 && (
            <div className="space-y-6 animate-panel-enter">
              {/* 6. Experience Level */}
              <div className="space-y-3">
                <div className="text-sm font-bold">
                  {tText(UI_STRINGS.freeWorkout.qExperience, language)}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      {
                        id: 'beginner' as FreeExperienceLevel,
                        title: UI_STRINGS.freeWorkout.expBeginner,
                        desc: UI_STRINGS.freeWorkout.expBeginnerDesc,
                      },
                      {
                        id: 'intermediate' as FreeExperienceLevel,
                        title: UI_STRINGS.freeWorkout.expIntermediate,
                        desc: UI_STRINGS.freeWorkout.expIntermediateDesc,
                      },
                      {
                        id: 'advanced' as FreeExperienceLevel,
                        title: UI_STRINGS.freeWorkout.expAdvanced,
                        desc: UI_STRINGS.freeWorkout.expAdvancedDesc,
                      },
                    ] as const
                  ).map((lv) => {
                    const active = answers.experience === lv.id;
                    return (
                      <button
                        key={lv.id}
                        type="button"
                        onClick={() => updateAnswers({ experience: lv.id })}
                        className="p-4 rounded-2xl border text-start transition-all cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? 'rgba(165, 111, 99, 0.15)'
                            : 'var(--bg-primary)',
                          borderColor: active
                            ? 'var(--terracotta)'
                            : 'var(--border-color)',
                        }}
                      >
                        <div className="text-sm font-bold">
                          {tText(lv.title, language)}
                        </div>
                        <p
                          className="text-xs mt-1 leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {tText(lv.desc, language)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 7. Training Days per Week */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold">
                    {tText(UI_STRINGS.freeWorkout.qDays, language)}
                  </span>
                  <span className="text-xs font-medium" style={{ color: 'var(--peach)' }}>
                    {formatNumber(7 - answers.trainingDays, language)}{' '}
                    {tText(UI_STRINGS.freeWorkout.restDaysIncluded, language)}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2.5">
                  {([2, 3, 4, 5, 6] as const).map((dCount) => {
                    const active = answers.trainingDays === dCount;
                    return (
                      <button
                        key={dCount}
                        type="button"
                        onClick={() => updateAnswers({ trainingDays: dCount })}
                        className="py-3.5 px-2 rounded-2xl border text-center transition-all cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? 'var(--terracotta)'
                            : 'var(--bg-primary)',
                          borderColor: active
                            ? 'var(--terracotta)'
                            : 'var(--border-color)',
                          color: active
                            ? 'var(--on-terracotta)'
                            : 'var(--text-primary)',
                        }}
                      >
                        <div className="text-lg font-bold tabular-nums">
                          {formatNumber(dCount, language)}
                        </div>
                        <div className="text-[11px] opacity-85 mt-0.5">
                          {tText(UI_STRINGS.freeWorkout.daysPerWeek, language)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 8. Session Duration */}
              <div className="space-y-3">
                <div className="text-sm font-bold">
                  {tText(UI_STRINGS.freeWorkout.qDuration, language)}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {([20, 30, 45, 60] as const).map((mins) => {
                    const active = answers.sessionMinutes === mins;
                    return (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => updateAnswers({ sessionMinutes: mins })}
                        className="py-3.5 px-3 rounded-2xl border text-center transition-all cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? 'var(--terracotta)'
                            : 'var(--bg-primary)',
                          borderColor: active
                            ? 'var(--terracotta)'
                            : 'var(--border-color)',
                          color: active
                            ? 'var(--on-terracotta)'
                            : 'var(--text-primary)',
                        }}
                      >
                        <div className="text-lg font-bold tabular-nums">
                          {formatNumber(mins, language)}
                        </div>
                        <div className="text-[11px] opacity-85 mt-0.5">
                          {tText(UI_STRINGS.freeWorkout.minsPerSession, language)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Wizard Navigation Footer */}
          <div
            className="pt-5 border-t flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-color)' }}
          >
            {wizardStep > 1 ? (
              <button
                type="button"
                onClick={() => setWizardStep((s) => (s - 1) as 1 | 2 | 3)}
                className="px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              >
                <PrevIcon className="w-4 h-4" />
                <span>{tText(UI_STRINGS.freeWorkout.prevStep, language)}</span>
              </button>
            ) : (
              <div />
            )}

            {wizardStep < 3 ? (
              <button
                type="button"
                onClick={() => setWizardStep((s) => (s + 1) as 1 | 2 | 3)}
                className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--peach)',
                  color: 'var(--on-peach)',
                }}
              >
                <span>{tText(UI_STRINGS.freeWorkout.nextStep, language)}</span>
                <NextIcon className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGeneratePlan}
                className="px-6 py-3.5 rounded-2xl text-sm font-semibold flex items-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: 'var(--peach)',
                  color: 'var(--on-peach)',
                }}
              >
                <Sparkles className="w-4 h-4" />
                <span>{tText(UI_STRINGS.freeWorkout.generatePlanNow, language)}</span>
              </button>
            )}
          </div>
        </section>
      )}

      {/* ==================== SUB-VIEW 2: PERSONALIZED WEEKLY PLAN ==================== */}
      {subView === 'plan' && (
        <div className="space-y-6">
          {!plan ? (
            /* Clean 3-Pillar Feature Overview before first plan generation (no duplicated hero title) */
            <section
              className="rounded-3xl border p-6 sm:p-8 space-y-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    num: 1,
                    title: {
                      en: 'Matched to Your Equipment',
                      ar: 'متوافق مع معداتك المتوفرة',
                    },
                    desc: {
                      en: 'Choose Dumbbells, Cable Machine, Both together, or Bodyweight—for Home or Gym.',
                      ar: 'اختر الدمبل، أو جهاز الكيبل، أو الدمج بينهما، أو وزن الجسم فقط في المنزل أو النادي.',
                    },
                  },
                  {
                    num: 2,
                    title: {
                      en: 'Smart Weekly Split & Recovery',
                      ar: 'تقسيم أسبوعي ذكي مع الاستشفاء',
                    },
                    desc: {
                      en: 'Automatically balances muscle groups and recovery days around your age, level, and time.',
                      ar: 'يوزع المجموعات العضلية وأيام الراحة تلقائياً بما يناسب عمرك ومستواك ومدة حصتك.',
                    },
                  },
                  {
                    num: 3,
                    title: {
                      en: 'Guided Sessions & Easy Swaps',
                      ar: 'جلسات تفاعلية وتبديل مرن',
                    },
                    desc: {
                      en: 'Track sets and rest timers live, swap any exercise for suitable alternatives, and save progress.',
                      ar: 'تتبّع المجموعات ومؤقت الراحة مباشرة، وبدّل أي تمرين ببديل مناسب مع حفظ خطتك تلقائياً.',
                    },
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.num}
                    className="p-5 rounded-2xl border space-y-2"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-color)',
                    }}
                  >
                    <span
                      className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold tabular-nums"
                      style={{
                        backgroundColor: 'var(--terracotta)',
                        color: 'var(--on-terracotta)',
                      }}
                    >
                      {formatNumber(pillar.num, language)}
                    </span>
                    <h3 className="text-base font-bold font-display pt-1">
                      {tText(pillar.title, language)}
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {tText(pillar.desc, language)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setWizardStep(1);
                    setSubView('builder');
                  }}
                  className="px-6 py-3.5 rounded-2xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--peach)',
                    color: 'var(--on-peach)',
                  }}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{tText(UI_STRINGS.freeWorkout.createPlanBtn, language)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubView('library')}
                  className="px-5 py-3.5 rounded-2xl text-sm font-semibold border inline-flex items-center gap-2 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <BookOpen className="w-4 h-4" style={{ color: 'var(--terracotta)' }} />
                  <span>{tText(UI_STRINGS.freeWorkout.tabLibrary, language)}</span>
                </button>
              </div>
            </section>
          ) : (
            <>
              {/* Split Overview + Weekly Progress + Safety Note */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div
                  className="lg:col-span-8 p-5 sm:p-6 rounded-3xl border space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className="px-2.5 py-0.5 rounded-full font-semibold"
                      style={{
                        backgroundColor: 'var(--terracotta)',
                        color: 'var(--on-terracotta)',
                      }}
                    >
                      {tText(UI_STRINGS.freeWorkout.yourSplitLabel, language)}
                    </span>
                    <span
                      className="px-2.5 py-0.5 rounded-full border"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tText(
                        plan.answers.location === 'gym'
                          ? UI_STRINGS.freeWorkout.locGym
                          : UI_STRINGS.freeWorkout.locHome,
                        language
                      )}{' '}
                      ·{' '}
                      {tText(
                        plan.answers.equipment === 'dumbbells'
                          ? UI_STRINGS.freeWorkout.eqDumbbells
                          : plan.answers.equipment === 'cables'
                          ? UI_STRINGS.freeWorkout.eqCables
                          : plan.answers.equipment === 'both'
                          ? UI_STRINGS.freeWorkout.eqBoth
                          : UI_STRINGS.freeWorkout.eqBodyweight,
                        language
                      )}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold font-display">
                    {tText(plan.splitName, language)}
                  </h2>
                  <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {tText(plan.splitSummary, language)}
                  </p>

                  {/* Safety Reminder */}
                  <div
                    className="p-3 rounded-2xl border flex items-start gap-2.5 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <ShieldCheck
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: 'var(--terracotta)' }}
                    />
                    <span>{tText(plan.safetyNote, language)}</span>
                  </div>
                </div>

                {/* Weekly Progress & Upcoming Recovery Days Card */}
                <div
                  className="lg:col-span-4 p-5 sm:p-6 rounded-3xl border flex flex-col justify-between gap-4"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {tText(UI_STRINGS.freeWorkout.weeklyProgressLabel, language)}
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold tabular-nums mt-1">
                      {language === 'ar'
                        ? `${formatNumber(completedCountThisWeek, 'ar')} من ${formatNumber(totalWorkoutDays, 'ar')}`
                        : `${formatNumber(completedCountThisWeek, 'en')} / ${formatNumber(totalWorkoutDays, 'en')}`}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {tText(UI_STRINGS.freeWorkout.completedWorkoutsCount, language)}
                    </div>
                    <div
                      className="h-2 rounded-full overflow-hidden mt-3"
                      style={{ backgroundColor: 'var(--bg-subtle)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${weeklyPlanPct}%`,
                          backgroundColor: 'var(--peach)',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div
                      className="text-[11px] font-semibold mb-1.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {tText(UI_STRINGS.freeWorkout.upcomingRestDays, language)}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {orderedPlanDays
                        .filter((d) => d.isRestDay)
                        .map((rd) => {
                          const wdInfo = UI_STRINGS.weekdays[rd.weekday];
                          return (
                            <span
                              key={rd.weekday}
                              className="px-2.5 py-1 rounded-lg text-xs font-medium border"
                              style={{
                                backgroundColor: 'var(--bg-subtle)',
                                borderColor: 'var(--border-color)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              {language === 'ar' ? wdInfo.ar : wdInfo.en}
                            </span>
                          );
                        })}
                    </div>
                  </div>
                </div>
              </div>

              {/* 7-Day Interactive Weekly Schedule Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                {orderedPlanDays.map((day) => {
                  const wd = UI_STRINGS.weekdays[day.weekday];
                  const isSelected = activeDayPlan?.weekday === day.weekday;
                  const isToday = day.weekday === todayWeekday;
                  const done = isDayCompletedThisWeek(day.weekday);

                  return (
                    <button
                      key={day.weekday}
                      type="button"
                      onClick={() => setSelectedWeekday(day.weekday)}
                      className="p-3.5 rounded-2xl border text-start transition-all cursor-pointer flex flex-col justify-between gap-2"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--terracotta)'
                          : day.isRestDay
                          ? 'var(--bg-primary)'
                          : 'var(--bg-surface)',
                        borderColor: isSelected
                          ? 'var(--terracotta)'
                          : isToday
                          ? 'var(--peach)'
                          : 'var(--border-color)',
                        color: isSelected
                          ? 'var(--on-terracotta)'
                          : 'var(--text-primary)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold">
                          {language === 'ar' ? wd.ar : wd.en}
                        </span>
                        {done ? (
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{
                              color: isSelected ? '#FAF6F2' : 'var(--peach)',
                            }}
                          />
                        ) : isToday ? (
                          <span
                            className="px-1.5 py-0.5 rounded text-[10px] font-bold"
                            style={{
                              backgroundColor: isSelected
                                ? 'rgba(255,255,255,0.2)'
                                : 'rgba(217, 155, 127, 0.2)',
                              color: isSelected ? '#FAF6F2' : 'var(--peach)',
                            }}
                          >
                            {tText(UI_STRINGS.schedule.todayBadge, language)}
                          </span>
                        ) : null}
                      </div>

                      <div className="space-y-0.5">
                        <div className="text-xs font-semibold line-clamp-1">
                          {tText(day.title, language)}
                        </div>
                        {!day.isRestDay && (
                          <div
                            className="text-[11px] opacity-80 tabular-nums"
                          >
                            {formatNumber(day.exercises.length, language)}{' '}
                            {tText(UI_STRINGS.dashboard.exercisesCount, language)}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Day Detail Panel */}
              {activeDayPlan && (
                <div className="space-y-4 animate-panel-enter" key={activeDayPlan.weekday}>
                  {activeDayPlan.isRestDay ? (
                    <div
                      className="p-6 sm:p-8 rounded-3xl border text-center space-y-3"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <span
                        className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--peach)',
                        }}
                      >
                        {language === 'ar'
                          ? UI_STRINGS.weekdays[activeDayPlan.weekday].ar
                          : UI_STRINGS.weekdays[activeDayPlan.weekday].en}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold font-display">
                        {tText(UI_STRINGS.freeWorkout.restDayCardTitle, language)}
                      </h3>
                      <p
                        className="text-xs sm:text-sm max-w-xl mx-auto leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {tText(UI_STRINGS.freeWorkout.restDayCardDesc, language)}
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Day Action Header */}
                      <div
                        className="p-5 sm:p-6 rounded-3xl border flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-color)',
                          boxShadow: 'var(--shadow-card)',
                        }}
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span
                              className="px-3 py-1 rounded-full font-semibold"
                              style={{
                                backgroundColor: 'var(--terracotta)',
                                color: 'var(--on-terracotta)',
                              }}
                            >
                              {language === 'ar'
                                ? UI_STRINGS.weekdays[activeDayPlan.weekday].ar
                                : UI_STRINGS.weekdays[activeDayPlan.weekday].en}
                            </span>

                            <span
                              className="inline-flex items-center gap-1"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              <Clock className="w-3.5 h-3.5" />
                              {formatNumber(activeDayPlan.exercises.length, language)}{' '}
                              {tText(UI_STRINGS.dashboard.exercisesCount, language)} ·{' '}
                              {formatNumber(activeDayPlan.estimatedMinutes, language)}{' '}
                              {tText(UI_STRINGS.dashboard.minutesEst, language)}
                            </span>

                            <span
                              className="inline-flex items-center gap-1 font-semibold"
                              style={{ color: 'var(--peach)' }}
                            >
                              <Flame className="w-3.5 h-3.5" />
                              <span>
                                {language === 'ar' ? '\u061C≈ ' : '~'}
                                {formatNumber(
                                  estimateSessionCalories(
                                    activeDayPlan.primaryMuscleGroup,
                                    activeDayPlan.estimatedMinutes,
                                    answers.weightKg || profile.bodyWeightKg || 75,
                                    profile.dumbbellWeightKg
                                  ),
                                  language
                                )}{' '}
                                {tText(UI_STRINGS.dashboard.kcalUnit, language)}
                              </span>
                            </span>
                          </div>

                          <h3 className="text-2xl sm:text-3xl font-bold font-display">
                            {tText(activeDayPlan.title, language)}
                          </h3>
                          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {tText(activeDayPlan.subtitle, language)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => toggleDayCompletedManual(activeDayPlan)}
                            className="px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold border inline-flex items-center gap-2 cursor-pointer"
                            style={{
                              backgroundColor: isDayCompletedThisWeek(activeDayPlan.weekday)
                                ? 'rgba(165, 111, 99, 0.18)'
                                : 'var(--bg-subtle)',
                              borderColor: isDayCompletedThisWeek(activeDayPlan.weekday)
                                ? 'var(--terracotta)'
                                : 'var(--border-color)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <CheckCircle2
                              className="w-4 h-4"
                              style={{ color: 'var(--terracotta)' }}
                            />
                            <span>
                              {tText(
                                isDayCompletedThisWeek(activeDayPlan.weekday)
                                  ? UI_STRINGS.freeWorkout.dayCompletedBadge
                                  : UI_STRINGS.freeWorkout.markDayCompleted,
                                language
                              )}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => startDayGuidedSession(activeDayPlan)}
                            className="px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                            style={{
                              backgroundColor: 'var(--peach)',
                              color: 'var(--on-peach)',
                            }}
                          >
                            <Play className="w-4 h-4 fill-current" />
                            <span>
                              {tText(UI_STRINGS.freeWorkout.startDayWorkout, language)}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Day's Exercise Cards Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                        {activeDayPlan.exercises.map((planned, idx) => {
                          const ex = FREE_EXERCISE_BY_ID[planned.exerciseId];
                          if (!ex) return null;
                          return renderExerciseCard(
                            ex,
                            idx,
                            {
                              sets: planned.sets,
                              reps: planned.reps,
                              restSeconds: planned.restSeconds,
                            },
                            () =>
                              setSwapTarget({
                                weekday: activeDayPlan.weekday,
                                slotIndex: idx,
                                currentExerciseId: planned.exerciseId,
                              })
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ==================== SUB-VIEW 3: COMPREHENSIVE EXERCISE LIBRARY ==================== */}
      {subView === 'library' && (
        <section className="space-y-5 animate-panel-enter">
          {/* Equipment & Muscle Filters */}
          <div
            className="p-4 sm:p-5 rounded-3xl border space-y-4"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'all' as const, label: UI_STRINGS.freeWorkout.filterAllEquipment },
                    { id: 'dumbbell' as const, label: UI_STRINGS.freeWorkout.filterDumbbell },
                    { id: 'cable' as const, label: UI_STRINGS.freeWorkout.filterCable },
                    { id: 'bodyweight' as const, label: UI_STRINGS.freeWorkout.filterBodyweight },
                  ] as const
                ).map((item) => {
                  const active = eqFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setEqFilter(item.id)}
                      className="px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--terracotta)' : 'var(--bg-subtle)',
                        borderColor: active ? 'var(--terracotta)' : 'var(--border-color)',
                        color: active ? 'var(--on-terracotta)' : 'var(--text-primary)',
                      }}
                    >
                      {tText(item.label, language)}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-semibold tabular-nums" style={{ color: 'var(--text-muted)' }}>
                {formatNumber(filteredLibrary.length, language)}{' '}
                {tText(UI_STRINGS.freeWorkout.exercisesFound, language)}
              </span>
            </div>

            {/* 7 Muscle Category Chips */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
              {(
                [
                  { id: 'all' as const, label: UI_STRINGS.freeWorkout.filterAllMuscles },
                  { id: 'chest' as const, label: UI_STRINGS.freeWorkout.muscleChest },
                  { id: 'back' as const, label: UI_STRINGS.freeWorkout.muscleBack },
                  { id: 'shoulders' as const, label: UI_STRINGS.freeWorkout.muscleShoulders },
                  { id: 'biceps' as const, label: UI_STRINGS.freeWorkout.muscleBiceps },
                  { id: 'triceps' as const, label: UI_STRINGS.freeWorkout.muscleTriceps },
                  { id: 'legs' as const, label: UI_STRINGS.freeWorkout.muscleLegs },
                  { id: 'core' as const, label: UI_STRINGS.freeWorkout.muscleCore },
                ] as const
              ).map((mc) => {
                const active = muscleFilter === mc.id;
                return (
                  <button
                    key={mc.id}
                    type="button"
                    onClick={() => setMuscleFilter(mc.id)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? 'rgba(217, 155, 127, 0.22)'
                        : 'var(--bg-primary)',
                      borderColor: active ? 'var(--peach)' : 'var(--border-color)',
                      color: active ? 'var(--peach)' : 'var(--text-secondary)',
                    }}
                  >
                    {tText(mc.label, language)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filteredLibrary.map((ex, idx) => renderExerciseCard(ex, idx))}
          </div>
        </section>
      )}

      {/* ==================== EXERCISE SWAP MODAL ==================== */}
      {swapTarget && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          style={{ backgroundColor: 'rgba(11, 37, 50, 0.76)' }}
          onClick={() => setSwapTarget(null)}
        >
          <div
            className="w-full sm:max-w-2xl max-h-[88dvh] rounded-t-3xl sm:rounded-3xl border overflow-y-auto animate-panel-enter"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-elevated)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 border-b"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-color)',
              }}
            >
              <h3 className="text-base sm:text-lg font-bold font-display">
                {tText(UI_STRINGS.freeWorkout.chooseAlternative, language)}
              </h3>
              <button
                type="button"
                onClick={() => setSwapTarget(null)}
                className="w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3">
              {swapAlternatives.length === 0 ? (
                <p className="text-sm text-center py-6" style={{ color: 'var(--text-secondary)' }}>
                  {tText(UI_STRINGS.freeWorkout.noAlternatives, language)}
                </p>
              ) : (
                swapAlternatives.map((alt) => (
                  <button
                    key={alt.id}
                    type="button"
                    onClick={() => handleConfirmSwap(alt)}
                    className="w-full p-3.5 rounded-2xl border flex items-center gap-4 text-start transition-colors cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-color)',
                    }}
                  >
                    <div
                      className="w-16 h-16 rounded-xl border p-1.5 shrink-0 flex items-center justify-center"
                      style={{
                        backgroundColor: 'var(--bg-gif-stage)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <img
                        src={alt.gifUrl}
                        alt={tText(alt.name, language)}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold font-display truncate">
                        {tText(alt.name, language)}
                      </div>
                      <div className="text-xs truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        {tText(FREE_EQUIPMENT_LABELS[alt.equipmentCategory], language)} ·{' '}
                        {tText(FREE_MUSCLE_LABELS[alt.subMuscle], language)}
                      </div>
                    </div>
                    <span
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0"
                      style={{
                        backgroundColor: 'var(--peach)',
                        color: 'var(--on-peach)',
                      }}
                    >
                      {tText(UI_STRINGS.freeWorkout.swapExercise, language)}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
