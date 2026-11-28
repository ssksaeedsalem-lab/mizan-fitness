import React, { useMemo } from 'react';
import {
  Play,
  Repeat,
  Timer,
  Dumbbell,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
} from 'lucide-react';
import { EXERCISES, MUSCLE_GROUPS, MUSCLE_ORDER } from '../data/exercises';
import { UI_STRINGS, formatNumber, tText } from '../data/translations';
import { useFitness } from '../store/FitnessContext';
import { estimateSessionCalories } from '../utils/calories';
import type { MuscleGroupId } from '../types';

interface TodaysWorkoutSectionProps {
  showMuscleSwitcher?: boolean;
  muscleOverride?: MuscleGroupId;
}

export const TodaysWorkoutSection: React.FC<TodaysWorkoutSectionProps> = ({
  showMuscleSwitcher = false,
  muscleOverride,
}) => {
  const {
    language,
    profile,
    todayMuscle,
    selectedMuscle,
    selectMuscle,
    completedToday,
    startFullWorkout,
    startSingleExerciseWorkout,
    setInspectedExercise,
  } = useFitness();

  const focusMuscle = muscleOverride ?? (showMuscleSwitcher ? selectedMuscle : todayMuscle);
  const meta = MUSCLE_GROUPS[focusMuscle];
  const exercises = useMemo(
    () => EXERCISES.filter((e) => e.muscleGroup === focusMuscle),
    [focusMuscle]
  );

  const isViewingToday = focusMuscle === todayMuscle;

  return (
    <section
      aria-label={tText(UI_STRINGS.dashboard.todaysWorkout, language)}
      className="space-y-5"
    >
      {/* Header Row */}
      <div
        className="p-5 sm:p-6 rounded-3xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: 'var(--terracotta)',
                color: 'var(--on-terracotta)',
              }}
            >
              {isViewingToday
                ? tText(UI_STRINGS.dashboard.todaysWorkout, language)
                : tText(UI_STRINGS.workout.selectedMuscleLabel, language)}
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-secondary)',
              }}
            >
              <Dumbbell className="w-3.5 h-3.5" style={{ color: 'var(--peach)' }} />
              {tText(UI_STRINGS.dashboard.dumbbellsOnly, language)}
            </span>
            <span
              className="inline-flex items-center gap-1 text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              <Clock className="w-3.5 h-3.5" />
              {formatNumber(exercises.length, language)}{' '}
              {tText(UI_STRINGS.dashboard.exercisesCount, language)} ·{' '}
              {formatNumber(meta.estimatedMinutes, language)}{' '}
              {tText(UI_STRINGS.dashboard.minutesEst, language)}
            </span>
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold"
              style={{ color: 'var(--peach)' }}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>
                {language === 'ar' ? '\u061C≈ ' : '~'}
                {formatNumber(
                  estimateSessionCalories(
                    focusMuscle,
                    meta.estimatedMinutes,
                    profile.bodyWeightKg,
                    profile.dumbbellWeightKg
                  ),
                  language
                )}{' '}
                {tText(UI_STRINGS.dashboard.kcalUnit, language)}
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
            <h2 className="text-2xl sm:text-3xl font-bold font-display">
              {tText(meta.workoutTitle, language)}
            </h2>
            <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
              · {language === 'ar' ? meta.workoutTitle.en : meta.workoutTitle.ar}
            </span>
          </div>
          <p className="text-sm max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            {tText(meta.tagline, language)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!isViewingToday && showMuscleSwitcher && (
            <button
              type="button"
              onClick={() => selectMuscle(todayMuscle, false)}
              className="px-4 py-3 rounded-2xl text-xs font-semibold border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              {tText(UI_STRINGS.workout.switchToToday, language)}
            </button>
          )}

          <button
            type="button"
            onClick={() => startFullWorkout(focusMuscle)}
            className="px-5 py-3.5 rounded-2xl font-semibold text-sm flex items-center gap-2 cursor-pointer transition-transform active:scale-[0.99]"
            style={{
              backgroundColor: 'var(--peach)',
              color: 'var(--on-peach)',
            }}
          >
            {completedToday && isViewingToday ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            <span>
              {completedToday && isViewingToday
                ? tText(UI_STRINGS.dashboard.repeatWorkout, language)
                : tText(UI_STRINGS.dashboard.startWorkout, language)}
            </span>
          </button>
        </div>
      </div>

      {/* Optional Muscle Filter Strip on the Dedicated Workout Tab */}
      {showMuscleSwitcher && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {MUSCLE_ORDER.map((mId) => {
            const active = focusMuscle === mId;
            const isTarget = todayMuscle === mId;
            return (
              <button
                key={mId}
                type="button"
                onClick={() => selectMuscle(mId, false)}
                className="px-4 py-2.5 rounded-2xl text-xs font-semibold border shrink-0 transition-all cursor-pointer flex items-center gap-2"
                style={{
                  backgroundColor: active ? 'var(--terracotta)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--terracotta)' : 'var(--border-color)',
                  color: active ? 'var(--on-terracotta)' : 'var(--text-secondary)',
                }}
              >
                {isTarget && (
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: active ? '#D99B7F' : '#A56F63' }}
                  />
                )}
                <span>{tText(MUSCLE_GROUPS[mId].name, language)}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Dumbbell Exercise Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {exercises.map((ex, index) => {
          const secondaryName = language === 'ar' ? ex.name.en : ex.name.ar;
          const targeted = language === 'ar' ? ex.targetMuscles.ar : ex.targetMuscles.en;

          return (
            <article
              key={ex.id}
              className="rounded-3xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Animated Movement Demonstration GIF */}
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
                    0{index + 1}
                  </span>
                </button>

                {/* Card Copy */}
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
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-color)',
                        color:
                          ex.difficulty === 'beginner' ? 'var(--peach)' : 'var(--terracotta)',
                      }}
                    >
                      {tText(
                        ex.difficulty === 'beginner'
                          ? UI_STRINGS.workout.beginner
                          : UI_STRINGS.workout.moderate,
                        language
                      )}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                    {tText(ex.summary, language)}
                  </p>

                  {/* Muscles Targeted Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {targeted.map((m) => (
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

              {/* Bottom Metrics + Action Bar */}
              <div
                className="pt-3.5 border-t flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Repeat className="w-3.5 h-3.5" style={{ color: 'var(--terracotta)' }} />
                    {formatNumber(ex.sets, language)} × {tText(ex.reps, language)}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Timer className="w-3.5 h-3.5" style={{ color: 'var(--peach)' }} />
                    {formatNumber(ex.restSeconds, language)}
                    {tText(UI_STRINGS.workout.secondsShort, language)}
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setInspectedExercise(ex)}
                    className="flex-1 sm:flex-initial px-3 py-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--terracotta)' }} />
                    <span>{tText(UI_STRINGS.workout.inspectExercise, language)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => startSingleExerciseWorkout(ex)}
                    className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--peach)',
                      color: 'var(--on-peach)',
                    }}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{tText(UI_STRINGS.workout.startExercise, language)}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
