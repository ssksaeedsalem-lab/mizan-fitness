import React from 'react';
import { Award, CheckCircle2, Flame, Clock, Repeat, Dumbbell } from 'lucide-react';
import { ACHIEVEMENTS, COMPLETION_MESSAGES, MUSCLE_GROUPS } from '../data/exercises';
import { UI_STRINGS, formatClock, formatNumber, tText } from '../data/translations';
import { useFitness } from '../store/FitnessContext';
import { calculateLoggedWorkoutCalories } from '../utils/calories';

export const CompletionModal: React.FC = () => {
  const { language, celebration, dismissCelebration, streak, profile, setActiveTab } = useFitness();

  if (!celebration) return null;

  const { record, unlockedIds } = celebration;
  const sessionKcal =
    record.caloriesBurned ??
    calculateLoggedWorkoutCalories(
      record.muscleGroup,
      record.durationSeconds,
      record.totalSets,
      profile.bodyWeightKg,
      profile.dumbbellWeightKg
    );
  const muscleMeta = MUSCLE_GROUPS[record.muscleGroup];
  const unlockedItems = ACHIEVEMENTS.filter((a) => unlockedIds.includes(a.id));
  const message =
    COMPLETION_MESSAGES[record.totalReps % COMPLETION_MESSAGES.length] ?? COMPLETION_MESSAGES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(11, 37, 50, 0.82)' }}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg rounded-3xl border p-6 sm:p-8 text-center space-y-6 animate-panel-enter"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        {/* Sculpted Architectural Seal */}
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r="35"
              fill="none"
              stroke="rgba(165, 111, 99, 0.25)"
              strokeWidth="3"
            />
            <circle
              cx="40"
              cy="40"
              r="35"
              fill="none"
              stroke="#D99B7F"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 35}
              strokeDashoffset={0}
            />
          </svg>
          <div
            className="absolute w-14 h-14 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'var(--terracotta)', color: 'var(--on-terracotta)' }}
          >
            <CheckCircle2 className="w-7 h-7" />
          </div>
        </div>

        <div className="space-y-2">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: 'rgba(217, 155, 127, 0.16)',
              color: 'var(--peach)',
            }}
          >
            {tText(UI_STRINGS.completion.badge, language)} ·{' '}
            {tText(muscleMeta.workoutTitle, language)}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display">
            {tText(UI_STRINGS.completion.heading, language)}
          </h2>
          <p className="text-sm leading-relaxed max-w-md mx-auto" style={{ color: 'var(--text-secondary)' }}>
            {tText(message, language)}
          </p>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-start">
          <div
            className="p-3 rounded-2xl border"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
          >
            <Clock className="w-4 h-4 mb-1" style={{ color: 'var(--peach)' }} />
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {tText(UI_STRINGS.completion.duration, language)}
            </div>
            <div className="text-base font-bold tabular-nums mt-0.5">
              {formatClock(record.durationSeconds)}
            </div>
          </div>

          <div
            className="p-3 rounded-2xl border"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
          >
            <Repeat className="w-4 h-4 mb-1" style={{ color: 'var(--terracotta)' }} />
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {tText(UI_STRINGS.completion.setsDone, language)}
            </div>
            <div className="text-base font-bold tabular-nums mt-0.5">
              {formatNumber(record.totalSets, language)}
            </div>
          </div>

          <div
            className="p-3 rounded-2xl border"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
          >
            <Dumbbell className="w-4 h-4 mb-1" style={{ color: 'var(--peach)' }} />
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {tText(UI_STRINGS.completion.caloriesBurned, language)}
            </div>
            <div className="text-base font-bold tabular-nums mt-0.5">
              {formatNumber(sessionKcal, language)}{' '}
              <span className="text-xs font-medium">{tText(UI_STRINGS.dashboard.kcalUnit, language)}</span>
            </div>
          </div>

          <div
            className="p-3 rounded-2xl border"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
          >
            <Flame className="w-4 h-4 mb-1" style={{ color: 'var(--terracotta)' }} />
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {tText(UI_STRINGS.completion.streakNow, language)}
            </div>
            <div className="text-base font-bold tabular-nums mt-0.5">
              {formatNumber(streak, language)}{' '}
              {tText(
                streak === 1 ? UI_STRINGS.dashboard.daySingular : UI_STRINGS.dashboard.daysUnit,
                language
              )}
            </div>
          </div>
        </div>

        {/* Newly Unlocked Achievements Showcase */}
        {unlockedItems.length > 0 && (
          <div
            className="p-4 rounded-2xl border text-start space-y-2"
            style={{
              backgroundColor: 'rgba(165, 111, 99, 0.14)',
              borderColor: 'var(--terracotta)',
            }}
          >
            <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--peach)' }}>
              <Award className="w-4 h-4" />
              <span>{tText(UI_STRINGS.completion.unlockedTitle, language)}</span>
            </div>
            {unlockedItems.map((ach) => (
              <div key={ach.id} className="text-sm font-semibold">
                {tText(ach.title, language)}{' '}
                <span className="font-normal text-xs" style={{ color: 'var(--text-secondary)' }}>
                  — {tText(ach.description, language)}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => {
              dismissCelebration();
              setActiveTab('dashboard');
            }}
            className="flex-1 py-3.5 px-4 rounded-2xl font-semibold text-sm cursor-pointer"
            style={{
              backgroundColor: 'var(--peach)',
              color: 'var(--on-peach)',
            }}
          >
            {tText(UI_STRINGS.completion.returnStudio, language)}
          </button>
          <button
            type="button"
            onClick={() => {
              dismissCelebration();
              setActiveTab('progress');
            }}
            className="flex-1 py-3.5 px-4 rounded-2xl font-semibold text-sm border cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          >
            {tText(UI_STRINGS.completion.viewHistory, language)}
          </button>
        </div>
      </div>
    </div>
  );
};
