import React, { useState } from 'react';
import {
  User,
  Sun,
  Moon,
  Bell,
  Smartphone,
  RotateCcw,
  Volume2,
  Check,
  Database,
} from 'lucide-react';
import { UI_STRINGS, formatNumber, tText } from '../data/translations';
import { useFitness } from '../store/FitnessContext';

export const SettingsView: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    setTheme,
    profile,
    updateProfile,
    reminder,
    updateReminder,
    triggerReminderPreview,
    resetAllProgress,
    restoreStarterSample,
    canInstallPwa,
    triggerPwaInstall,
  } = useFitness();

  const [confirmingReset, setConfirmingReset] = useState(false);

  return (
    <div className="space-y-7 max-w-4xl mx-auto animate-panel-enter">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display">
            {tText(UI_STRINGS.settings.title, language)}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            {tText(UI_STRINGS.settings.subtitle, language)}
          </p>
        </div>
        <span
          className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-color)',
            color: 'var(--peach)',
          }}
        >
          <Check className="w-3.5 h-3.5" />
          {tText(UI_STRINGS.settings.savedAuto, language)}
        </span>
      </div>

      {/* Grid of Settings Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* 1. Personal Profile Card */}
        <section
          className="p-5 sm:p-6 rounded-3xl border space-y-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" style={{ color: 'var(--terracotta)' }} />
            <h2 className="text-base font-bold font-display">
              {tText(UI_STRINGS.settings.profileCard, language)}
            </h2>
          </div>

          <div className="space-y-3.5">
            {/* Name */}
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {tText(UI_STRINGS.settings.yourName, language)}
              </span>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => updateProfile({ name: e.target.value })}
                maxLength={32}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>

            {/* Body Weight (kg) for Personalized Calorie Estimation */}
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {tText(UI_STRINGS.settings.bodyWeightLabel, language)}
              </span>
              <input
                type="number"
                min={40}
                max={180}
                value={profile.bodyWeightKg || 75}
                onChange={(e) =>
                  updateProfile({ bodyWeightKg: Math.max(40, Math.min(180, Number(e.target.value) || 75)) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm tabular-nums outline-none"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              />
            </label>

            {/* Primary Dumbbell Weight */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                {tText(UI_STRINGS.settings.defaultDumbbell, language)}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[3, 4, 5, 6, 8, 10, 12, 15].map((kg) => {
                  const active = profile.dumbbellWeightKg === kg;
                  return (
                    <button
                      key={kg}
                      type="button"
                      onClick={() => updateProfile({ dumbbellWeightKg: kg })}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold border tabular-nums cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--terracotta)' : 'var(--bg-subtle)',
                        borderColor: active ? 'var(--terracotta)' : 'var(--border-color)',
                        color: active ? 'var(--on-terracotta)' : 'var(--text-primary)',
                      }}
                    >
                      {formatNumber(kg, language)} {tText(UI_STRINGS.workout.weightKg, language)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Weekly Session Goal */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                {tText(UI_STRINGS.settings.weeklyGoal, language)}
              </span>
              <div className="flex gap-1.5">
                {[3, 4, 5, 6].map((days) => {
                  const active = profile.weeklyGoalDays === days;
                  return (
                    <button
                      key={days}
                      type="button"
                      onClick={() => updateProfile({ weeklyGoalDays: days })}
                      className="flex-1 py-2 rounded-xl text-xs font-bold border tabular-nums cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--peach)' : 'var(--bg-subtle)',
                        borderColor: active ? 'var(--peach)' : 'var(--border-color)',
                        color: active ? 'var(--on-peach)' : 'var(--text-primary)',
                      }}
                    >
                      {formatNumber(days, language)} {tText(UI_STRINGS.dashboard.daysUnit, language)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Anatomy Figure Silhouette */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                {tText(UI_STRINGS.settings.anatomyModelStyle, language)}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(['male', 'female'] as const).map((bt) => {
                  const active = profile.bodyType === bt;
                  return (
                    <button
                      key={bt}
                      type="button"
                      onClick={() => updateProfile({ bodyType: bt })}
                      className="py-2.5 px-3 rounded-xl text-xs font-semibold border cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--terracotta)' : 'var(--bg-subtle)',
                        borderColor: active ? 'var(--terracotta)' : 'var(--border-color)',
                        color: active ? 'var(--on-terracotta)' : 'var(--text-primary)',
                      }}
                    >
                      {tText(
                        bt === 'male'
                          ? UI_STRINGS.anatomy.maleBody
                          : UI_STRINGS.anatomy.femaleBody,
                        language
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Appearance & Language Card */}
        <section
          className="p-5 sm:p-6 rounded-3xl border space-y-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="flex items-center gap-2">
            {theme === 'dark' ? (
              <Moon className="w-4 h-4" style={{ color: 'var(--peach)' }} />
            ) : (
              <Sun className="w-4 h-4" style={{ color: 'var(--terracotta)' }} />
            )}
            <h2 className="text-base font-bold font-display">
              {tText(UI_STRINGS.settings.appearanceCard, language)}
            </h2>
          </div>

          {/* Theme Switcher */}
          <div className="space-y-1.5">
            <span className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
              {tText(UI_STRINGS.settings.themeLabel, language)}
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className="p-3 rounded-2xl border text-xs font-semibold flex items-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: theme === 'dark' ? '#0F3040' : 'var(--bg-subtle)',
                  borderColor: theme === 'dark' ? '#D99B7F' : 'var(--border-color)',
                  color: theme === 'dark' ? '#F6F1EC' : 'var(--text-primary)',
                }}
              >
                <Moon className="w-4 h-4 text-[#D99B7F]" />
                <span>{tText(UI_STRINGS.settings.darkMode, language)}</span>
              </button>

              <button
                type="button"
                onClick={() => setTheme('light')}
                className="p-3 rounded-2xl border text-xs font-semibold flex items-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: theme === 'light' ? '#F7F3EE' : 'var(--bg-subtle)',
                  borderColor: theme === 'light' ? '#A56F63' : 'var(--border-color)',
                  color: theme === 'light' ? '#0F3040' : 'var(--text-primary)',
                }}
              >
                <Sun className="w-4 h-4 text-[#A56F63]" />
                <span>{tText(UI_STRINGS.settings.lightMode, language)}</span>
              </button>
            </div>
          </div>

          {/* Language Switcher */}
          <div className="space-y-1.5">
            <span className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
              {tText(UI_STRINGS.settings.languageLabel, language)}
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className="p-3 rounded-2xl border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: language === 'en' ? 'var(--terracotta)' : 'var(--bg-subtle)',
                  borderColor: language === 'en' ? 'var(--terracotta)' : 'var(--border-color)',
                  color: language === 'en' ? 'var(--on-terracotta)' : 'var(--text-primary)',
                }}
              >
                English (LTR)
              </button>

              <button
                type="button"
                onClick={() => setLanguage('ar')}
                className="p-3 rounded-2xl border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: language === 'ar' ? 'var(--terracotta)' : 'var(--bg-subtle)',
                  borderColor: language === 'ar' ? 'var(--terracotta)' : 'var(--border-color)',
                  color: language === 'ar' ? 'var(--on-terracotta)' : 'var(--text-primary)',
                }}
              >
                العربية · خط ثمانية (RTL)
              </button>
            </div>
          </div>

          {/* Audio Chime Toggle */}
          <div
            className="p-3.5 rounded-2xl border flex items-center justify-between"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <Volume2 className="w-4 h-4" style={{ color: 'var(--peach)' }} />
              <span>{tText(UI_STRINGS.settings.soundEffects, language)}</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={profile.soundEnabled}
              onClick={() => updateProfile({ soundEnabled: !profile.soundEnabled })}
              className="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex items-center"
              style={{
                backgroundColor: profile.soundEnabled ? 'var(--terracotta)' : 'var(--bg-slate-card)',
                justifyContent: profile.soundEnabled ? 'flex-end' : 'flex-start',
              }}
            >
              <span className="w-5 h-5 rounded-full bg-[#FAF6F2] block shadow" />
            </button>
          </div>
        </section>

        {/* 3. Daily Exercise Reminder Card */}
        <section
          className="p-5 sm:p-6 rounded-3xl border space-y-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" style={{ color: 'var(--terracotta)' }} />
            <h2 className="text-base font-bold font-display">
              {tText(UI_STRINGS.settings.reminderCard, language)}
            </h2>
          </div>

          <div
            className="p-3.5 rounded-2xl border flex items-center justify-between"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
          >
            <span className="text-xs font-semibold">
              {tText(UI_STRINGS.settings.reminderEnable, language)}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={reminder.enabled}
              onClick={() => updateReminder({ enabled: !reminder.enabled })}
              className="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex items-center"
              style={{
                backgroundColor: reminder.enabled ? 'var(--terracotta)' : 'var(--bg-slate-card)',
                justifyContent: reminder.enabled ? 'flex-end' : 'flex-start',
              }}
            >
              <span className="w-5 h-5 rounded-full bg-[#FAF6F2] block shadow" />
            </button>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {tText(UI_STRINGS.settings.reminderTime, language)}
            </span>
            <input
              type="time"
              value={reminder.time}
              onChange={(e) => updateReminder({ time: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm tabular-nums outline-none"
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            />
          </label>

          <button
            type="button"
            onClick={triggerReminderPreview}
            className="w-full py-2.5 px-4 rounded-xl border text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
              color: 'var(--peach)',
            }}
          >
            {tText(UI_STRINGS.settings.testReminder, language)}
          </button>
        </section>

        {/* 4. PWA & Data Storage Card */}
        <section
          className="p-5 sm:p-6 rounded-3xl border flex flex-col justify-between gap-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4" style={{ color: 'var(--peach)' }} />
              <h2 className="text-base font-bold font-display">
                {tText(UI_STRINGS.settings.pwaCard, language)}
              </h2>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {tText(UI_STRINGS.settings.pwaDesc, language)}
            </p>

            {canInstallPwa ? (
              <button
                type="button"
                onClick={triggerPwaInstall}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--peach)', color: 'var(--on-peach)' }}
              >
                {tText(UI_STRINGS.settings.installNow, language)}
              </button>
            ) : (
              <div
                className="p-3 rounded-xl border text-xs"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-muted)',
                }}
              >
                {tText(UI_STRINGS.settings.pwaReadyNote, language)}
              </div>
            )}
          </div>

          {/* Storage Actions */}
          <div className="pt-3 border-t space-y-2.5" style={{ borderColor: 'var(--border-color)' }}>
            <div className="flex items-center gap-2 text-xs font-bold">
              <Database className="w-3.5 h-3.5" style={{ color: 'var(--terracotta)' }} />
              <span>{tText(UI_STRINGS.settings.dataCard, language)}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={restoreStarterSample}
                className="flex-1 py-2.5 px-3 rounded-xl border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              >
                {tText(UI_STRINGS.settings.restoreDemo, language)}
              </button>

              {!confirmingReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="flex-1 py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(165, 111, 99, 0.14)',
                    borderColor: 'var(--terracotta)',
                    color: 'var(--terracotta)',
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{tText(UI_STRINGS.settings.resetProgress, language)}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    resetAllProgress();
                    setConfirmingReset(false);
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--terracotta)',
                    color: 'var(--on-terracotta)',
                  }}
                >
                  {tText(UI_STRINGS.settings.confirmReset, language)}
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
