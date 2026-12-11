import React from 'react';
import {
  Play,
  Pause,
  Check,
  Plus,
  Minus,
  SkipForward,
  CheckCircle2,
  X,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { EXERCISES, MUSCLE_GROUPS } from '../data/exercises';
import { FREE_EXERCISES } from '../data/freeWorkoutLibrary';
import { UI_STRINGS, formatClock, formatNumber, tText } from '../data/translations';
import { useFitness } from '../store/FitnessContext';

export const LiveWorkoutPlayer: React.FC = () => {
  const {
    language,
    activeSession,
    toggleSessionPause,
    setSessionExerciseIndex,
    updateSetValue,
    completeSet,
    adjustRestTimer,
    skipRestTimer,
    finishActiveSession,
    cancelActiveSession,
  } = useFitness();

  if (!activeSession) return null;

  const isRtl = language === 'ar';
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const currentExerciseId = activeSession.exerciseIds[activeSession.currentIndex];
  const exercise =
    EXERCISES.find((e) => e.id === currentExerciseId) ??
    FREE_EXERCISES.find((e) => e.id === currentExerciseId) ??
    EXERCISES[0];
  const muscleMeta = MUSCLE_GROUPS[activeSession.muscleGroup];
  const sets = activeSession.setsByExercise[exercise.id] ?? [];

  const totalSetsCount = Object.values(activeSession.setsByExercise).reduce(
    (sum, arr) => sum + arr.length,
    0
  );
  const completedSetsCount = Object.values(activeSession.setsByExercise).reduce(
    (sum, arr) => sum + arr.filter((s) => s.completed).length,
    0
  );
  const progressPct =
    totalSetsCount > 0 ? Math.round((completedSetsCount / totalSetsCount) * 100) : 0;

  const restPct =
    activeSession.restTotal > 0
      ? Math.min(100, Math.round((activeSession.restRemaining / activeSession.restTotal) * 100))
      : 0;

  const steps = language === 'ar' ? exercise.steps.ar : exercise.steps.en;
  const safety = language === 'ar' ? exercise.safetyTips.ar : exercise.safetyTips.en;

  return (
    <section className="space-y-5 animate-panel-enter">
      {/* Top Session Control Header */}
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
              <span className="text-xs font-semibold uppercase" style={{ color: 'var(--terracotta)' }}>
                {tText(UI_STRINGS.workout.liveSessionActive, language)}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display mt-1">
              {tText(muscleMeta.workoutTitle, language)}
            </h2>
          </div>

          {/* Stopwatch + Pause + Exit */}
          <div className="flex items-center gap-2">
            <div
              className="px-3.5 py-2 rounded-xl border font-display font-bold text-base tabular-nums"
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-color)',
                color: 'var(--peach)',
              }}
            >
              {formatClock(activeSession.elapsedSeconds)}
            </div>

            <button
              type="button"
              onClick={toggleSessionPause}
              className="p-2.5 rounded-xl border cursor-pointer"
              title={tText(
                activeSession.isPaused ? UI_STRINGS.workout.resume : UI_STRINGS.workout.pause,
                language
              )}
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              {activeSession.isPaused ? (
                <Play className="w-4 h-4 fill-current" />
              ) : (
                <Pause className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={cancelActiveSession}
              aria-label="Exit session"
              className="p-2.5 rounded-xl border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-muted)',
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Overall Session Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
            <span>
              {formatNumber(completedSetsCount, language)} / {formatNumber(totalSetsCount, language)}{' '}
              {tText(UI_STRINGS.workout.sets, language)}
            </span>
            <span className="font-semibold tabular-nums">{formatNumber(progressPct, language)}%</span>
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
        </div>

        {/* Exercise Stepper Tabs */}
        {activeSession.exerciseIds.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pt-1">
            {activeSession.exerciseIds.map((id, i) => {
              const exItem = EXERCISES.find((e) => e.id === id);
              if (!exItem) return null;
              const isCurrent = i === activeSession.currentIndex;
              const exSets = activeSession.setsByExercise[id] ?? [];
              const allDone = exSets.length > 0 && exSets.every((s) => s.completed);

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSessionExerciseIndex(i)}
                  className="px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 shrink-0 cursor-pointer transition-all"
                  style={{
                    backgroundColor: isCurrent
                      ? 'var(--terracotta)'
                      : allDone
                      ? 'rgba(165, 111, 99, 0.16)'
                      : 'var(--bg-subtle)',
                    borderColor: isCurrent ? 'var(--terracotta)' : 'var(--border-color)',
                    color: isCurrent ? 'var(--on-terracotta)' : 'var(--text-primary)',
                  }}
                >
                  <span className="tabular-nums">0{i + 1}</span>
                  <span className="max-w-[140px] truncate">{tText(exItem.name, language)}</span>
                  {allDone && <Check className="w-3.5 h-3.5" style={{ color: '#D99B7F' }} />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Active Rest Interval Banner (When Rest Timer > 0) */}
      {activeSession.restRemaining > 0 && (
        <div
          className="p-4 sm:p-5 rounded-3xl border flex flex-wrap items-center justify-between gap-4 animate-panel-enter"
          style={{
            backgroundColor: '#0F3040',
            borderColor: '#D99B7F',
            color: '#F6F1EC',
          }}
        >
          <div className="flex items-center gap-4">
            {/* Sculpted Radial SVG Rest Ring */}
            <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  fill="none"
                  stroke="rgba(217, 155, 127, 0.2)"
                  strokeWidth="4"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  fill="none"
                  stroke="#D99B7F"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 24}
                  strokeDashoffset={(2 * Math.PI * 24 * (100 - restPct)) / 100}
                  className="transition-all duration-500"
                />
              </svg>
              <span className="absolute text-xs font-bold tabular-nums text-[#D99B7F]">
                {activeSession.restRemaining}s
              </span>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#D99B7F]">
                {tText(UI_STRINGS.workout.restTimerTitle, language)}
              </div>
              <div className="text-lg font-bold font-display tabular-nums">
                {formatClock(activeSession.restRemaining)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => adjustRestTimer(-15)}
              className="px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
              style={{
                backgroundColor: 'rgba(70, 72, 88, 0.5)',
                borderColor: 'rgba(217, 155, 127, 0.25)',
                color: '#F6F1EC',
              }}
            >
              {tText(UI_STRINGS.workout.sub15s, language)}
            </button>
            <button
              type="button"
              onClick={() => adjustRestTimer(15)}
              className="px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer"
              style={{
                backgroundColor: 'rgba(70, 72, 88, 0.5)',
                borderColor: 'rgba(217, 155, 127, 0.25)',
                color: '#F6F1EC',
              }}
            >
              {tText(UI_STRINGS.workout.add15s, language)}
            </button>
            <button
              type="button"
              onClick={skipRestTimer}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: '#D99B7F',
                color: '#0F3040',
              }}
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span>{tText(UI_STRINGS.workout.skipRest, language)}</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Split: Movement Demonstration + Interactive Set/Rep Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Exercise Visual & Form Steps (5 cols) */}
        <div
          className="lg:col-span-5 p-5 rounded-3xl border space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div
            className="rounded-2xl border p-4 aspect-square max-h-[260px] mx-auto flex items-center justify-center"
            style={{
              backgroundColor: 'var(--bg-gif-stage)',
              borderColor: 'var(--border-color)',
            }}
          >
            <img
              src={exercise.gifUrl}
              alt={tText(exercise.name, language)}
              className="w-full h-full object-contain"
            />
          </div>

          <div>
            <h3 className="text-lg font-bold font-display">{tText(exercise.name, language)}</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {language === 'ar' ? exercise.name.en : exercise.name.ar}
            </p>
            <p className="text-xs leading-relaxed mt-2" style={{ color: 'var(--text-secondary)' }}>
              {tText(exercise.summary, language)}
            </p>
          </div>

          <div className="space-y-2 pt-1">
            <div className="text-xs font-bold" style={{ color: 'var(--terracotta)' }}>
              {tText(UI_STRINGS.workout.stepByStep, language)}
            </div>
            <ol className="space-y-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {steps.map((st, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold tabular-nums" style={{ color: 'var(--peach)' }}>
                    {formatNumber(idx + 1, language)}.
                  </span>
                  <span className="leading-relaxed">{st}</span>
                </li>
              ))}
            </ol>
          </div>

          <div
            className="p-3 rounded-xl border text-xs flex items-start gap-2"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-secondary)',
            }}
          >
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--terracotta)' }} />
            <span>{safety[0]}</span>
          </div>
        </div>

        {/* Right: Interactive Set Logger & Session Navigation (7 cols) */}
        <div
          className="lg:col-span-7 p-5 sm:p-6 rounded-3xl border flex flex-col justify-between gap-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold font-display">
                {tText(UI_STRINGS.workout.sets, language)} &amp;{' '}
                {tText(UI_STRINGS.workout.reps, language)}
              </h3>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {tText(exercise.reps, language)} · {tText(UI_STRINGS.workout.rest, language)}{' '}
                {exercise.restSeconds}
                {tText(UI_STRINGS.workout.secondsShort, language)}
              </span>
            </div>

            {/* Set Rows */}
            <div className="space-y-3">
              {sets.map((setItem, sIdx) => (
                <div
                  key={setItem.setNumber}
                  className="p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3 transition-all"
                  style={{
                    backgroundColor: setItem.completed
                      ? 'rgba(165, 111, 99, 0.14)'
                      : 'var(--bg-primary)',
                    borderColor: setItem.completed ? 'var(--terracotta)' : 'var(--border-color)',
                  }}
                >
                  {/* Set Badge */}
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold tabular-nums"
                      style={{
                        backgroundColor: setItem.completed
                          ? 'var(--terracotta)'
                          : 'var(--bg-subtle)',
                        color: setItem.completed
                          ? 'var(--on-terracotta)'
                          : 'var(--text-primary)',
                      }}
                    >
                      {formatNumber(setItem.setNumber, language)}
                    </span>
                    <span className="text-xs font-semibold">
                      {tText(UI_STRINGS.workout.setNumber, language)}{' '}
                      {formatNumber(setItem.setNumber, language)}
                    </span>
                  </div>

                  {/* Weight & Reps Steppers */}
                  <div className="flex items-center gap-3">
                    {/* Dumbbell Weight Stepper */}
                    <div
                      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-xl border"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          updateSetValue(exercise.id, sIdx, {
                            weightKg: Math.max(0, setItem.weightKg - 1),
                          })
                        }
                        className="w-6 h-6 rounded-lg flex items-center justify-center cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                        aria-label="Decrease weight"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold tabular-nums min-w-[42px] text-center">
                        {formatNumber(setItem.weightKg, language)}{' '}
                        {tText(UI_STRINGS.workout.weightKg, language)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSetValue(exercise.id, sIdx, {
                            weightKg: setItem.weightKg + 1,
                          })
                        }
                        className="w-6 h-6 rounded-lg flex items-center justify-center cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                        aria-label="Increase weight"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Repetitions Stepper */}
                    <div
                      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-xl border"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          updateSetValue(exercise.id, sIdx, {
                            reps: Math.max(1, setItem.reps - 1),
                          })
                        }
                        className="w-6 h-6 rounded-lg flex items-center justify-center cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                        aria-label="Decrease reps"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold tabular-nums min-w-[46px] text-center">
                        {formatNumber(setItem.reps, language)}{' '}
                        {language === 'ar' ? 'عدّة' : 'reps'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSetValue(exercise.id, sIdx, {
                            reps: setItem.reps + 1,
                          })
                        }
                        className="w-6 h-6 rounded-lg flex items-center justify-center cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-subtle)' }}
                        aria-label="Increase reps"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Complete Set Button */}
                  <button
                    type="button"
                    onClick={() => completeSet(exercise.id, sIdx)}
                    className="w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                    style={{
                      backgroundColor: setItem.completed ? 'var(--terracotta)' : 'var(--peach)',
                      color: setItem.completed ? 'var(--on-terracotta)' : 'var(--on-peach)',
                    }}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {tText(
                        setItem.completed
                          ? UI_STRINGS.workout.setLogged
                          : UI_STRINGS.workout.completeSet,
                        language
                      )}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Prev / Next Exercise + Finish Session Footer */}
          <div
            className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <div className="flex items-center gap-2">
              {activeSession.exerciseIds.length > 1 && (
                <>
                  <button
                    type="button"
                    disabled={activeSession.currentIndex === 0}
                    onClick={() => setSessionExerciseIndex(activeSession.currentIndex - 1)}
                    className="px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <PrevIcon className="w-4 h-4" />
                    <span>{tText(UI_STRINGS.workout.prevExercise, language)}</span>
                  </button>

                  {activeSession.currentIndex < activeSession.exerciseIds.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setSessionExerciseIndex(activeSession.currentIndex + 1)}
                      className="px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1 cursor-pointer"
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
                </>
              )}
            </div>

            <button
              type="button"
              onClick={finishActiveSession}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              style={{
                backgroundColor: 'var(--terracotta)',
                color: 'var(--on-terracotta)',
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
};
