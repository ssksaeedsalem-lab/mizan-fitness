import React, { useMemo, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Dumbbell,
  Flame,
  Calendar as CalendarIcon,
  CheckCircle2,
  Play,
} from 'lucide-react';
import { ACHIEVEMENTS, MUSCLE_GROUPS } from '../data/exercises';
import { UI_STRINGS, formatClock, formatNumber, tText } from '../data/translations';
import { useFitness } from '../store/FitnessContext';
import { calculateLoggedWorkoutCalories } from '../utils/calories';
import { getLast7Days, getMonthCalendarCells, toLocalDateISO } from '../utils/dateUtils';

export const ProgressView: React.FC = () => {
  const {
    language,
    profile,
    history,
    streak,
    weeklyCompletionPct,
    unlockedAchievementIds,
    todayMuscle,
    startFullWorkout,
  } = useFitness();

  const isRtl = language === 'ar';
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const now = new Date();
  const [calYear, setCalYear] = useState<number>(now.getFullYear());
  const [calMonth, setCalMonth] = useState<number>(now.getMonth());
  const [selectedCalDate, setSelectedCalDate] = useState<string | null>(null);

  const totalSessions = history.length;
  const totalCalories = useMemo(
    () =>
      history.reduce(
        (acc, h) =>
          acc +
          (h.caloriesBurned ??
            calculateLoggedWorkoutCalories(
              h.muscleGroup,
              h.durationSeconds,
              h.totalSets,
              profile.bodyWeightKg,
              profile.dumbbellWeightKg
            )),
        0
      ),
    [history, profile.bodyWeightKg, profile.dumbbellWeightKg]
  );
  const totalMinutes = useMemo(
    () => Math.round(history.reduce((acc, h) => acc + h.durationSeconds, 0) / 60),
    [history]
  );

  // Weekly 7-Day Activity Data
  const weeklyBars = useMemo(() => {
    const days = getLast7Days();
    return days.map(({ date, dateISO }) => {
      const dayRecords = history.filter((h) => h.dateISO === dateISO);
      const mins = Math.round(
        dayRecords.reduce((acc, r) => acc + r.durationSeconds, 0) / 60
      );
      const reps = dayRecords.reduce((acc, r) => acc + r.totalReps, 0);
      const dow = date.getDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6;
      return {
        dateISO,
        dow,
        mins,
        reps,
        muscle: dayRecords[0]?.muscleGroup ?? null,
      };
    });
  }, [history]);

  const maxBarMins = Math.max(30, ...weeklyBars.map((b) => b.mins));

  // Monthly Calendar Data
  const calendarCells = useMemo(
    () => getMonthCalendarCells(calYear, calMonth),
    [calYear, calMonth]
  );

  const historyByDate = useMemo(() => {
    const map = new Map<string, typeof history>();
    history.forEach((h) => {
      const list = map.get(h.dateISO) ?? [];
      list.push(h);
      map.set(h.dateISO, list);
    });
    return map;
  }, [history]);

  const monthLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(language === 'ar' ? 'ar-SA' : 'en-US', {
        month: 'long',
        year: 'numeric',
      }).format(new Date(calYear, calMonth, 1));
    } catch {
      return `${calYear}-${calMonth + 1}`;
    }
  }, [calYear, calMonth, language]);

  const shiftMonth = (delta: number) => {
    const d = new Date(calYear, calMonth + delta, 1);
    setCalYear(d.getFullYear());
    setCalMonth(d.getMonth());
    setSelectedCalDate(null);
  };

  const todayISO = toLocalDateISO(now);
  const selectedDaySessions = selectedCalDate ? historyByDate.get(selectedCalDate) ?? [] : [];

  return (
    <div className="space-y-7 animate-panel-enter">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold font-display">
          {tText(UI_STRINGS.progress.title, language)}
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
          {tText(UI_STRINGS.progress.subtitle, language)}
        </p>
      </div>

      {/* Top 4 KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div
          className="p-4 sm:p-5 rounded-3xl border"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <Flame className="w-4 h-4 mb-2" style={{ color: 'var(--terracotta)' }} />
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {tText(UI_STRINGS.progress.completionRate, language)}
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-display tabular-nums mt-1">
            {formatNumber(weeklyCompletionPct, language)}%
          </div>
        </div>

        <div
          className="p-4 sm:p-5 rounded-3xl border"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <CheckCircle2 className="w-4 h-4 mb-2" style={{ color: 'var(--peach)' }} />
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {tText(UI_STRINGS.progress.totalSessions, language)}
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-display tabular-nums mt-1">
            {formatNumber(totalSessions, language)}
          </div>
        </div>

        <div
          className="p-4 sm:p-5 rounded-3xl border"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <Flame className="w-4 h-4 mb-2" style={{ color: 'var(--terracotta)' }} />
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {tText(UI_STRINGS.progress.totalCalories, language)}
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-display tabular-nums mt-1">
            {formatNumber(totalCalories, language)}{' '}
            <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {tText(UI_STRINGS.dashboard.kcalUnit, language)}
            </span>
          </div>
        </div>

        <div
          className="p-4 sm:p-5 rounded-3xl border"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <Clock className="w-4 h-4 mb-2" style={{ color: 'var(--peach)' }} />
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {tText(UI_STRINGS.progress.totalMinutes, language)}
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-display tabular-nums mt-1">
            {formatNumber(totalMinutes, language)}
          </div>
        </div>
      </div>

      {/* Middle Split: Weekly Activity Chart + Monthly Workout Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Weekly 7-Day Activity Bar Chart (6 cols) */}
        <div
          className="lg:col-span-6 p-5 sm:p-6 rounded-3xl border flex flex-col justify-between gap-5"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold font-display">
              {tText(UI_STRINGS.progress.weeklyChartTitle, language)}
            </h2>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {tText(UI_STRINGS.dashboard.minutesEst, language)}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2.5 items-end h-48 pt-4">
            {weeklyBars.map((bar) => {
              const heightPct = bar.mins > 0 ? Math.max(18, Math.round((bar.mins / maxBarMins) * 100)) : 8;
              const isToday = bar.dateISO === todayISO;
              const dayInfo = UI_STRINGS.weekdays[bar.dow];

              return (
                <div key={bar.dateISO} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span
                    className="text-[11px] font-semibold tabular-nums"
                    style={{ color: bar.mins > 0 ? 'var(--peach)' : 'var(--text-muted)' }}
                  >
                    {bar.mins > 0 ? `${formatNumber(bar.mins, language)}m` : '—'}
                  </span>
                  <div
                    className="w-full max-w-[38px] rounded-t-xl rounded-b-md transition-all duration-500"
                    style={{
                      height: `${heightPct}%`,
                      backgroundColor:
                        bar.mins > 0
                          ? isToday
                            ? 'var(--peach)'
                            : 'var(--terracotta)'
                          : 'var(--bg-subtle)',
                      border: isToday ? '1.5px solid var(--peach)' : 'none',
                    }}
                    title={
                      bar.muscle
                        ? `${tText(MUSCLE_GROUPS[bar.muscle].name, language)} · ${bar.mins} min`
                        : undefined
                    }
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: isToday ? 'var(--peach)' : 'var(--text-secondary)' }}
                  >
                    {language === 'ar' ? dayInfo.shortAr : dayInfo.shortEn}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Monthly Workout Calendar (6 cols) */}
        <div
          className="lg:col-span-6 p-5 sm:p-6 rounded-3xl border space-y-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4" style={{ color: 'var(--terracotta)' }} />
              <h2 className="text-base sm:text-lg font-bold font-display">{monthLabel}</h2>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous Month"
                className="p-2 rounded-xl border cursor-pointer"
                style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
              >
                <PrevIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Next Month"
                className="p-2 rounded-xl border cursor-pointer"
                style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
              >
                <NextIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {([0, 1, 2, 3, 4, 5, 6] as const).map((dow) => (
              <div key={dow} className="text-[11px] font-semibold py-1" style={{ color: 'var(--text-muted)' }}>
                {language === 'ar'
                  ? UI_STRINGS.weekdays[dow].shortAr
                  : UI_STRINGS.weekdays[dow].shortEn}
              </div>
            ))}
          </div>

          {/* Calendar Cells */}
          <div className="grid grid-cols-7 gap-1.5">
            {calendarCells.map((cell, idx) => {
              if (!cell) {
                return <div key={`empty-${idx}`} className="h-9" />;
              }
              const iso = toLocalDateISO(cell);
              const sessions = historyByDate.get(iso) ?? [];
              const hasWorkout = sessions.length > 0;
              const isToday = iso === todayISO;
              const isSelected = iso === selectedCalDate;

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setSelectedCalDate(isSelected ? null : iso)}
                  className="h-9 rounded-xl text-xs font-semibold tabular-nums flex items-center justify-center transition-all cursor-pointer relative"
                  style={{
                    backgroundColor: hasWorkout
                      ? 'var(--terracotta)'
                      : isSelected
                      ? 'var(--bg-secondary)'
                      : 'var(--bg-subtle)',
                    color: hasWorkout ? 'var(--on-terracotta)' : 'var(--text-primary)',
                    outline: isToday ? '2px solid #D99B7F' : 'none',
                  }}
                >
                  {formatNumber(cell.getDate(), language)}
                </button>
              );
            })}
          </div>

          {/* Selected Date Session Inspector */}
          {selectedCalDate && (
            <div
              className="p-3 rounded-2xl border text-xs"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
            >
              {selectedDaySessions.length > 0 ? (
                selectedDaySessions.map((s) => (
                  <div key={s.id} className="flex items-center justify-between">
                    <span className="font-semibold">
                      {tText(MUSCLE_GROUPS[s.muscleGroup].workoutTitle, language)}
                    </span>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {formatNumber(s.totalSets, language)} {tText(UI_STRINGS.workout.sets, language)} ·{' '}
                      {formatClock(s.durationSeconds)}
                    </span>
                  </div>
                ))
              ) : (
                <span style={{ color: 'var(--text-muted)' }}>
                  {selectedCalDate} — {tText(UI_STRINGS.schedule.recoveryDay, language)}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* All 5 Achievements & Milestones */}
      <div
        className="p-5 sm:p-6 rounded-3xl border space-y-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
      >
        <h2 className="text-lg font-bold font-display">
          {tText(UI_STRINGS.progress.achievementsTitle, language)}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = unlockedAchievementIds.includes(ach.id);
            const currentVal =
              ach.metric === 'workouts'
                ? totalSessions
                : ach.metric === 'streak'
                ? streak
                : weeklyCompletionPct;
            const pct = Math.min(100, Math.round((currentVal / ach.targetValue) * 100));

            return (
              <div
                key={ach.id}
                className="p-4 rounded-2xl border space-y-3"
                style={{
                  backgroundColor: unlocked ? 'rgba(165, 111, 99, 0.12)' : 'var(--bg-subtle)',
                  borderColor: unlocked ? 'var(--terracotta)' : 'var(--border-color)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: unlocked ? 'var(--terracotta)' : 'var(--bg-surface)',
                        color: unlocked ? 'var(--on-terracotta)' : 'var(--text-muted)',
                      }}
                    >
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold">{tText(ach.title, language)}</h3>
                      <span
                        className="text-[11px] font-semibold"
                        style={{ color: unlocked ? 'var(--peach)' : 'var(--text-muted)' }}
                      >
                        {tText(
                          unlocked ? UI_STRINGS.progress.unlocked : UI_STRINGS.progress.inProgress,
                          language
                        )}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                    {formatNumber(pct, language)}%
                  </span>
                </div>

                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {tText(ach.description, language)}
                </p>

                <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: unlocked ? 'var(--peach)' : 'var(--terracotta)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Personal Workout History Log */}
      <div
        className="p-5 sm:p-6 rounded-3xl border space-y-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
      >
        <h2 className="text-lg font-bold font-display">
          {tText(UI_STRINGS.progress.historyTitle, language)}
        </h2>

        {history.length === 0 ? (
          <div
            className="p-8 rounded-2xl border text-center space-y-3"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
          >
            <Dumbbell className="w-8 h-8 mx-auto" style={{ color: 'var(--terracotta)' }} />
            <h3 className="text-base font-bold">
              {tText(UI_STRINGS.progress.emptyHistoryTitle, language)}
            </h3>
            <p className="text-xs max-w-sm mx-auto" style={{ color: 'var(--text-secondary)' }}>
              {tText(UI_STRINGS.progress.emptyHistoryDesc, language)}
            </p>
            <button
              type="button"
              onClick={() => startFullWorkout(todayMuscle)}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: 'var(--peach)', color: 'var(--on-peach)' }}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{tText(UI_STRINGS.dashboard.startWorkout, language)}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {history.map((item) => {
              const m = MUSCLE_GROUPS[item.muscleGroup];
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'rgba(165, 111, 99, 0.16)',
                        color: 'var(--peach)',
                      }}
                    >
                      <Dumbbell className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{tText(m.workoutTitle, language)}</div>
                      <div className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        {item.dateISO}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                    <span>
                      <strong>{formatNumber(item.totalSets, language)}</strong>{' '}
                      {tText(UI_STRINGS.workout.sets, language)}
                    </span>
                    <span>
                      <strong>{formatNumber(item.totalReps, language)}</strong>{' '}
                      {tText(UI_STRINGS.workout.reps, language)}
                    </span>
                    <span className="inline-flex items-center gap-1" style={{ color: 'var(--terracotta)' }}>
                      <Flame className="w-3.5 h-3.5" />
                      <strong>
                        {formatNumber(
                          item.caloriesBurned ??
                            calculateLoggedWorkoutCalories(
                              item.muscleGroup,
                              item.durationSeconds,
                              item.totalSets,
                              profile.bodyWeightKg,
                              profile.dumbbellWeightKg
                            ),
                          language
                        )}
                      </strong>{' '}
                      {tText(UI_STRINGS.dashboard.kcalUnit, language)}
                    </span>
                    <span
                      className="px-2.5 py-1 rounded-lg font-semibold"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--peach)' }}
                    >
                      {formatClock(item.durationSeconds)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
