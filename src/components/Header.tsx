import React from 'react';
import {
  Sun,
  Moon,
  Languages,
  Dumbbell,
  Calendar,
  TrendingUp,
  User,
  LayoutGrid,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { useFitness } from '../store/FitnessContext';
import { UI_STRINGS, formatClock, tText } from '../data/translations';
import type { AppTab } from '../types';

export const Header: React.FC = () => {
  const {
    language,
    toggleLanguage,
    theme,
    toggleTheme,
    activeTab,
    setActiveTab,
    activeSession,
  } = useFitness();

  const navItems: { id: AppTab; label: { en: string; ar: string }; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: UI_STRINGS.nav.dashboard, icon: LayoutGrid },
    { id: 'workout', label: UI_STRINGS.nav.workout, icon: Dumbbell },
    { id: 'freeWorkout', label: UI_STRINGS.nav.freeWorkout, icon: Sparkles },
    { id: 'progress', label: UI_STRINGS.nav.progress, icon: TrendingUp },
    { id: 'schedule', label: UI_STRINGS.nav.schedule, icon: Calendar },
    { id: 'settings', label: UI_STRINGS.nav.settings, icon: User },
  ];

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor:
          theme === 'dark' ? 'rgba(15, 48, 64, 0.90)' : 'rgba(247, 243, 238, 0.90)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-3 text-start cursor-pointer group"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center border transition-transform group-hover:scale-105 shrink-0"
            style={{
              backgroundColor: '#0F3040',
              borderColor: 'rgba(217, 155, 127, 0.35)',
            }}
          >
            <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
              <rect x="10" y="16.5" width="16" height="3" rx="1.5" fill="#A56F63" />
              <rect x="6.5" y="10.5" width="3.8" height="15" rx="1.9" fill="#D99B7F" />
              <rect x="25.7" y="10.5" width="3.8" height="15" rx="1.9" fill="#D99B7F" />
              <rect x="3" y="13" width="2.8" height="10" rx="1.4" fill="#A56F63" />
              <rect x="30.2" y="13" width="2.8" height="10" rx="1.4" fill="#A56F63" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-base sm:text-lg leading-none">
                {tText(UI_STRINGS.appName, language)}
              </span>
              <span
                className="hidden sm:inline-block text-[11px] px-2 py-0.5 rounded-full font-medium"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--terracotta)',
                }}
              >
                {language === 'ar' ? 'MIZAN' : 'ميزان'}
              </span>
            </div>
            <p className="text-[11px] mt-0.5 hidden xs:block" style={{ color: 'var(--text-muted)' }}>
              {tText(UI_STRINGS.appSubtitle, language)}
            </p>
          </div>
        </button>

        {/* Desktop Center Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 p-1 rounded-2xl border"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-color)',
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all duration-200 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--terracotta)' : 'transparent',
                  color: active ? 'var(--on-terracotta)' : 'var(--text-secondary)',
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tText(item.label, language)}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Live Session Pill + Language Switcher + Theme Switcher */}
        <div className="flex items-center gap-2">
          {activeSession && activeTab !== 'workout' && (
            <button
              type="button"
              onClick={() => setActiveTab('workout')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer animate-pulse"
              style={{
                backgroundColor: 'var(--peach)',
                color: 'var(--on-peach)',
              }}
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span className="tabular-nums">{formatClock(activeSession.elapsedSeconds)}</span>
            </button>
          )}

          {/* Language Switcher (العربية / English) */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch Language"
            className="h-9 px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-primary)',
            }}
          >
            <Languages className="w-3.5 h-3.5" style={{ color: 'var(--terracotta)' }} />
            <span>{language === 'en' ? 'العربية' : 'English'}</span>
          </button>

          {/* Theme Switcher (Light / Dark) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            className="h-9 w-9 rounded-xl border flex items-center justify-center transition-all duration-300 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
              color: 'var(--peach)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 transition-transform duration-300 rotate-0" />
            ) : (
              <Moon className="w-4 h-4 transition-transform duration-300" style={{ color: '#0F3040' }} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
