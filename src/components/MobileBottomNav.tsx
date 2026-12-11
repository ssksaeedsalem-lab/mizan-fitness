import React from 'react';
import { LayoutGrid, Dumbbell, TrendingUp, Calendar, User, Sparkles } from 'lucide-react';
import { useFitness } from '../store/FitnessContext';
import { UI_STRINGS, tText } from '../data/translations';
import type { AppTab } from '../types';

export const MobileBottomNav: React.FC = () => {
  const { language, theme, activeTab, setActiveTab, activeSession } = useFitness();

  const items: { id: AppTab; label: { en: string; ar: string }; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: UI_STRINGS.nav.dashboard, icon: LayoutGrid },
    { id: 'workout', label: UI_STRINGS.nav.workout, icon: Dumbbell },
    { id: 'freeWorkout', label: UI_STRINGS.nav.freeWorkoutShort, icon: Sparkles },
    { id: 'progress', label: UI_STRINGS.nav.progress, icon: TrendingUp },
    { id: 'schedule', label: UI_STRINGS.nav.schedule, icon: Calendar },
    { id: 'settings', label: UI_STRINGS.nav.settings, icon: User },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t backdrop-blur-lg bottom-safe"
      style={{
        backgroundColor:
          theme === 'dark' ? 'rgba(15, 48, 64, 0.95)' : 'rgba(247, 243, 238, 0.95)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div className="grid grid-cols-6 h-16 px-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          const hasLiveDot = item.id === 'workout' && Boolean(activeSession);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className="relative flex flex-col items-center justify-center gap-1 py-1.5 transition-colors cursor-pointer"
              style={{
                color: active ? 'var(--peach)' : 'var(--text-muted)',
              }}
            >
              {active && (
                <span
                  className="absolute top-0 inset-x-4 h-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--terracotta)' }}
                />
              )}
              <div className="relative">
                <Icon
                  className="w-5 h-5 transition-transform duration-200"
                />
                {hasLiveDot && (
                  <span
                    className="absolute -top-0.5 -end-1 w-2 h-2 rounded-full"
                    style={{ backgroundColor: 'var(--terracotta)' }}
                  />
                )}
              </div>
              <span
                className="text-[11px] font-semibold leading-none truncate max-w-full px-1"
                style={{
                  color: active
                    ? theme === 'light'
                      ? 'var(--terracotta)'
                      : 'var(--peach)'
                    : 'var(--text-muted)',
                }}
              >
                {tText(item.label, language)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
