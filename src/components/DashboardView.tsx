import React, { useMemo } from 'react';
import {
  Flame,
  Play,
  Award,
  Bell,
  X,
  CheckCircle2,
  ArrowUpRight,
  Quote,
  Calendar,
} from 'lucide-react';
import { ACHIEVEMENTS, MOTIVATIONAL_QUOTES, MUSCLE_GROUPS } from '../data/exercises';
import { UI_STRINGS, formatNumber, tText } from '../data/translations';
import { useFitness } from '../store/FitnessContext';
import { getLast7Days } from '../utils/dateUtils';
import { InteractiveAnatomy } from './InteractiveAnatomy';
import { TodaysWorkoutSection } from './TodaysWorkoutSection';

export const DashboardView: React.FC = () => {
  const {
    language,
    profile,
    todayScheduleTarget,
    todayMuscle,
    streak,
    completedToday,
    weeklyCompletedCount,
    weeklyCompletionPct,
    unlockedAchievementIds,
    history,
    startFullWorkout,
    setActiveTab,
    activeSession,
    reminderBannerVisible,
    dismissReminderBanner,
  } = useFitness();

  const now = new Date();
  const hour = now.getHours();
  const timeGreeting =
    hour < 12
      ? UI_STRINGS.greeting.morning
      : hour < 18
      ? UI_STRINGS.greeting.afternoon
      : UI_STRINGS.greeting.evening;

  const formattedDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(language === 'ar' ? 'ar-SA' : 'en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }).format(now);
    } catch {
      return now.toDateString();
    }
  }, [language]);

  const dailyQuote = useMemo(() => {
    const idx = now.getDate() % MOTIVATIONAL_QUOTES.length;
    return MOTIVATIONAL_QUOTES[idx];
  }, []);

  const last7 = useMemo(() => getLast7Days(), []);
  const completedSet = useMemo(() => new Set(history.map((h) => h.dateISO)), [history]);

  const isRestDay = todayScheduleTarget === 'rest';
  const targetMeta = MUSCLE_GROUPS[todayMuscle];

  const ringRadius = 30;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (ringCircumference * weeklyCompletionPct) / 100;

  return (
    <div className="space-y-7 sm:space-y-9">
      {/* In-App Daily Exercise Reminder Banner */}
      {reminderBannerVisible && (
        <div
          className="p-4 sm:px-6 rounded-2xl border flex flex-wrap items-center justify-between gap-3 animate-panel-enter"
          style={{
            backgroundColor: '#0F3040',
            borderColor: '#D99B7F',
            color: '#F6F1EC',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'rgba(217, 155, 127, 0.18)', color: '#D99B7F' }}
            >
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold">{tText(UI_STRINGS.reminderBanner.title, language)}</div>
              <div className="text-xs opacity-85">{tText(UI_STRINGS.reminderBanner.body, language)}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 ms-auto">
            <button
              type="button"
              onClick={() => {
                dismissReminderBanner();
                startFullWorkout(todayMuscle);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: '#D99B7F', color: '#0F3040' }}
            >
              {tText(UI_STRINGS.reminderBanner.start, language)}
            </button>
            <button
              type="button"
              onClick={dismissReminderBanner}
              aria-label={tText(UI_STRINGS.reminderBanner.dismiss, language)}
              className="p-2 rounded-xl cursor-pointer opacity-75 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Welcome Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div
            className="inline-flex items-center gap-1.5 text-xs font-medium mb-1.5"
            style={{ color: 'var(--terracotta)' }}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold font-display tracking-tight">
            {tText(timeGreeting, language)}
            {profile.name
              ? language === 'ar'
                ? `، ${
                    profile.name.trim().toLowerCase() === 'saeed'
                      ? 'سعيد'
                      : profile.name
                  }`
                : `, ${
                    profile.name.trim() === 'سعيد'
                      ? 'Saeed'
                      : profile.name
                  }`
              : ''}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            {tText(UI_STRINGS.greeting.welcomeSubtitle, language)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab('schedule')}
          className="self-start sm:self-auto px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-secondary)',
          }}
        >
          <span>{tText(UI_STRINGS.nav.schedule, language)}</span>
          <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--terracotta)' }} />
        </button>
      </div>

      {/* Top Dashboard Bento: Today's Focus + Streak + Weekly Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Card 1: Today's Workout & Target Muscle (6 cols) */}
        <div
          className="lg:col-span-6 p-6 rounded-3xl border flex flex-col justify-between gap-5 relative overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-hero-feature)',
            borderColor: 'rgba(217, 155, 127, 0.28)',
            color: '#F6F1EC',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: '#A56F63', color: '#FAF6F2' }}
              >
                {tText(UI_STRINGS.dashboard.todaysWorkout, language)}
              </span>

              {completedToday && (
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: 'rgba(217, 155, 127, 0.18)',
                    color: '#D99B7F',
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {tText(UI_STRINGS.dashboard.completedToday, language)}
                </span>
              )}
            </div>

            {isRestDay ? (
              <>
                <h2 className="text-2xl sm:text-3xl font-bold font-display pt-1">
                  {tText(UI_STRINGS.dashboard.restDayTitle, language)}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[#C8CCD6]">
                  {tText(UI_STRINGS.dashboard.restDayDesc, language)}
                </p>
              </>
            ) : (
              <>
                <div className="pt-1">
                  <div className="text-xs text-[#D99B7F] font-medium">
                    {tText(UI_STRINGS.dashboard.targetMuscle, language)}:{' '}
                    <strong className="font-semibold">{tText(targetMeta.name, language)}</strong>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display mt-0.5">
                    {tText(targetMeta.workoutTitle, language)}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#C8CCD6]">
                  {tText(targetMeta.tagline, language)}
                </p>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() =>
                activeSession ? setActiveTab('workout') : startFullWorkout(todayMuscle)
              }
              className="px-5 py-3 rounded-2xl font-semibold text-sm flex items-center gap-2 cursor-pointer transition-transform active:scale-[0.99]"
              style={{
                backgroundColor: '#D99B7F',
                color: '#0F3040',
              }}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                {activeSession
                  ? tText(UI_STRINGS.dashboard.continueWorkout, language)
                  : completedToday
                  ? tText(UI_STRINGS.dashboard.repeatWorkout, language)
                  : tText(UI_STRINGS.dashboard.startWorkout, language)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('workout')}
              className="px-4 py-3 rounded-2xl font-semibold text-xs border cursor-pointer"
              style={{
                backgroundColor: 'rgba(70, 72, 88, 0.45)',
                borderColor: 'rgba(217, 155, 127, 0.24)',
                color: '#F6F1EC',
              }}
            >
              {tText(UI_STRINGS.dashboard.quickAccess, language)}
            </button>
          </div>
        </div>

        {/* Card 2: Daily Streak Counter (3 cols) */}
        <div
          className="lg:col-span-3 p-5 sm:p-6 rounded-3xl border flex flex-col justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                {tText(UI_STRINGS.dashboard.streakTitle, language)}
              </div>
              <div className="flex items-baseline gap-1.5 mt-2">
                <span className="text-3xl sm:text-4xl font-bold font-display tabular-nums">
                  {formatNumber(streak, language)}
                </span>
                <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {tText(
                    streak === 1
                      ? UI_STRINGS.dashboard.daySingular
                      : UI_STRINGS.dashboard.daysUnit,
                    language
                  )}
                </span>
              </div>
            </div>
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center"
              style={{
                backgroundColor: 'rgba(165, 111, 99, 0.16)',
                color: 'var(--terracotta)',
              }}
            >
              <Flame className="w-5 h-5" />
            </div>
          </div>

          {/* 7-Day Mini Rhythm Strip */}
          <div className="grid grid-cols-7 gap-1 pt-2">
            {last7.map(({ date, dateISO }) => {
              const dow = date.getDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6;
              const dayInfo = UI_STRINGS.weekdays[dow];
              const done = completedSet.has(dateISO);
              return (
                <div key={dateISO} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold transition-colors"
                    style={{
                      backgroundColor: done ? 'var(--terracotta)' : 'var(--bg-subtle)',
                      color: done ? 'var(--on-terracotta)' : 'var(--text-muted)',
                    }}
                  >
                    {done ? '✓' : '·'}
                  </div>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    {language === 'ar' ? dayInfo.shortAr : dayInfo.shortEn.slice(0, 2)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 3: Weekly Progress Ring (3 cols) */}
        <div
          className="lg:col-span-3 p-5 sm:p-6 rounded-3xl border flex flex-col justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                {tText(UI_STRINGS.dashboard.weeklyProgress, language)}
              </div>
              <div className="text-2xl sm:text-3xl font-bold font-display tabular-nums mt-2">
                {formatNumber(weeklyCompletionPct, language)}%
              </div>
            </div>

            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 72 72">
                <circle
                  cx="36"
                  cy="36"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--bg-subtle)"
                  strokeWidth="6"
                />
                <circle
                  cx="36"
                  cy="36"
                  r={ringRadius}
                  fill="none"
                  stroke="#D99B7F"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-500"
                />
              </svg>
              <span className="absolute text-xs font-bold tabular-nums">
                {formatNumber(weeklyCompletedCount, language)}/
                {formatNumber(profile.weeklyGoalDays, language)}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t text-xs" style={{ borderColor: 'var(--border-color)' }}>
            <span style={{ color: 'var(--text-secondary)' }}>
              {formatNumber(weeklyCompletedCount, language)}{' '}
              {tText(UI_STRINGS.dashboard.sessionsCompleted, language)}
            </span>
            <button
              type="button"
              onClick={() => setActiveTab('progress')}
              className="font-semibold cursor-pointer"
              style={{ color: 'var(--terracotta)' }}
            >
              {tText(UI_STRINGS.dashboard.viewAll, language)}
            </button>
          </div>
        </div>
      </div>

      {/* MAIN FEATURE CENTERPIECE: Interactive Human Anatomy */}
      <InteractiveAnatomy />

      {/* Dedicated Today's Workout Section */}
      <TodaysWorkoutSection />

      {/* Bottom Row: Achievements Preview + Daily Motivational Reflection */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Achievements Card (7 cols) */}
        <div
          className="lg:col-span-7 p-5 sm:p-6 rounded-3xl border space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4" style={{ color: 'var(--peach)' }} />
              <h3 className="text-base font-bold font-display">
                {tText(UI_STRINGS.dashboard.achievementsPreview, language)}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('progress')}
              className="text-xs font-semibold cursor-pointer"
              style={{ color: 'var(--terracotta)' }}
            >
              {tText(UI_STRINGS.dashboard.viewAll, language)}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ACHIEVEMENTS.slice(0, 4).map((ach) => {
              const unlocked = unlockedAchievementIds.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className="p-3.5 rounded-2xl border flex items-start gap-3 transition-opacity"
                  style={{
                    backgroundColor: unlocked
                      ? 'rgba(165, 111, 99, 0.12)'
                      : 'var(--bg-subtle)',
                    borderColor: unlocked ? 'var(--terracotta)' : 'var(--border-color)',
                    opacity: unlocked ? 1 : 0.72,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: unlocked ? 'var(--terracotta)' : 'var(--bg-surface)',
                      color: unlocked ? 'var(--on-terracotta)' : 'var(--text-muted)',
                    }}
                  >
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{tText(ach.title, language)}</div>
                    <p
                      className="text-[11px] leading-snug mt-0.5 line-clamp-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {tText(ach.description, language)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Editorial Motivational Quote (5 cols) */}
        <div
          className="lg:col-span-5 p-6 rounded-3xl border flex flex-col justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-slate-card)',
            borderColor: 'rgba(217, 155, 127, 0.22)',
            color: '#F6F1EC',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-[#D99B7F]">
              {tText(UI_STRINGS.dashboard.dailyReflection, language)}
            </span>
            <Quote className="w-5 h-5 text-[#D99B7F] opacity-70" />
          </div>

          <blockquote className="text-base sm:text-lg font-medium font-editorial-quote leading-relaxed">
            “{tText(dailyQuote, language)}”
          </blockquote>

          <div className="text-xs text-[#C8CCD6] flex items-center justify-between pt-2 border-t border-white/10">
            <span>{tText(UI_STRINGS.appName, language)}</span>
            <span>{tText(UI_STRINGS.dashboard.dumbbellsOnly, language)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
