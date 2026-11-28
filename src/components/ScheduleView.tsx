import React from 'react';
import { Play, Coffee, Sparkles, Clock } from 'lucide-react';
import { MUSCLE_GROUPS, MUSCLE_ORDER } from '../data/exercises';
import { UI_STRINGS, formatNumber, tText } from '../data/translations';
import { useFitness } from '../store/FitnessContext';
import type { ScheduleTarget, WeekdayIndex } from '../types';

const ORDERED_DAYS: WeekdayIndex[] = [6, 0, 1, 2, 3, 4, 5]; // Saturday -> Friday

export const ScheduleView: React.FC = () => {
  const {
    language,
    schedule,
    updateDaySchedule,
    applySchedulePreset,
    startFullWorkout,
  } = useFitness();

  const todayDow = new Date().getDay() as WeekdayIndex;
  const targetOptions: ScheduleTarget[] = [...MUSCLE_ORDER, 'rest'];

  return (
    <div className="space-y-7 animate-panel-enter">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display">
            {tText(UI_STRINGS.schedule.title, language)}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            {tText(UI_STRINGS.schedule.subtitle, language)}
          </p>
        </div>

        {/* 1-Click Beginner Templates */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold me-1" style={{ color: 'var(--text-muted)' }}>
            {tText(UI_STRINGS.schedule.presetsLabel, language)}:
          </span>
          {(
            [
              { id: '4day', label: UI_STRINGS.schedule.preset4Day },
              { id: '5day', label: UI_STRINGS.schedule.preset5Day },
              { id: '6day', label: UI_STRINGS.schedule.preset6Day },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applySchedulePreset(p.id)}
              className="px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              {tText(p.label, language)}
            </button>
          ))}
        </div>
      </div>

      {/* Hint Banner */}
      <div
        className="p-3.5 rounded-2xl border flex items-center gap-2.5 text-xs"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-secondary)',
        }}
      >
        <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--peach)' }} />
        <span>{tText(UI_STRINGS.schedule.editHint, language)}</span>
      </div>

      {/* 7-Day Schedule Cards */}
      <div className="space-y-3.5">
        {ORDERED_DAYS.map((dow) => {
          const currentTarget = schedule[dow];
          const isToday = dow === todayDow;
          const isRest = currentTarget === 'rest';
          const dayInfo = UI_STRINGS.weekdays[dow];
          const muscleMeta = !isRest ? MUSCLE_GROUPS[currentTarget] : null;

          return (
            <div
              key={dow}
              className="p-4 sm:p-5 rounded-3xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-all"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: isToday ? 'var(--peach)' : 'var(--border-color)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {/* Left: Day Title & Active Assignment */}
              <div className="flex items-start sm:items-center gap-3.5 min-w-[230px]">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-xs shrink-0"
                  style={{
                    backgroundColor: isToday
                      ? 'var(--terracotta)'
                      : isRest
                      ? 'var(--bg-subtle)'
                      : 'rgba(217, 155, 127, 0.16)',
                    color: isToday
                      ? 'var(--on-terracotta)'
                      : isRest
                      ? 'var(--text-muted)'
                      : 'var(--peach)',
                  }}
                >
                  {isRest ? (
                    <Coffee className="w-4 h-4" />
                  ) : (
                    <span>{language === 'ar' ? dayInfo.shortAr : dayInfo.shortEn}</span>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold font-display">
                      {tText(dayInfo, language)}
                    </h2>
                    {isToday && (
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                        style={{
                          backgroundColor: 'var(--peach)',
                          color: 'var(--on-peach)',
                        }}
                      >
                        {tText(UI_STRINGS.schedule.todayBadge, language)}
                      </span>
                    )}
                  </div>
                  <div className="text-xs mt-0.5 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                    {muscleMeta ? (
                      <>
                        <span className="font-semibold" style={{ color: 'var(--terracotta)' }}>
                          {tText(muscleMeta.workoutTitle, language)}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatNumber(muscleMeta.estimatedMinutes, language)}{' '}
                          {tText(UI_STRINGS.dashboard.minutesEst, language)}
                        </span>
                      </>
                    ) : (
                      <span>{tText(UI_STRINGS.schedule.recoveryDay, language)}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Center: Editable Muscle / Rest Selector Pills */}
              <div className="flex flex-wrap items-center gap-1.5 flex-1">
                {targetOptions.map((opt) => {
                  const selected = currentTarget === opt;
                  const label =
                    opt === 'rest'
                      ? tText({ en: 'Rest', ar: 'راحة' }, language)
                      : tText(MUSCLE_GROUPS[opt].name, language);

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateDaySchedule(dow, opt)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer"
                      style={{
                        backgroundColor: selected
                          ? opt === 'rest'
                            ? 'var(--bg-slate-card)'
                            : 'var(--terracotta)'
                          : 'var(--bg-subtle)',
                        borderColor: selected ? 'transparent' : 'var(--border-color)',
                        color: selected ? '#FAF6F2' : 'var(--text-secondary)',
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Right: Instant Train Button */}
              {!isRest && (
                <button
                  type="button"
                  onClick={() => startFullWorkout(currentTarget)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--peach)',
                    color: 'var(--on-peach)',
                  }}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{tText(UI_STRINGS.schedule.trainNow, language)}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
