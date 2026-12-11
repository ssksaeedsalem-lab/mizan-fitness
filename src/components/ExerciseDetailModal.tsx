import React, { useEffect, useState } from 'react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  ShieldCheck,
  Dumbbell,
  Repeat,
  Timer,
  Gauge,
} from 'lucide-react';
import { useFitness } from '../store/FitnessContext';
import { UI_STRINGS, formatClock, formatNumber, tText } from '../data/translations';
import { playSoftChime } from '../utils/sound';

export const ExerciseDetailModal: React.FC = () => {
  const {
    language,
    inspectedExercise,
    setInspectedExercise,
    startSingleExerciseWorkout,
    profile,
  } = useFitness();

  // Built-in quick interactive countdown/rest timer inside the exercise detail panel
  const [timerMode, setTimerMode] = useState<'work' | 'rest'>('work');
  const [secondsLeft, setSecondsLeft] = useState<number>(45);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    if (inspectedExercise) {
      setTimerMode('work');
      setSecondsLeft(45);
      setRunning(false);
    }
  }, [inspectedExercise]);

  useEffect(() => {
    if (!running || !inspectedExercise) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (profile.soundEnabled) playSoftChime('restDone');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, inspectedExercise, profile.soundEnabled]);

  useEffect(() => {
    if (!inspectedExercise) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedExercise(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inspectedExercise, setInspectedExercise]);

  if (!inspectedExercise) return null;

  const ex = inspectedExercise;
  const secondaryLangName = language === 'ar' ? ex.name.en : ex.name.ar;
  const steps = language === 'ar' ? ex.steps.ar : ex.steps.en;
  const tips = language === 'ar' ? ex.safetyTips.ar : ex.safetyTips.en;
  const muscles = language === 'ar' ? ex.targetMuscles.ar : ex.targetMuscles.en;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
      style={{ backgroundColor: 'rgba(11, 37, 50, 0.76)' }}
      onClick={() => setInspectedExercise(null)}
      role="dialog"
      aria-modal="true"
      aria-label={tText(ex.name, language)}
    >
      <div
        className="w-full sm:max-w-3xl max-h-[94dvh] sm:max-h-[90dvh] rounded-t-3xl sm:rounded-3xl border overflow-y-auto animate-panel-enter"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-elevated)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 border-b backdrop-blur-md"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold font-display truncate">
              {tText(ex.name, language)}
            </h2>
            <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {secondaryLangName}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInspectedExercise(null)}
            aria-label={tText(UI_STRINGS.workout.close, language)}
            className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Top Split: Animated Demonstration GIF + Key Prescription Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* Movement Demonstration GIF */}
            <div
              className="md:col-span-5 rounded-2xl border p-4 flex items-center justify-center aspect-square max-h-[260px] mx-auto w-full"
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

            {/* Summary, Muscles & Prescription Grid */}
            <div className="md:col-span-7 space-y-4">
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {tText(ex.summary, language)}
              </p>

              {/* Targeted Muscles Chips */}
              <div>
                <div
                  className="text-[11px] font-semibold uppercase mb-1.5"
                  style={{ color: 'var(--terracotta)' }}
                >
                  {tText(UI_STRINGS.workout.targetedMuscles, language)}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {muscles.map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium border"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4-Box Prescription */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div
                  className="p-3 rounded-xl border"
                  style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
                >
                  <div className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    <Repeat className="w-3.5 h-3.5" style={{ color: 'var(--terracotta)' }} />
                    <span>{tText(UI_STRINGS.workout.sets, language)}</span>
                  </div>
                  <div className="text-base font-bold mt-1 tabular-nums">
                    {formatNumber(ex.sets, language)}
                  </div>
                </div>

                <div
                  className="p-3 rounded-xl border"
                  style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
                >
                  <div className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    <Dumbbell className="w-3.5 h-3.5" style={{ color: 'var(--peach)' }} />
                    <span>{tText(UI_STRINGS.workout.reps, language)}</span>
                  </div>
                  <div className="text-sm font-bold mt-1">{tText(ex.reps, language)}</div>
                </div>

                <div
                  className="p-3 rounded-xl border"
                  style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
                >
                  <div className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    <Timer className="w-3.5 h-3.5" style={{ color: 'var(--terracotta)' }} />
                    <span>{tText(UI_STRINGS.workout.rest, language)}</span>
                  </div>
                  <div className="text-base font-bold mt-1 tabular-nums">
                    {formatNumber(ex.restSeconds, language)}
                    {tText(UI_STRINGS.workout.secondsShort, language)}
                  </div>
                </div>

                <div
                  className="p-3 rounded-xl border"
                  style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
                >
                  <div className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    <Gauge className="w-3.5 h-3.5" style={{ color: 'var(--peach)' }} />
                    <span>{tText(UI_STRINGS.workout.difficulty, language)}</span>
                  </div>
                  <div className="text-sm font-bold mt-1">
                    {tText(
                      ex.difficulty === 'beginner'
                        ? UI_STRINGS.workout.beginner
                        : ex.difficulty === 'advanced'
                        ? UI_STRINGS.workout.advanced
                        : UI_STRINGS.workout.moderate,
                      language
                    )}
                  </div>
                </div>
              </div>

              {/* Equipment Note */}
              <div
                className="text-xs px-3 py-2 rounded-xl border flex items-center gap-2"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Dumbbell className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--peach)' }} />
                <span>{tText(ex.equipmentNote, language)}</span>
              </div>
            </div>
          </div>

          {/* Interactive Built-In Workout & Rest Timer Strip */}
          <div
            className="p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-4"
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-bold text-lg tabular-nums border"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--terracotta)',
                  color: 'var(--peach)',
                }}
              >
                {formatClock(secondsLeft)}
              </div>
              <div>
                <div className="text-xs font-semibold" style={{ color: 'var(--terracotta)' }}>
                  {tText(UI_STRINGS.workout.activeTimer, language)}
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTimerMode('work');
                      setSecondsLeft(45);
                      setRunning(false);
                    }}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: timerMode === 'work' ? 'var(--terracotta)' : 'var(--bg-subtle)',
                      color: timerMode === 'work' ? 'var(--on-terracotta)' : 'var(--text-secondary)',
                    }}
                  >
                    45{tText(UI_STRINGS.workout.secondsShort, language)}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerMode('rest');
                      setSecondsLeft(ex.restSeconds);
                      setRunning(false);
                    }}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: timerMode === 'rest' ? 'var(--terracotta)' : 'var(--bg-subtle)',
                      color: timerMode === 'rest' ? 'var(--on-terracotta)' : 'var(--text-secondary)',
                    }}
                  >
                    {tText(UI_STRINGS.workout.rest, language)} ({ex.restSeconds}
                    {tText(UI_STRINGS.workout.secondsShort, language)})
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: running ? 'var(--terracotta)' : 'var(--peach)',
                  color: running ? 'var(--on-terracotta)' : 'var(--on-peach)',
                }}
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>
                  {tText(
                    running ? UI_STRINGS.workout.pause : UI_STRINGS.workout.resume,
                    language
                  )}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(timerMode === 'work' ? 45 : ex.restSeconds);
                }}
                aria-label={tText(UI_STRINGS.workout.reset, language)}
                className="p-2.5 rounded-xl border cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Numbered Step-by-Step Instructions */}
          <div>
            <h3 className="text-sm font-bold font-display mb-3">
              {tText(UI_STRINGS.workout.stepByStep, language)}
            </h3>
            <ol className="space-y-2.5">
              {steps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <span
                    className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 tabular-nums"
                    style={{
                      backgroundColor: 'var(--terracotta)',
                      color: 'var(--on-terracotta)',
                    }}
                  >
                    {formatNumber(i + 1, language)}
                  </span>
                  <span className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Optional Correct Movement Technique & Common Mistakes (Free Workout Library) */}
          {ex.techniqueNote && (
            <div
              className="p-4 rounded-2xl border space-y-1.5"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
              }}
            >
              <div className="text-xs font-bold" style={{ color: 'var(--peach)' }}>
                {tText(UI_STRINGS.workout.techniqueTitle, language)}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {tText(ex.techniqueNote, language)}
              </p>
            </div>
          )}

          {ex.commonMistakes && (
            <div
              className="p-4 rounded-2xl border space-y-2"
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-color)',
              }}
            >
              <div className="text-xs font-bold" style={{ color: 'var(--terracotta)' }}>
                {tText(UI_STRINGS.workout.commonMistakesTitle, language)}
              </div>
              <ul
                className="space-y-1.5 ps-5 list-disc text-xs sm:text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                {(language === 'ar' ? ex.commonMistakes.ar : ex.commonMistakes.en).map(
                  (mistake, mIdx) => (
                    <li key={mIdx} className="leading-relaxed">
                      {mistake}
                    </li>
                  )
                )}
              </ul>
            </div>
          )}

          {/* Safety & Form Tips */}
          <div
            className="p-4 rounded-2xl border space-y-2"
            style={{
              backgroundColor: 'rgba(165, 111, 99, 0.10)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--peach)' }}>
              <ShieldCheck className="w-4 h-4" style={{ color: 'var(--terracotta)' }} />
              <span style={{ color: 'var(--text-primary)' }}>
                {tText(UI_STRINGS.workout.safetyAndForm, language)}
              </span>
            </div>
            <ul className="space-y-1.5 ps-5 list-disc text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              {tips.map((tip, idx) => (
                <li key={idx} className="leading-relaxed">
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Full Interactive Session Launch */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => startSingleExerciseWorkout(ex)}
              className="flex-1 py-3.5 px-5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-[0.99]"
              style={{
                backgroundColor: 'var(--peach)',
                color: 'var(--on-peach)',
              }}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{tText(UI_STRINGS.workout.startExercise, language)}</span>
            </button>
            <button
              type="button"
              onClick={() => setInspectedExercise(null)}
              className="py-3.5 px-5 rounded-2xl font-semibold text-sm border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              {tText(UI_STRINGS.workout.close, language)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
